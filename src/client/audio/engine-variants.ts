/**
 * The jet engine sounds Steven can pick between by ear (V cycles them; ?engine=a|b|c in the URL).
 * Once one is chosen, delete the other two files, this registry, and the V key in app.ts.
 */
import { FighterEngine, fighterTargets } from './engine-fighter';
import { HoverEngine, hoverTargets } from './engine-hover';
import type { EngineSound, TargetsFn } from './engine-kit';
import { SpoolEngine, spoolTargets } from './engine-spool';

export type EngineId = 'a' | 'b' | 'c';

export interface EngineVariant {
  id: EngineId;
  name: string;
  targets: TargetsFn;
  create(ctx: BaseAudioContext, dest: AudioNode): EngineSound;
}

export const ENGINE_VARIANTS: readonly EngineVariant[] = [
  { id: 'a', name: 'Fighter jet', targets: fighterTargets, create: (c, d) => new FighterEngine(c, d) },
  { id: 'b', name: 'Sci-fi hover', targets: hoverTargets, create: (c, d) => new HoverEngine(c, d) },
  { id: 'c', name: 'Turbine spool', targets: spoolTargets, create: (c, d) => new SpoolEngine(c, d) },
];

export const DEFAULT_ENGINE: EngineId = 'a';
const STORE = 'orehawk.engine';

export function engineVariant(id: EngineId): EngineVariant {
  return ENGINE_VARIANTS.find((v) => v.id === id) ?? (ENGINE_VARIANTS[0] as EngineVariant);
}

function asId(v: unknown): EngineId | null {
  const s = typeof v === 'string' ? v.trim().toLowerCase() : '';
  return s === 'a' || s === 'b' || s === 'c' ? s : null;
}

/** Start-up choice: the ?engine= URL flag, else the last one picked with V, else A. */
export function initialEngine(): EngineId {
  try {
    const url = typeof location === 'undefined' ? null : asId(new URLSearchParams(location.search).get('engine'));
    if (url) return url;
    const saved = typeof localStorage === 'undefined' ? null : asId(localStorage.getItem(STORE));
    if (saved) return saved;
  } catch {
    // No URL or storage: use the default.
  }
  return DEFAULT_ENGINE;
}

export function nextEngine(id: EngineId): EngineId {
  const i = ENGINE_VARIANTS.findIndex((v) => v.id === id);
  return (ENGINE_VARIANTS[(i + 1) % ENGINE_VARIANTS.length] as EngineVariant).id;
}

export function saveEngine(id: EngineId): void {
  try {
    localStorage.setItem(STORE, id);
  } catch {
    // Storage unavailable: the choice lasts for this page only.
  }
}

/** A short rev for auditioning on the title screen: parked, lift off, full thrust, ease off, land. */
export function demoFlight(t: number): ['fly' | 'walker', number] {
  if (t < 0.4) return ['walker', 0];
  if (t < 0.7) return ['fly', 0];
  if (t < 1.9) return ['fly', (t - 0.7) / 1.2];
  if (t < 2.6) return ['fly', 1];
  if (t < 3.1) return ['fly', 1 - (t - 2.6) / 0.5];
  return ['walker', 0];
}

export const DEMO_SECONDS = 3.8;
