// The City Sights Tour HUD: what to do and who is talking, the tour clock with the next departure, how happy the
// tourists are, who is aboard and where they are going, the speed with the photo mark near sights, the timetable,
// the cards, and the route, stops and sights drawn over the minimap.
import { timeWords } from '../../quiz/questions.js';

const CSS = `
#m9hud { position: absolute; inset: 0; pointer-events: none; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; color: #1d1530; }
#m9hud .left { position: absolute; left: 14px; top: 14px; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; max-width: min(460px, 36vw); }
#m9hud .obj { padding: 8px 16px; border-radius: 16px; background: #ffe14d; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 20px; font-weight: 900; opacity: 0; transform: translateY(-10px); transition: opacity .25s, transform .25s; }
#m9hud .obj.on { opacity: 1; transform: none; }
#m9hud .say { display: flex; gap: 10px; align-items: flex-start; padding: 10px 16px 10px 10px; border-radius: 20px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; opacity: 0; transform: translateX(-20px); transition: opacity .25s, transform .25s; }
#m9hud .say.on { opacity: 1; transform: none; }
#m9hud .say .face { flex: none; width: 52px; height: 52px; border-radius: 50%; background: var(--c); border: 3px solid #1d1530; font-size: 32px; line-height: 50px; text-align: center; }
#m9hud .say b { display: block; font-size: 15px; color: var(--c); -webkit-text-stroke: .5px #1d1530; paint-order: stroke fill; }
#m9hud .say p { margin: 2px 0 0; font-size: 19px; font-weight: 900; line-height: 1.25; }
#m9hud .top { position: absolute; left: 50%; top: 12px; transform: translateX(-50%); display: none; gap: 10px; align-items: stretch; }
#m9hud .top.on { display: flex; }
@media (max-width: 1320px) { #m9hud .left { top: 108px; } } /* below the clock row, so they never overlap */
#m9hud .box { padding: 6px 12px; border-radius: 18px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-weight: 900; }
#m9hud .clock { display: flex; align-items: center; gap: 8px; }
#m9hud .clock .w { font-size: 17px; line-height: 1.15; } #m9hud .clock small { display: block; font-size: 13px; color: #5d5672; }
#m9hud .clock small.late { color: #e8352c; } #m9hud .clock small.ok { color: #1f9d48; }
#m9hud .happy { font-size: 24px; letter-spacing: 1px; text-align: center; } #m9hud .happy small { display: block; font-size: 12px; letter-spacing: 0; }
#m9hud .happy.hit { animation: m9shake .45s; background: #ffd9d2; }
#m9hud .board { font-size: 16px; line-height: 1.3; text-align: center; } #m9hud .board small { display: block; font-size: 12px; color: #5d5672; }
@keyframes m9shake { 0%, 100% { transform: none; } 25%, 75% { transform: translateX(-6px); } 50% { transform: translateX(6px); } }
#m9hud .dash { position: absolute; left: 14px; bottom: 46px; display: none; gap: 8px; align-items: center; }
#m9hud .dash.on { display: flex; }
#m9hud .speed { padding: 4px 14px; border-radius: 16px; background: rgba(29, 21, 48, .8); color: #fff; font: italic 900 30px Impact, "Arial Black", sans-serif; }
#m9hud .speed small { font: 900 13px "Comic Sans MS", sans-serif; }
#m9hud .photo { display: none; padding: 6px 12px; border-radius: 16px; background: #2c7be8; color: #fff; font-size: 17px; font-weight: 900; border: 3px solid #1d1530; }
#m9hud .photo.on { display: block; } #m9hud .photo.fast { background: #e8352c; animation: m9shake .5s infinite; }
#m9hud .doors { padding: 6px 12px; border-radius: 16px; background: rgba(29, 21, 48, .8); color: #fff; font-size: 16px; font-weight: 900; }
#m9hud .doors b { color: #ffe14d; }
#m9hud .card { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) scale(.6); width: min(560px, 92vw); max-height: 90vh; overflow: auto; padding: 16px 24px 18px; border-radius: 28px; background: #fff; border: 5px solid #1d1530; box-shadow: 0 10px 0 #1d1530; text-align: center; opacity: 0; transition: opacity .25s, transform .3s cubic-bezier(.2, 1.6, .4, 1); }
#m9hud .card.on { opacity: 1; transform: translate(-50%, -50%) scale(1); }
#m9hud .card h1 { margin: 0; font: italic 900 54px/1 Impact, "Arial Black", sans-serif; color: var(--c, #d63a26); -webkit-text-stroke: 3px #1d1530; paint-order: stroke fill; text-shadow: 0 5px 0 #1d1530; transform: rotate(-3deg); }
#m9hud .card .why { margin: 12px 0 6px; font-size: 24px; font-weight: 900; }
#m9hud .card .hint { margin: 0 0 12px; padding: 8px 12px; border-radius: 14px; background: #eef4ff; border: 2px dashed #9fb4d8; font-size: 18px; }
#m9hud .card .stars { font-size: 46px; letter-spacing: 6px; }
#m9hud .card .coins { font-size: 21px; font-weight: 900; margin: 4px 0 10px; }
#m9hud .card .keys { font-size: 18px; font-weight: 900; }
#m9hud .card .keys b { display: inline-block; padding: 1px 10px; border-radius: 8px; background: #ffe14d; border: 3px solid #1d1530; }
#m9hud .card table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 17px; font-weight: 900; }
#m9hud .card td { padding: 3px 6px; border-bottom: 2px dashed #e3dcc8; text-align: left; } #m9hud .card td.t { text-align: right; color: #2c7be8; }
#m9hud .card tr.done td { opacity: .45; } #m9hud .card tr.next td { background: #fff3b0; }
#m9hud .card .album { margin: 6px 0 10px; font-size: 17px; font-weight: 900; }
#m9hud .card .phs { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 6px; }
#m9hud .card .ph { width: 76px; padding: 4px 3px 5px; border-radius: 8px; background: #fffdf4; border: 3px solid #1d1530; box-shadow: 0 3px 0 #1d1530; transform: rotate(var(--r)); }
#m9hud .card .ph i { display: block; font-style: normal; font-size: 30px; line-height: 1.2; } #m9hud .card .ph small { display: block; font-size: 11px; line-height: 1.1; }
#m9hud .card .ph.no { opacity: .35; border-style: dashed; box-shadow: none; }
#m9hud .flash { position: absolute; inset: 0; background: #fff; opacity: 0; }
#m9hud .flash.on { animation: m9flash .5s ease-out; }
@keyframes m9flash { 0% { opacity: .85; } 100% { opacity: 0; } }
#m9map { position: absolute; pointer-events: none; }
`;

// a little clock face: the short hand points to the hour, the long one to the minutes
export function clockSvg(h, m, size = 46) {
  const hA = ((h % 12) + m / 60) * 30, mA = m * 6;
  let ticks = ''; for (let i = 0; i < 12; i++) { const a = (i * 30 - 90) * Math.PI / 180; ticks += `<circle cx="${25 + Math.cos(a) * 19}" cy="${25 + Math.sin(a) * 19}" r="${i % 3 ? 1.3 : 2.2}" fill="#1d1530"/>`; }
  return `<svg viewBox="0 0 50 50" width="${size}" height="${size}"><circle cx="25" cy="25" r="23" fill="#fffdf4" stroke="#1d1530" stroke-width="3"/>${ticks}`
    + `<line x1="25" y1="25" x2="25" y2="13" stroke="#e8352c" stroke-width="4" stroke-linecap="round" transform="rotate(${hA} 25 25)"/>`
    + `<line x1="25" y1="25" x2="25" y2="6" stroke="#2c7be8" stroke-width="2.5" stroke-linecap="round" transform="rotate(${mA} 25 25)"/><circle cx="25" cy="25" r="2.5" fill="#1d1530"/></svg>`;
}
export const hm = (mins) => { const t = ((Math.round(mins) % 720) + 720) % 720; return { h: Math.floor(t / 60) || 12, m: t % 60 }; };
export const words = (mins) => { const { h, m } = hm(mins); return timeWords(h, m); };

export class Hud {
  constructor(game, stops) {
    this.game = game; this.stops = stops;
    this.style = document.createElement('style'); this.style.textContent = CSS; document.head.appendChild(this.style);
    const parent = document.getElementById('hud'), el = (this.root = document.createElement('div'));
    el.id = 'm9hud';
    el.innerHTML = `<div class="left"><div class="obj"></div><div class="say"><div class="face"></div><div><b></b><p></p></div></div></div>
      <div class="top"><div class="box clock"><span class="face"></span><div class="w"><span class="now"></span><small></small></div></div>
        <div class="box happy"><span></span><small>Happy tourists</small></div><div class="box board"></div></div>
      <div class="dash"><div class="speed"><span>0</span> <small>km/h</small></div><div class="photo"></div><div class="doors"></div></div>
      <div class="flash"></div><div class="card"></div>`;
    parent.appendChild(el);
    const q = (s) => el.querySelector(s);
    this.objEl = q('.obj'); this.sayEl = q('.say'); this.faceEl = q('.say .face'); this.whoEl = q('.say b'); this.textEl = q('.say p');
    this.topEl = q('.top'); this.clockFace = q('.clock .face'); this.nowEl = q('.clock .now'); this.dueEl = q('.clock small');
    this.happyEl = q('.happy'); this.happyIcons = q('.happy span'); this.boardEl = q('.board');
    this.dashEl = q('.dash'); this.numEl = q('.speed span'); this.photoEl = q('.photo'); this.doorsEl = q('.doors'); this.cardEl = q('.card'); this.flashEl = q('.flash');
    this.map = document.createElement('canvas'); this.map.id = 'm9map'; parent.appendChild(this.map); this.mctx = this.map.getContext('2d');
    this.sayT = 0; this.mapT = 0; this._last = {};
  }
  _set(key, val, fn) { if (this._last[key] === val) return; this._last[key] = val; fn(val); }

  objective(text) { this._set('obj', text, () => { if (text) this.objEl.innerHTML = text; this.objEl.classList.toggle('on', !!text); }); }
  say(who, text, secs) {
    this.faceEl.textContent = who.face; this.whoEl.textContent = who.name; this.textEl.textContent = text;
    this.sayEl.style.setProperty('--c', who.color); this.sayEl.classList.add('on'); this.sayT = secs;
  }
  top(on) { this._set('top', on, () => this.topEl.classList.toggle('on', on)); }
  // the tour clock: now (tour minutes since midnight), the next departure and how we are doing
  clock(now, due, stopName) {
    this._set('now', Math.floor(now), () => { const { h, m } = hm(now); this.clockFace.innerHTML = clockSvg(h, m); this.nowEl.textContent = words(Math.floor(now)); });
    const diff = due == null ? null : Math.floor(now) - due;
    this._set('due', `${due}|${stopName}|${diff == null ? '' : diff > 2 ? 'late' : 'ok'}`, () => {
      this.dueEl.textContent = due == null ? '' : `${stopName}: ${words(due)}${diff > 2 ? ' — late!' : ''}`;
      this.dueEl.className = due == null ? '' : diff > 2 ? 'late' : 'ok';
    });
  }
  happiness(v, hit) {
    const n = Math.max(0, Math.min(5, Math.round(v / 20)));
    this._set('happy', n, () => { this.happyIcons.textContent = '😀'.repeat(n) + '😶'.repeat(5 - n); });
    if (hit) { this.happyEl.classList.remove('hit'); void this.happyEl.offsetWidth; this.happyEl.classList.add('hit'); }
  }
  board(aboard, cap) {
    const by = new Map(); for (const t of aboard) by.set(t.dest, (by.get(t.dest) || 0) + 1);
    const parts = [...by.entries()].sort((a, b) => a[0] - b[0]).map(([d, n]) => `${this.stops[d].icon} ${n}`).join(' · ');
    this._set('board', `${aboard.length}|${parts}`, () => { this.boardEl.innerHTML = `🧍 ${aboard.length}/${cap} aboard<small>${parts || 'nobody yet'}</small>`; });
  }
  dash(on, kmh, photo, fast, doors, limit = 30) {
    this._set('dOn', on, () => this.dashEl.classList.toggle('on', on));
    if (!on) return;
    this._set('kmh', Math.round(kmh), (v) => { this.numEl.textContent = v; });
    this._set('photo', `${photo || ''}|${fast}`, () => { this.photoEl.classList.toggle('on', !!photo); this.photoEl.classList.toggle('fast', !!fast); this.photoEl.textContent = photo ? (fast ? `📷 ${photo}: slow down to ${limit}!` : `📷 ${photo}`) : ''; });
    this._set('doors', doors, () => { this.doorsEl.innerHTML = doors ? '🚪 Doors open — <b>F</b> to close' : '🚪 <b>F</b> doors · <b>V</b> top deck'; });
  }
  timetable(rows, title = 'TIMETABLE') {
    const tr = rows.map((r) => `<tr class="${r.done ? 'done' : r.next ? 'next' : ''}"><td>${r.icon} ${r.name}</td><td>${clockSvg(hm(r.due).h, hm(r.due).m, 30)}</td><td class="t">${words(r.due)}</td></tr>`).join('');
    this._card(`<h1>${title}</h1><table>${tr}</table><div class="keys">Press <b>Tab</b> to close</div>`, '#2c7be8');
  }
  flash() { this.flashEl.classList.remove('on'); void this.flashEl.offsetWidth; this.flashEl.classList.add('on'); }
  failCard(why, hint) { this._card(`<h1>OOPS!</h1><div class="why">${why}</div><div class="hint">💡 ${hint}</div><div class="keys">Press <b>F</b> to try again &nbsp; <b>H</b> to stop</div>`, '#ff5a1f'); }
  // the photo album: a little photo for each sight snapped, an empty frame for each one still to find
  winCard({ stars, coins, fares, note, album, total }) {
    const ph = album.map((s, i) => `<div class="ph" style="--r:${i % 2 ? 3 : -3}deg"><i>${s.icon}</i><small>${s.name}</small></div>`).join('') + '<div class="ph no"><i>📷</i><small>?</small></div>'.repeat(total - album.length);
    this._card(`<h1>WHAT A TOUR!</h1><div class="why">${note}</div><div class="album">📸 Photo album: ${album.length} of ${total} sights<div class="phs">${ph}</div></div>`
      + `<div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>`
      + `<div class="coins">🎟️ fares +${fares} 🪙 &nbsp; 💝 tips +${coins} 🪙 &nbsp; 🗺️ Tour Guide Star</div><div class="keys">Press <b>F</b> to finish</div>`, '#d63a26');
  }
  _card(html, color) { this.cardEl.innerHTML = html; this.cardEl.style.setProperty('--c', color); this.cardEl.classList.add('on'); this.cardOpen = true; }
  hideCard() { this.cardEl.classList.remove('on'); this.cardOpen = false; }

  update(dt, marks) {
    if (this.sayT > 0 && (this.sayT -= dt) <= 0) this.sayEl.classList.remove('on');
    if ((this.mapT -= dt) <= 0) { this.mapT = 0.1; this._drawMap(marks); }
  }
  // over the city minimap: { route: [{x,z}], pins: [{ x, z, icon, color, blink, small }] }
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
      const x = Math.max(8, Math.min(c.width - 8, ui.mx(p.x))), y = Math.max(8, Math.min(c.height - 8, ui.mz(p.z))), r = p.small ? 4.5 : 7;
      g.fillStyle = p.color; g.strokeStyle = '#1d1530'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
      if (p.icon) { g.font = `${p.small ? 7 : 10}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(p.icon, x, y + 0.5); }
    }
  }
  dispose() { this.root.remove(); this.map.remove(); this.style.remove(); }
}
