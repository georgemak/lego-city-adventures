// HUD, menus, minimap and an objective pointer.
import * as THREE from 'three';
import { HW, HL, NX, NZ, BLOCK, bx, bz, PARK, inPark, SHORE } from './world.js';
import { POND } from './props.js';

const $ = (s, r = document) => r.querySelector(s);
const _v = new THREE.Vector3(), _f = new THREE.Vector3();
const KEYS_FOOT = '<b>WASD</b> walk · <b>Shift</b> run · <b>Space</b> jump · <b>C</b> car · <b>Q/E</b> turn · <b>H</b> back to start · <b>P</b> pause';
const KEYS_CAR = '<b>W/S</b> drive · <b>A/D</b> steer · <b>Shift</b> turbo · <b>Space</b> hop · <b>B</b> horn · <b>C</b> get out · <b>H</b> back to start · <b>P</b> pause';
export const SHIRTS = ['#e8352c', '#ff7a1a', '#ffd21f', '#35b85a', '#2c7be8', '#8a4be8', '#ff5fa2', '#20242e'];
export const PANTS = ['#2c7be8', '#20242e', '#5a3c28', '#35b85a', '#e8352c', '#ffffff', '#8a4be8', '#7a8494'];

export class UI {
  constructor(save) {
    this.root = $('#ui');
    this.root.innerHTML = `
      <div id="hud" class="hidden">
        <canvas id="minimap" width="132" height="296"></canvas>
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
          <div class="opts">
            <button id="optMusic"></button><button id="optVoice"></button><button id="optQuality"></button><button id="optTime"></button><button id="optFull">⛶ Full screen</button><button id="optHome">🏠 Back to the start</button>
          </div>
          <button id="resetBtn" class="ghost">Start a new game</button>
        </div>
      </div>`;
    this.hud = $('#hud'); this.menu = $('#menu'); this.pause = $('#pause');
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
    $('#playBtn').onclick = () => { save.name = nameIn.value.trim().slice(0, 14); if (this.onPlay) this.onPlay(); };
    nameIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#playBtn').click(); });
    $('#resumeBtn').onclick = () => this.onResume && this.onResume();
    $('#resetBtn').onclick = () => this.onReset && this.onReset();
    for (const id of ['optMusic', 'optVoice', 'optQuality', 'optTime', 'optFull', 'optHome']) $('#' + id).onclick = () => this.onOption && this.onOption(id);
  }

  show(which) { // 'menu' | 'play' | 'pause'
    this.menu.classList.toggle('hidden', which !== 'menu');
    this.pause.classList.toggle('hidden', which !== 'pause');
    this.hud.classList.toggle('hidden', which === 'menu');
  }
  setOptions(o) {
    $('#optMusic').textContent = `🎵 Music: ${o.music ? 'ON' : 'OFF'}`; $('#optVoice').textContent = `🗣️ Voices: ${o.voice ? 'ON' : 'OFF'}`;
    $('#optQuality').textContent = `🖥️ Graphics: ${o.quality}`; $('#optTime').textContent = `🌗 Sky: ${o.time}`;
  }
  setPrompt(text) { if (text === this.promptText) return; this.promptText = text; this.prompt.innerHTML = text; this.prompt.classList.toggle('on', !!text); }
  setDriving(on) { if (on === this.driving) return; this.driving = on; this.keys.innerHTML = on ? KEYS_CAR : KEYS_FOOT; }
  setHint(text) { if (text === this.hintText) return; this.hintText = text; this.hint.innerHTML = text || ''; this.hint.classList.toggle('on', !!text); }
  showBanner(big, sub = '', secs = 3.2, color = '#ffe14d') {
    this.banner.querySelector('.big').textContent = big; this.banner.querySelector('.sub').textContent = sub;
    this.banner.style.setProperty('--c', color); this.banner.classList.remove('on'); void this.banner.offsetWidth; this.banner.classList.add('on'); this.bannerT = secs;
  }
  // point the player at something: { pos: Vector3, label, color } or null to hide the pointer
  setWaypoint(w) { this.waypoint = w; }

  _mapBase() {
    const c = document.createElement('canvas'); c.width = 132; c.height = 296; const g = c.getContext('2d');
    this.ms = 290 / (2 * HL + 2 * SHORE); this.mx = (x) => 66 + x * this.ms; this.mz = (z) => 148 + z * this.ms;
    g.fillStyle = '#b9bcc4'; g.beginPath(); g.roundRect(this.mx(-HW - SHORE), this.mz(-HL - SHORE), (2 * HW + 2 * SHORE) * this.ms, (2 * HL + 2 * SHORE) * this.ms, 5); g.fill();
    g.fillStyle = '#6f7684';
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { if (inPark(i, j)) continue; g.fillRect(this.mx(bx(i)), this.mz(bz(j)), BLOCK * this.ms, BLOCK * this.ms); }
    g.fillStyle = '#5fc24f'; g.fillRect(this.mx(PARK.x0), this.mz(PARK.z0), (PARK.x1 - PARK.x0) * this.ms, (PARK.z1 - PARK.z0) * this.ms);
    g.fillStyle = '#4fb4ea'; g.beginPath(); g.arc(this.mx(POND.x), this.mz(POND.z), POND.r * this.ms, 0, 7); g.fill();
    g.fillStyle = '#ffd23d'; g.strokeStyle = '#1d1530'; g.lineWidth = 1.5; // the start building
    g.beginPath(); g.rect(this.mx(bx(4)) - 1, this.mz(bz(10)) - 1, BLOCK * this.ms + 2, BLOCK * this.ms + 2); g.fill(); g.stroke();
    this.mapBase = c;
  }
  _drawMap(player, car) {
    const g = this.mctx; g.clearRect(0, 0, 132, 296); g.drawImage(this.mapBase, 0, 0);
    if (!car.driven) { g.fillStyle = '#1d1530'; g.fillRect(this.mx(car.pos.x) - 3, this.mz(car.pos.z) - 3, 6, 6); g.fillStyle = '#' + car.mA.color.getHexString(); g.fillRect(this.mx(car.pos.x) - 2, this.mz(car.pos.z) - 2, 4, 4); }
    const w = this.waypoint;
    if (w) { g.fillStyle = w.color || '#ff5fd6'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(this.mx(w.pos.x), this.mz(w.pos.z), 5, 0, 7); g.fill(); g.stroke(); }
    const px = Math.max(4, Math.min(128, this.mx(player.pos.x))), py = Math.max(4, Math.min(292, this.mz(player.pos.z)));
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
