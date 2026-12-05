// Special Delivery's HUD: what to do, who is talking, "Shop closes in 2:10", the clipboard with the pictures this shop
// ordered (and what is on the hand truck), a bar that fills while Action is held, the warning when the side gate is
// open on the move, the signature tablet, the cards, and the route and pins over the minimap.
// REQUEST(WP-A): ui.objective / say / timer / clipboard / holdBar / cards / markers should replace this.
import { pictureURL } from './boxes.js';

const CSS = `
#m7hud { position: absolute; inset: 0; pointer-events: none; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; color: #1d1530; }
#m7hud .left { position: absolute; left: 14px; top: 14px; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; max-width: min(460px, 36vw); }
#m7hud .obj { padding: 8px 16px; border-radius: 16px; background: #ffe14d; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 21px; font-weight: 900; opacity: 0; transform: translateY(-10px); transition: opacity .25s, transform .25s; }
#m7hud .obj.on { opacity: 1; transform: none; }
#m7hud .say { display: flex; gap: 10px; align-items: flex-start; padding: 10px 16px 10px 10px; border-radius: 20px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; opacity: 0; transform: translateX(-20px); transition: opacity .25s, transform .25s; }
#m7hud .say.on { opacity: 1; transform: none; }
#m7hud .say .face { flex: none; width: 52px; height: 52px; border-radius: 50%; background: var(--c); border: 3px solid #1d1530; font-size: 32px; line-height: 50px; text-align: center; }
#m7hud .say b { display: block; font-size: 15px; color: var(--c); -webkit-text-stroke: .5px #1d1530; paint-order: stroke fill; }
#m7hud .say p { margin: 2px 0 0; font-size: 20px; font-weight: 900; line-height: 1.25; }
#m7hud .top { position: absolute; left: 50%; top: 12px; transform: translateX(-50%); display: flex; flex-direction: column; gap: 10px; align-items: center; }
#m7hud .clock { padding: 4px 22px; border-radius: 999px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 20px; font-weight: 900; display: none; white-space: nowrap; }
#m7hud .clock b { font: 900 34px/1.1 Impact, "Arial Black", sans-serif; margin-left: 6px; }
#m7hud .clock.on { display: block; }
#m7hud .clock.warn { background: #ff5a4f; color: #fff; }
#m7hud .warn-gate { display: none; padding: 6px 18px; border-radius: 16px; background: #ff5a4f; color: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 22px; font-weight: 900; animation: m7blink .5s steps(1) infinite; }
#m7hud .warn-gate.on { display: block; }
@keyframes m7blink { 50% { background: #ffd21f; color: #1d1530; } }
#m7hud .clip { position: absolute; right: 14px; top: 326px; width: 156px; padding: 26px 10px 10px; border-radius: 14px; background: #f4e3c1; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; display: none; }
#m7hud .clip.on { display: block; }
#m7hud .clip::before { content: ""; position: absolute; left: 50%; top: -10px; width: 58px; height: 22px; margin-left: -29px; border-radius: 8px; background: #9aa2ad; border: 3px solid #1d1530; }
#m7hud .clip .sheet { background: #fff; border: 2px solid #1d1530; border-radius: 6px; padding: 6px; }
#m7hud .clip h3 { margin: 0 0 4px; font-size: 15px; line-height: 1.15; text-align: center; }
#m7hud .clip .row { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; }
#m7hud .clip .pic { position: relative; width: 40px; height: 40px; border-radius: 8px; border: 2px solid #1d1530; background: #fffbe8; }
#m7hud .clip .pic img { width: 100%; height: 100%; }
#m7hud .clip .pic.ok::after { content: "✔"; position: absolute; right: -6px; bottom: -8px; font-size: 20px; color: #22b24c; -webkit-text-stroke: 1px #1d1530; }
#m7hud .clip .pic.big { width: 60px; height: 60px; }
#m7hud .clip .truck { margin-top: 8px; font-size: 13px; font-weight: 900; text-align: center; }
#m7hud .clip .truck .pic { width: 30px; height: 30px; }
#m7hud .clip .truck .pic.bad { border-color: #e8352c; background: #ffe3df; }
#m7hud .clip .drop { margin-top: 6px; font-size: 13px; font-weight: 900; text-align: center; color: #e8352c; }
#m7hud .hold { position: absolute; left: 50%; bottom: 150px; transform: translateX(-50%); width: 260px; padding: 6px 10px 8px; border-radius: 16px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; text-align: center; font-size: 16px; font-weight: 900; display: none; }
#m7hud .hold.on { display: block; }
#m7hud .hold .bar { height: 16px; margin-top: 4px; border-radius: 8px; background: #e6e6ee; border: 2px solid #1d1530; overflow: hidden; }
#m7hud .hold .bar i { display: block; height: 100%; width: 0; background: linear-gradient(90deg, #35e06a, #ffd21f); }
#m7hud .tablet { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) scale(.6); width: 340px; padding: 14px; border-radius: 26px; background: #20242e; border: 5px solid #1d1530; box-shadow: 0 10px 0 #1d1530; opacity: 0; transition: opacity .2s, transform .25s cubic-bezier(.2, 1.6, .4, 1); }
#m7hud .tablet.on { opacity: 1; transform: translate(-50%, -50%) scale(1); }
#m7hud .tablet .screen { background: #fff; border-radius: 14px; padding: 8px 10px 4px; text-align: center; }
#m7hud .tablet h3 { margin: 0; font-size: 18px; }
#m7hud .tablet canvas { width: 300px; height: 110px; border-bottom: 3px dashed #9aa2ad; }
#m7hud .tablet .keys { font-size: 16px; font-weight: 900; margin: 4px 0; }
#m7hud .tablet .keys b { display: inline-block; padding: 0 8px; border-radius: 8px; background: #ffe14d; border: 3px solid #1d1530; }
#m7hud .card { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) scale(.6); width: min(540px, 90vw); padding: 18px 26px 20px; border-radius: 28px; background: #fff; border: 5px solid #1d1530; box-shadow: 0 10px 0 #1d1530; text-align: center; opacity: 0; transition: opacity .25s, transform .3s cubic-bezier(.2, 1.6, .4, 1); }
#m7hud .card.on { opacity: 1; transform: translate(-50%, -50%) scale(1); }
#m7hud .card h1 { margin: 0; font: italic 900 56px/1 Impact, "Arial Black", sans-serif; color: var(--c, #ff8a1f); -webkit-text-stroke: 3px #1d1530; paint-order: stroke fill; text-shadow: 0 5px 0 #1d1530; transform: rotate(-3deg); }
#m7hud .card .why { margin: 12px 0 6px; font-size: 26px; font-weight: 900; }
#m7hud .card .hint { margin: 0 0 14px; padding: 8px 12px; border-radius: 14px; background: #eef4ff; border: 2px dashed #9fb4d8; font-size: 18px; }
#m7hud .card .stars { font-size: 46px; letter-spacing: 6px; }
#m7hud .card .coins { font-size: 22px; font-weight: 900; margin: 4px 0 10px; }
#m7hud .card .keys { font-size: 18px; font-weight: 900; }
#m7hud .card .keys b { display: inline-block; padding: 1px 10px; border-radius: 8px; background: #ffe14d; border: 3px solid #1d1530; }
#m7map { position: absolute; pointer-events: none; }
`;

const pic = (id, cls = '') => `<div class="pic ${cls}"><img src="${pictureURL(id)}" alt=""></div>`;

export class Hud {
  constructor(game) {
    this.game = game;
    this.style = document.createElement('style'); this.style.textContent = CSS; document.head.appendChild(this.style);
    const parent = document.getElementById('hud'), el = (this.root = document.createElement('div'));
    el.id = 'm7hud';
    el.innerHTML = `<div class="left"><div class="obj"></div><div class="say"><div class="face"></div><div><b></b><p></p></div></div></div>
      <div class="top"><div class="clock"></div><div class="warn-gate">⚠️ Close the gate!</div></div>
      <div class="clip"></div>
      <div class="hold"><span></span><div class="bar"><i></i></div></div>
      <div class="tablet"><div class="screen"><h3></h3><canvas width="600" height="220"></canvas><div class="keys"></div></div></div>
      <div class="card"></div>`;
    parent.appendChild(el);
    const q = (s) => el.querySelector(s);
    this.objEl = q('.obj'); this.sayEl = q('.say'); this.faceEl = q('.say .face'); this.whoEl = q('.say b'); this.textEl = q('.say p');
    this.clockEl = q('.clock'); this.gateEl = q('.warn-gate'); this.clipEl = q('.clip');
    this.holdEl = q('.hold'); this.holdText = q('.hold span'); this.holdBar = q('.hold .bar i');
    this.tabEl = q('.tablet'); this.tabTitle = q('.tablet h3'); this.tabKeys = q('.tablet .keys'); this.sig = q('.tablet canvas'); this.sctx = this.sig.getContext('2d');
    this.cardEl = q('.card');
    this.map = document.createElement('canvas'); this.map.id = 'm7map'; parent.appendChild(this.map); this.mctx = this.map.getContext('2d');
    this.sayT = 0; this.mapT = 0; this._last = {};
  }

  _set(key, val, fn) { if (this._last[key] === val) return; this._last[key] = val; fn(val); }

  objective(text) { this._set('obj', text, () => { if (text) this.objEl.textContent = text; this.objEl.classList.toggle('on', !!text); }); }
  say(who, text, secs) {
    this.faceEl.textContent = who.face; this.whoEl.textContent = who.name; this.textEl.textContent = text;
    this.sayEl.style.setProperty('--c', who.color); this.sayEl.classList.add('on'); this.sayT = secs;
  }
  // "Shop closes in 2:10"; secs null hides it
  clock(secs, label = 'Shop closes in') {
    this._set('clock', secs == null ? null : Math.max(0, Math.ceil(secs)) + label, () => {
      this.clockEl.classList.toggle('on', secs != null);
      if (secs == null) return;
      const s = Math.max(0, Math.ceil(secs));
      this.clockEl.innerHTML = `⏱ ${label}<b>${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}</b>`;
      this.clockEl.classList.toggle('warn', s <= 15);
      if (s <= 10 && s > 0) this.game.audio.tone(880, 0.06, { type: 'square', vol: 0.06 });
    });
  }
  gateWarning(on) { this._set('gate', on, () => this.gateEl.classList.toggle('on', on)); }

  // the clipboard: { title, want: [picture], done: [bool], big, truck: [{ picture, bad }], dropped }; null hides it
  clipboard(c) {
    const key = c ? JSON.stringify(c) : '';
    this._set('clip', key, () => {
      this.clipEl.classList.toggle('on', !!c);
      if (!c) return;
      const want = c.want.map((id, i) => pic(id, (c.done[i] ? 'ok ' : '') + (c.big ? 'big' : ''))).join('');
      const truck = c.truck.length ? `<div class="truck">🛒 On the truck<div class="row">${c.truck.map((t) => pic(t.picture, t.bad ? 'bad' : '')).join('')}</div></div>` : '';
      const drop = c.dropped ? `<div class="drop">❗ ${c.dropped} box${c.dropped > 1 ? 'es' : ''} on the ground</div>` : '';
      this.clipEl.innerHTML = `<div class="sheet"><h3>${c.title}</h3><div class="row">${want}</div>${truck}${drop}</div>`;
    });
  }

  // a bar that fills while Action is held; k null hides it
  hold(text, k) {
    this._set('hold', k != null, (on) => this.holdEl.classList.toggle('on', on));
    if (k == null) return;
    this._set('holdText', text, () => { this.holdText.innerHTML = text; });
    this.holdBar.style.width = Math.round(Math.min(1, k) * 100) + '%';
  }

  // the signature tablet: open(who) clears it, scribble(k) draws the squiggle up to k (0 … 1), close()
  tabletOpen(who) {
    this.tabTitle.textContent = `✍️ Sign for ${who}'s boxes`; this.tabKeys.innerHTML = 'Press <b>F</b> to sign';
    this.sctx.clearRect(0, 0, 600, 220); this.tabEl.classList.add('on'); this.sigK = 0;
    this.seed = Math.random() * 10;
  }
  scribble(k) {
    const g = this.sctx, n = 90, from = Math.floor(this.sigK * n), to = Math.floor(Math.min(1, k) * n);
    this.tabKeys.innerHTML = k >= 1 ? '✔ Thank you!' : '…';
    g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#2c3fd6'; g.lineWidth = 7;
    const at = (i) => { const t = i / n; return [40 + t * 520, 120 + Math.sin(t * 26 + this.seed) * 46 * Math.sin(t * Math.PI) + Math.cos(t * 9) * 14]; };
    if (to > from) { g.beginPath(); g.moveTo(...at(from)); for (let i = from + 1; i <= to; i++) g.lineTo(...at(i)); g.stroke(); }
    this.sigK = Math.max(this.sigK, Math.min(1, k));
  }
  tabletClose() { this.tabEl.classList.remove('on'); }

  failCard(why, hint) { this._card(`<h1>OH NO!</h1><div class="why">${why}</div><div class="hint">💡 ${hint}</div><div class="keys">Press <b>F</b> to try again &nbsp; <b>H</b> to stop</div>`, '#ff5a1f'); }
  winCard({ stars, coins, note }) {
    this._card(`<h1>ALL DELIVERED!</h1><div class="why">${note}</div><div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>`
      + `<div class="coins">🪙 +${coins} &nbsp; 📦 Brick Box Courier</div><div class="keys">Press <b>F</b> to finish</div>`, '#ff8a1f');
  }
  _card(html, color) { this.cardEl.innerHTML = html; this.cardEl.style.setProperty('--c', color); this.cardEl.classList.add('on'); }
  hideCard() { this.cardEl.classList.remove('on'); }

  update(dt, marks) {
    if (this.sayT > 0 && (this.sayT -= dt) <= 0) this.sayEl.classList.remove('on');
    if ((this.mapT -= dt) <= 0) { this.mapT = 0.1; this._drawMap(marks); }
  }

  // over the city minimap: { route: [{x, z}], pins: [{ x, z, icon, color, blink }] }
  _drawMap(m) {
    const mm = document.getElementById('minimap'), ui = this.game.ui;
    if (!mm || !ui.mx) return;
    const c = this.map, g = this.mctx;
    if (c.width !== mm.width || c.height !== mm.height) { c.width = mm.width; c.height = mm.height; }
    const l = mm.offsetLeft + mm.clientLeft + 'px', t = mm.offsetTop + mm.clientTop + 'px';
    if (c.style.left !== l || c.style.top !== t) Object.assign(c.style, { left: l, top: t, width: mm.clientWidth + 'px', height: mm.clientHeight + 'px' });
    g.clearRect(0, 0, c.width, c.height);
    if (m.route && m.route.length > 1) {
      g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); m.route.forEach((p, i) => (i ? g.lineTo(ui.mx(p.x), ui.mz(p.z)) : g.moveTo(ui.mx(p.x), ui.mz(p.z))));
      g.strokeStyle = '#1d1530'; g.lineWidth = 4; g.stroke();
      g.setLineDash([4, 3]); g.lineDashOffset = -performance.now() / 60; g.strokeStyle = '#ffb21f'; g.lineWidth = 2.4; g.stroke();
      g.restore();
    }
    for (const p of m.pins) {
      if (p.blink && Math.floor(performance.now() / 250) % 2) continue;
      const x = Math.max(8, Math.min(c.width - 8, ui.mx(p.x))), y = Math.max(8, Math.min(c.height - 8, ui.mz(p.z)));
      g.fillStyle = p.color; g.strokeStyle = '#1d1530'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.stroke();
      if (p.icon) { g.font = '10px "Segoe UI Emoji", "Apple Color Emoji", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(p.icon, x, y + 0.5); }
    }
  }

  dispose() { this.root.remove(); this.map.remove(); this.style.remove(); }
}
