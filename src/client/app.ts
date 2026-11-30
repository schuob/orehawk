import * as THREE from 'three';
import type { Difficulty } from '../sim/ai';
import { buildMap } from '../sim/map';
import { Sfx } from './audio/sfx';
import { GameSession, type SessionOpts } from './game/session';
import { Hud } from './hud/hud';
import { EndMenu, type EndData, TitleMenu } from './hud/menus';
import { CSS } from './hud/styles';
import { GameView } from './render/game-view';
import { renderUnitIcons } from './render/icons';
import { type UnitGeos, unitGeometries } from './render/models';
import { type TerrainBuild, buildTerrain } from './render/terrain';
import { TitleView } from './render/title-view';
import type { UnitType } from '../sim/config';

type Screen = { kind: 'title'; menu: TitleMenu } | { kind: 'game'; session: GameSession } | { kind: 'end'; menu: EndMenu; data: EndData };

export interface AppOpts {
  manual?: boolean;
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

    const map = buildMap();
    this.terrain = buildTerrain(map);
    this.geos = unitGeometries();
    this.gameView = new GameView(this.terrain, this.geos);
    this.titleView = new TitleView(this.terrain, this.geos);
    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('keydown', (e) => this.onKey(e, true));
    window.addEventListener('keyup', (e) => this.onKey(e, false));
    window.addEventListener('pointerdown', () => this.sfx.unlock());
    window.addEventListener('blur', () => {
      if (this.screen?.kind === 'game') this.screen.session.keyboard.releaseAll();
    });
    this.sfx.onChange = () => {
      if (this.screen?.kind === 'game') this.screen.session.ui.soundOn = this.sfx.enabled;
    };
    if (!opts.manual) {
      this.showTitle();
      this.renderer.setAnimationLoop((t) => this.tick(t));
    }
  }

  private resize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h);
    this.gameView.resize(w, h);
    this.titleView.resize(w, h);
  }

  private clearScreen(): void {
    const s = this.screen;
    if (!s) return;
    if (s.kind === 'game') {
      s.session.hud.destroy();
      this.sfx.engine('off', 0, false);
    } else s.menu.destroy();
    this.screen = null;
  }

  showTitle(): void {
    this.clearScreen();
    this.help = false;
    this.titleView.mood = 'title';
    this.titleView.attachTerrain();
    const menu = new TitleMenu(this.ui, {
      start: () => this.startGame(this.difficulty),
      toggleDifficulty: () => this.toggleDifficulty(),
      toggleHelp: () => this.toggleHelp(),
    });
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
    const hud = new Hud(this.ui, this.terrain.field.map, this.icons);
    const session = new GameSession(difficulty, this.gameView, hud, this.sfx, opts);
    this.screen = { kind: 'game', session };
    return session;
  }

  showEnd(data: EndData): void {
    this.clearScreen();
    this.titleView.mood = data.won ? 'won' : 'lost';
    this.titleView.attachTerrain();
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
    if (s.kind === 'game') {
      if (!down) {
        s.session.keyUp(code);
        return;
      }
      if (s.session.keyDown(code, e.repeat) === 'quit') this.showTitle();
      return;
    }
    if (!down || e.repeat) return;
    if (s.kind === 'title') {
      if (code === 'Enter' || code === 'NumpadEnter') this.startGame(this.difficulty);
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
    this.frame(dt);
  }

  frame(dt: number): void {
    const s = this.screen;
    if (!s) return;
    if (s.kind === 'game') {
      const ses = s.session;
      ses.update(dt);
      if (ses.ended) {
        this.showEnd(ses.ended);
        this.frame(0);
        return;
      }
      this.gameView.frame(ses.world, ses.interp, ses.alpha, ses.ui.paused ? 0 : dt);
      this.gameView.viewQuad(ses.ui.view);
      ses.hud.update(ses.world, ses.ui);
      this.renderer.render(this.gameView.scene, this.gameView.camera);
    } else {
      this.titleView.frame(dt);
      this.renderer.render(this.titleView.scene, this.titleView.camera);
    }
  }
}
