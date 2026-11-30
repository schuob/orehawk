import { CRAFT, HQ_HP, ORDERS, ORDER_TYPES, TICK_RATE, TILE, UNITS, UNIT_TYPES, type UnitType, ordersFor } from '../../sim/config';
import { type GameMap, Terrain } from '../../sim/map';
import { pickupTarget, repairPaused, rigCount, type World } from '../../sim/sim';
import type { Side } from '../../sim/types';
import type { Music } from '../audio/music';
import { bindVolume, volumeHtml } from './menus';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', parent?: HTMLElement, html?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  parent?.appendChild(e);
  return e;
}

const MM_W = 200;
const MM_H = 150;

export interface HudState {
  buyOpen: boolean;
  paused: boolean;
  soundOn: boolean;
  musicOn: boolean;
  toast: string;
  toastOn: boolean;
  view: Float32Array;
}

export class Hud {
  readonly root: HTMLDivElement;
  private ore: HTMLSpanElement;
  private cells: HTMLElement[] = [];
  private hull: HTMLElement;
  private rigsLbl: HTMLElement;
  private hexes: HTMLElement[] = [];
  private status: HTMLElement;
  private rivalRigs: HTMLElement;
  private hqFill: HTMLDivElement;
  private sound: HTMLDivElement;
  private toast: HTMLDivElement;
  private buy: HTMLDivElement;
  private buyHead: HTMLDivElement;
  private cardsBox: HTMLDivElement;
  private cards: { root: HTMLDivElement; cost: HTMLElement }[] = [];
  private buyInfo: HTMLDivElement;
  private carry: HTMLDivElement;
  private carryTitle: HTMLDivElement;
  private chips: { root: HTMLDivElement; nm: HTMLElement; cost: HTMLElement }[] = [];
  private mm: HTMLCanvasElement;
  private mmCtx: CanvasRenderingContext2D | null;
  private mmBg: HTMLCanvasElement;
  private dot: HTMLCanvasElement;
  private pause: HTMLDivElement;
  private cache = new Map<string, string>();
  private syncVolume: () => void = () => {};
  /** The side this screen's player controls; shown in blue. */
  me: Side = 0;
  /** Minimap turned 180 degrees to match a turned camera. */
  flip = false;
  private pauseBox: HTMLDivElement;

  constructor(
    parent: HTMLElement,
    map: GameMap,
    icons: Record<UnitType, string>,
    private music: Music,
  ) {
    this.root = el('div', 'layer', parent);
    el('div', 'vignette', this.root);
    const tl = el('div', 'glass top-left', this.root);
    const ore = el('div', 'ore', tl);
    el('i', 'diamond', ore);
    this.ore = el('span', '', ore, '0');
    const g1 = el('div', 'grp', tl);
    el('div', 'lbl', g1, 'Power cells');
    const cells = el('div', 'cells', g1);
    for (let i = 0; i < 10; i++) this.cells.push(el('i', '', cells));
    const g2 = el('div', 'grp', tl);
    el('div', 'lbl', g2, 'Hull');
    this.hull = el('div', 'val', g2, '100%');
    const g3 = el('div', 'grp', tl);
    this.rigsLbl = el('div', 'lbl', g3, 'Rigs 0/6');
    const hexes = el('div', 'hexes', g3);
    for (let i = 0; i < 6; i++) this.hexes.push(el('i', '', hexes));
    const g4 = el('div', 'grp', tl);
    el('div', 'lbl', g4, 'Status');
    this.status = el('div', 'val', g4, 'Flying');
    this.status.style.minWidth = '96px';
    this.status.style.whiteSpace = 'nowrap';

    const tr = el('div', 'glass top-right', this.root);
    const row = el('div', 'row', tr);
    el('div', 'lbl', row, 'Rival HQ');
    this.rivalRigs = el('div', 'lbl', row, 'Rigs 0/6');
    const bar = el('div', 'hqbar', tr);
    this.hqFill = el('div', '', bar);
    this.sound = el('div', 'glass sound', this.root);

    this.toast = el('div', 'glass toast hidden', this.root);

    this.buy = el('div', 'glass buy', this.root);
    this.buyHead = el('div', 'lbl head', this.buy);
    this.cardsBox = el('div', 'cards', this.buy);
    UNIT_TYPES.forEach((t, i) => {
      const c = el('div', 'card', this.cardsBox);
      const pic = el('div', 'pic', c);
      const img = el('img', '', pic);
      img.src = icons[t];
      img.alt = '';
      el('div', 'nm', c, i + 1 + '&nbsp;&nbsp;' + UNITS[t].name);
      const cost = el('div', 'cost', c, '<i class="diamond sm"></i>' + UNITS[t].cost.toLocaleString());
      this.cards.push({ root: c, cost });
    });
    this.buyInfo = el('div', 'info', this.buy);

    this.carry = el('div', 'glass carry hidden', this.root);
    this.carryTitle = el('div', 'title', this.carry);
    const chips = el('div', 'chips', this.carry);
    // One chip per order; each carried unit shows only the orders it can carry out,
    // numbered 1-4 in its own menu order.
    ORDER_TYPES.forEach((o) => {
      const c = el('div', 'chip', chips);
      const nm = el('div', 'nm', c, ORDERS[o].name);
      const cost = el('div', 'cost', c, '<i class="diamond sm"></i>' + ORDERS[o].cost.toLocaleString());
      this.chips.push({ root: c, nm, cost });
    });

    const mmBox = el('div', 'glass minimap', this.root);
    this.mm = el('canvas', '', mmBox);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.mm.width = MM_W * dpr;
    this.mm.height = MM_H * dpr;
    this.mm.style.width = MM_W + 'px';
    this.mm.style.height = MM_H + 'px';
    this.mmCtx = this.mm.getContext('2d');
    this.mmCtx?.scale(dpr, dpr);
    this.mmBg = minimapBackground(map, dpr);
    this.dot = glowDot();

    this.pause = el('div', 'pause hidden', this.root);
    const pb = el('div', 'glass box', this.pause);
    this.pauseBox = pb;
    pb.innerHTML =
      '<b>PAUSED</b>Esc to resume &nbsp;·&nbsp; Q to quit to title<br>Left click (or J) fire, aim with mouse<br>M sound &nbsp;·&nbsp; N music &nbsp;·&nbsp; F low effects' + volumeHtml();
    this.syncVolume = bindVolume(pb, music);
  }

  /** Music mute or volume changed elsewhere (N, -/=). */
  syncMusic(): void {
    this.syncVolume();
  }

  /** Online: Esc opens a menu but the match keeps running. */
  setOnlineMenu(): void {
    this.pauseBox.innerHTML =
      '<b>MENU</b>The match keeps running. Esc to close &nbsp;·&nbsp; Q to leave the match<br>Left click (or J) fire, aim with mouse<br>M sound &nbsp;·&nbsp; N music &nbsp;·&nbsp; F low effects' + volumeHtml();
    this.syncVolume = bindVolume(this.pauseBox, this.music);
  }

  private set(key: string, value: string, apply: () => void): void {
    if (this.cache.get(key) === value) return;
    this.cache.set(key, value);
    apply();
  }

  private cls(e: HTMLElement, key: string, c: string): void {
    this.set(key, c, () => (e.className = c));
  }

  update(world: World, ui: HudState): void {
    const { state } = world;
    const side = this.me;
    const rival: Side = side === 0 ? 1 : 0;
    const me = state.crafts[side];
    const ore = state.ore[side];
    this.set('ore', String(ore), () => (this.ore.textContent = ore.toLocaleString()));
    const pp = Math.max(0, me.power) / CRAFT.maxPower;
    const bars = Math.ceil(pp * 10);
    this.cells.forEach((c, i) => this.cls(c, 'cell' + i, i < bars ? (pp < 0.25 ? 'low' : 'on') : ''));
    const hull = Math.max(0, Math.round((me.hp / CRAFT.hp) * 100));
    this.set('hull', String(hull), () => {
      this.hull.textContent = hull + '%';
      this.hull.style.color = hull < 30 ? 'var(--bad)' : '';
    });
    const mine = rigCount(state, side);
    const theirs = rigCount(state, rival);
    this.set('rigs', mine + '/' + theirs, () => {
      this.rigsLbl.textContent = 'Rigs ' + mine + '/6';
      this.rivalRigs.textContent = 'Rigs ' + theirs + '/6';
    });
    this.hexes.forEach((h, i) => this.cls(h, 'hex' + i, i < mine ? 'b' : i >= 6 - theirs ? 'r' : ''));
    const paused = repairPaused(state, me);
    const status = me.respawn > 0 ? 'Rebuilding ' + Math.ceil(me.respawn / TICK_RATE) + 's' : paused ? 'Repair paused' : me.mode === 'fly' ? (me.carrying !== null ? 'Hauling' : 'Flying') : 'Walker';
    this.set('status', status, () => {
      this.status.textContent = status;
      this.status.style.color = me.respawn > 0 ? 'var(--bad)' : paused ? 'var(--ore)' : '';
    });
    const hq = state.structures.find((s) => s.kind === 'hq' && s.side === rival);
    const hpPct = hq ? Math.max(0, hq.hp) / HQ_HP : 0;
    this.set('hq', hpPct.toFixed(3), () => (this.hqFill.style.width = (hpPct * 100).toFixed(1) + '%'));
    this.set('sound', String(ui.soundOn) + ui.musicOn, () => (this.sound.textContent = (ui.soundOn ? 'Sound on (M)' : 'Sound off (M)') + '  ·  ' + (ui.musicOn ? 'Music on (N)' : 'Music off (N)')));
    this.set('toast', ui.toastOn ? ui.toast : '', () => {
      this.toast.textContent = ui.toast;
      this.toast.classList.toggle('hidden', !ui.toastOn);
    });

    const queued = state.jobs.filter((j) => j.side === side);
    const waiting = state.units.filter((u) => u.side === side && u.state === 'waiting').length;
    const info: string[] = [];
    if (queued.length) info.push('Building: ' + queued.map((j) => UNITS[j.type].name + ' ' + Math.ceil(j.ticksLeft / TICK_RATE) + 's').join(', '));
    const pick = pickupTarget(state, me);
    if (pick) info.push('<b>E</b>  pick up ' + UNITS[pick.type].name);
    else if (waiting) info.push('Ready to pick up: ' + waiting + ' (fly over, E)');
    const carried = me.carrying === null ? undefined : state.units.find((u) => u.id === me.carrying);
    const showCards = ui.buyOpen && !carried;
    this.set('buyHead', showCards ? 'open' : carried ? 'carry' : 'closed', () => {
      this.buyHead.textContent = showCards ? 'Buy units  ·  press 1-4  ·  B to close' : carried ? 'B  Buy units (drop the unit first)' : 'B  Buy units';
      this.buyHead.className = showCards ? 'lbl head' : 'head';
      this.cardsBox.classList.toggle('hidden', !showCards);
    });
    if (showCards) UNIT_TYPES.forEach((t, i) => this.cls(this.cards[i]!.root, 'card' + i, ore >= UNITS[t].cost ? 'card' : 'card poor'));
    const infoStr = info.join('<br>');
    this.set('buyInfo', infoStr, () => {
      this.buyInfo.innerHTML = infoStr;
      this.buyInfo.classList.toggle('hidden', !infoStr);
    });

    this.set('carry', carried ? carried.type + (carried.order ?? '') : '', () => {
      this.carry.classList.toggle('hidden', !carried);
      if (!carried) return;
      const menu = ordersFor(carried.type);
      ORDER_TYPES.forEach((o, i) => {
        const chip = this.chips[i]!;
        const k = menu.indexOf(o);
        chip.root.style.display = k < 0 ? 'none' : '';
        chip.root.style.order = String(k);
        if (k >= 0) chip.nm.innerHTML = k + 1 + '&nbsp;&nbsp;' + ORDERS[o].name;
      });
      this.carryTitle.textContent = 'Carrying ' + UNITS[carried.type].name + (carried.order ? '  ·  order: ' + ORDERS[carried.order].name + '  ·  E to drop' : '  ·  pick an order (1-4), then E to drop');
    });
    if (carried) {
      ORDER_TYPES.forEach((o, i) => this.cls(this.chips[i]!.root, 'chip' + i, 'chip' + (carried.order === o ? ' sel' : '') + (ore < ORDERS[o].cost ? ' poor' : '')));
    }
    const wide = window.innerWidth > 1180;
    this.set('carryPos', String(wide) + showCards, () => {
      this.carry.style.bottom = wide ? '16px' : 16 + this.buy.offsetHeight + 12 + 'px';
    });
    this.set('pause', String(ui.paused), () => {
      this.pause.classList.toggle('hidden', !ui.paused);
      if (ui.paused) this.syncVolume();
    });
    this.drawMinimap(world, ui);
  }

  private drawMinimap(world: World, ui: HudState): void {
    const g = this.mmCtx;
    if (!g) return;
    const { state, map } = world;
    const s = MM_W / (map.w * TILE);
    const me = this.me;
    g.clearRect(0, 0, MM_W, MM_H);
    g.save();
    if (this.flip) {
      g.translate(MM_W, MM_H);
      g.rotate(Math.PI);
    }
    g.drawImage(this.mmBg, 0, 0, MM_W, MM_H);
    for (const u of state.units) {
      if (u.state !== 'active') continue;
      g.fillStyle = u.side === me ? '#3d8bff' : '#ff3b30';
      g.fillRect(u.x * s - 1.5, u.y * s - 1.5, 3, 3);
    }
    for (const st of state.structures) {
      const x = st.x * s;
      const y = st.y * s;
      const r = st.kind === 'hq' ? 6 : 4.5;
      const col = st.side === me ? '#3d8bff' : st.side !== null ? '#ff3b30' : '#c8c4cf';
      g.globalCompositeOperation = 'lighter';
      g.globalAlpha = 0.55;
      g.drawImage(this.dot, x - r * 3, y - r * 3, r * 6, r * 6);
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
      g.fillStyle = 'rgba(11,11,18,0.7)';
      g.beginPath();
      g.arc(x, y, r + 1.5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = col;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    for (const c of state.crafts) {
      if (c.respawn > 0) continue;
      const x = c.x * s;
      const y = c.y * s;
      g.globalCompositeOperation = 'lighter';
      g.drawImage(this.dot, x - 9, y - 9, 18, 18);
      g.globalCompositeOperation = 'source-over';
      g.fillStyle = c.side === me ? '#ffffff' : '#ffb0a8';
      g.beginPath();
      g.arc(x, y, c.side === me ? 3.2 : 2.4, 0, Math.PI * 2);
      g.fill();
    }
    const k = MM_W / map.w;
    const v = ui.view;
    g.save();
    g.beginPath();
    g.rect(0, 0, MM_W, MM_H);
    g.clip();
    g.strokeStyle = 'rgba(255,255,255,0.75)';
    g.lineWidth = 1.5;
    g.beginPath();
    for (let i = 0; i < 4; i++) g.lineTo((v[i * 2] ?? 0) * k, (v[i * 2 + 1] ?? 0) * k);
    g.closePath();
    g.stroke();
    g.restore();
    g.restore();
  }

  destroy(): void {
    this.root.remove();
  }
}

function glowDot(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  if (g) {
    const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, 'rgba(255,255,255,0.9)');
    gr.addColorStop(0.4, 'rgba(255,255,255,0.3)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 32, 32);
  }
  return c;
}

function minimapBackground(map: GameMap, dpr: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = MM_W * dpr;
  c.height = MM_H * dpr;
  const g = c.getContext('2d');
  if (!g) return c;
  g.scale(dpr, dpr);
  g.fillStyle = '#2f2e38';
  g.fillRect(0, 0, MM_W, MM_H);
  const tw = MM_W / map.w;
  const th = MM_H / map.h;
  for (let y = 0; y < map.h; y++) {
    for (let x = 0; x < map.w; x++) {
      const t = map.tiles[y * map.w + x];
      g.fillStyle = t === Terrain.Ridge ? '#6a6676' : t === Terrain.Crater ? '#1c1b22' : t === Terrain.Lava ? '#ff5a1f' : (x * 7 + y * 13) % 5 === 0 ? '#36353f' : '#33323c';
      if (t === Terrain.Lava) {
        g.shadowColor = '#ff5a1f';
        g.shadowBlur = 6;
      }
      g.fillRect(x * tw, y * th, tw + 0.5, th + 0.5);
      g.shadowBlur = 0;
    }
  }
  return c;
}
