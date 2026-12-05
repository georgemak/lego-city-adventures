// The police helicopter: its model (reference/police-station-helicopter-garbage-truck.png) and kid-friendly flight.
// It works like a car for the rest of the game (player.enterCar / exitCar, seat, exitSpot, pushOut, vel, yaw …).
//   W / S tilt and fly forward / back · A / D turn · Space up · Shift down · no keys: it hovers in place
// No stalls, no crashes: buildings give a soft BONK, a hard landing bounces. It only lets you out on the ground.
import * as THREE from 'three';
import { part, group, box, sphere, cyl, cone, addOutline } from '../models.js';
import { clamp, damp } from '../util.js';
import { WATER_Y } from '../world.js';
import { starTexture } from '../city/landmarks/hospital.js';
import { textTexture } from '../textures.js';

const BLUE = 0x0055bf, WHITE = 0xf6f8fb, DARK = 0x20242e, GREY = 0x8a8f99, TEAL = 0x069d9f, ORANGE = 0xff8a1f;
// the two liveries: the police helicopter, and the hospital's air ambulance (white and teal, with a rescue winch)
const LOOKS = { police: { main: BLUE, belly: WHITE, fin: WHITE, stripe: 0xffd21f }, medic: { main: WHITE, belly: TEAL, fin: TEAL, stripe: TEAL } };
const R = 2.2, CY = 2.3;    // collision sphere round the cabin (its bottom just above the skids)
const TOP = 220;            // ceiling
const _c = new THREE.Vector3(), _v = new THREE.Vector3(), _e = new THREE.Euler();

function M(c, o = {}) { return new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, ...o }); }

// Faces +Z, skids on y = 0. look: 'police' (default) or 'medic'.
export function buildHeliModel(look = 'police') {
  const L = LOOKS[look] || LOOKS.police;
  const root = new THREE.Group(), body = group(root, 0, 0, 0);
  const blue = M(L.main), white = M(L.belly), dark = M(DARK), grey = M(GREY, { metalness: 0.4 });
  part(body, sphere(1.25, 20, 14), blue, 0, 1.55, 0.2, 1, 0.9, 1.35);           // cabin
  part(body, box(2.1, 0.5, 2.6), white, 0, 1.05, 0.1);                            // white belly stripe
  const glass = part(body, new THREE.SphereGeometry(1.05, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.45, roughness: 0.05 }), 0, 1.6, 0.95, 1, 0.95, 0.95);
  glass.rotation.x = 0.35; glass.userData.noOutline = true; glass.castShadow = false;
  const boom = part(body, cyl(0.32, 0.16, 4.6, 10), blue, 0, 1.8, -3.3); boom.rotation.x = Math.PI / 2;
  part(body, box(0.12, 1.3, 0.9), M(L.fin), 0, 2.3, -5.4);                        // tail fin
  part(body, box(1.4, 0.1, 0.6), M(L.fin), 0, 1.85, -5.2);                        // little wing
  const tail = group(body, 0.2, 2.3, -5.5);
  for (let i = 0; i < 2; i++) part(tail, box(0.05, 0.8, 0.09), dark, 0, 0, 0).rotation.x = i * Math.PI / 2;
  // skids
  for (const s of [-1, 1]) {
    part(body, box(0.14, 0.14, 3.2), grey, s * 0.95, 0.1, 0.2);
    for (const z of [-0.6, 1.0]) part(body, box(0.1, 0.75, 0.1), grey, s * 0.8, 0.45, z).rotation.z = s * 0.35;
  }
  // POLICE stripes (or the air ambulance's teal band and stars), searchlight
  for (const s of [-1, 1]) part(body, box(0.04, 0.22, 1.6), M(L.stripe), s * 1.27, 1.5, 0.3);
  let winch = null;
  if (look === 'medic') {
    const star = new THREE.MeshBasicMaterial({ map: starTexture('#069d9f', '#ffffff'), transparent: true });
    const word = new THREE.MeshBasicMaterial({ map: textTexture('AIR AMBULANCE', { w: 512, h: 96, color: '#069d9f', stroke: '#ffffff', size: 70, italic: false }), transparent: true });
    for (const s of [-1, 1]) {
      const st = part(body, new THREE.PlaneGeometry(0.9, 0.9), star, s * 1.3, 1.85, -0.45); st.rotation.y = s * Math.PI / 2; st.userData.noOutline = true; st.castShadow = false;
      const w = part(body, new THREE.PlaneGeometry(2.4, 0.45), word, s * 0.34, 1.82, -3.0); w.rotation.y = s * Math.PI / 2; w.userData.noOutline = true; w.castShadow = false;
    }
    // the rescue winch on the right-hand side: an arm over the door, a pulley, a cable and an orange basket
    const w = group(body, -1.25, 2.45, 0.55), orange = M(ORANGE), steel = M(0xb8c0ca, { metalness: 0.6, roughness: 0.3 });
    part(w, box(0.9, 0.16, 0.16), steel, -0.35, 0, 0);
    part(w, box(0.16, 0.5, 0.16), steel, 0.05, -0.25, 0);
    part(w, cyl(0.14, 0.14, 0.14, 10), dark, -0.8, -0.06, 0).rotation.x = Math.PI / 2;
    const cable = part(w, cyl(0.025, 0.025, 1, 6), M(DARK), -0.8, -0.1, 0); cable.geometry = cable.geometry.clone().translate(0, -0.5, 0); cable.userData.noOutline = true;
    const basket = group(w, -0.8, -0.6, 0);
    for (const [bx, bz] of [[-0.45, -0.7], [0.45, -0.7], [-0.45, 0.7], [0.45, 0.7]]) part(basket, box(0.06, 0.5, 0.06), orange, bx, -0.25, bz);
    part(basket, box(1.0, 0.08, 1.5), orange, 0, -0.5, 0);
    for (const s of [-1, 1]) { part(basket, box(1.0, 0.06, 0.06), orange, 0, 0, s * 0.72); part(basket, box(0.06, 0.06, 1.5), orange, s * 0.48, 0, 0); }
    for (const s of [-1, 1]) part(basket, cyl(0.02, 0.02, 0.9, 4), M(DARK), s * 0.3, 0.35, 0).rotation.z = -s * 0.6;
    winch = { root: w, cable, basket, len: 0.5 };
    // how far below the pulley the basket hangs (m)
    winch.set = (len) => { winch.len = Math.max(0.5, len); cable.scale.y = winch.len; basket.position.y = -0.1 - winch.len; };
    winch.set(0.5);
  }
  part(body, cyl(0.16, 0.2, 0.3, 10), dark, 0, 0.75, 1.2).rotation.x = Math.PI / 2;
  part(body, sphere(0.13), new THREE.MeshBasicMaterial({ color: 0xfff3c0 }), 0, 0.75, 1.36).userData.noOutline = true;
  // rotor mast + two blades + a see-through disc that shows when it spins fast
  part(body, cyl(0.12, 0.12, 0.6, 8), dark, 0, 2.75, 0.1);
  const rotor = group(body, 0, 3.05, 0.1);
  for (const s of [-1, 1]) part(rotor, box(0.32, 0.06, 4.6), dark, 0, 0, s * 2.3);
  part(rotor, cyl(0.22, 0.22, 0.16, 10), grey);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(4.6, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1d1530, transparent: true, opacity: 0, depthWrite: false }));
  disc.position.set(0, 3.06, 0.1); disc.userData.noOutline = true; body.add(disc);
  const beacon = part(body, sphere(0.1), new THREE.MeshBasicMaterial({ color: 0xff3b30 }), 0, 2.15, -1.2); beacon.userData.noOutline = true;
  addOutline(root, 0.035);
  return { root, body, rotor, tail, disc, beacon, winch, seat: [0, 1.0, 0.55], dims: { w: 2.6, l: 8, h: 3.2 } };
}

export class HeliVehicle {
  constructor(game, { x, z, yaw = 0, look = 'police' }) {
    this.game = game; this.world = game.world; this.fx = game.fx; this.audio = game.audio;
    this.model = buildHeliModel(look); this.root = this.model.root; game.scene.add(this.root);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.renderOrder = 2; game.scene.add(this.blob);
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3();
    this.label = look === 'medic' ? 'air ambulance' : 'helicopter'; this.verb = 'fly';
    this.keys = `<b>Space</b> up · <b>Shift</b> down · <b>W/S</b> forward / back · <b>A/D</b> turn · ${look === 'medic' ? '<b>F</b> winch · ' : ''}<b>C</b> get out (on the ground) · <b>P</b> pause`; this.mapIcon = '🚁'; this.quiet = true; this.noExitText = 'Land first, then get out!';
    this.place(x, z, yaw);
  }

  place(x, z, yaw = 0) {
    this.pos.set(x, Math.max(0, this.world.floorBelow(x, 50, z)), z); this.vel.set(0, 0, 0);
    this.yaw = yaw; this.yawRate = 0; this.speed = 0; this.steer = 0; this.pitch = 0; this.roll = 0; this.turbo = false;
    this.rpm = 0; this.landed = true; this.driven = false; this.bonkT = 0; this.chopT = 0; this.dustT = 0; this.events = [];
    this._place();
  }

  inReach(p) { return Math.hypot(p.x - this.pos.x, p.z - this.pos.z) < 6 && Math.abs(p.y - this.pos.y) < 4; }
  noExit() { return !this.landed; }
  seat(out) { const s = this.model.seat; return out.set(s[0], s[1], s[2]).applyQuaternion(this.root.quaternion).add(this.pos); }
  exitSpot(out) {
    const rx = -Math.cos(this.yaw), rz = Math.sin(this.yaw); // the right-hand side
    for (const side of [1, -1]) { const x = this.pos.x + rx * 3 * side, z = this.pos.z + rz * 3 * side; if (!this.world.pointInside(x, this.pos.y + 1, z)) return out.set(x, this.pos.y + 0.3, z); }
    return out.set(this.pos.x, this.pos.y + 3.5, this.pos.z);
  }
  // keep figures out of the cabin box
  pushOut(c, r) {
    const p = this.pos, sn = Math.sin(this.yaw), cs = Math.cos(this.yaw), dx = c.x - p.x, dz = c.z - p.z;
    const lx = dx * cs - dz * sn, lz = dx * sn + dz * cs, ly = c.y - p.y;
    const qx = clamp(lx, -1.3, 1.3), qz = clamp(lz, -1.6, 1.8), qy = clamp(ly, 0, 2.8);
    if ((lx - qx) ** 2 + (ly - qy) ** 2 + (lz - qz) ** 2 >= r * r) return null;
    let ox = lx, oz = lz;
    if (1.3 + r - Math.abs(lx) < 1.7 + r - Math.abs(lz)) ox = (lx < 0 ? -1 : 1) * (1.3 + r); else oz = (lz < 0 ? -1.6 - r : 1.8 + r);
    c.x = p.x + ox * cs + oz * sn; c.z = p.z - ox * sn + oz * cs;
    return { kind: 'vehicle' };
  }

  update(dt, input) {
    const p = this.pos, v = this.vel, w = this.world, drive = this.driven && input ? input : null;
    this.events.length = 0; this.bonkT -= dt;
    const fwd = drive ? drive.moveY : 0, turn = drive ? drive.moveX : 0;
    const up = !!(drive && drive.jump), down = !!(drive && drive.sprint);
    // the rotor spins up when someone is aboard, and lift only comes once it is fast enough
    this.rpm = damp(this.rpm, this.driven ? 1 : 0, this.driven ? 1.3 : 0.5, dt);
    const power = clamp((this.rpm - 0.6) / 0.4, 0, 1);
    // turning
    this.yawRate = damp(this.yawRate, -turn * 1.4 * (power > 0.5 ? 1 : 0), 4, dt);
    this.yaw += this.yawRate * dt; this.steer = turn;
    // forward / sideways (sideways drift dies away, so it flies where it points)
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw), lx = fz, lz = -fx;
    let vf = v.x * fx + v.z * fz, vs = v.x * lx + v.z * lz;
    if (this.landed) { vf = damp(vf, 0, 6, dt); vs = damp(vs, 0, 6, dt); }
    else { vf = damp(vf, (fwd > 0 ? 30 : 10) * fwd * power, fwd ? 1.1 : 1.5, dt); vs = damp(vs, 0, 1.6, dt); }
    v.x = fx * vf + lx * vs; v.z = fz * vf + lz * vs;
    // up and down; with nobody flying it sinks gently to the ground
    let vyT = power > 0 ? (up ? 10 : down ? -8 : 0) * power : -5;
    // close to the ground it slows its sink by itself, so holding Shift still makes a soft landing
    const below = p.y - Math.max(w.floorBelow(p.x, p.y + 0.5, p.z), WATER_Y + 2.5);
    if (below < 6) vyT = Math.max(vyT, -1.2 - below * 0.35);
    v.y = damp(v.y, vyT, 3, dt);
    p.addScaledVector(v, dt);
    if (p.y > TOP) { p.y = TOP; v.y = Math.min(0, v.y); }
    // buildings: a soft bounce
    _c.set(p.x, p.y + CY, p.z);
    const r = w.collideSphere(_c, R);
    if (r.wall || r.ceil || r.ground) {
      p.set(_c.x, _c.y - CY, _c.z);
      if (r.wall) {
        const vn = v.x * r.nx + v.z * r.nz;
        if (vn < 0) { v.x -= 1.6 * vn * r.nx; v.z -= 1.6 * vn * r.nz; }
        if (-vn > 5 && this.bonkT <= 0) { this.bonkT = 0.6; this.fx.shake = Math.max(this.fx.shake, 0.35); this.fx.pop('BONK!', _v.set(p.x, p.y + 4, p.z), '#ffe14d', 3); this.audio.land(true); this.events.push({ type: 'bonk', impact: -vn }); }
      }
      if (r.ground && v.y < 0) { v.y = 0; } // standing on a roof
    }
    // ground / roofs / water
    const floor = w.floorBelow(p.x, p.y + 0.5, p.z), wet = floor <= WATER_Y + 0.01;
    const minY = wet ? WATER_Y + 2.5 : floor;
    if (p.y <= minY) {
      if (wet) { p.y = minY; v.y = Math.max(0, v.y); if (Math.random() < dt * 8) this.fx.splash(_v.set(p.x, WATER_Y, p.z), 4); }
      else if (!this.landed && v.y < -3) { p.y = minY; v.y = 5; this.fx.pop('BOING!', _v.set(p.x, p.y + 3, p.z), '#7fd4ff', 2.4); this.audio.boing(); this.events.push({ type: 'land', vy: v.y }); }
      else { p.y = minY; v.y = Math.max(0, v.y); if (!this.landed) { this.landed = true; this.fx.dust(p, 20); this.audio.land(false); } }
    } else if (p.y > minY + 0.25) this.landed = false;
    this.speed = Math.hypot(v.x, v.z);
    // looks: nose dips going forward, banks into turns
    this.pitch = damp(this.pitch, this.landed ? 0 : clamp(vf / 30, -0.4, 1) * 0.28, 3, dt);
    this.roll = damp(this.roll, this.landed ? 0 : clamp(-this.yawRate * 0.22 * clamp(Math.abs(vf) / 10, 0.3, 1), -0.35, 0.35), 3, dt);
    const m = this.model;
    m.rotor.rotation.y += this.rpm * 40 * dt; m.tail.rotation.x += this.rpm * 55 * dt;
    m.disc.material.opacity = Math.max(0, this.rpm - 0.4) * 0.35;
    m.beacon.visible = this.rpm > 0.1 && (performance.now() % 1000) < 500;
    this._sounds(dt, floor);
    this._place(floor);
  }

  _sounds(dt, floor) {
    const g = this.game, p = this.pos, d = g.player.pos.distanceTo(p);
    if (this.rpm > 0.12 && d < 160 && (this.chopT -= dt) <= 0) {
      this.chopT = 0.13 - this.rpm * 0.05;
      this.audio.noise(0.07, { f: 150 + this.rpm * 140, type: 'lowpass', vol: 0.16 * this.rpm * (1 - d / 160) });
    }
    if (this.rpm > 0.8 && p.y - floor < 25 && floor > WATER_Y + 0.1 && (this.dustT -= dt) <= 0) { // rotor wash
      this.dustT = 0.18; this.fx.dust(_v.set(p.x + (Math.random() - 0.5) * 6, floor + 0.1, p.z + (Math.random() - 0.5) * 6), 4);
    }
  }

  _place(floor) {
    const p = this.pos;
    this.root.position.copy(p); _e.set(this.pitch, this.yaw, this.roll, 'YXZ'); this.root.quaternion.setFromEuler(_e);
    this.root.updateMatrixWorld(true);
    const fy = floor != null ? floor : this.world.floorBelow(p.x, p.y + 0.5, p.z), h = p.y - fy;
    this.blob.position.set(p.x, fy + 0.07, p.z); this.blob.rotation.z = this.yaw;
    const s = clamp(2.2 - h * 0.01, 0.6, 2.2); this.blob.scale.set(s, s * 1.6, 1);
    this.blob.material.opacity = clamp(0.32 - h * 0.002, 0.06, 0.32); this.blob.visible = fy > WATER_Y + 0.1;
  }

  dispose() { this.game.scene.remove(this.root); this.game.scene.remove(this.blob); }
}
