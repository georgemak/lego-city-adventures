// The red hand truck ("wheelbarrow" to a 7-year-old): it clips to the back of the van, the courier pushes it in front
// (slower, no jumping), and up to three boxes stack on its plate. The stack wobbles on a spring:
//   θ'' = −14·θ − 4·θ' + 0.4·(forward accel) + 0.55·(turn rate × speed)
// kept as two springs, one leaning the stack back and forth (accel) and one side to side (turning). Lean past the limit
// for the stack's height and the top box falls off with a BONK. Bumping a wall hard or rolling up a step kicks it.
// Tuning: the spec's 0.06/0.05 never got past 0.05 rad, so nothing could ever fall. With 0.4/0.55 and index.js easing
// the push speed in (up over 0.4 s, down over 0.25 s), simulated peaks are: start/stop 0.29, a 45° turn 0.33, a 90°
// turn 0.55, turning right round 0.58, backing up 0.44. So a sharp 90° turn with 3 boxes (limit 0.45) drops the top
// one, a gentle walk never does, and 2 boxes (0.6) or Easy (0.55 for 3) stay on.
// A little meter arcs over the stack.
// REQUEST(WP-B): player.carry(handTruck, { mode: 'push', speedMul, noJump }) should replace the hooks in index.js.
// REQUEST(WP-D): items.handTruck should replace the model below.
import * as THREE from 'three';
import { part, group, box, cyl, torus, M, addOutline } from '../../models.js';
import { clamp, angleDiff } from '../../util.js';
import { makeCanvas, canvasTex } from '../../textures.js';

const RED = 0xe8352c, BLACK = 0x20242e;
export const AHEAD = 1.05;          // metres from the hero to the truck's axle
const TILT = 0.38;                  // how far the truck leans back towards the hero while pushed
const PLATE = 0.06, FRAME_Z = 0.1;  // the plate's height and where the frame stands on it
const R = 0.42;                     // the truck's collision sphere
export const WOBBLE = { k: 14, c: 4, accel: 0.4, turn: 0.55, wallKick: 3, stepKick: 2.2 };
const _c = new THREE.Vector3(), _v = new THREE.Vector3();

function buildModel() {
  const root = new THREE.Group(), red = M(RED, { roughness: 0.4 }), black = M(BLACK), grey = M(0x9aa1ab, { metalness: 0.3, roughness: 0.4 });
  const truck = group(root);
  part(truck, box(0.74, 0.04, 0.34), grey, 0, PLATE / 2, FRAME_Z + 0.17);               // the nose plate
  for (const s of [-1, 1]) {
    part(truck, box(0.06, 1.22, 0.06), red, s * 0.3, 0.64, FRAME_Z);                    // the rails
    const h = part(truck, cyl(0.035, 0.035, 0.36, 8), red, s * 0.3, 1.32, FRAME_Z - 0.12); h.rotation.x = -0.9; // the handles bend back
    part(truck, box(0.12, 0.05, 0.05), black, s * 0.3, 1.43, FRAME_Z - 0.27);            // grips
  }
  for (const y of [0.32, 0.7, 1.05]) part(truck, box(0.6, 0.05, 0.05), red, 0, y, FRAME_Z);
  part(truck, cyl(0.03, 0.03, 0.74, 8), grey, 0, 0.17, -0.02).rotation.z = Math.PI / 2;  // the axle
  const wheels = [];
  for (const s of [-1, 1]) {
    const w = group(truck, s * 0.4, 0.17, -0.02);
    part(w, cyl(0.17, 0.17, 0.1, 14), black).rotation.z = Math.PI / 2;
    part(w, cyl(0.08, 0.08, 0.12, 8), grey).rotation.z = Math.PI / 2;
    wheels.push(w);
  }
  addOutline(truck, 0.025);
  const stack = group(truck, 0, PLATE, FRAME_Z + 0.04); // boxes sit here, pressed against the frame
  return { root, truck, stack, wheels };
}

// the wobble meter: a little rainbow arc with a needle
function meterSprite() {
  const [c, g] = makeCanvas(160, 96), tex = canvasTex(c, { repeat: false });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  s.scale.set(1.25, 0.75, 1); s.renderOrder = 18; s.visible = false;
  let last = -1;
  s.draw = (v) => { // v: 0 calm … 1 about to fall
    const q = Math.round(clamp(v, 0, 1) * 40); if (q === last) return; last = q;
    g.clearRect(0, 0, 160, 96);
    const cx = 80, cy = 86, r = 62;
    g.lineWidth = 22; g.strokeStyle = '#1d1530'; g.beginPath(); g.arc(cx, cy, r, Math.PI, 0); g.stroke();
    const segs = [['#35e06a', 0.5], ['#ffd21f', 0.78], ['#ff4b3e', 1]];
    let a0 = Math.PI;
    for (const [col, to] of segs) { const a1 = Math.PI + to * Math.PI; g.lineWidth = 15; g.strokeStyle = col; g.beginPath(); g.arc(cx, cy, r, a0, a1); g.stroke(); a0 = a1; }
    const a = Math.PI + (q / 40) * Math.PI;
    g.lineWidth = 7; g.strokeStyle = '#1d1530'; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * (r - 4), cy + Math.sin(a) * (r - 4)); g.stroke();
    g.fillStyle = '#1d1530'; g.beginPath(); g.arc(cx, cy, 9, 0, 7); g.fill();
    tex.needsUpdate = true;
  };
  s.draw(0);
  return s;
}

export class HandTruck {
  constructor(game, van) {
    this.game = game; this.van = van;
    const m = (this.model = buildModel());
    this.root = m.root; this.parcels = [];
    this.mode = 'mounted';            // 'mounted' (on the van) | 'push' (the hero has it) | 'parked' (standing somewhere)
    this.pos = new THREE.Vector3(); this.yaw = 0; this.lastYaw = 0; this.lastS = 0; this.lastY = 0;
    this.tf = 0; this.vf = 0; this.ts = 0; this.vs = 0; // the two wobble springs: angle and speed
    this.limits = [0.9, 0.6, 0.45];   // rad, for 1, 2 and 3 boxes (Normal)
    this.meter = meterSprite(); game.scene.add(this.meter);
    this.sand = [];                   // rectangles { x0, z0, x1, z1 } where the wheels sink in (slower)
    this.onSand = false;
    this.mount();
  }

  get units() { return this.parcels.reduce((n, p) => n + p.units, 0); }
  get room() { return 3 - this.units; }
  get top() { return this.parcels[this.parcels.length - 1] || null; }
  get heavy() { return this.parcels.some((p) => p.big); }
  // how far the stack may lean before the top box goes
  get limit() { const n = this.heavy ? 2 : this.parcels.length; return this.limits[clamp(n, 1, 3) - 1]; }
  get wobble() { return Math.max(Math.abs(this.tf), Math.abs(this.ts)); }
  // how fast the hero walks while pushing
  speedMul(base) { return (this.heavy ? 0.5 : base) * (this.onSand ? 0.6 : 1); }

  // ---- where the truck is
  mount() {
    this.mode = 'mounted'; this.calm();
    this.van.model.parts.handTruckMount.add(this.root); this.root.position.set(0, 0, 0.2); this.root.rotation.set(0, 0, 0);
    this.model.truck.rotation.set(0, 0, 0); this.meter.visible = false;
  }
  push(player) {
    this.mode = 'push'; this.calm();
    this.game.scene.add(this.root); this.yaw = this.lastYaw = player.yaw; this.lastS = 0;
    this._follow(player); this.lastY = this.pos.y;
  }
  park() {
    this.mode = 'parked'; this.calm(); this.meter.visible = false;
    this.model.truck.rotation.set(0, 0, 0); this.root.position.copy(this.pos);
  }
  calm() { this.tf = this.vf = this.ts = this.vs = 0; this.model.stack.rotation.set(0, 0, 0); }

  // ---- boxes
  load(parcel) {
    const h = this.parcels.reduce((y, p) => y + p.size, 0);
    parcel.attach(this.model.stack, 0, h + parcel.size / 2, parcel.size / 2, 'truck');
    this.parcels.push(parcel);
    this.game.audio.tone(330, 0.08, { to: 420, vol: 0.12 });
  }
  unloadTop() { const p = this.parcels.pop(); return p || null; }
  remove(parcel) {
    const i = this.parcels.indexOf(parcel); if (i < 0) return;
    this.parcels.splice(i, 1);
    let h = 0; for (const p of this.parcels) { p.mesh.position.set(0, h + p.size / 2, p.size / 2); h += p.size; } // the rest settle down
  }

  // ---- every frame while pushed: follow the hero, keep out of walls, wobble. Returns the box that fell, or null.
  update(dt, player, t) {
    for (const w of this.model.wheels) w.rotation.x += (this.mode === 'push' ? this.lastS : 0) * dt / 0.17;
    if (this.mode !== 'push') return null;
    const g = this.game;
    this.onSand = this.sand.some((r) => this.pos.x > r.x0 && this.pos.x < r.x1 && this.pos.z > r.z0 && this.pos.z < r.z1);
    this._follow(player);
    this._collide(player);
    // the wobble: forward acceleration and turning, measured on the hero who pushes
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw), v = player.vel;
    const s = v.x * fx + v.z * fz, accel = clamp((s - this.lastS) / Math.max(dt, 1e-4), -200, 200);
    const turn = clamp(angleDiff(this.lastYaw, this.yaw) / Math.max(dt, 1e-4), -40, 40);
    this.lastS = s; this.lastYaw = this.yaw;
    const W = WOBBLE;
    if (this.pos.y - this.lastY > 0.12) this.vf += W.stepKick; // up a kerb or a step
    this.lastY = this.pos.y;
    const n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n;
    for (let i = 0; i < n; i++) {
      this.vf += (-W.k * this.tf - W.c * this.vf + W.accel * accel) * h; this.tf += this.vf * h;
      this.vs += (-W.k * this.ts - W.c * this.vs + W.turn * turn * s) * h; this.ts += this.vs * h;
    }
    const st = this.model.stack;
    st.rotation.x = -this.tf * (this.parcels.length ? 1 : 0); st.rotation.z = this.ts * (this.parcels.length ? 1 : 0);
    // the meter over the stack
    const top = this.parcels.reduce((y, p) => y + p.size, 0);
    this.meter.visible = this.parcels.length > 0;
    if (this.meter.visible) {
      this.meter.position.set(this.pos.x - fx * 0.3, this.pos.y + top + 1.0, this.pos.z - fz * 0.3);
      this.meter.draw(this.wobble / this.limit);
    }
    if (!this.parcels.length) { this.calm(); return null; }
    if (this.wobble <= this.limit) return null;
    return this.topple(t);
  }

  // the top box goes over the side it leans to
  topple() {
    const p = this.unloadTop(); if (!p) return null;
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw), dir = Math.abs(this.tf) > Math.abs(this.ts) ? 'f' : 's';
    const lean = dir === 'f' ? Math.sign(this.tf) || 1 : Math.sign(this.ts) || 1;
    // forward lean throws it ahead (or back over the hero); a side lean off to the side
    const ox = dir === 'f' ? fx * lean : fz * lean, oz = dir === 'f' ? fz * lean : -fx * lean;
    p.drop(_v.set(ox * 2.6 + this.game.player.vel.x * 0.5, 3.2, oz * 2.6 + this.game.player.vel.z * 0.5), _c.set(4 * (Math.random() - 0.5), 3, 6 * lean));
    this.tf *= 0.35; this.vf *= 0.2; this.ts *= 0.35; this.vs *= 0.2;
    return p;
  }

  // in front of the hero, tilted back onto its wheels, on whatever the ground is there
  _follow(player) {
    this.yaw = player.yaw;
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    const x = player.pos.x + fx * AHEAD, z = player.pos.z + fz * AHEAD;
    const y = Math.max(0, this.game.world.floorBelow(x, player.pos.y + 0.6, z));
    this.pos.set(x, y, z);
    this.root.position.copy(this.pos); this.root.rotation.set(0, this.yaw, 0);
    this.model.truck.rotation.x = -TILT;
  }

  // walls, gates and the van stop the truck, and so the hero behind it
  _collide(player) {
    const w = this.game.world, v = player.vel;
    _c.set(this.pos.x, this.pos.y + 0.75, this.pos.z);
    const ox = _c.x, oz = _c.z, r = w.collideSphere(_c, R);
    let dx = 0, dz = 0, nx = 0, nz = 0;
    if (r.wall) { dx = _c.x - ox; dz = _c.z - oz; nx = r.nx; nz = r.nz; }
    else if (this.van.pushOut(_c, R)) { dx = _c.x - ox; dz = _c.z - oz; const d = Math.hypot(dx, dz) || 1; nx = dx / d; nz = dz / d; }
    if (!dx && !dz) return;
    const into = -(v.x * nx + v.z * nz);
    if (into > 4) { this.vf -= WOBBLE.wallKick; this.game.fx.pop('BUMP!', _v.copy(this.pos).setY(this.pos.y + 1.6), '#ffe14d', 2); }
    if (into > 0) { v.x += into * nx; v.z += into * nz; }
    player.pos.x += dx; player.pos.z += dz;
    this._follow(player);
  }

  dispose() {
    for (const p of this.parcels) p.dispose();
    this.parcels.length = 0;
    if (this.root.parent) this.root.parent.remove(this.root);
    this.game.scene.remove(this.meter); this.meter.material.map.dispose(); this.meter.material.dispose();
  }
}
