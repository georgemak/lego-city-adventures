// HUD, menus, minimap and an objective pointer.
import * as THREE from 'three';
import { HW, HL, NX, NZ, BLOCK, bx, bz, PARK, inPark, SHORE } from './world.js';
import { POND } from './props.js';
import { ISLAND } from './city/prison-island.js';

const $ = (s, r = document) => r.querySelector(s);
const _v = new THREE.Vector3(), _f = new THREE.Vector3();
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; // a best time on the select cards
const KEYS_FOOT = '<b>WASD</b> walk · <b>Shift</b> run · <b>Space</b> jump · <b>C</b> car · <b>Q/E</b> turn · <b>H</b> back to start · <b>P</b> pause';
const KEYS_CAR = '<b>W/S</b> drive · <b>A/D</b> steer · <b>Shift</b> turbo · <b>Space</b> handbrake · <b>B</b> horn · <b>C</b> get out · <b>H</b> back to start · <b>P</b> pause';
export const SHIRTS = ['#e8352c', '#ff7a1a', '#ffd21f', '#35b85a', '#2c7be8', '#8a4be8', '#ff5fa2', '#20242e'];
export const PANTS = ['#2c7be8', '#20242e', '#5a3c28', '#35b85a', '#e8352c', '#ffffff', '#8a4be8', '#7a8494'];

export class UI {
  constructor(save) {
    this.root = $('#ui');
    this.root.innerHTML = `
      <div id="hud" class="hidden">
        <canvas id="minimap" width="156" height="296"></canvas>
        <div id="prompt"></div>
        <div id="hint"></div>
        <div id="banner"><div class="big"></div><div class="sub"></div></div>
        <div id="pointer"><div class="arrow">➤</div><div class="tag"></div></div>
        <div id="keys">${KEYS_FOOT}</div>
      </div>
      <div id="menu" class="screen">
        <div class="card">
          <h1>BRICK CITY</h1><h2>Adventures</h2>
          <p class="tag">Explore the city on foot or by car!</p>
          <label>Your name <input id="heroName" maxlength="14" autocomplete="off" spellcheck="false"></label>
          <div class="row"><span>Shirt</span><div id="shirt" class="swatches"></div></div>
          <div class="row"><span>Pants</span><div id="pants" class="swatches"></div></div>
          <div class="row"><span>Age</span><div id="ages" class="ages"></div></div>
          <div id="ageHint" class="agehint">How old are you? (for the maths puzzles)</div>
          <button id="playBtn">PLAY!</button>
          <div class="how">
            <div><b>W A S D</b> or arrows: walk</div><div><b>Mouse</b>: look around</div>
            <div><b>Shift</b>: run</div><div><b>Space</b>: jump</div>
            <div><b>C</b>: get in or out of your car</div><div><b>H</b>: back to the start</div>
          </div>
        </div>
      </div>
      <div id="pause" class="screen hidden">
        <div class="card">
          <h1 class="small">PAUSED</h1>
          <button id="resumeBtn">KEEP PLAYING</button>
          <button id="cpBtn" class="wide hidden">↺ Back to the checkpoint</button><button id="againBtn" class="wide hidden">⏮ Start the adventure again</button><button id="leaveBtn" class="wide hidden">🚪 Leave the adventure</button>
          <button id="advBtn" class="wide">🗺️ Choose an adventure</button>
          <div class="opts">
            <button id="optMusic"></button><button id="optVoice"></button><button id="optQuality"></button><button id="optTime"></button><button id="optFull">⛶ Full screen</button><button id="optHome">🏠 Back to the start</button><button id="optAge"></button>
          </div>
          <button id="resetBtn" class="ghost">Start a new game</button>
        </div>
      </div>
      <div id="select" class="screen hidden">
        <div class="selcard">
          <div class="selhead">
            <button id="selBack" class="pill nav">◀ Back</button>
            <div class="seltitle">Choose your adventure!</div>
            <div id="selCoins" class="pill coins"></div>
          </div>
          <button id="freeBtn" class="free nav" data-id="free">
            <span class="ico">🏙️</span>
            <span class="txt"><b>FREE PLAY</b><small>Explore Brick City on foot or by car. No rules, no clock!</small></span>
            <span class="go">GO!</span>
          </button>
          <h3>Missions</h3>
          <div id="selMissions" class="tiles"></div>
          <h3>Side quests</h3>
          <div id="selSide" class="tiles side"></div>
          <div id="selInfo" class="selinfo"></div>
        </div>
      </div>`;
    this.hud = $('#hud'); this.menu = $('#menu'); this.pause = $('#pause'); this.select = $('#select');
    this.selFocus = null; this.selNav = { x: 0, y: 0, t: 0 }; this.selCards = [];
    this.prompt = $('#prompt'); this.keys = $('#keys'); this.promptText = ''; this.driving = false;
    this.hint = $('#hint'); this.banner = $('#banner'); this.pointer = $('#pointer');
    this.map = $('#minimap'); this.mctx = this.map.getContext('2d'); this.mapT = 0; this._mapBase();
    this.bannerT = 0; this.hintText = ''; this.waypoint = null;
    // start menu
    const nameIn = $('#heroName'); nameIn.value = save.name || '';
    nameIn.placeholder = 'Your name';
    const mk = (el, list, key) => {
      list.forEach((c) => { const b = document.createElement('button'); b.style.background = c; b.dataset.c = c; if (save[key] === c) b.classList.add('on'); b.onclick = () => { el.querySelectorAll('button').forEach((x) => x.classList.remove('on')); b.classList.add('on'); save[key] = c; if (this.onColors) this.onColors(); }; el.appendChild(b); });
    };
    mk($('#shirt'), SHIRTS, 'shirt'); mk($('#pants'), PANTS, 'pants');
    // age: picks how hard the maths puzzles start (quiz/questions.js)
    for (let a = 4; a <= 10; a++) {
      const b = document.createElement('button'); b.textContent = a; b.dataset.age = a; if (save.age === a) b.classList.add('on');
      b.onclick = () => { $('#ages').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); $('#ages').classList.remove('need'); $('#ageHint').textContent = `${a} years old: great!`; if (this.onAge) this.onAge(a); };
      $('#ages').appendChild(b);
    }
    $('#playBtn').onclick = () => { save.name = nameIn.value.trim().slice(0, 14); if (this.onPlay) this.onPlay(); };
    nameIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#playBtn').click(); });
    $('#resumeBtn').onclick = () => this.onResume && this.onResume();
    $('#resetBtn').onclick = () => this.onReset && this.onReset();
    for (const id of ['optMusic', 'optVoice', 'optQuality', 'optTime', 'optFull', 'optHome', 'optAge']) $('#' + id).onclick = () => this.onOption && this.onOption(id);
    // adventure select
    $('#advBtn').onclick = () => this.onAdventures && this.onAdventures();
    for (const [id, what] of [['cpBtn', 'checkpoint'], ['againBtn', 'again'], ['leaveBtn', 'leave']]) $('#' + id).onclick = () => this.onAdventure && this.onAdventure(what);
    $('#selBack').onclick = () => this.onSelectBack && this.onSelectBack();
    $('#freeBtn').onclick = () => this.onFreePlay && this.onFreePlay();
    this.select.addEventListener('focusin', (e) => { const b = e.target.closest('.nav'); if (b) this._selInfo(b); });
    this.select.addEventListener('mouseover', (e) => { const b = e.target.closest('.nav'); if (b) this._selInfo(b); });
  }

  show(which) { // 'menu' | 'select' | 'play' | 'pause'
    this.menu.classList.toggle('hidden', which !== 'menu');
    this.pause.classList.toggle('hidden', which !== 'pause');
    this.select.classList.toggle('hidden', which !== 'select');
    this.hud.classList.toggle('hidden', which === 'menu' || which === 'select');
  }

  // ---------- adventure select ----------
  // cards: [{ meta, locked, reason, ready, done, stars, best, resume, hero }] from MissionManager.card()
  showSelect(cards, coins) {
    this.selCards = cards;
    $('#selCoins').textContent = `🪙 ${coins}`;
    const tile = (c) => {
      const m = c.meta, b = document.createElement('button');
      b.className = 'tile nav' + (c.locked ? ' locked' : '') + (c.done ? ' done' : '');
      b.dataset.id = m.id; b.style.setProperty('--c', m.color);
      const stars = c.done ? '⭐'.repeat(c.stars) + '☆'.repeat(3 - c.stars) + (c.best ? ` ⏱️${mmss(c.best)}` : '') : '';
      const badge = c.locked ? '🔒' : !c.ready ? '<span class="soon">SOON</span>' : c.resume ? '⏩' : c.done ? '✅' : ''; // ⏩ carries on from a checkpoint
      b.innerHTML = `${m.n ? `<span class="num">${m.n}</span>` : ''}<span class="badge">${badge}</span>`
        + `<span class="ico">${m.icon}</span><span class="t">${m.title}</span><span class="stars">${stars}</span>`;
      b.onclick = () => { if (c.locked) this._selLocked(b, c); else if (this.onPick) this.onPick(m.id); };
      return b;
    };
    const fill = (el, kind) => { el.innerHTML = ''; for (const c of cards) if (c.meta.kind === kind) el.appendChild(tile(c)); };
    fill($('#selMissions'), 'mission'); fill($('#selSide'), 'side');
    const free = $('#freeBtn');
    this._selInfo(free); free.focus({ preventScroll: true });
  }

  _selInfo(b) {
    this.selFocus = b;
    const info = $('#selInfo'), c = this.selCards.find((x) => x.meta.id === b.dataset.id);
    if (!c) { info.innerHTML = b.dataset.id === 'free' ? '🏙️ <b>Free Play</b> — drive, run and jump anywhere you like.' : ''; return; }
    const m = c.meta;
    const best = c.best ? ` Best time ${mmss(c.best)}.` : '';
    const state = c.locked ? `🔒 ${c.reason}` : !c.ready ? '🚧 Coming soon — pick it to see where it starts!' : c.resume ? '⏩ Carries on from where you stopped. (Pause, then “Start the adventure again” to begin anew.)' : c.done ? `✅ Done!${best} Play again for more stars.` : '▶ Ready to play!';
    info.innerHTML = `${m.icon} <b>${m.title}</b> · You are <b>${c.hero}</b><br>${m.blurb}<br><span class="state">${state}</span>`;
  }

  _selLocked(b, c) {
    b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
    this._selInfo(b);
    if (this.onLocked) this.onLocked(c);
  }

  // gamepad / WASD / arrows: move between the select buttons; Space or A presses the one in focus
  selectInput(dt, mx, my, press) {
    const n = this.selNav, dx = Math.abs(mx) > 0.5 ? Math.sign(mx) : 0, dy = Math.abs(my) > 0.5 ? -Math.sign(my) : 0;
    if (dx !== n.x || dy !== n.y) { n.x = dx; n.y = dy; n.t = 0; if (dx || dy) this._selMove(dx, dy); }
    else if (dx || dy) { n.t += dt; if (n.t > 0.42) { n.t -= 0.14; this._selMove(dx, dy); } }
    if (press && this.selFocus) this.selFocus.click();
  }

  _selMove(dx, dy) {
    const all = [...this.select.querySelectorAll('.nav')];
    const cur = this.selFocus && all.includes(this.selFocus) ? this.selFocus : all[0];
    const r = cur.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    // the next row (or column) in that direction first, then the closest card in it
    const cand = [];
    for (const b of all) {
      if (b === cur) continue;
      const q = b.getBoundingClientRect(), qx = q.left + q.width / 2, qy = q.top + q.height / 2;
      const along = (qx - cx) * dx + (qy - cy) * dy, side = Math.abs((qx - cx) * dy) + Math.abs((qy - cy) * dx);
      if (along > 4) cand.push({ b, along, side });
    }
    const near = Math.min(...cand.map((c) => c.along));
    let best = null, bestD = Infinity;
    for (const c of cand) if (c.along <= near + 40 && c.side + c.along * 0.01 < bestD) { bestD = c.side + c.along * 0.01; best = c.b; }
    if (best) { best.focus(); best.scrollIntoView({ block: 'nearest' }); this._selInfo(best); }
  }
  setOptions(o) {
    $('#optMusic').textContent = `🎵 Music: ${o.music ? 'ON' : 'OFF'}`; $('#optVoice').textContent = `🗣️ Voices: ${o.voice ? 'ON' : 'OFF'}`;
    $('#optQuality').textContent = `🖥️ Graphics: ${o.quality}`; $('#optTime').textContent = `🌗 Sky: ${o.time}`;
    $('#optAge').textContent = `🎂 Age: ${o.age || '?'}`;
  }
  // PLAY! was pressed before picking an age
  needAge() { const a = $('#ages'); a.classList.remove('need'); void a.offsetWidth; a.classList.add('need'); $('#ageHint').textContent = 'Tap your age first! 🎂'; }
  setPrompt(text) { if (text === this.promptText) return; this.promptText = text; this.prompt.innerHTML = text; this.prompt.classList.toggle('on', !!text); }
  setDriving(on) { if (on === this.driving) return; this.driving = on; this.keys.innerHTML = on ? KEYS_CAR : KEYS_FOOT; }
  setHint(text) { if (text === this.hintText) return; this.hintText = text; this.hint.innerHTML = text || ''; this.hint.classList.toggle('on', !!text); }
  // the pause menu's adventure buttons: null hides them, restart shows "back to the checkpoint" too
  setAdventure(a) { $('#cpBtn').classList.toggle('hidden', !(a && a.restart)); $('#againBtn').classList.toggle('hidden', !a); $('#leaveBtn').classList.toggle('hidden', !a); }

  showBanner(big, sub = '', secs = 3.2, color = '#ffe14d') {
    this.banner.querySelector('.big').textContent = big; this.banner.querySelector('.sub').textContent = sub;
    this.banner.style.setProperty('--c', color); this.banner.classList.remove('on'); void this.banner.offsetWidth; this.banner.classList.add('on'); this.bannerT = secs;
  }
  // point the player at something: { pos: Vector3, label, color } or null to hide the pointer
  setWaypoint(w) { this.waypoint = w; }

  _mapBase() {
    const c = document.createElement('canvas'); c.width = 156; c.height = 296; const g = c.getContext('2d');
    this.ms = 290 / (2 * HL + 2 * SHORE); this.mx = (x) => 66 + x * this.ms; this.mz = (z) => 148 + z * this.ms;
    g.fillStyle = '#b9bcc4'; g.beginPath(); g.roundRect(this.mx(-HW - SHORE), this.mz(-HL - SHORE), (2 * HW + 2 * SHORE) * this.ms, (2 * HL + 2 * SHORE) * this.ms, 5); g.fill();
    // Prison Island and its causeway
    g.fillRect(this.mx(ISLAND.x - 34), this.mz(ISLAND.z - 34), 58 * this.ms, 68 * this.ms);
    g.fillRect(this.mx(HW), this.mz(ISLAND.z) - 1.5, (ISLAND.x - HW) * this.ms, 3);
    g.fillStyle = '#a9552c'; g.fillRect(this.mx(ISLAND.x - 6), this.mz(ISLAND.z - 23), 18 * this.ms, 46 * this.ms);
    g.fillStyle = '#6f7684';
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { if (inPark(i, j)) continue; g.fillRect(this.mx(bx(i)), this.mz(bz(j)), BLOCK * this.ms, BLOCK * this.ms); }
    g.fillStyle = '#5fc24f'; g.fillRect(this.mx(PARK.x0), this.mz(PARK.z0), (PARK.x1 - PARK.x0) * this.ms, (PARK.z1 - PARK.z0) * this.ms);
    g.fillStyle = '#4fb4ea'; g.beginPath(); g.arc(this.mx(POND.x), this.mz(POND.z), POND.r * this.ms, 0, 7); g.fill();
    g.fillStyle = '#ffd23d'; g.strokeStyle = '#1d1530'; g.lineWidth = 1.5; // the start building
    g.beginPath(); g.rect(this.mx(bx(4)) - 1, this.mz(bz(10)) - 1, BLOCK * this.ms + 2, BLOCK * this.ms + 2); g.fill(); g.stroke();
    this.mapBase = c;
  }
  _drawMap(player, car) {
    const g = this.mctx; g.clearRect(0, 0, 156, 296); g.drawImage(this.mapBase, 0, 0);
    if (!car.driven) { g.fillStyle = '#1d1530'; g.fillRect(this.mx(car.pos.x) - 3, this.mz(car.pos.z) - 3, 6, 6); g.fillStyle = '#' + car.mA.color.getHexString(); g.fillRect(this.mx(car.pos.x) - 2, this.mz(car.pos.z) - 2, 4, 4); }
    const w = this.waypoint;
    if (w) { g.fillStyle = w.color || '#ff5fd6'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(this.mx(w.pos.x), this.mz(w.pos.z), 5, 0, 7); g.fill(); g.stroke(); }
    const px = Math.max(4, Math.min(152, this.mx(player.pos.x))), py = Math.max(4, Math.min(292, this.mz(player.pos.z)));
    g.save(); g.translate(px, py); g.rotate(-player.yaw + Math.PI);
    g.fillStyle = '#fff'; g.strokeStyle = '#1d1530'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -8); g.lineTo(6, 6); g.lineTo(0, 3); g.lineTo(-6, 6); g.closePath(); g.stroke(); g.fill(); g.restore();
  }

  // per-frame HUD work: banner timer, objective pointer, minimap
  update(dt, t, camera, player, car) {
    const W = window.innerWidth, H = window.innerHeight;
    if (this.bannerT > 0) { this.bannerT -= dt; if (this.bannerT <= 0) this.banner.classList.remove('on'); }
    const w = this.waypoint;
    if (w) {
      camera.getWorldDirection(_f);
      const dist = w.pos.distanceTo(player.pos);
      _v.copy(w.pos).sub(camera.position); const behind = _v.dot(_f) < 0; _v.copy(w.pos).project(camera);
      let x = _v.x, y = _v.y; if (behind) { x = -x; y = -y; }
      const on = !behind && Math.abs(x) < 0.9 && Math.abs(y) < 0.82;
      if (!on) { const m = Math.max(Math.abs(x) / 0.86, Math.abs(y) / 0.78, 0.0001); x /= m; y /= m; y = Math.max(y, -0.5); }
      this.pointer.style.display = dist < 8 && on ? 'none' : 'flex';
      this.pointer.style.transform = `translate(${((x + 1) / 2) * W}px, ${((1 - y) / 2) * H}px) translate(-50%, -50%)`;
      this.pointer.querySelector('.arrow').style.transform = on ? 'rotate(90deg)' : `rotate(${-Math.atan2(y, x)}rad)`;
      this.pointer.querySelector('.tag').textContent = `${w.label || ''} ${Math.round(dist)}m`.trim();
      this.pointer.style.setProperty('--c', w.color || '#ff5fd6');
    } else this.pointer.style.display = 'none';
    this.mapT -= dt; if (this.mapT <= 0) { this.mapT = 0.1; this._drawMap(player, car); }
  }
}
