// Mission 3's own HUD: the patient's heart, comfort smileys, the light ahead, the siren, the action ring, who is
// talking, the fail / results cards, and the route on the minimap. Beacons come from Taxi Dash.
// REQUEST(WP-A): ui.meter / say / markers / cards will replace this.
const CSS = `
#m3hud { position: absolute; inset: 0; pointer-events: none; color: #1d1530; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; }
#m3hud .left { position: absolute; left: 14px; top: 14px; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; max-width: calc(50vw - 180px); }
#m3hud .obj { padding: 8px 16px; border-radius: 16px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 21px; font-weight: 900; }
#m3hud .num { padding: 4px 12px; border-radius: 12px; background: #069d9f; color: #fff; border: 3px solid #1d1530; font-size: 17px; font-weight: 900; }
#m3hud .heart { position: absolute; left: 50%; top: 14px; transform: translateX(-50%); display: none; width: 300px; padding: 8px 14px 10px; border-radius: 18px; background: rgba(255,255,255,0.94); border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; }
#m3hud .heart.on { display: block; }
#m3hud .heart .top { display: flex; align-items: center; gap: 8px; font-size: 17px; font-weight: 900; }
#m3hud .heart .top .h { font-size: 26px; animation: m3beat 0.9s ease-in-out infinite; }
#m3hud .heart .bar { height: 18px; margin-top: 4px; border-radius: 9px; background: #e6e2ee; border: 3px solid #1d1530; overflow: hidden; }
#m3hud .heart .bar i { display: block; height: 100%; width: 100%; background: #35c46a; transition: width 0.2s linear; }
#m3hud .heart .bar i.mid { background: #ffc21f; } #m3hud .heart .bar i.low { background: #ff4d3f; animation: m3pulse 0.5s ease-in-out infinite alternate; }
#m3hud .smile { margin-left: auto; font-size: 22px; letter-spacing: 2px; display: none; }
#m3hud .smile.on { display: block; }
@keyframes m3beat { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.18); } }
@keyframes m3pulse { from { opacity: 1; } to { opacity: 0.55; } }
#m3hud .light { position: absolute; right: 14px; top: 322px; display: none; flex-direction: column; align-items: center; gap: 4px; padding: 8px 10px; border-radius: 16px; background: #20242e; border: 4px solid #1d1530; box-shadow: 0 4px 0 #1d1530; color: #fff; font-size: 14px; font-weight: 900; }
#m3hud .light.on { display: flex; }
#m3hud .light i { width: 26px; height: 26px; border-radius: 50%; background: #3a3f4c; }
#m3hud .light i.lit.r { background: #ff3b30; box-shadow: 0 0 14px #ff3b30; } #m3hud .light i.lit.y { background: #ffc21f; box-shadow: 0 0 14px #ffc21f; } #m3hud .light i.lit.g { background: #35e06a; box-shadow: 0 0 14px #35e06a; }
#m3hud .siren { position: absolute; left: 14px; bottom: 46px; padding: 6px 14px; border-radius: 14px; background: #3a3f4c; color: #fff; border: 4px solid #1d1530; box-shadow: 0 4px 0 #1d1530; font-size: 19px; font-weight: 900; }
#m3hud .siren.on { background: #2c7be8; animation: m3blue 0.6s steps(2) infinite; }
@keyframes m3blue { 0% { background: #2c7be8; } 50% { background: #ff4d3f; } }
#m3hud .speed { position: absolute; left: 14px; bottom: 92px; padding: 2px 12px; border-radius: 12px; background: rgba(29, 21, 48, 0.75); color: #fff; font-size: 19px; font-weight: 900; }
#m3hud .speed.fast { background: #ff4d3f; }
#m3hud .talk { max-width: 470px; padding: 10px 16px; border-radius: 18px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; opacity: 0; transform: translateY(-6px); transition: opacity 0.25s, transform 0.25s; font-size: 19px; font-weight: 900; line-height: 1.25; }
#m3hud .talk.on { opacity: 1; transform: none; }
#m3hud .talk b { color: var(--c, #069d9f); }
#m3hud .act { position: absolute; right: 26px; bottom: 70px; display: none; flex-direction: column; align-items: center; gap: 8px; }
#m3hud .act.on { display: flex; }
#m3hud .ring { width: 124px; height: 124px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: conic-gradient(#35c46a calc(var(--p) * 360deg), #fff 0); border: 5px solid #1d1530; box-shadow: 0 6px 0 #1d1530; }
#m3hud .ring span { width: 92px; height: 92px; border-radius: 50%; background: #fff; border: 4px solid #1d1530; display: flex; align-items: center; justify-content: center; font-size: 46px; }
#m3hud .act.beat .ring { transform: scale(var(--s)); }
#m3hud .act.beat.go .ring span { background: #bff5cf; }
#m3hud .act .lab { padding: 6px 18px; border-radius: 14px; background: #ffe14d; border: 4px solid #1d1530; box-shadow: 0 4px 0 #1d1530; font-size: 22px; font-weight: 900; }
#m3hud .act .lab b { color: #e8352c; }
#m3hud .toast { position: absolute; left: 50%; top: 106px; transform: translateX(-50%); padding: 8px 20px; border-radius: 14px; background: #ff5a1f; color: #fff; border: 4px solid #1d1530; font-size: 21px; font-weight: 900; opacity: 0; transition: opacity 0.2s; }
#m3hud .toast.on { opacity: 1; }
#m3hud .card { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(560px, 90vw); padding: 18px 26px 20px; border-radius: 26px; background: rgba(255, 255, 255, 0.97); border: 5px solid #1d1530; box-shadow: 0 9px 0 #1d1530; text-align: center; font-size: 19px; font-weight: 900; }
#m3hud .card.hidden { display: none; }
#m3hud .card h2 { margin: 0 0 6px; font: italic 900 52px/1 Impact, "Arial Black", sans-serif; color: var(--c, #ff5a1f); -webkit-text-stroke: 3px #1d1530; paint-order: stroke fill; text-shadow: 0 5px 0 #1d1530; transform: rotate(-2deg); }
#m3hud .card .hint { margin: 10px 0; padding: 8px 12px; border-radius: 14px; background: #eef4ff; border: 2px dashed #9fb4d8; font-size: 17px; }
#m3hud .card table { width: 100%; border-collapse: collapse; font-size: 17px; }
#m3hud .card td { padding: 3px 4px; border-bottom: 2px dashed #d8d4e4; text-align: left; } #m3hud .card td.n { text-align: right; white-space: nowrap; }
#m3hud .card .stars { font-size: 46px; letter-spacing: 4px; color: #e0a800; } #m3hud .card .keys { margin-top: 12px; } #m3hud .card .keys b { color: #e8352c; }
#m3map { position: absolute; pointer-events: none; }
`;

export class Hud {
  constructor(game) {
    this.game = game; this._last = {}; this.talkT = 0; this.toastT = 0; this.mapT = 0; this.queue = [];
    this.style = document.createElement('style'); this.style.textContent = CSS; document.head.appendChild(this.style);
    const hud = document.getElementById('hud');
    this.el = document.createElement('div'); this.el.id = 'm3hud';
    this.el.innerHTML = `<div class="left"><div class="obj"></div><div class="num"></div><div class="talk"></div></div>
      <div class="heart"><div class="top"><span class="h">❤️</span><span class="who"></span><span class="smile"></span></div><div class="bar"><i></i></div></div>
      <div class="light"><i class="r"></i><i class="y"></i><i class="g"></i><span></span></div>
      <div class="speed"></div><div class="siren"></div>
      <div class="act"><div class="ring"><span></span></div><div class="lab"></div></div>
      <div class="toast"></div><div class="card hidden"></div>`;
    hud.appendChild(this.el);
    const q = (s) => this.el.querySelector(s);
    this.objEl = q('.obj'); this.numEl = q('.num'); this.heartEl = q('.heart'); this.whoEl = q('.who'); this.smileEl = q('.smile'); this.barEl = q('.bar i');
    this.lightEl = q('.light'); this.lampEls = { R: q('.light .r'), Y: q('.light .y'), G: q('.light .g') }; this.lightTxt = q('.light span');
    this.speedEl = q('.speed'); this.sirenEl = q('.siren'); this.talkEl = q('.talk'); this.actEl = q('.act'); this.ringEl = q('.ring'); this.iconEl = q('.ring span'); this.labEl = q('.lab');
    this.toastEl = q('.toast'); this.cardEl = q('.card');
    this.map = document.createElement('canvas'); this.map.id = 'm3map'; hud.appendChild(this.map); this.mctx = this.map.getContext('2d');
    this.counter(''); this.objective(''); this.siren(false); this.heart(null); this.light(null); this.act(null); this.speed(null);
  }

  _set(key, val, fn) { if (this._last[key] === val) return; this._last[key] = val; fn(val); }

  objective(text) { this._set('obj', text || '', (t) => { this.objEl.textContent = t ? '🎯 ' + t : ''; this.objEl.style.display = t ? '' : 'none'; }); }
  counter(text) { this._set('num', text || '', (t) => { this.numEl.textContent = t; this.numEl.style.display = t ? '' : 'none'; }); }

  // value 0..100; null hides. smileys: comfort 0..3, shown only with a patient on board
  heart(value, who = '', smileys = null) {
    this._set('hOn', value !== null, (on) => this.heartEl.classList.toggle('on', on));
    if (value === null) return;
    this._set('hw', who, () => { this.whoEl.textContent = who; });
    this._set('hb', Math.round(value), (v) => { this.barEl.style.width = v + '%'; this.barEl.className = v < 25 ? 'low' : v < 50 ? 'mid' : ''; });
    this._set('hs', smileys === null ? '' : '😊'.repeat(smileys) + '😟'.repeat(3 - smileys), (t) => { this.smileEl.textContent = t; this.smileEl.classList.toggle('on', !!t); });
  }

  siren(on) { this._set('si', on, () => { this.sirenEl.classList.toggle('on', on); this.sirenEl.textContent = on ? '🚨 Siren ON (R)' : '🔇 Siren off (R)'; }); }
  speed(kmh, limit = 0) {
    this._set('spOn', kmh !== null, (on) => { this.speedEl.style.display = on ? '' : 'none'; });
    if (kmh === null) return;
    const fast = limit > 0 && kmh > limit;
    this._set('sp', Math.round(kmh) + '/' + limit + fast, () => { this.speedEl.textContent = `${Math.round(kmh)} km/h${limit ? ` · slow at red: ${limit}` : ''}`; this.speedEl.classList.toggle('fast', fast); });
  }
  light(a, sirenOn) {
    const k = a ? a.state + Math.round(a.dist) + sirenOn : '';
    this._set('li', k, () => {
      this.lightEl.classList.toggle('on', !!a);
      if (!a) return;
      for (const s in this.lampEls) this.lampEls[s].classList.toggle('lit', s === a.state);
      this.lightTxt.textContent = a.state === 'R' && sirenOn ? 'SLOW!' : Math.max(0, Math.round(a.dist)) + ' m';
    });
  }

  say(who, text, secs = 4.5) {
    this.talkEl.innerHTML = `<b style="--c:${who.color || '#069d9f'}">${who.icon} ${who.name}:</b> ${text}`;
    this.talkEl.classList.add('on'); this.talkT = secs;
    this.game.audio.speak(text.replace(/\*/g, ''), who.pitch || 1, 1);
  }
  toast(text, color = '#ff5a1f', secs = 2.4) { this.toastEl.textContent = text; this.toastEl.style.background = color; this.toastEl.classList.add('on'); this.toastT = secs; }

  // the big round action button: p = progress 0..1, null hides. mode 'beat' pulses with s and turns green when go
  act(a) {
    this._set('aOn', !!a, (on) => this.actEl.classList.toggle('on', on));
    if (!a) return;
    this.ringEl.style.setProperty('--p', a.p || 0); this.ringEl.style.setProperty('--s', a.s || 1);
    this.actEl.classList.toggle('beat', a.mode === 'beat'); this.actEl.classList.toggle('go', !!a.go);
    this._set('aIc', a.icon, (t) => { this.iconEl.textContent = t; });
    this._set('aLa', a.label, (t) => { this.labEl.innerHTML = t; });
  }

  card(html, color) {
    if (!html) { this.cardEl.classList.add('hidden'); return; }
    this.cardEl.innerHTML = html; this.cardEl.style.setProperty('--c', color || '#ff5a1f'); this.cardEl.classList.remove('hidden');
  }

  update(dt, marks) {
    if (this.talkT > 0 && (this.talkT -= dt) <= 0) this.talkEl.classList.remove('on');
    if (this.toastT > 0 && (this.toastT -= dt) <= 0) this.toastEl.classList.remove('on');
    this.mapT -= dt; if (this.mapT <= 0) { this.mapT = 0.1; this._drawMap(marks); }
  }

  // over the city minimap: the dotted route and the pins
  _drawMap(m) {
    const mm = document.getElementById('minimap'), ui = this.game.ui;
    if (!mm || !ui.mx) return;
    const c = this.map, g = this.mctx;
    if (c.width !== mm.width || c.height !== mm.height) { c.width = mm.width; c.height = mm.height; }
    const l = mm.offsetLeft + mm.clientLeft + 'px', t = mm.offsetTop + mm.clientTop + 'px', w = mm.clientWidth + 'px', h = mm.clientHeight + 'px';
    if (c.style.left !== l) Object.assign(c.style, { left: l, top: t, width: w, height: h });
    g.clearRect(0, 0, c.width, c.height);
    if (m.route && m.route.length > 1) {
      g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
      m.route.forEach((p, i) => (i ? g.lineTo(ui.mx(p.x), ui.mz(p.z)) : g.moveTo(ui.mx(p.x), ui.mz(p.z))));
      g.strokeStyle = '#1d1530'; g.lineWidth = 4; g.stroke();
      g.setLineDash([4, 3]); g.lineDashOffset = -performance.now() / 60; g.strokeStyle = m.color; g.lineWidth = 2.4; g.stroke(); g.restore();
    }
    for (const p of m.pins) {
      const x = ui.mx(p.x), y = ui.mz(p.z);
      g.fillStyle = p.color; g.strokeStyle = '#1d1530'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.stroke();
      g.font = '9px "Segoe UI Emoji", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(p.icon, x, y + 0.5);
    }
    if (m.amb) { const x = ui.mx(m.amb.x), y = ui.mz(m.amb.z); g.fillStyle = '#1d1530'; g.fillRect(x - 4, y - 4, 8, 8); g.fillStyle = '#069d9f'; g.fillRect(x - 3, y - 3, 6, 6); }
  }

  dispose() { this.el.remove(); this.map.remove(); this.style.remove(); }
}
