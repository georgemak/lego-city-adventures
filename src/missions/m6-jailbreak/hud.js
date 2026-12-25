// Jailbreak Patrol's HUD: what to do, who is talking, the villain strip (who is still free and how long until they reach
// their bridge), speed and siren, the siren-tag meter, the alarm flash, the cards, and the marks drawn over the
// minimap (and a big map while Tab is held): villains with countdowns, their way ahead, the bridges, the GPS line.
// REQUEST(WP-A): ui.objective / say / counter / markers (labels, routes, blink) / bigMap / cards should replace this.

const CSS = `
#m6hud { position: absolute; inset: 0; pointer-events: none; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; color: #1d1530; }
#m6hud .left { position: absolute; left: 14px; top: 14px; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; max-width: min(460px, 36vw); }
#m6hud .obj { padding: 8px 16px; border-radius: 16px; background: #ffe14d; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 21px; font-weight: 900; opacity: 0; transform: translateY(-10px); transition: opacity .25s, transform .25s; }
#m6hud .obj.on { opacity: 1; transform: none; }
#m6hud .say { display: flex; gap: 10px; align-items: flex-start; padding: 10px 16px 10px 10px; border-radius: 20px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; opacity: 0; transform: translateX(-20px); transition: opacity .25s, transform .25s; }
#m6hud .say.on { opacity: 1; transform: none; }
#m6hud .say .face { flex: none; width: 52px; height: 52px; border-radius: 50%; background: var(--c); border: 3px solid #1d1530; font-size: 32px; line-height: 50px; text-align: center; }
#m6hud .say b { display: block; font-size: 15px; color: var(--c); -webkit-text-stroke: .5px #1d1530; paint-order: stroke fill; }
#m6hud .say p { margin: 2px 0 0; font-size: 20px; font-weight: 900; line-height: 1.25; }
#m6hud .strip { position: absolute; left: 50%; top: 12px; transform: translateX(-50%); width: max-content; display: none; gap: 8px; align-items: stretch; }
#m6hud .strip.on { display: flex; }
#m6hud.chase .left { top: 106px; } /* under the villain strip: side by side they overlap on a 1280 screen */
#m6hud .count { padding: 4px 14px; border-radius: 18px; background: #e8352c; color: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font: 900 30px/1.3 Impact, "Arial Black", sans-serif; }
#m6hud .chip { min-width: 78px; padding: 3px 10px 4px; border-radius: 16px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; text-align: center; line-height: 1.1; }
#m6hud .chip i { display: block; font-style: normal; font-size: 24px; }
#m6hud .chip b { display: block; font-size: 13px; }
#m6hud .chip span { display: block; font: 900 20px Impact, "Arial Black", sans-serif; }
#m6hud .chip.urgent { background: #ffd9d2; animation: m6blink .5s steps(1) infinite; }
#m6hud .chip.held span { color: #2c5fd6; }
#m6hud .chip.done { background: #c9f2cf; opacity: .75; }
#m6hud .chip.lost { background: #d8d8de; opacity: .6; }
@keyframes m6blink { 50% { border-color: #e8352c; background: #fff; } }
#m6hud .tag { position: absolute; left: 50%; bottom: 120px; transform: translateX(-50%); display: none; padding: 6px 16px; border-radius: 18px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 20px; font-weight: 900; text-align: center; }
#m6hud .tag.on { display: block; }
#m6hud .tag .bar { margin-top: 4px; width: 240px; height: 14px; border-radius: 8px; background: #e4e7ee; border: 2px solid #1d1530; overflow: hidden; }
#m6hud .tag .bar div { height: 100%; width: 0; background: linear-gradient(90deg, #2f7bff, #e8352c); }
#m6hud .dash { position: absolute; left: 14px; bottom: 46px; display: none; gap: 8px; align-items: center; }
#m6hud .dash.on { display: flex; }
#m6hud .speed { padding: 4px 14px; border-radius: 16px; background: rgba(29, 21, 48, .8); color: #fff; font: italic 900 30px Impact, "Arial Black", sans-serif; }
#m6hud .speed small { font: 900 13px "Comic Sans MS", sans-serif; }
#m6hud .siren { padding: 6px 14px; border-radius: 16px; background: rgba(29, 21, 48, .8); color: #fff; font-size: 17px; font-weight: 900; }
#m6hud .siren b { color: #ffe14d; }
#m6hud .siren.on { animation: m6siren .4s steps(1) infinite; }
@keyframes m6siren { 0% { background: #e8352c; } 50% { background: #2f7bff; } }
#m6hud .flash { position: absolute; inset: 0; background: radial-gradient(circle, rgba(232, 53, 44, 0) 40%, rgba(232, 53, 44, .55)); opacity: 0; }
#m6hud .flash.on { animation: m6alarm .5s steps(1) infinite; }
@keyframes m6alarm { 0% { opacity: 1; } 50% { opacity: .15; } }
#m6hud .card { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) scale(.6); width: min(540px, 90vw); padding: 18px 26px 20px; border-radius: 28px; background: #fff; border: 5px solid #1d1530; box-shadow: 0 10px 0 #1d1530; text-align: center; opacity: 0; transition: opacity .25s, transform .3s cubic-bezier(.2, 1.6, .4, 1); }
#m6hud .card.on { opacity: 1; transform: translate(-50%, -50%) scale(1); }
#m6hud .card h1 { margin: 0; font: italic 900 58px/1 Impact, "Arial Black", sans-serif; color: var(--c, #ff5a1f); -webkit-text-stroke: 3px #1d1530; paint-order: stroke fill; text-shadow: 0 5px 0 #1d1530; transform: rotate(-3deg); }
#m6hud .card .why { margin: 12px 0 6px; font-size: 25px; font-weight: 900; }
#m6hud .card .hint { margin: 0 0 14px; padding: 8px 12px; border-radius: 14px; background: #eef4ff; border: 2px dashed #9fb4d8; font-size: 18px; }
#m6hud .card .stars { font-size: 46px; letter-spacing: 6px; }
#m6hud .card .coins { font-size: 22px; font-weight: 900; margin: 4px 0 10px; }
#m6hud .card .keys { font-size: 18px; font-weight: 900; }
#m6hud .card .keys b { display: inline-block; padding: 1px 10px; border-radius: 8px; background: #ffe14d; border: 3px solid #1d1530; }
#m6hud .card .opts { display: flex; gap: 14px; justify-content: center; margin: 12px 0; }
#m6hud .card .opts div { flex: 1; padding: 10px; border-radius: 16px; border: 4px solid #1d1530; font-size: 19px; font-weight: 900; background: #eef4ff; }
#m6hud .card .opts div b { display: block; font-size: 30px; }
#m6hud .card.on .opts > div { pointer-events: auto; cursor: pointer; transition: transform .15s; }
#m6hud .card .opts > div.hi { background: #ffe14d; transform: translateY(-4px) scale(1.05); }
#m6hud .maphint { position: absolute; display: none; font-size: 12px; font-weight: 900; color: #fff; text-shadow: 0 1px 2px #1d1530; }
#m6map, #m6big { position: absolute; pointer-events: none; }
#m6big { display: none; left: 50%; top: 50%; transform: translate(-50%, -50%); border: 5px solid #1d1530; border-radius: 18px; box-shadow: 0 10px 0 #1d1530; background: #4fb4ea; }
`;

const fmt = (s) => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
export { fmt };

export class Hud {
  constructor(game) {
    this.game = game;
    this.style = document.createElement('style'); this.style.textContent = CSS; document.head.appendChild(this.style);
    const parent = document.getElementById('hud'), el = (this.root = document.createElement('div'));
    el.id = 'm6hud';
    el.innerHTML = `<div class="flash"></div><div class="left"><div class="obj"></div><div class="say"><div class="face"></div><div><b></b><p></p></div></div></div>
      <div class="strip"><div class="count"></div></div>
      <div class="tag"><div class="txt"></div><div class="bar"><div></div></div></div>
      <div class="dash"><div class="speed"><span>0</span> <small>km/h</small></div><div class="siren"></div></div>
      <div class="card"></div>`;
    parent.appendChild(el);
    const q = (s) => el.querySelector(s);
    this.objEl = q('.obj'); this.sayEl = q('.say'); this.faceEl = q('.say .face'); this.whoEl = q('.say b'); this.textEl = q('.say p');
    this.stripEl = q('.strip'); this.countEl = q('.count'); this.tagEl = q('.tag'); this.tagTxt = q('.tag .txt'); this.tagBar = q('.tag .bar div');
    this.dashEl = q('.dash'); this.numEl = q('.speed span'); this.sirenEl = q('.siren'); this.cardEl = q('.card'); this.flashEl = q('.flash');
    this.map = document.createElement('canvas'); this.map.id = 'm6map'; parent.appendChild(this.map); this.mctx = this.map.getContext('2d');
    this.big = document.createElement('canvas'); this.big.id = 'm6big'; parent.appendChild(this.big); this.bctx = this.big.getContext('2d');
    this.chips = new Map(); this.sayT = 0; this.mapT = 0; this._last = {}; this.bigOn = false; this.cardOn = false;
  }

  _set(key, val, fn) { if (this._last[key] === val) return; this._last[key] = val; fn(val); }

  objective(text) { this._set('obj', text, () => { if (text) this.objEl.textContent = text; this.objEl.classList.toggle('on', !!text); }); }
  say(who, text, secs) {
    this.faceEl.textContent = who.face; this.whoEl.textContent = who.name; this.textEl.textContent = text;
    this.sayEl.style.setProperty('--c', who.color); this.sayEl.classList.add('on'); this.sayT = secs;
  }
  alarm(on) { this._set('alarm', on, () => this.flashEl.classList.toggle('on', on)); }

  // the villain strip: list = [{ id, face, name, state, eta, urgent }] or null to hide it
  strip(list, caught, total) {
    this._set('stripOn', !!list, (on) => { this.stripEl.classList.toggle('on', on); this.root.classList.toggle('chase', on); });
    if (!list) return;
    this._set('count', `${caught}/${total}`, (t) => { this.countEl.textContent = `🦹 ${t}`; });
    for (const v of list) {
      let c = this.chips.get(v.id);
      if (!c) { c = document.createElement('div'); c.className = 'chip'; c.innerHTML = `<i>${v.face}</i><b>${v.name}</b><span></span>`; this.stripEl.appendChild(c); this.chips.set(v.id, { el: c, span: c.querySelector('span'), k: '' }); c = this.chips.get(v.id); }
      const label = v.state === 'caught' || v.state === 'gone' ? '✅' : v.state === 'escaped' ? '❌' : v.state === 'waiting' ? '🔒' : fmt(v.eta);
      const cls = 'chip' + (v.state === 'caught' || v.state === 'gone' ? ' done' : v.state === 'escaped' ? ' lost' : v.urgent ? ' urgent' : '') + (v.state === 'held' ? ' held' : '');
      const k = label + cls;
      if (c.k !== k) { c.k = k; c.span.textContent = label; c.el.className = cls; }
    }
  }
  // the siren-tag meter: who and how full (0..1), or null
  tag(name, k) {
    this._set('tagOn', !!name, (on) => this.tagEl.classList.toggle('on', on));
    if (!name) return;
    this._set('tagTxt', name, (n) => { this.tagTxt.textContent = `🚨 Siren tag: stay behind ${n}!`; });
    this._set('tagK', Math.round(k * 50), (p) => { this.tagBar.style.width = `${p * 2}%`; });
  }
  dash(on, kmh, siren) {
    this._set('dOn', on, () => this.dashEl.classList.toggle('on', on));
    if (!on) return;
    this._set('kmh', Math.round(kmh), (v) => { this.numEl.textContent = v; });
    this._set('siren', siren, () => { this.sirenEl.classList.toggle('on', siren); this.sirenEl.innerHTML = siren ? '🚨 Siren ON — <b>R</b> off' : '🚨 Press <b>R</b> for the siren'; });
  }

  failCard(why, hint) { this._card(`<h1>OH NO!</h1><div class="why">${why}</div><div class="hint">💡 ${hint}</div><div class="keys">Press <b>F</b> to try again &nbsp; <b>H</b> to stop</div>`, '#ff5a1f'); }
  winCard({ stars, coins, note }) {
    this._card(`<h1>ALL CAUGHT!</h1><div class="why">${note}</div><div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>`
      + `<div class="coins">🪙 +${coins} &nbsp; 🎖️ Hero of Brick City</div><div class="keys">Press <b>F</b> to finish</div>`, '#2f7bff');
  }
  choiceCard() {
    this._card(`<h1>JAILBREAK PATROL</h1><div class="why">How tricky?</div><div class="opts"><div><b>1</b>🙂 Easy<br>4 villains</div><div><b>2</b>😎 Normal<br>5 villains, faster</div></div>`
      + `<div class="keys">Press <b>1</b> or <b>2</b> — or <b>A</b> / <b>D</b> and <b>F</b></div>`, '#e8352c');
    this.opts = [...this.cardEl.querySelectorAll('.opts > div')]; this.picked = 0;
    this.opts.forEach((o, i) => { o.onclick = () => { this.picked = i + 1; }; });
    this.choiceHi(1);
  }
  // the lit-up choice (1 Easy, 2 Normal): F takes it
  choiceHi(n) { this.hi = n; this.opts.forEach((o, i) => o.classList.toggle('hi', i + 1 === n)); }
  _card(html, color) { this.cardEl.innerHTML = html; this.cardEl.style.setProperty('--c', color); this.cardEl.classList.add('on'); this.cardOn = true; }
  hideCard() { this.cardEl.classList.remove('on'); this.cardOn = false; }

  // marks: { route: [{x,z}] (the GPS line), trails: [[{x,z}…]] (villains' way ahead), pins: [{ x, z, color, face, label, blink, ring (0..1), kind }] }
  update(dt, marks, bigMap) {
    if (this.sayT > 0 && (this.sayT -= dt) <= 0) this.sayEl.classList.remove('on');
    if (bigMap !== this.bigOn) { this.bigOn = bigMap; this.big.style.display = bigMap ? 'block' : 'none'; this.mapT = 0; }
    if ((this.mapT -= dt) <= 0) { this.mapT = 0.1; this._drawMini(marks); if (this.bigOn) this._drawBig(marks); }
  }

  _drawMini(m) {
    const mm = document.getElementById('minimap'), ui = this.game.ui;
    if (!mm || !ui.mx) return;
    const c = this.map, g = this.mctx;
    if (c.width !== mm.width || c.height !== mm.height) { c.width = mm.width; c.height = mm.height; }
    const l = mm.offsetLeft + mm.clientLeft + 'px', t = mm.offsetTop + mm.clientTop + 'px';
    if (c.style.left !== l || c.style.top !== t) Object.assign(c.style, { left: l, top: t, width: mm.clientWidth + 'px', height: mm.clientHeight + 'px' });
    g.clearRect(0, 0, c.width, c.height);
    this._marks(g, ui.mx, ui.mz, 1, m, c.width, c.height);
  }

  _drawBig(m) {
    const ui = this.game.ui; if (!ui.mapBase) return;
    const H = Math.min(window.innerHeight * 0.86, 900), S = H / 296, W = 156 * S, c = this.big, g = this.bctx;
    if (c.width !== Math.round(W) || c.height !== Math.round(H)) { c.width = Math.round(W); c.height = Math.round(H); c.style.width = c.width + 'px'; c.style.height = c.height + 'px'; }
    g.clearRect(0, 0, c.width, c.height);
    g.imageSmoothingEnabled = true; g.drawImage(ui.mapBase, 0, 0, c.width, c.height);
    const mx = (x) => ui.mx(x) * S, mz = (z) => ui.mz(z) * S;
    this._marks(g, mx, mz, S * 0.55, m, c.width, c.height);
    // the hero
    const p = this.game.player;
    g.save(); g.translate(mx(p.pos.x), mz(p.pos.z)); g.rotate(-p.yaw + Math.PI); g.scale(1.6, 1.6);
    g.fillStyle = '#fff'; g.strokeStyle = '#1d1530'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -8); g.lineTo(6, 6); g.lineTo(0, 3); g.lineTo(-6, 6); g.closePath(); g.stroke(); g.fill(); g.restore();
    g.font = '900 16px "Comic Sans MS", sans-serif'; g.fillStyle = '#1d1530'; g.textAlign = 'center'; g.fillText('Hold TAB for the big map', c.width / 2, c.height - 10);
  }

  // k: how big the icons and words are
  _marks(g, mx, mz, k, m, W, H) {
    const now = performance.now();
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    const line = (pts, color, width, dash) => {
      if (!pts || pts.length < 2) return;
      g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(mx(p.x), mz(p.z)) : g.moveTo(mx(p.x), mz(p.z))));
      g.setLineDash([]); g.strokeStyle = '#1d1530'; g.lineWidth = width + 1.6; g.stroke();
      g.setLineDash(dash); g.lineDashOffset = -now / 60; g.strokeStyle = color; g.lineWidth = width; g.stroke();
    };
    for (const tr of m.trails || []) line(tr, '#ff4a3d', 2.2 * k, [3 * k, 3 * k]);
    line(m.route, '#57b4ff', 2.4 * k, [4 * k, 3 * k]);
    g.restore();
    for (const p of m.pins) {
      const blinkOff = p.blink && Math.floor(now / 250) % 2;
      const x = Math.max(8, Math.min(W - 8, mx(p.x))), y = Math.max(8, Math.min(H - 8, mz(p.z))), r = (p.kind === 'villain' ? 7 : 6.5) * k;
      g.fillStyle = blinkOff ? '#ffffff' : p.color; g.strokeStyle = '#1d1530'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
      if (p.kind === 'villain') { // a little cross face: eyes and a frown
        g.fillStyle = '#1d1530'; g.beginPath(); g.arc(x - r * 0.35, y - r * 0.15, r * 0.14, 0, 7); g.arc(x + r * 0.35, y - r * 0.15, r * 0.14, 0, 7); g.fill();
        g.beginPath(); g.lineWidth = 1.4; g.arc(x, y + r * 0.55, r * 0.35, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
      } else if (p.icon) { g.font = `${10 * k}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(p.icon, x, y + 0.5); }
      if (p.ring > 0) { g.strokeStyle = '#2f7bff'; g.lineWidth = 3 * k; g.beginPath(); g.arc(x, y, r + 3 * k, -Math.PI / 2, -Math.PI / 2 + p.ring * Math.PI * 2); g.stroke(); }
      if (p.label) {
        g.font = `900 ${9.5 * k}px "Comic Sans MS", "Trebuchet MS", sans-serif`; g.textBaseline = 'middle';
        const right = x < W - 48 * k, tx = right ? x + r + 2 : x - r - 2; g.textAlign = right ? 'left' : 'right';
        g.lineWidth = 3; g.strokeStyle = '#ffffff'; g.strokeText(p.label, tx, y); g.fillStyle = p.blink ? '#c0140a' : '#1d1530'; g.fillText(p.label, tx, y);
      }
    }
  }

  dispose() { this.root.remove(); this.map.remove(); this.big.remove(); this.style.remove(); }
}
