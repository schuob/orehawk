import type { Difficulty } from '../../sim/ai';
import type { Music } from '../audio/music';

const ABOUT =
  'You pilot a hover-lifter for a mining company on a frontier moon. Buy units, carry them out, give each an order, and drop them. ' +
  'Drone crews claim mining rigs (4 crews per rig), and rigs pay ore. Destroy the rival HQ to win. Watch your power: it drains while flying. ' +
  'Hover over your HQ or a rig to recharge and repair.';

export const KEYS: [string, string][] = [
  ['WASD / arrows', 'fly'],
  ['Space', 'land on legs / lift off'],
  ['Left click (or J)', 'fire, aim with mouse'],
  ['E', 'pick up / drop'],
  ['B', 'buy menu, then 1-4'],
  ['1-4 while carrying', 'choose order'],
  ['Esc', 'pause'],
  ['M', 'all sound on / off'],
  ['N', 'music on / off'],
  ['- / =', 'music volume'],
  ['F', 'low effects (faster)'],
  ['V', 'jet engine sound A / B / C'],
];

/** Shorter labels for the one-line controls strip on the title screen. */
const STRIP: [string, string][] = [
  ['WASD / arrows', 'fly'],
  ['Space', 'land / lift off'],
  ['Click / J', 'fire at cursor'],
  ['E', 'pick up / drop'],
  ['B', 'buy, then 1-4'],
  ['1-4 carrying', 'order'],
  ['Esc', 'pause'],
  ['M / N', 'sound / music'],
  ['F', 'low effects'],
];

export const CREDITS = 'Music and sound effects: original, generated in code for Orehawk.';

/** Small hawk-chevron mark shown above the title. */
const MARK = `<svg class="mark" viewBox="0 0 140 48" aria-hidden="true"><defs><linearGradient id="hawkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3cf"/><stop offset="0.5" stop-color="#ffcf5a"/><stop offset="1" stop-color="#e0801e"/></linearGradient></defs><path d="M2 4 L58 31 L70 17 L82 31 L138 4 L85 45 L70 31 L55 45 Z" fill="url(#hawkg)"/></svg>`;

/** Music volume slider markup; wire it up with bindVolume. */
export function volumeHtml(): string {
  return '<label class="vol"><span>Music</span><input type="range" min="0" max="100" step="5"><em></em></label>';
}

/** Connects a volume slider inside root to the music. Returns a function that refreshes it. */
export function bindVolume(root: HTMLElement, music: Music): () => void {
  const input = root.querySelector('.vol input') as HTMLInputElement | null;
  const label = root.querySelector('.vol em') as HTMLElement | null;
  const sync = (): void => {
    const pct = Math.round(music.volume * 100);
    if (input) input.value = String(pct);
    if (label) label.textContent = music.enabled ? pct + '%' : 'muted (N)';
  };
  if (input) {
    input.addEventListener('input', () => music.setVolume(Number(input.value) / 100));
    input.addEventListener('click', (e) => e.stopPropagation());
    input.addEventListener('keydown', (e) => e.preventDefault());
  }
  sync();
  return sync;
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

export interface TitleActions {
  start(): void;
  online(): void;
  toggleDifficulty(): void;
  toggleHelp(): void;
}

export class TitleMenu {
  readonly root: HTMLDivElement;
  private diffBtn: HTMLButtonElement;
  private help: HTMLDivElement;
  private syncVolume: () => void;
  private flashTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(parent: HTMLElement, actions: TitleActions, music: Music) {
    this.root = document.createElement('div');
    this.root.className = 'layer';
    this.root.innerHTML = `
      <div class="vignette"></div>
      <div class="menu">
        ${MARK}
        <div class="logo">OREHAWK</div>
        <div class="tagline">Strike fast. Claim the ore.</div>
        <div class="btns">
          <button class="btn primary" data-a="start">Play vs Computer &nbsp;(Enter)</button>
          <button class="btn" data-a="online">Play online &nbsp;(O)</button>
          <button class="btn" data-a="diff"></button>
          <button class="btn" data-a="help">How to play &nbsp;(H)</button>
        </div>
      </div>
      <div class="glass keys">${STRIP.map(([k, v]) => `<span><b>${esc(k)}</b>${esc(v)}</span>`).join('')}</div>
      <div class="help hidden"><div class="glass box">
        <h3>HOW TO PLAY</h3><p>${esc(ABOUT)}</p>
        <h3>CONTROLS</h3>
        <div class="grid">${KEYS.map(([k, v]) => `<div><span class="kbd">${esc(k)}</span>${esc(v)}</div>`).join('')}</div>
        ${volumeHtml()}
        <h3>CREDITS</h3><p class="credits">${esc(CREDITS)}</p>
        <div class="close">H or Esc to close</div>
      </div></div>`;
    parent.appendChild(this.root);
    const q = (a: string): HTMLButtonElement => this.root.querySelector(`[data-a="${a}"]`) as HTMLButtonElement;
    this.diffBtn = q('diff');
    q('start').onclick = () => actions.start();
    q('online').onclick = () => actions.online();
    this.diffBtn.onclick = () => actions.toggleDifficulty();
    q('help').onclick = () => actions.toggleHelp();
    this.help = this.root.querySelector('.help') as HTMLDivElement;
    this.help.onclick = (e) => {
      if (e.target === this.help) actions.toggleHelp();
    };
    this.syncVolume = bindVolume(this.help, music);
  }

  /** A short message above the controls strip (e.g. the engine sound picked with V). */
  flash(msg: string): void {
    let t = this.root.querySelector('.menu-toast') as HTMLDivElement | null;
    if (!t) {
      t = document.createElement('div');
      t.className = 'glass toast menu-toast';
      this.root.appendChild(t);
    }
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(this.flashTimer);
    this.flashTimer = setTimeout(() => t?.classList.add('hidden'), 2600);
  }

  /** Music mute or volume changed elsewhere (N, -/=). */
  syncMusic(): void {
    this.syncVolume();
  }

  setDifficulty(d: Difficulty): void {
    this.diffBtn.innerHTML = 'Difficulty: ' + (d === 'easy' ? 'Easy' : 'Normal') + ' &nbsp;(D)';
  }

  setHelp(on: boolean): void {
    this.help.classList.toggle('hidden', !on);
  }

  destroy(): void {
    clearTimeout(this.flashTimer);
    this.root.remove();
  }
}

export interface EndData {
  won: boolean;
  seconds: number;
  rigs: number;
  ore: number;
  difficulty: Difficulty;
  /** An online match (no "play again": you need a new room). */
  online?: boolean;
  /** Replaces the usual sub-heading, e.g. "Your opponent left". */
  note?: string;
}

export class EndMenu {
  readonly root: HTMLDivElement;

  constructor(parent: HTMLElement, data: EndData, again: () => void, title: () => void) {
    const mins = Math.floor(data.seconds / 60);
    const secs = String(data.seconds % 60).padStart(2, '0');
    const stats: [string, string, string][] = [
      ['Time', mins + ':' + secs, ''],
      ['Rigs held', data.rigs + '/6', ''],
      ['Ore earned', data.ore.toLocaleString(), 'color: var(--ore)'],
      data.online ? ['Mode', 'Online', ''] : ['Difficulty', data.difficulty === 'easy' ? 'Easy' : 'Normal', ''],
    ];
    const sub = data.note ?? (data.won ? 'Rival HQ destroyed' : 'Your HQ was destroyed');
    const againHtml = data.online ? '' : '<button class="btn primary" data-a="again">Play again &nbsp;(Enter)</button>';
    this.root = document.createElement('div');
    this.root.className = 'layer';
    this.root.innerHTML = `
      <div class="vignette"></div>
      <div class="menu">
        <div class="logo ${data.won ? '' : 'lost'}">${data.won ? 'VICTORY' : 'HQ LOST'}</div>
        <div class="sub">${esc(sub)}</div>
        <div class="glass stats">${stats.map(([k, v, st]) => `<div><div class="lbl">${k}</div><div class="v" style="${st}">${v}</div></div>`).join('')}</div>
        <div class="btns row">
          ${againHtml}
          <button class="btn${data.online ? ' primary' : ''}" data-a="title">Title &nbsp;(T)</button>
        </div>
      </div>`;
    parent.appendChild(this.root);
    const againBtn = this.root.querySelector('[data-a="again"]') as HTMLButtonElement | null;
    if (againBtn) againBtn.onclick = again;
    (this.root.querySelector('[data-a="title"]') as HTMLButtonElement).onclick = title;
  }

  destroy(): void {
    this.root.remove();
  }
}
