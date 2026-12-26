// Where Harbour Patrol happens (adventures/missions/14-harbour-patrol.md) and what floats there: the five buoy gates
// out of the Prison Island channel, the little swimming pier on the city's north shore with its lifeguard and Bella's
// mooring, the swimmer on a lilo, Bella's becalmed sailing boat (Mission 11's) and Big Burt's speedboat (Mission 10's).
import * as THREE from 'three';
import { WATER_Y } from '../../world.js';
import { M, part, group, box, cyl, cone, sphere, addOutline, buildCitizen } from '../../models.js';
import { groundRing } from '../sq-kit/bits.js';
import { Actor, LOOKS } from '../m4-transport/cast.js';
import { boatModel } from '../m10-breakout/fugitives.js';
import { sailboat } from '../m11-medevac/scenes.js';
import { offLand } from './boat.js';
import '../m6-jailbreak/looks.js'; // Big Burt

const plain = (m) => { m.userData.noOutline = true; return m; };
const SIT = -0.66; // a sitting figure's root, below the seat it sits on (its hips are 0.66 m up)
const noCap = (f) => { const [, cap, brim] = f.head.children; cap.visible = brim.visible = false; };
const looks = {
  swimmer() { const f = buildCitizen(0x2c9be8, 0x2c9be8, 0xf2c296); const [, cap, brim] = f.head.children; cap.material = M(0xffc91f); brim.visible = false; plain(part(f.head, box(0.5, 0.09, 0.08), M(0x1fb8a6), 0, 0.16, 0.31)); return f; }, // swimming cap, goggles up
  lifeguard() {
    const f = buildCitizen(0xe8352c, 0xffc91f, 0xc98a5a); noCap(f);
    addOutline(part(f.head, new THREE.SphereGeometry(0.39, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), M(0x3a2516, { roughness: 0.8 }), 0, 0.06, -0.02), 0.03);
    plain(part(f.body, sphere(0.07, 8, 6), M(0xffffff), 0, 0.42, 0.26)); // the whistle
    return f;
  },
  bella() { // Bella from the balloon cart, in her yellow sun hat
    const f = buildCitizen(0xff7eb6, 0x8a4be8, 0xd9a273); noCap(f);
    const hat = group(f.head, 0, 0.3, 0), y = M(0xffd21f);
    part(hat, cyl(0.62, 0.62, 0.05, 18), y, 0, 0, 0); part(hat, cyl(0.34, 0.38, 0.28, 14), y, 0, 0.14, 0); part(hat, sphere(0.12), M(0xff5fa2), 0.3, 0.16, 0.2);
    addOutline(hat, 0.03);
    return f;
  },
};
for (const k in looks) if (!LOOKS[k]) LOOKS[k] = looks[k];

// ---------------------------------------------------------------- places (see city-map.md)
export const JETTY = { boat: { x: 442, z: -811.5, yaw: -Math.PI / 2 }, hero: { x: 447.5, z: -811.5 }, dock: { x: 448, y: 0.6, z: -811.5 } }; // Prison Island's jetty
export const GATES = [[422, -812], [414, -850], [414, -890], [394, -926], [354, -940]].map(([x, z]) => ({ x, z })); // about 40 m apart
export const PIER = { x0: 306, z0: -920, x1: 312, z1: -898, y: 0.5 }; // the swimming pier, off the north promenade
export const DROP = { x: 309, z: -925 };       // where the swimmer hops back onto the pier
export const LIFEGUARD = { x: 307.4, z: -917.6 };
export const MOORING = { x: 326, z: -915 };    // Bella's mooring buoy, east of the pier
export const LOOP = { x: 482, z: -882, r: 36 }; // Burt's circuit, off Prison Island's north shore

// ---------------------------------------------------------------- the fixed props: buoys, pier, mooring
function buoy(color) {
  const g = new THREE.Group(), c = M(color);
  part(g, cyl(0.55, 0.65, 1.1, 12), c, 0, 0.35, 0); part(g, cyl(0.58, 0.58, 0.22, 12), M(0xffffff), 0, 0.6, 0);
  part(g, cone(0.42, 0.65, 12), c, 0, 1.22, 0);
  plain(part(g, sphere(0.15, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff3a0 }), 0, 1.65, 0));
  addOutline(g, 0.03);
  return g;
}

// Builds everything that stays put. Returns { group, gates: [{ x, z, ring, buoys: [{ x, z, obj }] }], update(dt, next) }
export function buildHarbour(scene) {
  const root = new THREE.Group(); scene.add(root);
  const gates = GATES.map((q, i) => {
    const a = i ? GATES[i - 1] : JETTY.boat, b = GATES[Math.min(GATES.length - 1, i + 1)], d = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    const nx = -(b.z - a.z) / d, nz = (b.x - a.x) / d; // across the course: a red and a green buoy either side
    const ring = groundRing(root, 5, 0xffd21f); ring.position.set(q.x, WATER_Y + 0.08, q.z);
    const buoys = [[0xe8352c, 1], [0x35b85a, -1]].map(([c, s]) => { const o = buoy(c); o.position.set(q.x + nx * 6 * s, WATER_Y, q.z + nz * 6 * s); root.add(o); return { x: o.position.x, z: o.position.z, obj: o, tilt: 0 }; });
    return { ...q, ring, buoys };
  });
  // the swimming pier: a wooden deck on posts with a ladder and the lifeguard's flag
  const pier = group(root, (PIER.x0 + PIER.x1) / 2, 0, (PIER.z0 + PIER.z1) / 2), wood = M(0xc8955f), dark = M(0x7a5236), L = PIER.z1 - PIER.z0;
  part(pier, box(6, 0.5, L), wood, 0, PIER.y - 0.25, 0);
  for (let z = -L / 2 + 1; z < L / 2; z += 4) for (const s of [-1, 1]) part(pier, cyl(0.2, 0.2, 3.6, 8), dark, s * 2.8, PIER.y - 1.6, z);
  for (const s of [-1, 1]) part(pier, box(0.12, 2.6, 0.12), dark, s * 0.5, PIER.y - 1.1, -L / 2 - 0.15);
  for (let y = -1.8; y < 0.4; y += 0.5) part(pier, box(1.1, 0.08, 0.1), dark, 0, PIER.y + y, -L / 2 - 0.15);
  part(pier, cyl(0.07, 0.07, 4, 6), M(0xf6f8fb), 2.4, PIER.y + 2, -L / 2 + 1.2);
  const flag = part(pier, box(1.3, 0.8, 0.04), M(0xe8352c), 3.05, PIER.y + 3.5, -L / 2 + 1.2); part(flag, box(1.3, 0.4, 0.05), M(0xffd21f), 0, -0.2, 0);
  addOutline(pier, 0.03);
  // Bella's mooring: a yellow ball with a ring on top
  const moor = group(root, MOORING.x, WATER_Y, MOORING.z), yellow = M(0xffd21f);
  part(moor, sphere(0.7, 14, 10), yellow, 0, 0.2, 0); part(moor, cyl(0.06, 0.06, 0.8, 6), M(0x5a5f66), 0, 1.1, 0);
  addOutline(moor, 0.03);
  let t = 0;
  return {
    group: root, gates,
    update(dt, next) {
      t += dt;
      gates.forEach((q, i) => {
        q.ring.visible = i >= next; q.ring.material.opacity = i === next ? 0.65 + Math.sin(t * 5) * 0.25 : 0.25; q.ring.scale.setScalar(i === next ? 1 + Math.sin(t * 5) * 0.04 : 1);
        for (const [k, b] of q.buoys.entries()) { b.tilt *= Math.exp(-2 * dt); b.obj.position.y = WATER_Y + Math.sin(t * 2 + i + k) * 0.08; b.obj.rotation.z = Math.sin(t * 1.6 + i) * 0.06 + b.tilt; }
      });
      moor.position.y = WATER_Y + Math.sin(t * 1.8) * 0.08;
    },
  };
}

// ---------------------------------------------------------------- the swimmer on a lilo, drifting out to sea
export class Swimmer {
  constructor(game, x, z, dx, dz) {
    this.game = game; this.pos = new THREE.Vector3(x, WATER_Y, z); this.dir = { x: dx, z: dz }; this.drift = true; this.t = 0; this.helpT = 1;
    const lilo = (this.lilo = new THREE.Group()), pink = M(0xff5fa2), white = M(0xffffff);
    for (let k = 0; k < 4; k++) part(lilo, box(0.95, 0.24, 0.5), k % 2 ? white : pink, 0, 0.12, -0.75 + k * 0.5);
    part(lilo, box(0.95, 0.34, 0.42), pink, 0, 0.17, 1.05); // the pillow
    addOutline(lilo, 0.03); game.scene.add(lilo);
    this.actor = new Actor(game, 'swimmer'); this.actor.attach(lilo, 0, SIT + 0.24, -0.3); this.actor.act('sit');
    this.update(0);
  }
  get afloat() { return this.actor.seat === this.lilo; }
  update(dt) {
    this.t += dt;
    if (this.drift) { this.pos.x += this.dir.x * 0.4 * dt; this.pos.z += this.dir.z * 0.4 * dt; }
    if (this.lilo.parent === this.game.scene) {
      this.lilo.position.set(this.pos.x, WATER_Y + 0.02 + Math.sin(this.t * 2.2) * 0.07, this.pos.z);
      this.lilo.rotation.set(Math.sin(this.t * 1.7) * 0.05, Math.atan2(this.dir.x, this.dir.z) + Math.sin(this.t * 0.4) * 0.3, Math.sin(this.t * 1.3) * 0.06);
    }
    if (this.afloat) this.actor.act(this.drift ? 'rideWave' : 'sit'); // waving for help while she drifts
    if (this.drift && this.afloat && (this.helpT -= dt) <= 0) { this.helpT = 3.2; this.actor.bubble('Help! 👋', 1.8); }
    this.actor.update(dt);
  }
  // the ring has them: lilo and all are pulled towards (x, z)
  pull(x, z, dt) { const dx = x - this.pos.x, dz = z - this.pos.z, d = Math.hypot(dx, dz), s = Math.min(d, 3.5 * dt); if (d > 0.01) { this.pos.x += (dx / d) * s; this.pos.z += (dz / d) * s; } return d; }
  // climb aboard: sit at the back of the boat, the lilo tucked in behind
  board(boat) {
    this.drift = false; this.actor.detach(); this.actor.attach(boat.root, 0.45, SIT + 0.75, -1.75); this.actor.act('sit');
    boat.root.add(this.lilo); this.lilo.position.set(-0.45, 0.66, -1.75); this.lilo.rotation.set(0, 0, 0); this.lilo.scale.setScalar(0.55);
  }
  // hop off onto the pier at (x, y, z)
  land(x, y, z) {
    this.actor.detach(); this.actor._ground = () => y; this.actor.place(x, z); this.actor.act('idle');
    this.lilo.parent.remove(this.lilo); this.lilo.scale.setScalar(1); this.game.scene.add(this.lilo);
    this.pos.set(x + 1.5, WATER_Y, z - 3); this.dir = { x: 1, z: 0 }; // the lilo floats by the ladder
  }
  dispose() { this.actor.dispose(); if (this.lilo.parent) this.lilo.parent.remove(this.lilo); }
}

// ---------------------------------------------------------------- Bella's sailing boat, out of wind
// A boat that can go on the end of the tow rope (Bella's, and Burt's once he is caught): pos, yaw, a glide v.
const BOW = 3.3; // the bow ring, ahead of the middle
class Towable {
  bow(out) { return out.set(this.pos.x + Math.sin(this.yaw) * BOW, WATER_Y + 0.75, this.pos.z + Math.cos(this.yaw) * BOW); }
  // circles along the hull, for bumping into
  circles(out) { const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw); out[0].x = this.pos.x + fx * 1.6; out[0].z = this.pos.z + fz * 1.6; out[1].x = this.pos.x - fx * 1.2; out[1].z = this.pos.z - fz * 1.2; return out; }
  // on the tow rope: the bow is pulled after the point (x, z) and the hull swings in behind it, like a trailer.
  // true while the rope is tight
  tow(x, z, len, dt) {
    const bx = this.pos.x + Math.sin(this.yaw) * BOW, bz = this.pos.z + Math.cos(this.yaw) * BOW, dx = x - bx, dz = z - bz, d = Math.hypot(dx, dz);
    if (d <= len) return false;
    const k = dt > 0 ? Math.min(d - len, 15 * dt) : d - len; // a rope that went on long takes up its slack quickly, not in one jump
    const nbx = bx + (dx / d) * k, nbz = bz + (dz / d) * k;
    this.yaw = Math.atan2(nbx - this.pos.x, nbz - this.pos.z);
    const ox = this.pos.x, oz = this.pos.z;
    this.pos.x = nbx - Math.sin(this.yaw) * BOW; this.pos.z = nbz - Math.cos(this.yaw) * BOW;
    if (dt > 0) { this.v.x = (this.pos.x - ox) / dt; this.v.z = (this.pos.z - oz) / dt; }
    this._place(); return true;
  }
  // glides on a little after a pull, and never onto land
  glide(dt) { this.pos.x += this.v.x * dt; this.pos.z += this.v.z * dt; const k = Math.exp(-1.5 * dt); this.v.x *= k; this.v.z *= k; offLand(this.pos, 2.4, this.rects); }
}

export class SailBoat extends Towable {
  constructor(game, x, z, yaw, rects) {
    super(); this.game = game; this.rects = rects; this.pos = new THREE.Vector3(x, WATER_Y, z); this.yaw = yaw; this.t = 0; this.v = { x: 0, z: 0 };
    this.root = sailboat(); game.scene.add(this.root);
    this.root.traverse((o) => { if (o.geometry && o.geometry.type === 'ShapeGeometry') this.sail = o; });
    this.wind = 0; // 0 = the sail hangs limp, 1 = full of wind
    this.actor = new Actor(game, 'bella'); this.actor.attach(this.root, 0.3, SIT + 0.67, -1.3); this.actor.act('sit');
    this.update(0);
  }
  update(dt) {
    this.t += dt; this.glide(dt);
    const w = this.wind;
    if (this.sail) { this.sail.scale.set(0.45 + 0.55 * w, 0.7 + 0.3 * w, 1); this.sail.rotation.x = (1 - w) * Math.sin(this.t * 3.1) * 0.12; } // limp and flapping, or full
    this._place(); this.actor.update(dt);
  }
  _place() { this.root.position.set(this.pos.x, WATER_Y + Math.sin(this.t * 1.3) * 0.1, this.pos.z); this.root.rotation.set(0, this.yaw, Math.sin(this.t * 1.7) * 0.05 + this.wind * 0.06); }
  dispose() { this.actor.dispose(); this.game.scene.remove(this.root); }
}

// ---------------------------------------------------------------- Big Burt in his speedboat, round and round
export class Speedboat extends Towable {
  constructor(game, a, dir, rects) {
    super(); this.game = game; this.rects = rects; this.a = a; this.dir = dir; this.speed = 8.5; this.knock = 0; this.spin = 0; this.zoom = 0; this.t = 0; this.stopped = false;
    this.boat = boatModel(0xff8a1f, 0xf6f8fb); this.root = this.boat.root; game.scene.add(this.root);
    this.actor = new Actor(game, 'burt'); this.actor.attach(this.root, 0, SIT + 0.75, -0.9); this.actor.act('sit');
    this.pos = new THREE.Vector3(); this.yaw = 0; this.v = { x: 0, z: 0 }; this.splashT = 0;
    this.update(0);
  }
  // bumped: knocked off his line, a wobble, then he zooms off (but a bit slower each time)
  bump() { this.knock = 4; this.spin = 1; this.zoom = 2.5; this.speed *= 0.88; }
  update(dt) {
    this.t += dt; this.zoom -= dt;
    if (this.stopped) this.glide(dt); // caught: only moves on the tow rope
    else {
      this.a += (this.dir * (this.speed + (this.zoom > 0 ? 4 : 0)) / LOOP.r) * dt; this.knock *= Math.exp(-1.2 * dt); this.spin *= Math.exp(-1.8 * dt);
      const r = LOOP.r + this.knock;
      this.pos.set(LOOP.x + Math.cos(this.a) * r, WATER_Y, LOOP.z + Math.sin(this.a) * r);
      this.yaw = Math.atan2(-Math.sin(this.a) * this.dir, Math.cos(this.a) * this.dir) + Math.sin(this.t * 9) * this.spin * 0.6;
    }
    this._place();
    if (!this.stopped && (this.splashT -= dt) <= 0) {
      this.splashT = 0.08; const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
      this.game.fx.burst(new THREE.Vector3(this.pos.x - fx * 2.8, WATER_Y + 0.2, this.pos.z - fz * 2.8), 2, { colors: [0xffffff, 0xd8f0ff], speed: 1.5, up: 2, grav: 6, life: 0.7, size: 0.6, grow: 1.4 });
    }
    this.actor.update(dt);
  }
  _place() {
    const s = this.stopped;
    this.root.position.set(this.pos.x, WATER_Y + 0.05 + Math.sin(this.t * 3) * 0.08, this.pos.z);
    this.root.rotation.set(s ? 0 : -0.08, this.yaw, Math.sin(this.t * 2) * 0.04 - this.dir * (s ? 0 : 0.08));
  }
  dispose() { this.actor.dispose(); this.game.scene.remove(this.root); }
}

