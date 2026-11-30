// Prisoner Transport's HUD: what to do, who is talking, the bolts on Rusty's door, speed / siren / the light ahead, the
// chase clock, the cards, and the route drawn over the minimap.
// REQUEST(WP-A): ui.objective / say / meter / trafficLight / speedo / timer / cards / markers should replace this.

const CSS = `
#m4hud { position: absolute; inset: 0; pointer-events: none; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; color: #1d1530; }
#m4hud .left { position: absolute; left: 14px; top: 14px; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; max-width: min(460px, 36vw); }
#m4hud .obj { padding: 8px 16px; border-radius: 16px; background: #ffe14d; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 21px; font-weight: 900; opacity: 0; transform: translateY(-10px); transition: opacity .25s, transform .25s; }
#m4hud .obj.on { opacity: 1; transform: none; }
#m4hud .say { display: flex; gap: 10px; align-items: flex-start; padding: 10px 16px 10px 10px; border-radius: 20px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; opacity: 0; transform: translateX(-20px); transition: opacity .25s, transform .25s; }
#m4hud .say.on { opacity: 1; transform: none; }
#m4hud .say .face { flex: none; width: 52px; height: 52px; border-radius: 50%; background: var(--c); border: 3px solid #1d1530; font-size: 32px; line-height: 50px; text-align: center; }
#m4hud .say b { display: block; font-size: 15px; color: var(--c); -webkit-text-stroke: .5px #1d1530; paint-order: stroke fill; }
#m4hud .say p { margin: 2px 0 0; font-size: 20px; font-weight: 900; line-height: 1.25; }
#m4hud .top { position: absolute; left: 50%; top: 12px; transform: translateX(-50%); display: flex; gap: 12px; align-items: flex-start; }
#m4hud .clock { padding: 2px 22px; border-radius: 999px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font: 900 40px/1.15 Impact, "Arial Black", sans-serif; display: none; }
#m4hud .clock.on { display: block; }
#m4hud .clock.warn { background: #ff5a4f; color: #fff; }
#m4hud .rattle { display: none; padding: 5px 14px 7px; border-radius: 18px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; text-align: center; font-size: 14px; font-weight: 900; }
#m4hud .rattle.on { display: block; }
#m4hud .rattle .bolts { display: flex; gap: 6px; justify-content: center; font-size: 28px; line-height: 1.2; }
#m4hud .rattle .bolts i { font-style: normal; transition: transform .3s, opacity .3s; }
#m4hud .rattle .bolts i.off { opacity: .22; transform: translateY(9px) rotate(70deg); }
#m4hud .rattle.hit { animation: m4shake .45s; background: #ffd9d2; }
#m4hud .rattle.last { background: #ffcfc9; }
@keyframes m4shake { 0%, 100% { transform: none; } 20%, 60% { transform: translateX(-7px) rotate(-2deg); } 40%, 80% { transform: translateX(7px) rotate(2deg); } }
#m4hud .light { display: none; flex-direction: column; align-items: center; gap: 4px; padding: 8px 10px 5px; border-radius: 16px; background: #20242e; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; color: #fff; }
#m4hud .light.on { display: flex; }
#m4hud .light i { width: 24px; height: 24px; border-radius: 50%; background: #3a3f4c; border: 2px solid #11131a; }
#m4hud .light i.r.lit { background: #ff3b30; box-shadow: 0 0 16px #ff3b30; } #m4hud .light i.y.lit { background: #ffc21f; box-shadow: 0 0 16px #ffc21f; } #m4hud .light i.g.lit { background: #35e06a; box-shadow: 0 0 16px #35e06a; }
#m4hud .light span { font-size: 13px; font-weight: 900; min-height: 16px; }
#m4hud .dash { position: absolute; left: 14px; bottom: 46px; display: none; gap: 8px; align-items: center; }
#m4hud .dash.on { display: flex; }
#m4hud .speed { padding: 4px 14px; border-radius: 16px; background: rgba(29, 21, 48, .8); color: #fff; font: italic 900 30px Impact, "Arial Black", sans-serif; }
#m4hud .speed small { font: 900 13px "Comic Sans MS", sans-serif; }
#m4hud .speed.slow { background: #e8352c; }
#m4hud .siren { padding: 6px 14px; border-radius: 16px; background: rgba(29, 21, 48, .8); color: #fff; font-size: 17px; font-weight: 900; border: 3px solid transparent; }
#m4hud .siren b { color: #ffe14d; }
#m4hud .siren.on { animation: m4siren .4s steps(1) infinite; }
@keyframes m4siren { 0% { background: #e8352c; } 50% { background: #2f7bff; } }
#m4hud .card { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) scale(.6); width: min(520px, 90vw); padding: 18px 26px 20px; border-radius: 28px; background: #fff; border: 5px solid #1d1530; box-shadow: 0 10px 0 #1d1530; text-align: center; opacity: 0; transition: opacity .25s, transform .3s cubic-bezier(.2, 1.6, .4, 1); }
#m4hud .card.on { opacity: 1; transform: translate(-50%, -50%) scale(1); }
#m4hud .card h1 { margin: 0; font: italic 900 60px/1 Impact, "Arial Black", sans-serif; color: var(--c, #ff5a1f); -webkit-text-stroke: 3px #1d1530; paint-order: stroke fill; text-shadow: 0 5px 0 #1d1530; transform: rotate(-3deg); }
#m4hud .card .why { margin: 12px 0 6px; font-size: 26px; font-weight: 900; }
#m4hud .card .hint { margin: 0 0 14px; padding: 8px 12px; border-radius: 14px; background: #eef4ff; border: 2px dashed #9fb4d8; font-size: 18px; }
#m4hud .card .stars { font-size: 46px; letter-spacing: 6px; }
#m4hud .card .coins { font-size: 22px; font-weight: 900; margin: 4px 0 10px; }
#m4hud .card .keys { font-size: 18px; font-weight: 900; }
#m4hud .card .keys b { display: inline-block; padding: 1px 10px; border-radius: 8px; background: #ffe14d; border: 3px solid #1d1530; }
#m4map { position: absolute; pointer-events: none; }
`;

export class Hud {
  constructor(game, bolts) {
    this.game = game; this.bolts = bolts;
    this.style = document.createElement('style'); this.style.textContent = CSS; document.head.appendChild(this.style);
    const parent = document.getElementById('hud'), el = (this.root = document.createElement('div'));
    el.id = 'm4hud';
    el.innerHTML = `<div class="left"><div class="obj"></div><div class="say"><div class="face"></div><div><b></b><p></p></div></div></div>
      <div class="top"><div class="rattle"><div>🚪 Back door</div><div class="bolts">${'<i>🔩</i>'.repeat(bolts)}</div></div>
        <div class="clock"></div><div class="light"><i class="r"></i><i class="y"></i><i class="g"></i><span></span></div></div>
      <div class="dash"><div class="speed"><span>0</span> <small>km/h</small></div><div class="siren"></div></div>
      <div class="card"></div>`;
    parent.appendChild(el);
    const q = (s) => el.querySelector(s);
    this.objEl = q('.obj'); this.sayEl = q('.say'); this.faceEl = q('.say .face'); this.whoEl = q('.say b'); this.textEl = q('.say p');
    this.rattleEl = q('.rattle'); this.boltEls = [...el.querySelectorAll('.bolts i')]; this.clockEl = q('.clock');
    this.lightEl = q('.light'); this.lamps = { R: q('.light .r'), Y: q('.light .y'), G: q('.light .g') }; this.lightText = q('.light span');
    this.dashEl = q('.dash'); this.speedEl = q('.speed'); this.numEl = q('.speed span'); this.sirenEl = q('.siren'); this.cardEl = q('.card');
    this.map = document.createElement('canvas'); this.map.id = 'm4map'; parent.appendChild(this.map); this.mctx = this.map.getContext('2d');
    this.sayT = 0; this.mapT = 0; this._last = {};
  }

  // only touch the page when something changed
  _set(key, val, fn) { if (this._last[key] === val) return; this._last[key] = val; fn(val); }

  objective(text) { this._set('obj', text, () => { if (text) this.objEl.textContent = text; this.objEl.classList.toggle('on', !!text); }); }
  say(who, text, secs) {
    this.faceEl.textContent = who.face; this.whoEl.textContent = who.name; this.textEl.textContent = text;
    this.sayEl.style.setProperty('--c', who.color); this.sayEl.classList.add('on'); this.sayT = secs;
  }
  // loose: how many bolts are out
  rattle(on, loose = 0) {
    this._set('rOn', on, () => this.rattleEl.classList.toggle('on', on));
    this._set('loose', loose, () => {
      this.boltEls.forEach((b, i) => b.classList.toggle('off', i >= this.bolts - loose));
      this.rattleEl.classList.toggle('last', loose >= this.bolts - 1);
    });
  }
  rattleHit() { this.rattleEl.classList.remove('hit'); void this.rattleEl.offsetWidth; this.rattleEl.classList.add('hit'); }
  // secs null hides it
  clock(secs) {
    this._set('clock', secs == null ? null : Math.max(0, Math.ceil(secs)), (s) => {
      this.clockEl.classList.toggle('on', s != null);
      if (s == null) return;
      this.clockEl.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      this.clockEl.classList.toggle('warn', s <= 10);
      if (s <= 10 && s > 0) this.game.audio.tone(880, 0.06, { type: 'square', vol: 0.06 });
    });
  }
  light(state, dist, text) {
    this._set('lOn', !!state, (on) => this.lightEl.classList.toggle('on', on));
    if (!state) return;
    this._set('light', state, () => { for (const k in this.lamps) this.lamps[k].classList.toggle('lit', k === state); });
    this._set('lText', text || `${Math.max(0, Math.round(dist / 5) * 5)} m`, (t) => { this.lightText.textContent = t; });
  }
  dash(on, kmh, slow, siren) {
    this._set('dOn', on, () => this.dashEl.classList.toggle('on', on));
    if (!on) return;
    this._set('kmh', Math.round(kmh), (v) => { this.numEl.textContent = v; });
    this._set('slow', slow, () => this.speedEl.classList.toggle('slow', slow));
    this._set('siren', siren, () => { this.sirenEl.classList.toggle('on', siren); this.sirenEl.innerHTML = siren ? '🚨 Siren ON — <b>R</b> off' : '🚨 Press <b>R</b> for the siren'; });
  }

  failCard(why, hint) { this._card(`<h1>OOPS!</h1><div class="why">${why}</div><div class="hint">💡 ${hint}</div><div class="keys">Press <b>F</b> to try again &nbsp; <b>H</b> to stop</div>`, '#ff5a1f'); }
  winCard({ stars, coins, note }) {
    this._card(`<h1>PRISON SAFE!</h1><div class="why">${note}</div><div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>`
      + `<div class="coins">🪙 +${coins} &nbsp; 🎖️ Police Badge</div><div class="keys">Press <b>F</b> to finish</div>`, '#2f7bff');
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
      g.setLineDash([4, 3]); g.lineDashOffset = -performance.now() / 60; g.strokeStyle = '#57b4ff'; g.lineWidth = 2.4; g.stroke();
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
