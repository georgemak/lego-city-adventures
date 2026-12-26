// The Great Escape's HUD: what to do, who is talking, the hook's "PULL!" meter, the police eye meter and chase alarm,
// the head-start countdown, the cards, and on the minimap the van's route with the "too late" bar, the pins and the
// police cars' vision cones (yellow / orange / red triangles).
// REQUEST(WP-A): ui.objective / say / meter / timer / cards / markers ({ cone }, { route }) should replace this.

const CSS = `
#m5hud { position: absolute; inset: 0; pointer-events: none; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; color: #1d1530; }
#m5hud .left { position: absolute; left: 14px; top: 14px; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; max-width: min(460px, 36vw); }
#m5hud .obj { padding: 8px 16px; border-radius: 16px; background: #ffe14d; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 21px; font-weight: 900; opacity: 0; transform: translateY(-10px); transition: opacity .25s, transform .25s; }
#m5hud .obj.on { opacity: 1; transform: none; }
#m5hud .say { display: flex; gap: 10px; align-items: flex-start; padding: 10px 16px 10px 10px; border-radius: 20px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; opacity: 0; transform: translateX(-20px); transition: opacity .25s, transform .25s; }
#m5hud .say.on { opacity: 1; transform: none; }
#m5hud .say .face { flex: none; width: 52px; height: 52px; border-radius: 50%; background: var(--c); border: 3px solid #1d1530; font-size: 32px; line-height: 50px; text-align: center; }
#m5hud .say b { display: block; font-size: 15px; color: var(--c); -webkit-text-stroke: .5px #1d1530; paint-order: stroke fill; }
#m5hud .say p { margin: 2px 0 0; font-size: 20px; font-weight: 900; line-height: 1.25; }
#m5hud .top { position: absolute; left: 50%; top: 12px; transform: translateX(-50%); display: flex; gap: 12px; align-items: flex-start; }
#m5hud .chip { display: none; padding: 5px 16px 7px; border-radius: 18px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; text-align: center; font-size: 15px; font-weight: 900; }
#m5hud .chip.on { display: block; }
#m5hud .bar { width: 170px; height: 16px; margin-top: 5px; border-radius: 9px; background: #e6e2ef; border: 3px solid #1d1530; overflow: hidden; }
#m5hud .bar i { display: block; height: 100%; width: 0; background: var(--b, #ffd21f); transition: width .1s; }
#m5hud .eye .big { font-size: 22px; }
#m5hud .eye.chase { animation: m5flash .5s steps(1) infinite; color: #fff; }
@keyframes m5flash { 0% { background: #e8352c; } 50% { background: #2f7bff; } }
#m5hud .go { font: italic 900 34px/1.1 Impact, "Arial Black", sans-serif; background: #8fe39f; }
#m5hud .pull { background: #ffe14d; font: italic 900 30px/1.1 Impact, "Arial Black", sans-serif; animation: m5pulse .5s ease-in-out infinite alternate; }
#m5hud .pull b { display: inline-block; padding: 0 10px; margin: 0 4px; border-radius: 8px; background: #fff; border: 3px solid #1d1530; font-style: normal; }
@keyframes m5pulse { from { transform: scale(1); } to { transform: scale(1.08); } }
#m5hud .card { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) scale(.6); width: min(540px, 90vw); padding: 18px 26px 20px; border-radius: 28px; background: #fff; border: 5px solid #1d1530; box-shadow: 0 10px 0 #1d1530; text-align: center; opacity: 0; transition: opacity .25s, transform .3s cubic-bezier(.2, 1.6, .4, 1); }
#m5hud .card.on { opacity: 1; transform: translate(-50%, -50%) scale(1); }
#m5hud .card h1 { margin: 0; font: italic 900 60px/1 Impact, "Arial Black", sans-serif; color: var(--c, #ff5a1f); -webkit-text-stroke: 3px #1d1530; paint-order: stroke fill; text-shadow: 0 5px 0 #1d1530; transform: rotate(-3deg); }
#m5hud .card .why { margin: 12px 0 6px; font-size: 26px; font-weight: 900; }
#m5hud .card .hint { margin: 0 0 14px; padding: 8px 12px; border-radius: 14px; background: #eef4ff; border: 2px dashed #9fb4d8; font-size: 18px; }
#m5hud .card .stars { font-size: 46px; letter-spacing: 6px; }
#m5hud .card .coins { font-size: 22px; font-weight: 900; margin: 4px 0 10px; }
#m5hud .card .radio { margin: 0 0 12px; font-size: 16px; font-style: italic; color: #5a4f6e; }
#m5hud .card .keys { font-size: 18px; font-weight: 900; }
#m5hud .card .keys b { display: inline-block; padding: 1px 10px; border-radius: 8px; background: #ffe14d; border: 3px solid #1d1530; }
#m5map { position: absolute; pointer-events: none; }
`;

export class Hud {
  constructor(game) {
    this.game = game;
    this.style = document.createElement('style'); this.style.textContent = CSS; document.head.appendChild(this.style);
    const parent = document.getElementById('hud'), el = (this.root = document.createElement('div'));
    el.id = 'm5hud';
    el.innerHTML = `<div class="left"><div class="obj"></div><div class="say"><div class="face"></div><div><b></b><p></p></div></div></div>
      <div class="top"><div class="chip go"></div><div class="chip pull">PULL! Press <b>S</b><div class="bar"><i></i></div></div>
        <div class="chip eye"><span class="big">👁️</span> <span class="txt"></span><div class="bar"><i></i></div></div></div>
      <div class="card"></div>`;
    parent.appendChild(el);
    const q = (s) => el.querySelector(s);
    this.objEl = q('.obj'); this.sayEl = q('.say'); this.faceEl = q('.say .face'); this.whoEl = q('.say b'); this.textEl = q('.say p');
    this.goEl = q('.go'); this.pullEl = q('.pull'); this.pullBar = q('.pull .bar i');
    this.eyeEl = q('.eye'); this.eyeTxt = q('.eye .txt'); this.eyeBar = q('.eye .bar i'); this.cardEl = q('.card');
    this.map = document.createElement('canvas'); this.map.id = 'm5map'; parent.appendChild(this.map); this.mctx = this.map.getContext('2d');
    this.sayT = 0; this.mapT = 0; this._last = {};
  }

  // only touch the page when something changed
  _set(key, val, fn) { if (this._last[key] === val) return; this._last[key] = val; fn(val); }

  objective(text) { this._set('obj', text, () => { if (text) this.objEl.textContent = text; this.objEl.classList.toggle('on', !!text); }); }
  say(who, text, secs) {
    this.faceEl.textContent = who.face; this.whoEl.textContent = who.name; this.textEl.textContent = text;
    this.sayEl.style.setProperty('--c', who.color); this.sayEl.classList.add('on'); this.sayT = secs;
  }
  // the head start: "GO GO GO! 8" (null hides it)
  grace(secs) {
    this._set('go', secs == null ? null : Math.ceil(secs), (s) => { this.goEl.classList.toggle('on', s != null); if (s != null) this.goEl.textContent = `🏍️ GO GO GO! ${s}`; });
  }
  // the hook is on: time left to pull (0 … 1, null hides it)
  pull(frac) {
    this._set('pOn', frac != null, (on) => this.pullEl.classList.toggle('on', on));
    if (frac != null) this._set('pull', Math.round(frac * 50), (v) => { this.pullBar.style.width = v * 2 + '%'; });
  }
  // how much the police see Raven: 0 … 1, chase = a car is after her (null hides it)
  eye(value, chase) {
    this._set('eOn', value != null, (on) => this.eyeEl.classList.toggle('on', on));
    if (value == null) return;
    this._set('eChase', chase, (c) => { this.eyeEl.classList.toggle('chase', c); this.eyeTxt.textContent = c ? 'CHASE! Lose them!' : ''; });
    if (!chase) this._set('eTxt', value > 0 ? 1 : 0, (v) => { this.eyeTxt.textContent = v ? 'They can see you!' : 'Sneaky…'; });
    this._set('eye', Math.round(value * 40), (v) => {
      this.eyeBar.style.width = v * 2.5 + '%';
      this.eyeBar.style.setProperty('--b', chase ? '#ff3030' : v > 0 ? '#ff8a1f' : '#ffd21f');
    });
  }

  failCard(why, hint) { this._card(`<h1>OOPS!</h1><div class="why">${why}</div><div class="hint">💡 ${hint}</div><div class="keys">Press <b>F</b> to try again &nbsp; <b>H</b> to stop</div>`, '#ff5a1f'); }
  winCard({ stars, coins, note }) {
    this._card(`<h1>SAFE AND SOUND!</h1><div class="why">${note}</div><div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>`
      + `<div class="coins">🪙 +${coins} &nbsp; 🪖 Raven's Helmet</div><div class="radio">📻 "All units, the police van is empty! We need a detective…"</div><div class="keys">Press <b>F</b> to finish</div>`, '#b0243a');
  }
  _card(html, color) { this.cardEl.innerHTML = html; this.cardEl.style.setProperty('--c', color); this.cardEl.classList.add('on'); }
  hideCard() { this.cardEl.classList.remove('on'); }

  update(dt, marks) {
    if (this.sayT > 0 && (this.sayT -= dt) <= 0) this.sayEl.classList.remove('on');
    if ((this.mapT -= dt) <= 0) { this.mapT = 0.1; this._drawMap(marks); }
  }

  // over the city minimap: { route: [{x, z}], late: {x, z}, cones: [{ x, z, yaw, len, half, color }], pins: [{ x, z, icon, color, blink }] }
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
      g.setLineDash([4, 3]); g.lineDashOffset = -performance.now() / 60; g.strokeStyle = '#57b4ff'; g.lineWidth = 2.4; g.stroke();
      g.restore();
    }
    if (m.late) { // the "too late" line across the road to the prison
      const x = ui.mx(m.late.x), y = ui.mz(m.late.z);
      g.fillStyle = '#1d1530'; g.fillRect(x - 7, y - 2.5, 14, 5); g.fillStyle = '#ff3030'; g.fillRect(x - 6, y - 1.5, 12, 3);
    }
    for (const k of m.cones || []) {
      const x = ui.mx(k.x), y = ui.mz(k.z), L = Math.max(10, k.len * ui.ms);
      g.beginPath(); g.moveTo(x, y);
      for (let i = 0; i <= 6; i++) { const a = k.yaw - k.half + (2 * k.half * i) / 6; g.lineTo(x + Math.sin(a) * L, y + Math.cos(a) * L); }
      g.closePath(); g.globalAlpha = 0.5; g.fillStyle = k.color; g.fill(); g.globalAlpha = 1; g.strokeStyle = k.color; g.lineWidth = 1; g.stroke();
      g.fillStyle = '#2f7bff'; g.strokeStyle = '#1d1530'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 3.4, 0, 7); g.fill(); g.stroke();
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
