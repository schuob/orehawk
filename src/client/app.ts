import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import type { Difficulty } from '../sim/ai';
import { buildMap } from '../sim/map';
import { createWorld, step } from '../sim/sim';
import type { Command } from '../sim/types';
import { Sfx } from './audio/sfx';
import { GameSession, type SessionOpts } from './game/session';
import { Interp, toW } from './game/interp';
import type { Loader } from './hud/loader';
import { Hud } from './hud/hud';
import { EndMenu, type EndData, TitleMenu } from './hud/menus';
import { CSS } from './hud/styles';
import { FX_BOOST } from './render/fx';
import { GameView } from './render/game-view';
import { GradeShader, skyEnvironment } from './render/look';
import { setBuildingSky } from './render/structures';
import { PixelScenePass } from './render/pixel-pass';
import { renderUnitIcons } from './render/icons';
import { type UnitGeos, unitGeometries } from './render/models';
import { type TerrainBuild, buildTerrain } from './render/terrain';
import { TitleView } from './render/title-view';
import { TILE, UNITS, type UnitType } from '../sim/config';
import type { Lockstep } from '../net/lockstep';
import { normaliseRoomCode, roomFromHash } from '../net/protocol';
import { LobbyMenu, NetOverlay } from './hud/lobby';
import { OnlineLobby } from './net/online';
import { peerConnector } from './net/peer';

type Screen =
  | { kind: 'title'; menu: TitleMenu }
  | { kind: 'game'; session: GameSession; overlay: NetOverlay | null }
  | { kind: 'end'; menu: EndMenu; data: EndData }
  | { kind: 'lobby'; menu: LobbyMenu; lobby: OnlineLobby };

/** Online matches keep running in a hidden tab: a worker timer stands in for animation frames. */
const PUMP_MS = 50;

function startPump(f: () => void): void {
  try {
    const src = `setInterval(() => postMessage(0), ${PUMP_MS});`;
    const w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
    w.onmessage = f;
  } catch {
    setInterval(f, PUMP_MS);
  }
}

const LOW_FX_KEY = 'orehawk.lowfx';
/** Bloom settings: only pixels brighter than the threshold (in linear light) glow. */
const BLOOM = { strength: 0.85, radius: 0.3, threshold: 1.0, boost: 1.8 };

/**
 * Safety net before bloom: replaces NaN/Inf with black and caps very bright
 * values. Bloom's blur chain spreads a single NaN pixel into a large black
 * rectangle, so one bad value from any shader must never reach it.
 */
const SanitizeShader = {
  name: 'SanitizeShader',
  uniforms: { tDiffuse: { value: null } },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      // Written so a compiler can't fold the checks away: NaN fails every comparison.
      bvec4 ok = bvec4(c.r == c.r && abs(c.r) < 1e4, c.g == c.g && abs(c.g) < 1e4, c.b == c.b && abs(c.b) < 1e4, c.a == c.a && abs(c.a) < 1e4);
      if (!all(ok)) c = vec4(0.0, 0.0, 0.0, 1.0);
      gl_FragColor = clamp(c, 0.0, 64.0);
    }`,
};

function loadFlag(key: string): boolean {
  try {
    return localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

export interface AppOpts {
  /** Don't show the title or start the animation loop (call start() later, or drive frame() by hand). */
  manual?: boolean;
  /** Terrain and unit models built ahead of time (by boot(), between loading-screen steps). */
  assets?: { terrain: TerrainBuild; geos: UnitGeos };
}

export class App {
  readonly renderer: THREE.WebGLRenderer;
  readonly ui: HTMLDivElement;
  readonly sfx = new Sfx();
  readonly terrain: TerrainBuild;
  readonly geos: UnitGeos;
  readonly gameView: GameView;
  readonly titleView: TitleView;
  private icons: Record<UnitType, string> | null = null;
  screen: Screen | null = null;
  private difficulty: Difficulty = 'normal';
  private help = false;
  private last = 0;
  private reticle: HTMLDivElement;
  private hurtEl: HTMLDivElement;
  private hurtShown = '';
  private mouse = { x: 0, y: 0 };
  /** performance.now() at the last animation frame, and at the last online match update. */
  private lastRaf = 0;
  private lastSim = 0;
  private composer: EffectComposer;
  private renderPass: PixelScenePass;
  private sanitize: ShaderPass;
  /** Colour grade (saturation, split tone, vignette); off in low effects. */
  private grade: ShaderPass;
  readonly bloom: UnrealBloomPass;
  /** Low effects: no bloom, fewer particles. Toggled with F, remembered. */
  lowFx = loadFlag(LOW_FX_KEY);

  constructor(container: HTMLElement, opts: AppOpts = {}) {
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);
    this.ui = document.createElement('div');
    this.ui.id = 'ui';
    container.appendChild(this.ui);
    this.reticle = document.createElement('div');
    this.reticle.className = 'reticle hidden';
    this.reticle.innerHTML = '<i></i><i></i><i></i><i></i><b></b>';
    this.ui.appendChild(this.reticle);
    this.hurtEl = document.createElement('div');
    this.hurtEl.className = 'hurt';
    this.ui.appendChild(this.hurtEl);

    this.terrain = opts.assets?.terrain ?? buildTerrain(buildMap());
    this.geos = opts.assets?.geos ?? unitGeometries();
    setBuildingSky(skyEnvironment(this.renderer));
    this.gameView = new GameView(this.terrain, this.geos);
    this.titleView = new TitleView(this.terrain, this.geos);
    // Post-processing: scene into an HDR multisampled target, bloom on the brightest
    // pixels only, a colour grade, then tone mapping and colour conversion in the output pass.
    const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(this.renderer, rt);
    // The scene pass draws the world at full res, units/craft/buildings in the
    // half-res pixel layer with a dark outline, then effects at full res on top.
    this.renderPass = new PixelScenePass(this.titleView.scene, this.titleView.camera);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), BLOOM.strength, BLOOM.radius, BLOOM.threshold);
    this.sanitize = new ShaderPass(SanitizeShader);
    this.grade = new ShaderPass(GradeShader);
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.sanitize);
    this.composer.addPass(this.bloom);
    this.composer.addPass(this.grade);
    this.composer.addPass(new OutputPass());
    this.applyLowFx();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('keydown', (e) => this.onKey(e, true));
    window.addEventListener('keyup', (e) => this.onKey(e, false));
    window.addEventListener('pointerdown', () => this.sfx.unlock());
    window.addEventListener('blur', () => {
      if (this.screen?.kind === 'game') this.screen.session.keyboard.releaseAll();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.screen?.kind === 'game') this.screen.session.keyboard.releaseAll();
    });
    window.addEventListener('pagehide', () => {
      if (this.screen?.kind === 'game') this.screen.session.net?.leave();
    });
    window.addEventListener('hashchange', () => {
      const code = roomFromHash(location.hash);
      const k = this.screen?.kind;
      if (code && (k === 'title' || k === 'end' || (this.screen?.kind === 'lobby' && this.screen.lobby.state.kind !== 'countdown'))) this.showLobby(code);
    });
    const canvas = this.renderer.domElement;
    window.addEventListener('pointermove', (e) => this.onPointer(e));
    canvas.addEventListener('pointerdown', (e) => {
      this.onPointer(e);
      if (e.button !== 0 || this.screen?.kind !== 'game') return;
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      this.screen.session.setMouseFire(true);
    });
    const release = (e: PointerEvent): void => {
      if (e.button === 0 && this.screen?.kind === 'game') this.screen.session.setMouseFire(false);
    };
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    this.sfx.onChange = () => {
      if (this.screen?.kind === 'game') this.screen.session.ui.soundOn = this.sfx.enabled;
    };
    this.sfx.music.onChange = () => {
      if (this.screen?.kind === 'game') this.screen.session.hud.syncMusic();
      else if (this.screen?.kind === 'title') this.screen.menu.syncMusic();
    };
    if (!opts.manual) this.start();
  }

  /**
   * Starts the game behind the loading screen, one step at a time so its progress bar moves:
   * the ground, the unit models, the scenes, then a shader warm-up so the first battle doesn't stall.
   */
  static async boot(container: HTMLElement, loader: Loader): Promise<App> {
    await loader.step(0.12, 'Shaping the moon');
    const terrain = buildTerrain(buildMap());
    await loader.step(0.3, 'Building the fleet');
    const geos = unitGeometries();
    await loader.step(0.42, 'Raising the bases');
    const app = new App(container, { manual: true, assets: { terrain, geos } });
    await app.warmUp((f, label) => loader.step(0.5 + f * 0.48, label));
    app.start();
    await loader.step(1, 'Ready');
    return app;
  }

  /** Shows the title (or joins the room in the link) and starts the animation loop. */
  start(): void {
    const code = roomFromHash(location.hash);
    if (code) this.showLobby(code);
    else this.showTitle();
    this.renderer.setAnimationLoop((t) => this.tick(t));
    startPump(() => this.pump());
  }

  /**
   * Compiles the shaders the first battle needs before anyone plays it: renders a hidden
   * scratch skirmish (every unit type on both sides firing, an explosion, the buildings),
   * then the title scene. A real match resets the game view when it starts.
   */
  async warmUp(progress: (f: number, label: string) => Promise<void>): Promise<void> {
    await progress(0, 'Painting the unit cards');
    this.icons ??= renderUnitIcons(this.renderer, this.geos);
    await progress(0.15, 'Warming up the engines');
    const gv = this.gameView;
    const world = createWorld(1);
    const st = world.state;
    const c = st.crafts[0];
    const types: UnitType[] = ['drone', 'scout', 'crawler', 'flak'];
    types.forEach((type, k) => {
      for (const side of [0, 1] as const) {
        const x = c.x + (side ? 1.5 : -1.5) * TILE;
        const y = c.y + (k - 1.5) * 1.2 * TILE;
        st.units.push({ id: st.nextId++, side, type, x, y, hp: UNITS[type].hp, power: 1000, state: 'active', order: 'hold', homeX: x, homeY: y, wpX: x, wpY: y, cooldown: 0 });
      }
    });
    gv.reset(world);
    gv.attachTerrain();
    const idle: Command = { mx: 0, my: 0, toggleMode: false, fire: false, pickupDrop: false, buy: null, order: null };
    const interp = new Interp();
    for (let i = 0; i < 12; i++) {
      step(world, [{ ...idle, fire: true }, idle]);
      interp.snapshot(st);
      gv.frame(world, interp, 1, 1 / 20);
    }
    gv.explode(toW(c.x) + 2, 0.5, toW(c.y) + 1, 1.2, false);
    gv.frame(world, interp, 1, 1 / 60);
    // Compile everything (also what is off screen), then draw for real to catch the rest:
    // shadow, outline and post-processing variants. Not compileAsync: Chrome only reports
    // parallel compiles as finished after a GL flush, so with nothing drawing it can wait forever.
    this.renderer.compile(gv.scene, gv.camera);
    await progress(0.55, 'Warming up the engines');
    this.render(gv.scene, gv.camera);
    this.render(gv.scene, gv.camera);
    await progress(0.8, 'Fuelling the jet');
    this.titleView.attachTerrain();
    this.titleView.frame(0);
    this.renderer.compile(this.titleView.scene, this.titleView.camera);
    this.render(this.titleView.scene, this.titleView.camera);
    await progress(1, 'Ready');
  }

  /** Keeps an online match ticking while the tab is hidden (no animation frames). */
  private pump(): void {
    const s = this.screen;
    if (s?.kind !== 'game' || !s.session.net) return;
    const now = performance.now();
    if (now - this.lastRaf < 200) return;
    const dt = Math.min(1, (now - this.lastSim) / 1000);
    this.lastSim = now;
    s.session.update(dt);
  }

  private onPointer(e: PointerEvent): void {
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
    if (this.screen?.kind !== 'game') return;
    const r = this.renderer.domElement.getBoundingClientRect();
    const p = this.screen.session.pointer;
    p.nx = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
    p.ny = -((e.clientY - r.top) / Math.max(1, r.height)) * 2 + 1;
    p.inside = e.target === this.renderer.domElement;
  }

  /** Place the in-game reticle at the cursor and turn the player's craft toward it while firing. */
  private updateAim(ses: GameSession): void {
    const p = ses.pointer;
    const show = p.inside && !ses.ui.paused;
    this.reticle.classList.toggle('hidden', !show);
    this.renderer.domElement.style.cursor = show ? 'none' : '';
    this.gameView.playerAimYaw = null;
    if (!show) return;
    this.reticle.style.transform = `translate(${this.mouse.x}px, ${this.mouse.y}px)`;
    const hit = this.gameView.aimPoint(p.nx, p.ny, ses.world);
    this.reticle.classList.toggle('hot', !!hit?.onCraft);
    this.reticle.classList.toggle('firing', ses.keyboard.mouseFire);
    const c = ses.world.state.crafts[ses.me];
    if (hit && ses.keyboard.mouseFire && c.respawn === 0 && c.carrying === null) {
      const ax = hit.x - c.x / TILE;
      const az = hit.z - c.y / TILE;
      if (Math.abs(ax) + Math.abs(az) > 0.05) this.gameView.playerAimYaw = Math.atan2(-az, ax);
    }
  }

  private resize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pr = Math.min(2, window.devicePixelRatio || 1);
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h);
    // Multisampling the HDR target is the costliest part of the effects at Retina
    // size (about 6.3 ms vs 2.8 ms at 2560x1266 on an Apple GPU), and at 2x
    // density the edges are already smooth, so only use it on 1x screens.
    const samples = pr >= 1.5 ? 0 : 4;
    for (const t of [this.composer.renderTarget1, this.composer.renderTarget2]) {
      if (t.samples === samples) continue;
      t.samples = samples;
      t.dispose();
    }
    this.composer.setPixelRatio(pr);
    this.composer.setSize(w, h);
    // Pixel-layer blocks are 2 CSS px on every screen, so the art looks the same at 1x and 2x.
    this.renderPass.factor = Math.max(1, Math.round(2 * pr));
    // Bloom is a soft halo, so it doesn't need Retina resolution: run it at CSS
    // pixel size (its blur chain starts at half that). The scene stays full-res.
    this.bloom.setSize(w, h);
    this.gameView.resize(w, h);
    this.titleView.resize(w, h);
  }

  private applyLowFx(): void {
    FX_BOOST.value = this.lowFx ? 1 : BLOOM.boost;
    this.bloom.enabled = !this.lowFx;
    this.sanitize.enabled = !this.lowFx;
    this.grade.enabled = !this.lowFx;
    this.gameView.setLowEffects(this.lowFx);
  }

  toggleLowFx(): void {
    this.lowFx = !this.lowFx;
    try {
      localStorage.setItem(LOW_FX_KEY, this.lowFx ? '1' : '0');
    } catch {
      // Ignore storage errors.
    }
    this.applyLowFx();
    if (this.screen?.kind === 'game') this.screen.session.toast(this.lowFx ? 'Low effects on (F)' : 'Full effects on (F)');
  }

  /** Engine sound picker (V): next variant, named in a toast; off the game screen, play a short rev. */
  private cycleEngine(): void {
    const v = this.sfx.cycleEngine();
    const msg = `Engine ${v.id.toUpperCase()}: ${v.name} (V)`;
    const s = this.screen;
    if (s?.kind === 'game') {
      s.session.toast(msg);
      return;
    }
    if (s?.kind === 'title') s.menu.flash(msg);
    this.sfx.engineDemo();
  }

  /** Render a scene: pixel layer always; bloom unless low effects is on. */
  render(scene: THREE.Scene, camera: THREE.Camera): void {
    this.renderPass.scene = scene;
    this.renderPass.camera = camera;
    this.composer.render();
  }

  private clearScreen(): void {
    const s = this.screen;
    if (!s) return;
    if (s.kind === 'game') {
      s.session.net?.leave();
      s.overlay?.destroy();
      s.session.hud.destroy();
      this.sfx.engine('off', 0, false);
      this.reticle.classList.add('hidden');
      this.renderer.domElement.style.cursor = '';
      this.gameView.playerAimYaw = null;
    } else if (s.kind === 'lobby') {
      s.lobby.reset();
      s.menu.destroy();
    } else s.menu.destroy();
    this.screen = null;
  }

  /** The online lobby; with a code, joins that room straight away. */
  showLobby(joinCode?: string): void {
    this.clearScreen();
    this.help = false;
    this.titleView.mood = 'title';
    this.titleView.attachTerrain();
    this.sfx.music.play('title');
    const menu = new LobbyMenu(this.ui, {
      create: () => lobby.create(),
      join: (text) => {
        const code = normaliseRoomCode(text);
        if (code) lobby.join(code);
        else menu.badCode();
      },
      back: () => {
        lobby.reset();
        menu.show(lobby.state);
      },
      title: () => this.leaveLobby(),
    });
    const lobby = new OnlineLobby(
      (st) => menu.show(st),
      (net) => this.startOnline(net),
      peerConnector,
    );
    this.screen = { kind: 'lobby', menu, lobby };
    if (joinCode) lobby.join(joinCode);
    else menu.show(lobby.state);
  }

  private leaveLobby(): void {
    this.clearHash();
    this.showTitle();
  }

  /** Drops a #room= link from the address bar, so a reload doesn't rejoin an old room. */
  private clearHash(): void {
    if (!location.hash) return;
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch {
      // Ignore: some sandboxes block history changes.
    }
  }

  /** Starts an online match on a connected lockstep link. Red (the guest) gets the turned view. */
  startOnline(net: Lockstep): GameSession {
    this.clearHash();
    const session = this.startGame(this.difficulty, { net, flip: net.side === 1 });
    const overlay = new NetOverlay(this.ui, {
      claim: () => {
        net.leave();
        this.showEnd(session.endData(true, 'You claimed the win: your opponent stopped responding.'));
      },
      download: () => downloadLog(net),
      title: () => this.showTitle(),
    });
    if (this.screen?.kind === 'game') this.screen.overlay = overlay;
    this.lastSim = performance.now();
    return session;
  }

  showTitle(): void {
    this.clearScreen();
    this.help = false;
    this.titleView.mood = 'title';
    this.titleView.attachTerrain();
    this.sfx.music.play('title');
    const menu = new TitleMenu(
      this.ui,
      {
        start: () => this.startGame(this.difficulty),
        online: () => this.showLobby(),
        toggleDifficulty: () => this.toggleDifficulty(),
        toggleHelp: () => this.toggleHelp(),
      },
      this.sfx.music,
    );
    menu.setDifficulty(this.difficulty);
    this.screen = { kind: 'title', menu };
  }

  private toggleDifficulty(): void {
    this.difficulty = this.difficulty === 'easy' ? 'normal' : 'easy';
    if (this.screen?.kind === 'title') this.screen.menu.setDifficulty(this.difficulty);
  }

  toggleHelp(): void {
    this.help = !this.help;
    if (this.screen?.kind === 'title') this.screen.menu.setHelp(this.help);
  }

  startGame(difficulty: Difficulty, opts: SessionOpts = {}): GameSession {
    this.clearScreen();
    this.difficulty = difficulty;
    if (!this.icons) this.icons = renderUnitIcons(this.renderer, this.geos);
    this.gameView.attachTerrain();
    this.sfx.music.play('match');
    const hud = new Hud(this.ui, this.terrain.field.map, this.icons, this.sfx.music);
    const session = new GameSession(difficulty, this.gameView, hud, this.sfx, opts);
    this.screen = { kind: 'game', session, overlay: null };
    return session;
  }

  showEnd(data: EndData): void {
    this.clearScreen();
    this.titleView.mood = data.won ? 'won' : 'lost';
    this.titleView.attachTerrain();
    this.sfx.music.jingle(data.won);
    const menu = new EndMenu(
      this.ui,
      data,
      () => this.startGame(data.difficulty),
      () => this.showTitle(),
    );
    this.screen = { kind: 'end', menu, data };
  }

  private onKey(e: KeyboardEvent, down: boolean): void {
    const code = e.code;
    if (down) this.sfx.unlock();
    if (code === 'Space' || code.startsWith('Arrow')) e.preventDefault();
    const s = this.screen;
    if (!s) return;
    if (down && code === 'KeyM' && !e.repeat) {
      this.sfx.toggle();
      return;
    }
    if (down && code === 'KeyN' && !e.repeat) {
      this.sfx.music.toggleMute();
      return;
    }
    if (down && code === 'KeyF' && !e.repeat) {
      this.toggleLowFx();
      return;
    }
    if (down && code === 'KeyV' && !e.repeat) {
      this.cycleEngine();
      return;
    }
    if (down && (code === 'Minus' || code === 'NumpadSubtract' || code === 'Equal' || code === 'NumpadAdd')) {
      const up = code === 'Equal' || code === 'NumpadAdd';
      this.sfx.music.setVolume(this.sfx.music.volume + (up ? 0.1 : -0.1));
      return;
    }
    if (s.kind === 'game') {
      if (!down) {
        s.session.keyUp(code);
        return;
      }
      if (s.session.keyDown(code, e.repeat) === 'quit') this.showTitle();
      return;
    }
    if (!down || e.repeat) return;
    if (s.kind === 'lobby') {
      const st = s.lobby.state.kind;
      if (code === 'Escape') {
        if (st === 'menu' || st === 'error') this.leaveLobby();
        else if (st !== 'countdown') {
          s.lobby.reset();
          s.menu.show(s.lobby.state);
        }
      } else if (code === 'Enter' || code === 'NumpadEnter') {
        if (st === 'menu') s.lobby.create();
        else if (st === 'error') {
          s.lobby.reset();
          s.menu.show(s.lobby.state);
        }
      }
      return;
    }
    if (s.kind === 'title') {
      if (code === 'Enter' || code === 'NumpadEnter') this.startGame(this.difficulty);
      else if (code === 'KeyO') this.showLobby();
      else if (code === 'KeyD') this.toggleDifficulty();
      else if (code === 'KeyH') this.toggleHelp();
      else if (code === 'Escape' && this.help) this.toggleHelp();
    } else if (s.kind === 'end') {
      if (code === 'Enter' || code === 'NumpadEnter') this.startGame(s.data.difficulty);
      else if (code === 'KeyT') this.showTitle();
    }
  }

  private tick(t: number): void {
    const dt = this.last ? Math.min(0.1, (t - this.last) / 1000) : 1 / 60;
    this.last = t;
    this.lastRaf = performance.now();
    this.frame(dt);
  }

  /** Online match: show waiting / out-of-sync / error notices, or end the match. Returns true if it ended. */
  private checkNet(s: Extract<Screen, { kind: 'game' }>): boolean {
    const ses = s.session;
    const net = ses.net;
    if (!net) return false;
    if (net.status === 'left') {
      this.showEnd(ses.endData(true, 'Your opponent left the match.'));
      return true;
    }
    if (net.status === 'desync') s.overlay?.show('desync');
    else if (net.status === 'error') s.overlay?.show('error', 0, false, net.error);
    else if (net.running && (net.waitingMs > 500 || (net.connectionLost && net.waitingMs > 0))) s.overlay?.show('wait', net.waitingMs / 1000, net.connectionLost);
    else s.overlay?.show('');
    return false;
  }

  frame(dt: number): void {
    const s = this.screen;
    if (!s) return;
    if (s.kind === 'game') {
      const ses = s.session;
      if (ses.net) {
        // Online, sim time comes from the clock (a hidden tab's pump may have run meanwhile).
        const now = performance.now();
        ses.update(Math.min(0.25, Math.max(0, (now - this.lastSim) / 1000)));
        this.lastSim = now;
        if (this.checkNet(s)) {
          this.frame(0);
          return;
        }
      } else ses.update(dt);
      if (ses.ended) {
        this.showEnd(ses.ended);
        this.frame(0);
        return;
      }
      this.updateAim(ses);
      // Online the match runs on behind the menu, so effects keep animating too.
      this.gameView.frame(ses.world, ses.interp, ses.alpha, ses.ui.paused && !ses.net ? 0 : dt);
      this.gameView.viewQuad(ses.ui.view);
      ses.hud.update(ses.world, ses.ui);
      this.setHurt(this.gameView.hurt);
      this.render(this.gameView.scene, this.gameView.camera);
    } else {
      this.setHurt(0);
      this.titleView.frame(dt);
      this.render(this.titleView.scene, this.titleView.camera);
    }
  }

  /** Red vignette pulse when the player's craft is hit. */
  // (setHurt below)

  private setHurt(level: number): void {
    const v = level < 0.01 ? '0' : (level * 0.85).toFixed(2);
    if (v === this.hurtShown) return;
    this.hurtShown = v;
    this.hurtEl.style.opacity = v;
  }
}

/** Saves the match's inputs and hashes as a JSON file (for out-of-sync bug reports). */
function downloadLog(net: Lockstep): void {
  const log = net.exportLog();
  const blob = new Blob([JSON.stringify(log)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `orehawk-match-${log.side === 0 ? 'blue' : 'red'}-tick${log.tick}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
