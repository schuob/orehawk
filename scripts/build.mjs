import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

import * as esbuild from 'esbuild';

const args = new Set(process.argv.slice(2));

if (args.has('--tests')) {
  rmSync('.test-out', { recursive: true, force: true });
  await esbuild.build({
    entryPoints: ['tests/*.test.ts'],
    outdir: '.test-out',
    bundle: true,
    platform: 'node',
    format: 'esm',
    outExtension: { '.js': '.mjs' },
    packages: 'external',
    logLevel: 'warning',
  });
  process.exit(0);
}

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', readFileSync('index.html', 'utf8'));
cpSync('public', 'dist', { recursive: true, force: true });

/** Build tag for online play: players on different builds are refused (they could simulate differently). */
function buildId() {
  try {
    const rev = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    const dirty = execSync('git status --porcelain --untracked-files=no -- src', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() !== '';
    return rev + (dirty ? '+' : '');
  } catch {
    return JSON.parse(readFileSync('package.json', 'utf8')).version;
  }
}

const options = {
  entryPoints: ['src/main.ts'],
  define: { __BUILD_ID__: JSON.stringify(buildId()) },
  outdir: 'dist',
  bundle: true,
  format: 'esm',
  target: 'es2022',
  sourcemap: true,
  minify: !args.has('--serve'),
  logLevel: 'info',
};

if (args.has('--serve')) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: 'dist', port: 5173 });
  console.log('Orehawk dev server: http://localhost:' + port + '/');
} else {
  await esbuild.build(options);
}
