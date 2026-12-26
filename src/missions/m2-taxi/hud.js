// Taxi Dash's own HUD: the big countdown, the fare panel, who is talking, the fail / results card, markers drawn
// over the minimap (route, pickup, drop-off) and glowing beacons in the world.
// REQUEST(WP-A): ui.timer / ui.say / ui.markers / failCard / resultsCard will replace this.
import * as THREE from 'three';

const CSS = `
#m2hud { position: absolute; inset: 0; pointer-events: none; }
#m2hud .timer { position: absolute; left: 50%; top: 14px; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; }
#m2hud .clock { padding: 2px 22px; border-radius: 999px; background: #fff; color: #1d1530; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font: 900 42px/1.1 Impact, "Arial Black", sans-serif; letter-spacing: 0.03em; }
#m2hud .clock.warn { background: #ff5a4f; color: #fff; animation: m2pulse 0.5s ease-in-out infinite alternate; }
#m2hud .label { margin-top: 8px; padding: 4px 14px; border-radius: 14px; background: rgba(29, 21, 48, 0.78); font-size: 19px; font-weight: 900; white-space: nowrap; }
@keyframes m2pulse { from { transform: scale(1); } to { transform: scale(1.08); } }
#m2hud .fare { position: absolute; left: 14px; top: 14px; padding: 8px 14px; border-radius: 16px; background: rgba(29, 21, 48, 0.75); border: 3px solid #ffc91f; font-size: 19px; font-weight: 900; line-height: 1.35; }
#m2hud .fare .rush { display: inline-block; margin-left: 6px; padding: 0 8px; border-radius: 8px; background: #ff5a1f; animation: m2pulse 0.35s ease-in-out infinite alternate; }
#m2hud .fare .minus { color: #ff8a80; } #m2hud .fare .plus { color: #8fe39f; }
#m2hud .talk { position: absolute; left: 14px; top: 104px; max-width: min(440px, 42vw); padding: 10px 14px; border-radius: 16px; background: #fff; color: #1d1530; border: 3px solid #1d1530; box-shadow: 0 4px 0 #1d1530; font-size: 19px; font-weight: 900; opacity: 0; transform: translateY(-6px); transition: opacity 0.25s, transform 0.25s; }
#m2hud .talk.on { opacity: 1; transform: none; }
#m2hud .talk .who { color: var(--c); -webkit-text-stroke: 0.6px #1d1530; paint-order: stroke fill; }
#m2hud .card { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(560px, 90vw); padding: 18px 26px 20px; border-radius: 26px; background: rgba(255, 255, 255, 0.96); color: #1d1530; border: 5px solid #1d1530; box-shadow: 0 9px 0 #1d1530; text-align: center; font-size: 19px; font-weight: 900; }
#m2hud .card h2 { margin: 0 0 6px; font: italic 900 54px/1 Impact, "Arial Black", sans-serif; color: var(--c, #ff5a1f); -webkit-text-stroke: 3px #1d1530; paint-order: stroke fill; text-shadow: 0 5px 0 #1d1530; transform: rotate(-2deg); }
#m2hud .card .hint { margin: 10px 0; padding: 8px 12px; border-radius: 14px; background: #eef4ff; border: 2px dashed #9fb4d8; font-size: 17px; }
#m2hud .card .keys { margin-top: 12px; font-size: 18px; } #m2hud .card .keys b { color: #e8352c; }
#m2hud .card table { width: 100%; border-collapse: collapse; margin: 6px 0; font-size: 16px; }
#m2hud .card td { padding: 3px 4px; border-bottom: 2px dashed #d8d4e4; text-align: left; } #m2hud .card td.n { text-align: right; white-space: nowrap; }
#m2hud .card .stars { font-size: 46px; letter-spacing: 4px; }
#m2hud .card .total { font-size: 24px; }
#m2map { position: absolute; pointer-events: none; }
`;

export class TaxiHud {
  constructor(game) {
    this.game = game;
    this.style = document.createElement('style'); this.style.textContent = CSS; document.head.appendChild(this.style);
    const hud = document.getElementById('hud');
    this.el = document.createElement('div'); this.el.id = 'm2hud';
    this.el.innerHTML = `<div class="timer hidden"><div class="clock"></div><div class="label"></div></div>
      <div class="fare"></div><div class="talk"></div><div class="card hidden"></div>`;
    hud.appendChild(this.el);
    const q = (s) => this.el.querySelector(s);
    this.timerEl = q('.timer'); this.clockEl = q('.clock'); this.labelEl = q('.label');
    this.fareEl = q('.fare'); this.talkEl = q('.talk'); this.cardEl = q('.card');
    this.map = document.createElement('canvas'); this.map.id = 'm2map'; hud.appendChild(this.map);
    this.mctx = this.map.getContext('2d');
    this.talkT = 0; this.lastSecs = -1; this.mapT = 0;
  }

  // secs null hides the clock
  timer(secs, label) {
    if (secs == null) { this.timerEl.classList.add('hidden'); this.lastSecs = -1; return; }
    this.timerEl.classList.remove('hidden');
    const s = Math.max(0, Math.ceil(secs));
    if (s !== this.lastSecs) {
      this.clockEl.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      this.clockEl.classList.toggle('warn', s <= 10);
      if (s <= 10 && s > 0 && this.lastSecs > s) this.game.audio.tone(s <= 3 ? 1046 : 880, 0.06, { type: 'square', vol: 0.07 });
      this.lastSecs = s;
    }
    if (this.labelEl.textContent !== label) this.labelEl.textContent = label;
  }

  fare(html) { if (this.fareEl.innerHTML !== html) this.fareEl.innerHTML = html; }

  say(who, text, secs = 4.5) {
    this.talkEl.innerHTML = `<span class="who" style="--c:${who.color}">${who.icon} ${who.name}:</span> ${text}`;
    this.talkEl.classList.add('on'); this.talkT = secs;
    this.game.audio.speak(text, who.pitch || 1, 1);
  }

  card(html, color) {
    if (!html) { this.cardEl.classList.add('hidden'); return; }
    this.cardEl.innerHTML = html; this.cardEl.style.setProperty('--c', color || '#ff5a1f'); this.cardEl.classList.remove('hidden');
  }

  update(dt, marks) {
    if (this.talkT > 0 && (this.talkT -= dt) <= 0) this.talkEl.classList.remove('on');
    this.mapT -= dt; if (this.mapT <= 0) { this.mapT = 0.1; this._drawMap(marks); }
  }

  // drawn over the city minimap, in its coordinates: { route: [{x,z}], routeColor, pins: [{x, z, color, shape, faded}], taxi }
  _drawMap(m) {
    const mm = document.getElementById('minimap'), ui = this.game.ui;
    if (!mm || !ui.mx) return;
    const c = this.map, g = this.mctx;
    if (c.width !== mm.width || c.height !== mm.height) { c.width = mm.width; c.height = mm.height; }
    const l = mm.offsetLeft + mm.clientLeft + 'px', t = mm.offsetTop + mm.clientTop + 'px', w = mm.clientWidth + 'px', h = mm.clientHeight + 'px';
    if (c.style.left !== l) Object.assign(c.style, { left: l, top: t, width: w, height: h });
    g.clearRect(0, 0, c.width, c.height);
    if (m.route && m.route.length > 1) {
      g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); m.route.forEach((p, i) => (i ? g.lineTo(ui.mx(p.x), ui.mz(p.z)) : g.moveTo(ui.mx(p.x), ui.mz(p.z))));
      g.strokeStyle = '#1d1530'; g.lineWidth = 4; g.stroke();
      g.setLineDash([4, 3]); g.lineDashOffset = -performance.now() / 60; g.strokeStyle = m.routeColor; g.lineWidth = 2.4; g.stroke();
      g.restore();
    }
    for (const p of m.pins) {
      const x = ui.mx(p.x), y = ui.mz(p.z);
      g.globalAlpha = p.faded ? 0.55 : 1; g.fillStyle = p.color; g.strokeStyle = '#1d1530'; g.lineWidth = 2;
      g.beginPath();
      if (p.shape === 'flag') g.rect(x - 4.5, y - 4.5, 9, 9); else g.arc(x, y, 5.5, 0, 7);
      g.fill(); g.stroke();
      if (p.shape === 'flag') { g.fillStyle = '#1d1530'; g.fillRect(x - 4.5, y - 4.5, 4.5, 4.5); g.fillRect(x, y, 4.5, 4.5); }
      g.globalAlpha = 1;
    }
    if (m.taxi) { const x = ui.mx(m.taxi.x), y = ui.mz(m.taxi.z); g.fillStyle = '#1d1530'; g.fillRect(x - 4, y - 4, 8, 8); g.fillStyle = '#f2cd37'; g.fillRect(x - 3, y - 3, 6, 6); }
  }

  dispose() { this.el.remove(); this.map.remove(); this.style.remove(); }
}

// A tall see-through light pillar with a ring on the ground: easy to spot from far away and from the car.
export class Beacon {
  constructor(scene, color, radius) {
    this.scene = scene;
    const mat = (o) => new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, ...o });
    this.group = new THREE.Group();
    this.pillar = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 46, 18, 1, true), mat({ opacity: 0.28 }));
    this.pillar.position.y = 23;
    this.ring = new THREE.Mesh(new THREE.RingGeometry(radius - 0.7, radius, 48).rotateX(-Math.PI / 2), mat({ opacity: 0.75 }));
    this.ring.position.y = 0.25;
    this.group.add(this.pillar, this.ring); this.group.visible = false;
    scene.add(this.group); this.t = 0;
  }
  set(x, z) { this.group.position.set(x, 0, z); this.group.visible = true; }
  hide() { this.group.visible = false; }
  update(dt) {
    this.t += dt;
    this.pillar.material.opacity = 0.2 + Math.sin(this.t * 4) * 0.08;
    this.ring.scale.setScalar(1 + Math.sin(this.t * 4) * 0.05);
  }
  dispose() {
    this.scene.remove(this.group);
    for (const m of [this.pillar, this.ring]) { m.geometry.dispose(); m.material.dispose(); }
  }
}

// A taxi-stop sign on the pavement at a pickup: a board with TAXI and the waiting passenger's emoji, facing along
// the road so it reads from either way. Shows the child the exact spot once the pillar has brought them close.
export class StopSign {
  constructor(scene, color) {
    this.scene = scene; this.color = color;
    this.canvas = document.createElement('canvas'); this.canvas.width = 256; this.canvas.height = 320;
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace;
    this.group = new THREE.Group(); this.group.visible = false;
    this.poleMat = new THREE.MeshLambertMaterial({ color: 0x9aa0aa }); this.boardMat = new THREE.MeshBasicMaterial({ map: this.tex });
    this.poleGeo = new THREE.CylinderGeometry(0.09, 0.09, 5, 8); this.boardGeo = new THREE.PlaneGeometry(2, 2.5);
    const pole = new THREE.Mesh(this.poleGeo, this.poleMat); pole.position.y = 2.5; this.group.add(pole);
    for (const s of [1, -1]) { const b = new THREE.Mesh(this.boardGeo, this.boardMat); b.position.set(0, 3.9, s * 0.1); b.rotation.y = s > 0 ? 0 : Math.PI; this.group.add(b); }
    scene.add(this.group);
  }
  // stop: a kerb spot from stops.js (x, z, yaw in the lane; px, pz on the pavement)
  set(stop, icon) {
    const g = this.canvas.getContext('2d'), W = 256, H = 320;
    g.clearRect(0, 0, W, H); g.fillStyle = this.color; g.strokeStyle = '#1d1530'; g.lineWidth = 12;
    g.beginPath(); g.roundRect(8, 8, W - 16, H - 16, 28); g.fill(); g.stroke();
    g.fillStyle = '#1d1530'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 70px Impact, "Arial Black", sans-serif'; g.fillText('TAXI', W / 2, 64);
    g.fillStyle = '#fff'; g.lineWidth = 8; g.beginPath(); g.arc(W / 2, 202, 84, 0, 7); g.fill(); g.stroke();
    g.font = '112px "Segoe UI Emoji", "Apple Color Emoji", sans-serif'; g.fillText(icon, W / 2, 208);
    this.tex.needsUpdate = true;
    // at the kerb edge, a little ahead of where the passenger waits
    this.group.position.set(stop.px + (stop.x - stop.px) * 0.3 + Math.sin(stop.yaw) * 2.5, 0.2, stop.pz + (stop.z - stop.pz) * 0.3 + Math.cos(stop.yaw) * 2.5);
    this.group.rotation.y = stop.yaw; this.group.visible = true;
  }
  hide() { this.group.visible = false; }
  dispose() {
    this.scene.remove(this.group);
    this.poleGeo.dispose(); this.boardGeo.dispose(); this.poleMat.dispose(); this.boardMat.dispose(); this.tex.dispose();
  }
}
