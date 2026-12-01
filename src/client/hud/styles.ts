export const CSS = `
:root {
  --blue: #3d8bff; --blue-hi: #9cc7ff; --red: #ff3b30; --red-hi: #ffa49c; --neutral: #c8c4cf; --ore: #ffcf5a;
  --text: #f6f3ff; --dim: #b9b2d8; --bad: #ff8a7a; --ink: #120f22; --rim: rgba(255,255,255,0.88);
  --font: "SF Pro Rounded", ui-rounded, "Arial Rounded MT Bold", "Avenir Next", system-ui, -apple-system, "Segoe UI", sans-serif;
  --mono: ui-monospace, "SF Mono", Menlo, monospace;
}
#ui { position: fixed; inset: 0; pointer-events: none; font-family: var(--font); color: var(--text); user-select: none; }
#ui * { box-sizing: border-box; }
#ui .layer { position: absolute; inset: 0; }
#ui .hidden { display: none !important; }
.reticle { position: fixed; left: 0; top: 0; width: 0; height: 0; z-index: 50; pointer-events: none; --rc: rgba(220,236,255,0.85); }
.reticle i { position: absolute; background: var(--rc); box-shadow: 0 0 4px rgba(0,0,0,0.6); border-radius: 1px; transition: transform 0.08s; }
.reticle i:nth-child(1), .reticle i:nth-child(2) { width: 7px; height: 2px; top: -1px; }
.reticle i:nth-child(3), .reticle i:nth-child(4) { width: 2px; height: 7px; left: -1px; }
.reticle i:nth-child(1) { left: -13px; } .reticle i:nth-child(2) { left: 6px; }
.reticle i:nth-child(3) { top: -13px; } .reticle i:nth-child(4) { top: 6px; }
.reticle b { position: absolute; left: -2px; top: -2px; width: 4px; height: 4px; border-radius: 50%; background: var(--rc); box-shadow: 0 0 4px rgba(0,0,0,0.6); }
.reticle.hot { --rc: #ff8a6a; }
.reticle.hot i:nth-child(1) { transform: translateX(3px); } .reticle.hot i:nth-child(2) { transform: translateX(-3px); }
.reticle.hot i:nth-child(3) { transform: translateY(3px); } .reticle.hot i:nth-child(4) { transform: translateY(-3px); }
.reticle.firing b { background: var(--ore); box-shadow: 0 0 6px var(--ore); }
/* Chunky rounded panels: white rim, a dark drop "ledge" underneath, and stroked text on top. */
.glass {
  background: linear-gradient(180deg, rgba(58,52,96,0.93), rgba(24,20,44,0.95));
  border: 3px solid var(--rim); border-radius: 18px;
  box-shadow: 0 5px 0 rgba(10,8,24,0.55), 0 10px 26px rgba(0,0,0,0.4), inset 0 2px 0 rgba(255,255,255,0.12);
}
.stroke, .val, .ore, .toast, .card .nm, .chip .nm, .buy .head, .room, .count, .stats .v, .pause .box b, .netov .box b, .carry .title { paint-order: stroke fill; -webkit-text-stroke: 0.16em var(--ink); }
.vignette { position: absolute; inset: 0; background: radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%); }
.hurt { position: fixed; inset: 0; opacity: 0; pointer-events: none; z-index: 40; background: radial-gradient(ellipse at center, rgba(255,40,20,0) 50%, rgba(255,40,20,0.35) 80%, rgba(200,10,0,0.7) 100%); }
.lbl { font-size: 11px; font-weight: 800; letter-spacing: 1.5px; color: #cfc8ff; text-transform: uppercase; }
.val { font-size: 18px; font-weight: 800; }
.top-left { position: absolute; left: 16px; top: 16px; height: 66px; display: flex; align-items: center; gap: 22px; padding: 0 18px 0 14px; }
.top-left .grp { display: flex; flex-direction: column; gap: 6px; }
.ore { display: flex; align-items: center; gap: 10px; font-size: 28px; font-weight: 800; min-width: 104px; }
.diamond { width: 18px; height: 28px; background: linear-gradient(135deg, #fff1c0 0%, var(--ore) 45%, #d99a2a 100%); clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); filter: drop-shadow(0 0 6px rgba(255,207,90,0.9)); }
.diamond.sm { width: 9px; height: 13px; display: inline-block; vertical-align: -1px; margin-right: 5px; filter: drop-shadow(0 0 3px rgba(255,207,90,0.8)); }
.cells { display: flex; gap: 3px; }
.cells i { width: 10px; height: 18px; background: #2a2544; transform: skewX(-24deg); border-radius: 3px; }
.cells i.on { background: #6fe39a; box-shadow: 0 0 8px rgba(111,227,154,0.8); }
.cells i.low { background: #ff6a4a; box-shadow: 0 0 8px rgba(255,106,74,0.9); }
.hexes { display: flex; gap: 5px; }
.hexes i { width: 18px; height: 16px; background: #3c3658; clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%); }
.hexes i.b { background: linear-gradient(160deg, var(--blue-hi), var(--blue) 55%, #2a62c0); filter: drop-shadow(0 0 5px rgba(61,139,255,0.9)); }
.hexes i.r { background: linear-gradient(160deg, var(--red-hi), var(--red) 55%, #b8261e); filter: drop-shadow(0 0 5px rgba(255,59,48,0.9)); }
.top-right { position: absolute; right: 16px; top: 16px; width: 290px; height: 66px; padding: 12px 18px; }
.top-right .row { display: flex; justify-content: space-between; }
.hqbar { margin-top: 8px; height: 14px; background: #2a2544; border-radius: 999px; border: 2px solid rgba(255,255,255,0.8); overflow: hidden; }
.hqbar div { height: 100%; background: linear-gradient(90deg, #ff7a5a, var(--red)); box-shadow: 0 0 12px rgba(255,59,48,0.9); transition: width 0.2s; }
.sound { position: absolute; right: 18px; top: 94px; font-size: 12px; font-weight: 700; color: var(--text); padding: 5px 12px; border-radius: 999px; border-width: 2px; }
.toast { position: absolute; left: 50%; top: 94px; transform: translateX(-50%); padding: 9px 26px; font-size: 17px; font-weight: 800; color: #ffd84a; white-space: nowrap; border-radius: 999px; }
.toast.menu-toast { top: auto; bottom: 78px; z-index: 5; }
.buy { position: absolute; left: 16px; bottom: 16px; padding: 10px 14px; font-size: 14px; line-height: 1.5; }
.buy .head { margin-bottom: 8px; font-weight: 800; }
.cards { display: flex; gap: 8px; }
.card { width: 112px; padding: 4px 8px 8px; border-radius: 14px; background: linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0.03)); border: 2px solid rgba(255,255,255,0.3); box-shadow: 0 3px 0 rgba(10,8,24,0.5); position: relative; }
.card .pic { height: 64px; display: flex; align-items: center; justify-content: center; background: radial-gradient(ellipse at center, rgba(61,139,255,0.35), rgba(61,139,255,0) 70%); }
.card .pic img { width: 96px; height: 67px; }
.card .nm { font-size: 14px; font-weight: 800; margin-top: 2px; white-space: nowrap; }
.card .cost { font-size: 13px; font-weight: 800; color: var(--ore); }
.card.poor { opacity: 0.55; }
.card.poor .cost { color: var(--bad); }
.buy .info { margin-top: 6px; color: var(--text); font-size: 13px; font-weight: 600; }
.carry { position: absolute; left: 50%; bottom: 16px; transform: translateX(-50%); padding: 10px 16px 14px; text-align: center; }
.carry .title { font-size: 15px; font-weight: 800; margin-bottom: 10px; white-space: nowrap; }
.chips { display: flex; gap: 8px; justify-content: center; }
.chip { padding: 6px 14px 7px; border-radius: 14px; background: linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0.03)); border: 2px solid rgba(255,255,255,0.3); box-shadow: 0 3px 0 rgba(10,8,24,0.5); text-align: left; min-width: 82px; }
.chip .nm { font-size: 14px; font-weight: 800; white-space: nowrap; }
.chip .cost { font-size: 12px; font-weight: 800; color: var(--ore); margin-top: 3px; }
.chip.sel { background: linear-gradient(180deg, rgba(90,160,255,0.45), rgba(61,139,255,0.2)); border: 2px solid #fff; box-shadow: 0 3px 0 #1d3f80, 0 0 16px rgba(61,139,255,0.6); }
.chip.poor .cost { color: var(--bad); }
.minimap { position: absolute; right: 16px; bottom: 16px; padding: 12px; }
.minimap canvas { display: block; border-radius: 10px; }
.pause { position: absolute; inset: 0; background: rgba(0,0,0,0.55); display: flex; align-items: center; justify-content: center; pointer-events: auto; }
.pause .box { padding: 28px 44px; text-align: center; font-size: 15px; color: var(--dim); }
.pause .box b { display: block; font-size: 30px; font-weight: 900; color: var(--text); margin-bottom: 14px; letter-spacing: 3px; }
.menu { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; }
/* Tilted logo with a thick white outline and a dark ledge, built from stacked drop shadows. */
.logo { font-family: var(--font); font-style: italic; font-size: clamp(56px, 10vw, 116px); font-weight: 900; letter-spacing: 3px; line-height: 1.05; padding: 0 0.14em; background: linear-gradient(180deg, #fff6d8 0%, #ffd56a 42%, #f29a2e 78%, #d8691a 100%); -webkit-background-clip: text; background-clip: text; color: transparent; transform: rotate(-3deg); filter: drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff) drop-shadow(0 0.07em 0 var(--ink)) drop-shadow(0 0 24px rgba(255,150,40,0.5)); }
.mark { width: clamp(90px, 11vw, 140px); height: auto; margin-bottom: 6px; filter: drop-shadow(0 0 10px rgba(255,180,70,0.7)); }
.logo.lost { background: linear-gradient(180deg, #ffd8d0 0%, #ff5a46 50%, #a8201a 100%); -webkit-background-clip: text; background-clip: text; filter: drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff) drop-shadow(0 0.07em 0 var(--ink)) drop-shadow(0 0 24px rgba(255,70,50,0.55)); }
.tagline { font-family: var(--font); font-weight: 800; font-size: 18px; letter-spacing: 3px; text-transform: uppercase; color: #f2ecff; margin: 14px 0 32px; paint-order: stroke fill; -webkit-text-stroke: 0.18em var(--ink); }
.btns { display: flex; flex-direction: column; gap: 12px; pointer-events: auto; }
.btns.row { flex-direction: row; }
/* Pill buttons: white rim, dark ledge, stroked caps; the primary one is a hot gold pill. */
.btn { width: 360px; height: 56px; border-radius: 999px; font: 800 19px var(--font); letter-spacing: 1.5px; text-transform: uppercase; white-space: nowrap; color: var(--text); cursor: pointer; background: linear-gradient(180deg, #5a5196, #2c2752); border: 3px solid var(--rim); box-shadow: 0 5px 0 rgba(10,8,24,0.6), inset 0 2px 0 rgba(255,255,255,0.18); paint-order: stroke fill; -webkit-text-stroke: 0.14em var(--ink); transition: transform 0.08s, filter 0.08s; }
.btns.row .btn { width: auto; min-width: 240px; padding: 0 28px; }
.btn:hover { filter: brightness(1.15); transform: translateY(-1px); }
.btn:active { transform: translateY(3px); box-shadow: 0 2px 0 rgba(10,8,24,0.6), inset 0 2px 0 rgba(255,255,255,0.18); }
.btn.primary { color: #1b1230; -webkit-text-stroke: 0; border: 3px solid #fff; background: linear-gradient(180deg, #ffe56a, #ffb02e 60%, #ff8a1a); box-shadow: 0 5px 0 #9a4a10, 0 0 24px rgba(255,180,60,0.45), inset 0 2px 0 rgba(255,255,255,0.6); }
.btn.primary:active { box-shadow: 0 2px 0 #9a4a10, 0 0 24px rgba(255,180,60,0.45), inset 0 2px 0 rgba(255,255,255,0.6); }
.keys { position: absolute; left: 50%; bottom: 20px; transform: translateX(-50%); padding: 10px 16px; font-size: 12.5px; color: #e2dcf2; white-space: nowrap; max-width: calc(100vw - 32px); overflow: hidden; text-overflow: ellipsis; border-radius: 999px; border-width: 2px; }
.keys span { margin: 0 7px; }
.keys b { color: var(--text); font-weight: 800; margin-right: 5px; }
.help { position: absolute; inset: 0; background: rgba(0,0,0,0.55); display: flex; align-items: center; justify-content: center; pointer-events: auto; }
.help .box { width: min(640px, calc(100vw - 40px)); padding: 24px 28px; }
.help .box { border-radius: 24px; }
.help h3 { margin: 0 0 10px; font-size: 14px; font-weight: 900; letter-spacing: 2px; color: var(--ore); }
.help p { margin: 0 0 18px; font-size: 15px; line-height: 1.6; }
.help .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 20px; margin-bottom: 18px; font-size: 14px; color: #c9c5d2; }
.kbd { display: inline-block; padding: 2px 9px; margin-right: 8px; border-radius: 8px; background: linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0.08)); border: 2px solid rgba(255,255,255,0.55); box-shadow: 0 2px 0 rgba(10,8,24,0.6); color: var(--text); font-weight: 800; font-size: 13px; }
.help .close { text-align: center; font-size: 13px; color: var(--dim); }
.help p.credits { font-size: 14px; color: #c9c5d2; margin-bottom: 14px; }
.vol { display: flex; align-items: center; justify-content: center; gap: 12px; margin: 4px 0 16px; font-size: 14px; color: #c9c5d2; pointer-events: auto; }
.pause .vol { margin: 16px 0 0; }
.vol span { font-weight: 800; color: var(--text); }
.vol input { width: 180px; accent-color: var(--ore); cursor: pointer; }
.vol em { font-style: normal; min-width: 76px; text-align: left; color: var(--dim); }
.stats { display: flex; gap: 0; padding: 14px 6px; margin-bottom: 26px; }
.stats div { width: 140px; text-align: center; }
.stats .v { font-size: 24px; font-weight: 800; margin-top: 6px; }
.sub { font-size: 20px; font-weight: 700; color: #eee8fa; margin: 18px 0 24px; text-shadow: 0 2px 6px rgba(0,0,0,0.6); }
.logo.small { font-size: clamp(40px, 6vw, 72px); }
.lobby .tagline { max-width: min(720px, calc(100vw - 40px)); text-align: center; }
.lobby .note { margin-top: 22px; font-size: 14px; font-weight: 700; color: #e2dcf2; paint-order: stroke fill; -webkit-text-stroke: 0.22em var(--ink); text-shadow: 0 1px 4px rgba(0,0,0,0.8); text-align: center; max-width: min(620px, calc(100vw - 40px)); }
.lobby .lbl { font-size: 13px; }
.room { font-family: var(--font); font-size: clamp(48px, 8vw, 88px); font-weight: 900; letter-spacing: 6px; color: var(--ore); text-shadow: 0 0.06em 0 var(--ink), 0 0 24px rgba(255,207,90,0.45); margin: 4px 0 18px; }
.linkbox { display: flex; gap: 10px; align-items: center; padding: 10px; pointer-events: auto; border-radius: 999px; }
.linkbox input, .joinrow input { font: 600 16px var(--mono); color: var(--text); background: rgba(10,8,24,0.55); border: 3px solid rgba(255,255,255,0.45); border-radius: 999px; padding: 0 18px; height: 56px; user-select: text; pointer-events: auto; outline: none; }
.linkbox input { width: min(440px, 52vw); }
.linkbox .btn { width: 160px; }
.joinrow { display: flex; gap: 10px; }
.joinrow input { width: 220px; text-transform: uppercase; letter-spacing: 2px; }
.joinrow input:focus, .linkbox input:focus { border-color: #ffd84a; box-shadow: 0 0 14px rgba(255,200,70,0.45); }
.joinrow input.bad { border-color: var(--bad); box-shadow: 0 0 10px rgba(255,106,74,0.5); }
.joinrow .btn { width: 130px; }
.count { font-family: var(--font); font-size: clamp(96px, 16vw, 180px); font-weight: 900; font-style: italic; color: var(--ore); -webkit-text-stroke: 0.08em var(--ink); text-shadow: 0 0.05em 0 var(--ink), 0 0 40px rgba(255,207,90,0.6); line-height: 1.1; transform: rotate(-3deg); }
.errbox { max-width: min(560px, calc(100vw - 40px)); padding: 16px 22px; margin: 22px 0 26px; font-size: 16px; font-weight: 600; line-height: 1.5; text-align: center; }
.dots::after { content: ''; display: inline-block; width: 1.2em; text-align: left; animation: dots 1.2s steps(4) infinite; }
@keyframes dots { 0% { content: ''; } 25% { content: '.'; } 50% { content: '..'; } 75% { content: '...'; } }
.netov { position: absolute; left: 0; right: 0; top: 140px; display: flex; justify-content: center; pointer-events: none; z-index: 30; }
.netov.block { inset: 0; top: 0; align-items: center; background: rgba(0,0,0,0.55); pointer-events: auto; }
.netov .box { padding: 20px 30px; text-align: center; font-size: 15px; color: #d8d4de; max-width: min(620px, calc(100vw - 40px)); pointer-events: auto; }
.netov .box b { display: block; font-size: 24px; font-weight: 900; color: var(--text); margin-bottom: 10px; letter-spacing: 2px; }
.netov .box .btns { margin-top: 16px; justify-content: center; }
.netov .dim { margin-top: 8px; font-size: 13px; color: var(--dim); }
`;
