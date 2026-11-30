// The ambulance: the hero car's driving (PlayerCar) under a tall van body, heavier and a bit slower, with a siren on R,
// flashing lights, rear doors that swing open and room for a stretcher. Colours and shapes from reference/ambulance.webp.
// REQUEST(WP-B, WP-D): becomes vehicles/models/ambulance.js + a Vehicle with the 'ambulance' profile once those exist.
import * as THREE from 'three';
import { PlayerCar } from '../../car.js';
import { clamp, damp } from '../../util.js';
import { M, part, group, sphere, box, cyl, addOutline } from '../../models.js';
import { makeCanvas, canvasTex } from '../../textures.js';
import { starTexture } from '../../city/landmarks/hospital.js';

const WHITE = 0xf6f8fb, TEAL = 0x069d9f, YELLOW = 0xf2cd37, DARK = 0x20242e;
const TOP = 22, TOP_TURBO = 28;            // m/s: a little slower than the hero's car
const HALF = [1.2, 2.7], HEIGHT = 2.9, ENDS = 1.7; // solid box for figures, and where the extra nose/tail spheres sit
export const REAR = 3.6;                    // the spot behind the doors, measured from the middle
const _c = new THREE.Vector3(), _v = new THREE.Vector3();

// yellow / black check stripe along the side
function checks() {
  const [c, g] = makeCanvas(512, 64);
  for (let i = 0; i < 16; i++) for (let r = 0; r < 2; r++) { g.fillStyle = (i + r) % 2 ? '#1d1530' : '#f2cd37'; g.fillRect(i * 32, r * 32, 32, 32); }
  return canvasTex(c, { repeat: false });
}

export class Ambulance extends PlayerCar {
  constructor(game) {
    super(game.scene, game.world, game.props, game.fx, game.audio, WHITE, TEAL);
    this.game = game;
    this.siren = false; this.flashT = 0; this.nee = false; this.neeT = 0;
    this.smoothX = 0; this.doors = 0; this.doorsTo = 0; // rear doors: 0 shut … 1 open
    this.in = { moveX: 0, moveY: 0, sprint: false, handbrake: false, jumpPressed: false, hornPressed: false };
    this.setSiren(false);
  }

  // Faces +Z, wheels on y = 0. Same fields as PlayerCar._build so its driving code works unchanged.
  _build() {
    const root = (this.root = new THREE.Group());
    const mA = (this.mA = M(WHITE, { roughness: 0.35 })), mB = (this.mB = M(TEAL, { roughness: 0.4 }));
    const dark = M(DARK), grey = M(0x6c6e68), black = M(0x15171d), steel = M(0xaab2bd), yellow = M(YELLOW);
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x9fe3ee, transparent: true, opacity: 0.45, roughness: 0.1 });
    const body = (this.body = group(root, 0, 0, 0));
    // lower body and bumper: turquoise
    part(body, box(2.3, 0.75, 5.2), mB, 0, 0.8, 0);
    part(body, box(2.34, 0.3, 0.3), dark, 0, 0.5, 2.6);
    part(body, box(2.34, 0.22, 0.2), black, 0, 0.5, -2.62);
    // cab: white, with a sloping windscreen
    part(body, box(2.24, 0.35, 1.7), mA, 0, 1.3, 1.7);
    part(body, box(2.2, 0.16, 1.5), mA, 0, 2.5, 1.35);                          // cab roof
    for (const s of [-1, 1]) { part(body, box(0.12, 1.0, 0.16), mA, s * 1.06, 2.0, 2.1); part(body, box(0.12, 1.1, 0.16), mA, s * 1.06, 2.0, 0.62); }
    const ws = part(body, box(1.98, 0.95, 0.05), glassMat, 0, 1.97, 2.28); ws.rotation.x = -0.32; ws.userData.noOutline = true; ws.castShadow = false;
    for (const s of [-1, 1]) { const w = part(body, box(0.05, 0.8, 1.3), glassMat, s * 1.09, 1.98, 1.35); w.userData.noOutline = true; w.castShadow = false; }
    part(body, box(1.7, 0.4, 0.5), dark, 0, 1.55, 1.1);                          // seats and dash
    part(body, box(1.9, 0.12, 0.5), black, 0, 1.62, 2.1);
    part(body, box(1.5, 0.3, 0.1), black, 0, 0.95, 2.63);                         // grille
    for (const s of [-1, 1]) {
      part(body, cyl(0.17, 0.17, 0.12, 14), new THREE.MeshBasicMaterial({ color: 0x8fe6f2 }), s * 0.86, 0.98, 2.63).rotation.x = Math.PI / 2;
      part(body, box(0.3, 0.14, 0.06), new THREE.MeshBasicMaterial({ color: 0xff3030 }), s * 0.95, 1.0, -2.64).userData.noOutline = true;
    }
    // the box behind: hollow, so you can look in when the doors open
    const bz = -0.95, len = 3.2, y0 = 1.17, h = 1.5;
    part(body, box(2.3, 0.08, len), steel, 0, y0, bz);                            // floor
    for (const s of [-1, 1]) { const w = part(body, box(0.08, h, len), mA, s * 1.12, y0 + h / 2, bz); w.name = 'side'; }
    part(body, box(2.3, 0.08, len + 0.1), mA, 0, y0 + h, bz);
    part(body, box(2.24, h, 0.08), mA, 0, y0 + h / 2, bz + len / 2 - 0.04);
    part(body, box(1.0, 0.9, 0.6), M(0xdfe6ee), 0.55, y0 + 0.5, bz + 1.1);          // cupboard inside
    // side decoration: check stripe, star, window slit
    this.tex = { checks: checks(), star: starTexture('#069d9f') };
    const stripe = new THREE.MeshBasicMaterial({ map: this.tex.checks }), starMat = new THREE.MeshBasicMaterial({ map: this.tex.star, transparent: true, depthWrite: false });
    for (const s of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 0.26), stripe); p.position.set(s * 1.165, 1.28, -0.02); p.rotation.y = s * Math.PI / 2; p.renderOrder = 1; body.add(p);
      const st = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), starMat); st.position.set(s * 1.172, 2.0, -1.0); st.rotation.y = s * Math.PI / 2; st.renderOrder = 2; body.add(st);
      part(body, box(0.02, 0.16, 0.5), black, s * 1.17, 1.6, -2.0).userData.noOutline = true;
    }
    // roof: yellow band, rack and lights
    part(body, box(2.1, 0.1, 1.2), yellow, 0, 2.72, -1.6); part(body, box(2.0, 0.1, 0.3), yellow, 0, 2.63, 1.6);
    for (const s of [-1, 1]) part(body, box(0.1, 0.12, 2.4), black, s * 0.75, 2.82, -0.5);
    for (const z of [0.4, -0.5, -1.3]) part(body, box(1.7, 0.1, 0.1), black, 0, 2.86, z);
    this.blue = []; this.lampA = []; this.lampB = [];
    const lamp = (arr, x, y, z, w = 0.5) => {
      const m = new THREE.MeshBasicMaterial({ color: 0x10305a }); const b = part(body, box(w, 0.2, 0.24), m, x, y, z); b.userData.noOutline = true; b.castShadow = false;
      arr.push(m); return b;
    };
    lamp(this.lampA, 0.55, 2.7, 1.75, 0.8); lamp(this.lampB, -0.55, 2.7, 1.75, 0.8);   // bar over the cab
    for (const s of [-1, 1]) { lamp(s > 0 ? this.lampA : this.lampB, s * 0.95, 2.86, -2.5); lamp(s > 0 ? this.lampB : this.lampA, s * 0.95, 2.86, 0.95); }
    // rear doors, hinged at the outer edges
    this.doorParts = [];
    for (const s of [-1, 1]) {
      const hinge = group(body, s * 1.12, 0, -2.58);
      const leaf = part(hinge, box(1.12, 1.45, 0.08), mA, -s * 0.56, y0 + 0.75, 0); leaf.name = 'door';
      const win = part(hinge, box(0.55, 0.4, 0.04), glassMat, -s * 0.5, y0 + 1.1, -0.06); win.userData.noOutline = true; win.castShadow = false;
      const st = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), starMat); st.position.set(-s * 0.52, y0 + 0.5, -0.06); st.rotation.y = Math.PI; st.renderOrder = 2; hinge.add(st);
      this.doorParts.push({ hinge, s });
    }
    // turbo flames: none (it is a hospital car), but PlayerCar wants the list
    this.flames = [];
    this.wheels = [];
    for (const x of [-1, 1]) for (const z of [1.65, -1.55]) {
      const w = group(root, x * 1.02, 0.52, z), spin = group(w, 0, 0, 0);
      part(spin, cyl(0.52, 0.52, 0.42, 16), dark).rotation.z = Math.PI / 2;
      part(spin, cyl(0.24, 0.24, 0.46, 10), grey).rotation.z = Math.PI / 2;
      part(spin, box(0.5, 0.12, 0.6), grey);
      this.wheels.push({ w, spin, front: z > 0 });
    }
    addOutline(root, 0.04);
    this.scene.add(root);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.scale.set(1.8, 3.2, 1); this.blob.renderOrder = 2; this.scene.add(this.blob);
  }

  get driving() { const p = this.game.player; return p.state === 'drive' && p.car === this; }
  inReach(p) { return Math.hypot(p.x - this.pos.x, p.z - this.pos.z) < 6.5 && Math.abs(p.y - this.pos.y) < 3.6; }
  seat(out) { return out.set(0.42, 0.55 + this.heave, 1.35).applyQuaternion(this.root.quaternion).add(this.pos); }

  // Keeps figures out of the box round the van.
  pushOut(c, r) {
    const p = this.pos, sn = Math.sin(this.yaw), cs = Math.cos(this.yaw), dx = c.x - p.x, dz = c.z - p.z;
    const lx = dx * cs - dz * sn, lz = dx * sn + dz * cs, ly = c.y - p.y;
    const qx = clamp(lx, -HALF[0], HALF[0]), qz = clamp(lz, -HALF[1], HALF[1]), qy = clamp(ly, 0, HEIGHT);
    if ((lx - qx) ** 2 + (ly - qy) ** 2 + (lz - qz) ** 2 >= r * r) return null;
    let ox = lx, oz = lz;
    if (HALF[0] + r - Math.abs(lx) < HALF[1] + r - Math.abs(lz)) ox = (lx < 0 ? -1 : 1) * (HALF[0] + r); else oz = (lz < 0 ? -1 : 1) * (HALF[1] + r);
    c.x = p.x + ox * cs + oz * sn; c.z = p.z - ox * sn + oz * cs;
    return { kind: 'ambulance' };
  }

  setSiren(on) {
    this.siren = on; this.neeT = 0;
    const off = new THREE.Color(0x10305a);
    for (const m of [...this.lampA, ...this.lampB]) m.color.copy(off);
  }
  toggleSiren() { this.setSiren(!this.siren); return this.siren; }

  // the spot behind the back doors, where the stretcher stands
  rear(out, d = REAR) { return out.set(this.pos.x - Math.sin(this.yaw) * d, 0, this.pos.z - Math.cos(this.yaw) * d); }
  // the ambulance's right-hand side (kerb side), where a partner gets in and out
  side(out, d = 2.2) { return out.set(this.pos.x - Math.cos(this.yaw) * d, 0, this.pos.z + Math.sin(this.yaw) * d); }

  openDoors(on) { this.doorsTo = on ? 1 : 0; }

  update(dt, input) {
    const before = this.speed, d = this.in;
    // heavier steering: the wheel answers more slowly
    this.smoothX = input ? damp(this.smoothX, input.moveX, 6, dt) : 0;
    d.moveX = this.smoothX; d.moveY = input ? input.moveY : 0; d.sprint = input ? input.sprint : false;
    d.handbrake = input ? input.handbrake : false; d.jumpPressed = input ? input.jumpPressed : false; d.hornPressed = input ? input.hornPressed : false;
    super.update(dt, input ? d : null);
    // slower to speed up
    if (this.speed > before && d.moveY > 0.05 && before >= 0) { const k = 1 - 0.28 * clamp((this.speed - before) / Math.max(this.speed, 0.01), 0, 1); this.vel.x *= k; this.vel.z *= k; this.speed *= k; }
    const top = this.turbo ? TOP_TURBO : TOP;
    if (Math.abs(this.speed) > top) { const k = top / Math.abs(this.speed); this.speed *= k; this.vel.x *= k; this.vel.z *= k; }
    // the long nose and tail: two extra spheres keep them out of walls
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    let moved = false;
    for (const k of [ENDS, -ENDS]) {
      _c.set(this.pos.x + fx * k, this.pos.y + 1.4, this.pos.z + fz * k);
      const ox = _c.x, oz = _c.z, r = this.world.collideSphere(_c, 1.2);
      if (r.wall) { this.pos.x += _c.x - ox; this.pos.z += _c.z - oz; moved = true; if (Math.sign(k) === Math.sign(this.speed) && Math.abs(this.speed) > 3) { this.speed *= 0.5; this.vel.x *= 0.5; this.vel.z *= 0.5; } }
    }
    if (moved) this._place();
    // rear doors
    this.doors = damp(this.doors, this.doorsTo, 6, dt);
    for (const p of this.doorParts) p.hinge.rotation.y = -p.s * this.doors * 1.9;
    // siren: the two light groups flash in turn, with a two-tone nee-naw
    if (this.siren) {
      this.flashT += dt;
      const a = (this.flashT * 3.2) % 1 < 0.5;
      for (const m of this.lampA) m.color.setHex(a ? 0x2f8bff : 0x10305a);
      for (const m of this.lampB) m.color.setHex(a ? 0x10305a : 0x2f8bff);
      // parked, the lights keep flashing but the noise stops
      if (this.driving && (this.neeT -= dt) <= 0) { this.neeT = 0.55; this.nee = !this.nee; this.audio.tone(this.nee ? 780 : 560, 0.5, { type: 'triangle', vol: 0.07, attack: 0.05 }); }
    }
  }

  dispose() {
    this.setSiren(false);
    this.scene.remove(this.root); this.scene.remove(this.blob);
    this.tex.checks.dispose(); this.tex.star.dispose();
  }
}
