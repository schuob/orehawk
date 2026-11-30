import type { LobbyState } from '../net/online';

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
}

export interface LobbyActions {
  create(): void;
  join(code: string): void;
  /** Back to the online menu (cancels a room or a join). */
  back(): void;
  title(): void;
}

/** The "Play online" screens: menu, waiting for a friend, joining, countdown, errors. */
export class LobbyMenu {
  readonly root: HTMLDivElement;
  private body: HTMLDivElement;
  private copied = false;

  constructor(
    parent: HTMLElement,
    private actions: LobbyActions,
  ) {
    this.root = document.createElement('div');
    this.root.className = 'layer';
    this.root.innerHTML = `<div class="vignette"></div><div class="menu lobby"></div>`;
    this.body = this.root.querySelector('.lobby') as HTMLDivElement;
    parent.appendChild(this.root);
  }

  show(s: LobbyState): void {
    this.copied = false;
    const b = this.body;
    switch (s.kind) {
      case 'menu':
        b.innerHTML = `
          <div class="logo small">PLAY ONLINE</div>
          <div class="tagline">One of you creates a game and sends the link. The other opens it.</div>
          <div class="btns">
            <button class="btn primary" data-a="create">Create game &nbsp;(Enter)</button>
            <div class="joinrow"><input class="code" maxlength="8" placeholder="ORE-XXXX" spellcheck="false" autocomplete="off" aria-label="Room code"><button class="btn" data-a="join">Join</button></div>
            <button class="btn" data-a="title">Back &nbsp;(Esc)</button>
          </div>
          <div class="note">Direct connection between your two browsers. No account needed.</div>`;
        break;
      case 'creating':
        b.innerHTML = `
          <div class="logo small">PLAY ONLINE</div>
          <div class="tagline wait">Creating a game<span class="dots"></span></div>
          <div class="btns"><button class="btn" data-a="back">Cancel &nbsp;(Esc)</button></div>`;
        break;
      case 'hosting':
        b.innerHTML = `
          <div class="lbl">Your room</div>
          <div class="room">${esc(s.code)}</div>
          <div class="glass linkbox"><input class="link" readonly value="${esc(s.link)}" aria-label="Invite link"><button class="btn primary" data-a="copy">Copy link</button></div>
          <div class="tagline wait">Send the link to a friend. Waiting for them to join<span class="dots"></span></div>
          <div class="btns"><button class="btn" data-a="back">Cancel &nbsp;(Esc)</button></div>
          <div class="note">You play from the bottom-left base. Keep this tab open.</div>`;
        break;
      case 'joining':
        b.innerHTML = `
          <div class="lbl">Room</div>
          <div class="room">${esc(s.code)}</div>
          <div class="tagline wait">Joining<span class="dots"></span></div>
          <div class="btns"><button class="btn" data-a="back">Cancel &nbsp;(Esc)</button></div>`;
        break;
      case 'countdown':
        b.innerHTML = `
          <div class="tagline">Connected. Get ready!</div>
          <div class="count">${s.n}</div>
          <div class="note">Your team is blue on your screen. Esc opens the menu but doesn't pause online.</div>`;
        break;
      case 'error':
        b.innerHTML = `
          <div class="logo small lost">${esc(s.title.toUpperCase())}</div>
          <div class="glass errbox">${esc(s.message)}</div>
          <div class="btns row">
            <button class="btn primary" data-a="back">Online menu &nbsp;(Enter)</button>
            <button class="btn" data-a="title">Title &nbsp;(Esc)</button>
          </div>`;
        break;
    }
    const on = (a: string, f: () => void): void => {
      const el = b.querySelector(`[data-a="${a}"]`) as HTMLButtonElement | null;
      if (el) el.onclick = f;
    };
    on('create', () => this.actions.create());
    on('join', () => this.submitJoin());
    on('back', () => this.actions.back());
    on('title', () => this.actions.title());
    on('copy', () => this.copy());
    const input = this.codeInput();
    if (input) {
      input.addEventListener('keydown', (e) => {
        e.stopPropagation();
        if (e.key === 'Enter') this.submitJoin();
        else if (e.key === 'Escape') input.blur();
      });
    }
    const link = b.querySelector('.link') as HTMLInputElement | null;
    link?.addEventListener('focus', () => link.select());
  }

  private codeInput(): HTMLInputElement | null {
    return this.body.querySelector('.code') as HTMLInputElement | null;
  }

  private submitJoin(): void {
    const input = this.codeInput();
    if (!input) return;
    this.actions.join(input.value);
  }

  /** Marks the code box as invalid (bad code typed). */
  badCode(): void {
    const input = this.codeInput();
    if (!input) return;
    input.classList.add('bad');
    input.focus();
  }

  copy(): void {
    const link = this.body.querySelector('.link') as HTMLInputElement | null;
    const btn = this.body.querySelector('[data-a="copy"]') as HTMLButtonElement | null;
    if (!link || !btn) return;
    const done = (): void => {
      this.copied = true;
      btn.textContent = 'Copied!';
    };
    const fallback = (): void => {
      link.focus();
      link.select();
      try {
        if (document.execCommand('copy')) done();
        else btn.textContent = 'Press Ctrl/Cmd+C';
      } catch {
        btn.textContent = 'Press Ctrl/Cmd+C';
      }
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(link.value).then(done, fallback);
    else fallback();
  }

  get linkCopied(): boolean {
    return this.copied;
  }

  destroy(): void {
    this.root.remove();
  }
}

/** On-screen notices during an online match: waiting for the opponent, out of sync, errors. */
export class NetOverlay {
  readonly root: HTMLDivElement;
  private shown = '';

  constructor(
    parent: HTMLElement,
    private actions: { claim(): void; download(): void; title(): void },
  ) {
    this.root = document.createElement('div');
    this.root.className = 'netov hidden';
    parent.appendChild(this.root);
  }

  /** kind: '' hides; 'wait' with seconds waited; 'desync'; 'error' with a message. */
  show(kind: '' | 'wait' | 'desync' | 'error', seconds = 0, lost = false, message = ''): void {
    const key = kind + ':' + (kind === 'wait' ? Math.floor(seconds) + String(lost) : message);
    if (key === this.shown) return;
    this.shown = key;
    this.root.classList.toggle('hidden', kind === '');
    this.root.classList.toggle('block', kind === 'desync' || kind === 'error');
    if (kind === '') {
      this.root.innerHTML = '';
      return;
    }
    if (kind === 'wait') {
      const canClaim = seconds >= 60;
      this.root.innerHTML = `<div class="glass box">
        <b>${lost ? 'CONNECTION LOST' : 'WAITING FOR OPPONENT'}<span class="dots"></span></b>
        <div>${lost ? 'The link to the other player dropped.' : 'Their moves stopped arriving.'} ${Math.floor(seconds)}s</div>
        ${canClaim ? '<div class="btns row"><button class="btn primary" data-a="claim">Claim the win</button><button class="btn" data-a="title">Leave</button></div>' : `<div class="dim">You can claim the win after 60s.</div>`}
      </div>`;
    } else if (kind === 'desync') {
      this.root.innerHTML = `<div class="glass box">
        <b>OUT OF SYNC</b>
        <div>The two games stopped matching, so the match can't go on. Sorry! Downloading the match log helps fix the bug.</div>
        <div class="btns row"><button class="btn primary" data-a="download">Download match log</button><button class="btn" data-a="title">Title</button></div>
      </div>`;
    } else {
      this.root.innerHTML = `<div class="glass box">
        <b>CONNECTION PROBLEM</b>
        <div>${esc(message)}</div>
        <div class="btns row"><button class="btn primary" data-a="download">Download match log</button><button class="btn" data-a="title">Title</button></div>
      </div>`;
    }
    const on = (a: string, f: () => void): void => {
      const el = this.root.querySelector(`[data-a="${a}"]`) as HTMLButtonElement | null;
      if (el) el.onclick = f;
    };
    on('claim', () => this.actions.claim());
    on('download', () => this.actions.download());
    on('title', () => this.actions.title());
  }

  destroy(): void {
    this.root.remove();
  }
}
