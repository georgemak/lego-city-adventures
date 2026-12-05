// Fire Rescue's HUD: the call, what to do, who is talking, the danger meter and the water tank, speed and siren,
// the hose-mode crosshair and keys, a hold-to-do ring, the cards, and the route and fires on the minimap.
// REQUEST(WP-A): ui.objective / say / meter / speedo / cards / markers should replace this.

const CSS = `
#m8hud { position: absolute; inset: 0; pointer-events: none; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; color: #1d1530; }
#m8hud .left { position: absolute; left: 14px; top: 14px; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; max-width: min(460px, 36vw); }
#m8hud .call { padding: 5px 14px; border-radius: 14px; background: #e8352c; color: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 17px; font-weight: 900; display: none; }
#m8hud .call.on { display: block; }
#m8hud .call.ring { animation: m8ring .25s steps(1) infinite; }
@keyframes m8ring { 0% { background: #e8352c; } 50% { background: #ffc21f; color: #1d1530; } }
#m8hud .obj { padding: 8px 16px; border-radius: 16px; background: #ffe14d; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 21px; font-weight: 900; opacity: 0; transform: translateY(-10px); transition: opacity .25s, transform .25s; }
#m8hud .obj.on { opacity: 1; transform: none; }
#m8hud .say { display: flex; gap: 10px; align-items: flex-start; padding: 10px 16px 10px 10px; border-radius: 20px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; opacity: 0; transform: translateX(-20px); transition: opacity .25s, transform .25s; }
#m8hud .say.on { opacity: 1; transform: none; }
#m8hud .say .face { flex: none; width: 52px; height: 52px; border-radius: 50%; background: var(--c); border: 3px solid #1d1530; font-size: 32px; line-height: 50px; text-align: center; }
#m8hud .say b { display: block; font-size: 15px; color: var(--c); -webkit-text-stroke: .5px #1d1530; paint-order: stroke fill; }
#m8hud .say p { margin: 2px 0 0; font-size: 20px; font-weight: 900; line-height: 1.25; }
#m8hud .meters { position: absolute; left: 50%; top: 12px; transform: translateX(-50%); display: flex; gap: 14px; }
#m8hud .meter { display: none; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 18px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 15px; font-weight: 900; }
#m8hud .meter.on { display: flex; }
#m8hud .meter .ico { font-size: 26px; line-height: 1; }
#m8hud .meter .bar { position: relative; width: 170px; height: 20px; border-radius: 10px; background: #e4e7ee; border: 3px solid #1d1530; overflow: hidden; }
#m8hud .meter .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 0%; border-radius: 6px; transition: width .2s; }
#m8hud .danger .fill { background: linear-gradient(90deg, #ffc21f, #ff7a1a 55%, #e8352c); }
#m8hud .danger.hot { animation: m8hot .4s steps(1) infinite; }
@keyframes m8hot { 0% { background: #fff; } 50% { background: #ffcfc9; } }
#m8hud .tank .fill { background: linear-gradient(90deg, #2f7bff, #57c4ff); }
#m8hud .tank.low { animation: m8low .6s steps(1) infinite; }
@keyframes m8low { 0% { background: #fff; } 50% { background: #cfe6ff; } }
#m8hud .tank .fill.filling { background: repeating-linear-gradient(90deg, #2f7bff 0 10px, #8fdcff 10px 20px); animation: m8flow .5s linear infinite; background-size: 20px 100%; }
@keyframes m8flow { to { background-position: 20px 0; } }
#m8hud .dash { position: absolute; left: 14px; bottom: 46px; display: none; gap: 8px; align-items: center; }
#m8hud .dash.on { display: flex; }
#m8hud .speed { padding: 4px 14px; border-radius: 16px; background: rgba(29, 21, 48, .8); color: #fff; font: italic 900 30px Impact, "Arial Black", sans-serif; }
#m8hud .speed small { font: 900 13px "Comic Sans MS", sans-serif; }
#m8hud .speed.slow { background: #e8352c; }
#m8hud .siren { padding: 6px 14px; border-radius: 16px; background: rgba(29, 21, 48, .8); color: #fff; font-size: 17px; font-weight: 900; }
#m8hud .siren b { color: #ffe14d; }
#m8hud .siren.on { animation: m8siren .4s steps(1) infinite; }
@keyframes m8siren { 0% { background: #2f7bff; } 50% { background: #1b3a7a; } }
#m8hud .keys { position: absolute; left: 50%; bottom: 54px; transform: translateX(-50%); display: none; gap: 8px; flex-wrap: wrap; justify-content: center; max-width: 92vw; }
#m8hud .keys.on { display: flex; }
#m8hud .keys span { padding: 4px 12px; border-radius: 14px; background: rgba(29, 21, 48, .82); color: #fff; font-size: 16px; font-weight: 900; }
#m8hud .keys b { display: inline-block; min-width: 18px; padding: 0 6px; margin-right: 4px; border-radius: 6px; background: #ffe14d; color: #1d1530; text-align: center; }
#m8hud .cross { position: absolute; width: 46px; height: 46px; margin: -23px 0 0 -23px; border-radius: 50%; border: 4px solid #fff; box-shadow: 0 0 0 3px #1d1530; display: none; }
#m8hud .cross::before, #m8hud .cross::after { content: ''; position: absolute; left: 50%; top: 50%; background: #fff; box-shadow: 0 0 0 2px #1d1530; }
#m8hud .cross::before { width: 4px; height: 18px; margin: -9px 0 0 -2px; } #m8hud .cross::after { width: 18px; height: 4px; margin: -2px 0 0 -9px; }
#m8hud .cross.on { display: block; }
#m8hud .cross.hit { border-color: #47e36a; }
#m8hud .hold { position: absolute; left: 50%; top: 58%; transform: translateX(-50%); width: 74px; height: 74px; border-radius: 50%; display: none; background: conic-gradient(#47e36a var(--p, 0%), rgba(255,255,255,.75) 0); border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 34px; line-height: 66px; text-align: center; }
#m8hud .hold.on { display: block; }
#m8hud .card { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) scale(.6); width: min(540px, 90vw); padding: 18px 26px 20px; border-radius: 28px; background: #fff; border: 5px solid #1d1530; box-shadow: 0 10px 0 #1d1530; text-align: center; opacity: 0; transition: opacity .25s, transform .3s cubic-bezier(.2, 1.6, .4, 1); }
#m8hud .card.on { opacity: 1; transform: translate(-50%, -50%) scale(1); }
#m8hud .card h1 { margin: 0; font: italic 900 56px/1 Impact, "Arial Black", sans-serif; color: var(--c, #ff5a1f); -webkit-text-stroke: 3px #1d1530; paint-order: stroke fill; text-shadow: 0 5px 0 #1d1530; transform: rotate(-3deg); }
#m8hud .card .why { margin: 12px 0 6px; font-size: 24px; font-weight: 900; }
#m8hud .card .hint { margin: 0 0 14px; padding: 8px 12px; border-radius: 14px; background: #fff4e8; border: 2px dashed #f2b27a; font-size: 18px; }
#m8hud .card .stars { font-size: 46px; letter-spacing: 6px; }
#m8hud .card .coins { font-size: 22px; font-weight: 900; margin: 4px 0 10px; }
#m8hud .card .keys2 { font-size: 18px; font-weight: 900; }
#m8hud .card .keys2 b { display: inline-block; padding: 1px 10px; border-radius: 8px; background: #ffe14d; border: 3px solid #1d1530; }
#m8map { position: absolute; pointer-events: none; }
`;

export class Hud {
  constructor(game) {
    this.game = game;
    this.style = document.createElement('style'); this.style.textContent = CSS; document.head.appendChild(this.style);
    const parent = document.getElementById('hud'), el = (this.root = document.createElement('div'));
    el.id = 'm8hud';
    el.innerHTML = `<div class="left"><div class="call"></div><div class="obj"></div><div class="say"><div class="face"></div><div><b></b><p></p></div></div></div>
      <div class="meters"><div class="meter danger"><span class="ico">🔥</span><div class="bar"><div class="fill"></div></div></div>
        <div class="meter tank"><span class="ico">💧</span><div class="bar"><div class="fill"></div></div></div></div>
      <div class="dash"><div class="speed"><span>0</span> <small>km/h</small></div><div class="siren"></div></div>
      <div class="keys"></div><div class="cross"></div><div class="hold"></div><div class="card"></div>`;
    parent.appendChild(el);
    const q = (s) => el.querySelector(s);
    this.callEl = q('.call'); this.objEl = q('.obj'); this.sayEl = q('.say'); this.faceEl = q('.say .face'); this.whoEl = q('.say b'); this.textEl = q('.say p');
    this.dangerEl = q('.danger'); this.dangerFill = q('.danger .fill'); this.tankEl = q('.tank'); this.tankFill = q('.tank .fill');
    this.dashEl = q('.dash'); this.speedEl = q('.speed'); this.numEl = q('.speed span'); this.sirenEl = q('.siren');
    this.keysEl = q('.keys'); this.crossEl = q('.cross'); this.holdEl = q('.hold'); this.cardEl = q('.card');
    this.map = document.createElement('canvas'); this.map.id = 'm8map'; parent.appendChild(this.map); this.mctx = this.map.getContext('2d');
    this.sayT = 0; this.mapT = 0; this._last = {};
  }

  _set(key, val, fn) { if (this._last[key] === val) return; this._last[key] = val; fn(val); }

  call(text, ringing) {
    this._set('call', text, () => { this.callEl.classList.toggle('on', !!text); if (text) this.callEl.textContent = text; });
    this._set('ring', !!ringing, (r) => this.callEl.classList.toggle('ring', r));
  }
  objective(text) { this._set('obj', text, () => { if (text) this.objEl.textContent = text; this.objEl.classList.toggle('on', !!text); }); }
  say(who, text, secs) {
    this.faceEl.textContent = who.face; this.whoEl.textContent = who.name; this.textEl.textContent = text;
    this.sayEl.style.setProperty('--c', who.color); this.sayEl.classList.add('on'); this.sayT = secs;
  }
  // danger 0…1 or null to hide; hot = at the top and counting
  danger(v, hot) {
    this._set('dOn', v != null, (on) => this.dangerEl.classList.toggle('on', on));
    if (v == null) return;
    this._set('dV', Math.round(v * 100), (p) => { this.dangerFill.style.width = p + '%'; });
    this._set('dHot', !!hot, (h) => this.dangerEl.classList.toggle('hot', h));
  }
  tank(frac, low, filling) {
    this._set('tOn', frac != null, (on) => this.tankEl.classList.toggle('on', on));
    if (frac == null) return;
    this._set('tV', Math.round(frac * 100), (p) => { this.tankFill.style.width = p + '%'; });
    this._set('tLow', !!low && !filling, (l) => this.tankEl.classList.toggle('low', l));
    this._set('tFill', !!filling, (f) => this.tankFill.classList.toggle('filling', f));
  }
  dash(on, kmh, slow, siren) {
    this._set('dashOn', on, () => this.dashEl.classList.toggle('on', on));
    if (!on) return;
    this._set('kmh', Math.round(kmh), (v) => { this.numEl.textContent = v; });
    this._set('slow', slow, () => this.speedEl.classList.toggle('slow', slow));
    this._set('siren', siren, () => { this.sirenEl.classList.toggle('on', siren); this.sirenEl.innerHTML = siren ? '🚨 Siren ON — <b>R</b> off' : '🚨 Press <b>R</b> for the siren'; });
  }
  // [[key, text], …] or null
  keys(list) {
    const html = list ? list.map(([k, t]) => `<span><b>${k}</b>${t}</span>`).join('') : '';
    this._set('keys', html, () => { this.keysEl.innerHTML = html; this.keysEl.classList.toggle('on', !!html); });
  }
  // screen position (px) of where the water lands, or null
  cross(x, y, hit) {
    this._set('cOn', x != null, (on) => this.crossEl.classList.toggle('on', on));
    if (x == null) return;
    this.crossEl.style.left = x + 'px'; this.crossEl.style.top = y + 'px';
    this._set('cHit', !!hit, (h) => this.crossEl.classList.toggle('hit', h));
  }
  // a ring that fills while something is held: progress 0…1, or null to hide
  hold(progress, icon = '✋') {
    this._set('hOn', progress != null, (on) => this.holdEl.classList.toggle('on', on));
    if (progress == null) return;
    this._set('hIco', icon, () => { this.holdEl.textContent = icon; });
    this._set('hP', Math.round(progress * 100), (p) => this.holdEl.style.setProperty('--p', p + '%'));
  }

  failCard(why, hint) { this._card(`<h1>OH NO!</h1><div class="why">${why}</div><div class="hint">💡 ${hint}</div><div class="keys2">Press <b>F</b> to try again &nbsp; <b>H</b> to stop</div>`, '#ff7a1a'); }
  winCard({ stars, coins, note }) {
    this._card(`<h1>FIRE CHIEF!</h1><div class="why">${note}</div><div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>`
      + `<div class="coins">🪙 +${coins} &nbsp; ⛑️ Golden Helmet</div><div class="keys2">Press <b>F</b> to finish</div>`, '#ffc21f');
  }
  _card(html, color) { this.cardEl.innerHTML = html; this.cardEl.style.setProperty('--c', color); this.cardEl.classList.add('on'); }
  hideCard() { this.cardEl.classList.remove('on'); }

  update(dt, marks) {
    if (this.sayT > 0 && (this.sayT -= dt) <= 0) this.sayEl.classList.remove('on');
    if ((this.mapT -= dt) <= 0) { this.mapT = 0.1; this._drawMap(marks); }
  }

  // drawn over the city minimap: { route: [{x, z}], pins: [{ x, z, icon, color, blink }] }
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
      g.setLineDash([4, 3]); g.lineDashOffset = -performance.now() / 60; g.strokeStyle = '#ff7a5a'; g.lineWidth = 2.4; g.stroke();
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
