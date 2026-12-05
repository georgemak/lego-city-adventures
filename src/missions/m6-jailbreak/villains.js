// Mission 6's villains (adventures/missions/06-jailbreak-patrol.md): who they are, the way each one runs to a bridge,
// their getaway vehicles, Flo's dash through the park, Rusty's bouncing trash bags, Raven's weaving, and what happens
// when one is caught (spin-out, hands up, a backup car takes them away).
// The vehicles are other adventures' models, imported read-only: Gus's garbage truck, the Scoops van, Raven's
// motorbike; Max's muscle car is new. REQUEST(WP-E): ai.AIDriver route mode; REQUEST(WP-D): npc.NPC for Flo.
import * as THREE from 'three';
import { angleLerp, clamp, damp } from '../../util.js';
import { PRISON } from '../../city/landmarks/prison.js';
import { Actor } from '../m4-transport/cast.js';
import { buildTruck, buildBag } from '../sq-garbage/depot.js';
import { buildVan as buildScoopsVan } from '../sq-icecream/van.js';
import { buildMotorbike } from '../../vehicles/models/motorbike.js';
import { buildMuscleCar } from '../../vehicles/models/muscle-car.js';
import { buildPoliceCar, flashPoliceLights } from '../../vehicles/models/police-car.js';
import { M, part, group, box, cyl, sphere, addOutline } from '../../models.js';
import { Route, roadRoute } from './route.js';
import { BRIDGES } from './bridges.js';
import './looks.js';

// Release: seconds after the alarm. speed: [Easy, Normal] m/s. The Easy numbers let a child driving at two-thirds of
// top speed catch them in this order: Rusty → Burt → Flo → Raven (tools/checks/m6.js proves it with a bot).
export const VILLAINS = [
  { id: 'rusty', name: 'Rusty Rivers', short: 'Rusty', look: 'rusty', ride: 'truck', release: 5, nodes: [[1, 1], [8, 1], [8, 6], [9, 6]], bridge: 'north', speed: [8, 9],
    face: '🦹‍♀️', color: '#ff8a1f', pitch: 1.2, call: "Rusty's in a garbage truck on the north road!" },
  { id: 'burt', name: 'Big Burt', short: 'Burt', look: 'burt', ride: 'van', release: 20, nodes: [[1, 1], [3, 1], [3, 4], [9, 4], [9, 6]], bridge: 'north', speed: [9, 10],
    face: '🧔', color: '#ff5fa2', pitch: 0.75, call: "Can you hear that jingle? That's Big Burt in the ice-cream van!" },
  { id: 'flo', name: 'Sticky Flo', short: 'Flo', look: 'flo', ride: 'foot', release: 45, bridge: 'north', speed: [5, 6],
    face: '👩‍🦰', color: '#35b85a', pitch: 1.35, call: 'Flo is running through the park!' },
  { id: 'raven', name: 'Raven', short: 'Raven', look: 'raven', ride: 'bike', release: 35, nodes: [[1, 1], [1, 16], [9, 16]], bridge: 'south', speed: [12, 13],
    face: '🏍️', color: '#b0243a', pitch: 1.05, call: 'Raven is racing to the South Bridge!' },
  { id: 'max', name: 'Muddy Max', short: 'Max', look: 'max', ride: 'muscle', release: 60, nodes: [[1, 1], [1, 10], [9, 10], [9, 16]], bridge: 'south', speed: [0, 13], normalOnly: true,
    face: '🧢', color: '#8a8f99', pitch: 0.9, call: 'Muddy Max is speeding to the South Bridge in his grey car!' },
];

export const YARD = { x: PRISON.yard.x, z: PRISON.yard.z + 2 };       // where the getaway vehicles wait, hidden
export const CART = { x: -120, z: -458 };                             // Flo's laundry cart at the park's north-west corner
// Flo: out of the cart, across the park, over avenue 6, along the kerb side of street 6's south pavement (close enough to catch from the road) to the bridge gate
const FLO_PATH = [CART, { x: -104, z: -445 }, { x: 112, z: -376 }, { x: 138, z: -368.6 }, { x: 370, z: -368.6 }, { x: 384, z: -372 }];
// solid size for bumping (half width, half length), a little bigger than the models so catching is easy
const BOX = { truck: [1.45, 3.1], van: [1.3, 2.7], bike: [0.8, 1.35], muscle: [1.15, 2.45], foot: [0.6, 0.6] };
// the truck's driver sits in a cab we open up (below); Burt sits in the van's back, seen through the serving hatch
const SEATS = { truck: [0.45, 0.62, 2.0], van: [0, 0.5, 0.2], muscle: [0.4, 0.28, -0.3] };
const TRAIL = 3.2; // seconds between Rusty's trash bags
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _at = {};

// The Scoops van is the ice-cream side quest's; its builder places a parked van with a vendor and a "back soon" sign.
// We take one copy per game, strip what a getaway van does not need, and keep it for every run of the mission.
let scoops = null;
function scoopsModel(game) {
  if (scoops && scoops.game === game) return scoops.root;
  const v = buildScoopsVan(game);
  v.col.minY = -500; v.col.maxY = -499;                                 // not solid: it moves now
  game.scene.remove(v.vendor.root); game.scene.remove(v.away); game.scene.remove(v.root);
  v.root.position.set(0, 0, 0); v.root.rotation.set(0, 0, 0);
  scoops = { game, root: v.root };
  return v.root;
}

function buildRide(game, ride) {
  switch (ride) {
    case 'truck': { const m = buildTruck(); openCab(m.root); return { root: m.root, wheels: m.wheels, seat: SEATS.truck, beacon: m.parts.beacon }; }
    case 'van': return { root: scoopsModel(game), wheels: [], seat: SEATS.van };
    case 'bike': { const m = buildMotorbike(); return { root: m.root, wheels: m.wheels, seat: [m.seat.x, m.seat.y, m.seat.z], bike: true }; }
    case 'muscle': { const m = buildMuscleCar(); return { root: m.root, wheels: m.wheels, seat: SEATS.muscle }; }
  }
  return null;
}

// The garbage truck's cab is one solid box: cut it down to door height and put a roof on pillars, so Rusty shows
function openCab(root) {
  let cab = null;
  root.traverse((o) => { const p = o.geometry && o.geometry.parameters; if (!cab && o.isMesh && p && p.width === 2.4 && p.height === 1.9 && p.depth === 1.9) cab = o; });
  if (!cab) return;
  const y0 = cab.position.y - 0.95, k = 0.45, mat = cab.material, g = group(cab.parent);
  cab.scale.y = k; cab.position.y = y0 + 0.95 * k;
  part(g, box(2.44, 0.14, 1.94), mat, cab.position.x, y0 + 1.86, cab.position.z);
  for (const x of [-1.14, 1.14]) for (const z of [-0.88, 0.88]) part(g, box(0.12, 1.0, 0.12), mat, x, y0 + 1.33, cab.position.z + z);
  addOutline(g, 0.035);
}

// Flo's laundry cart: blue, on wheels, full of white sheets
function buildCart() {
  const g = new THREE.Group(), blue = M(0x2c7be8), white = M(0xf4f6f8), dark = M(0x20242e);
  part(g, box(1.6, 0.9, 1.1), blue, 0, 0.75, 0);
  for (const [x, z] of [[-0.6, -0.4], [0.6, -0.4], [-0.6, 0.4], [0.6, 0.4]]) part(g, cyl(0.12, 0.12, 0.1, 8), dark, x, 0.15, z).rotation.z = Math.PI / 2;
  for (let k = 0; k < 4; k++) part(g, sphere(0.36, 10, 8), white, -0.45 + k * 0.3, 1.25, (k % 2) * 0.2 - 0.1, 1, 0.6, 1);
  part(g, cyl(0.04, 0.04, 1.4, 6), dark, 0, 1.25, -0.6).rotation.z = Math.PI / 2;
  addOutline(g, 0.03);
  return g;
}

export class Villain {
  // normal: Normal difficulty (faster); rnd: seeded random
  constructor(game, def, { normal = false, rnd = Math.random } = {}) {
    this.game = game; this.def = def; this.id = def.id; this.foot = def.ride === 'foot';
    this.cruise = def.speed[normal ? 1 : 0];
    this.bridge = BRIDGES[def.bridge];
    this.route = this.foot ? new Route(FLO_PATH, 99) : roadRoute(YARD, PRISON.gate, def.nodes, { x: this.bridge.x, z: this.bridge.z }, 5);
    this.box = BOX[def.ride];
    this.pos = new THREE.Vector3(); this.yaw = 0; this.rnd = rnd;
    this.state = 'waiting';    // waiting (hidden in the prison) | running | held (at the bridge barrier) | caught | gone | escaped
    this.s = 0; this.v = 0; this.mult = 1; this.lat = 0; this.holdT = 0; this.holdAt = null; this.tagT = 0; this.weaveT = rnd() * 6;
    this.trailT = TRAIL; this.popT = 0; this.caughtT = 0;
    this.holder = new THREE.Group(); this.holder.visible = false; game.scene.add(this.holder);
    this.actor = new Actor(game, def.look);
    if (this.foot) {
      this.actor.show(false);
      this.cart = buildCart(); this.cart.position.set(CART.x, 0.2, CART.z); this.cart.rotation.y = 0.6; game.scene.add(this.cart);
    } else {
      this.ride = buildRide(game, def.ride);
      this.holder.add(this.ride.root);
      const [x, y, z] = this.ride.seat;
      this.actor.attach(this.ride.root, x, y, z); this.actor.act(this.ride.bike ? 'ride' : 'sit');
    }
    this._place(0);
  }

  get name() { return this.def.short; }
  get free() { return this.state === 'waiting' || this.state === 'running' || this.state === 'held'; }
  get out() { return this.state === 'running' || this.state === 'held'; } // on the streets now
  // seconds until this villain is over the bridge at the current pace (the countdown on the map)
  eta() {
    if (!this.free) return Infinity;
    const left = this.foot ? (this.route.length - this.s) / this.cruise : this.route.timeLeft(this.s, this.cruise);
    return Math.max(0, this.holdT) + left / Math.max(0.3, this.mult);
  }
  // the same at full speed, from the start of the route: what is left once released
  nominal(s = this.s) { return this.foot ? (this.route.length - s) / this.cruise : this.route.timeLeft(s, this.cruise); }

  release() {
    if (this.state !== 'waiting') return;
    this.state = 'running'; this.s = 0; this.v = 0;
    if (this.foot) { this.actor.show(true); this.popT = 0.6; this.game.fx.pop('!', _v.set(CART.x, 3, CART.z), '#35b85a', 2.4); this.game.audio.boing(); }
    this.holder.visible = true;
    this._place(0);
  }

  // stop and wait in front of the bridge gate (the barrier is coming down)
  holdFor(secs) { this.holdT = secs; }

  update(dt, bags) {
    const st = this.state;
    if (st === 'caught') { this._caught(dt); return; }
    if (st !== 'running' && st !== 'held') { if (this.foot && this.actor.visible) this.actor.update(dt); return; }
    // speed: the corner profile, the multiplier (rubber band, Helper mode), and braking for a closed barrier
    let want = this.foot ? this.cruise * this.mult : Math.min(this.cruise * this.mult, this.route.limit(this.s));
    if (this.holdAt != null) want = Math.min(want, Math.sqrt(2 * 4 * Math.max(0, this.holdAt - this.s)));
    if (st === 'held') { want = 0; if ((this.holdT -= dt) <= 0) { this.holdT = 0; this.state = 'running'; this.holdAt = null; } }
    this.v = this.foot ? want : Math.min(want, this.v + 6 * dt);
    this.s = Math.min(this.route.length, this.s + this.v * dt);
    if (this.holdAt != null && this.s >= this.holdAt - 0.3 && st === 'running' && this.holdT > 0) { this.state = 'held'; this.v = 0; }
    if (this.s >= this.route.length - 0.01) { this.state = 'escaped'; return; }
    this.weaveT += dt;
    this._place(dt);
    // Rusty drops a trash bag behind the truck now and then
    if (this.def.ride === 'truck' && bags && this.v > 3 && (this.trailT -= dt) <= 0) {
      this.trailT = TRAIL;
      const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
      bags.drop(_v.set(this.pos.x - fx * 3.4, 1.6, this.pos.z - fz * 3.4), -fx * 3 + (this.rnd() - 0.5) * 2, -fz * 3 + (this.rnd() - 0.5) * 2);
    }
  }

  // put the model where the route says (dt 0: snap the heading)
  _place(dt) {
    const r = this.route, p = r.at(this.s, _at), ahead = r.at(Math.min(r.length, this.s + (this.foot ? 1 : 2.5)), {});
    const yaw = Math.atan2(ahead.x - p.x, ahead.z - p.z) || p.yaw;
    this.yaw = dt > 0 ? angleLerp(this.yaw, yaw, 1 - Math.exp(-9 * dt)) : yaw;
    const rx = -Math.cos(this.yaw), rz = Math.sin(this.yaw); // to the right of the way it faces
    this.pos.set(p.x + rx * this.lat, 0, p.z + rz * this.lat);
    this.pos.y = Math.max(0, this.game.world.groundHeight(this.pos.x, this.pos.z));
    if (this.foot) {
      // she runs: the actor follows a point just ahead, and stays exactly on her line
      const a = this.actor;
      a.walkTo({ x: ahead.x, z: ahead.z }, Math.max(0.01, this.v));
      a.update(dt);
      a.pos.copy(this.pos);
      if (this.popT > 0) { this.popT -= dt; a.pos.y += Math.sin((1 - this.popT / 0.6) * Math.PI) * 1.4; }
      a.root.position.copy(a.pos);
      return;
    }
    const lean = this.ride.bike ? clamp(-this.latV || 0, -0.5, 0.5) : 0;
    this.holder.position.copy(this.pos); this.holder.rotation.set(0, this.yaw, lean, 'YXZ');
    for (const w of this.ride.wheels) w.spin.rotation.x += (this.v * dt) / (w.r || 0.5);
    if (this.ride.beacon) this.ride.beacon.material.color.setHSL(0.08, 1, 0.45 + 0.25 * Math.abs(Math.sin(this.weaveT * 6)));
    this.actor.update(dt);
  }

  // Raven: swerve from lane to lane while the police are close
  weave(dt, on) {
    const before = this.lat;
    this.lat = on ? Math.sin(this.weaveT * 2.6) * 3.4 : damp(this.lat, 0, 2, dt);
    this.latV = dt > 0 ? (this.lat - before) / dt * 0.12 : 0;
  }

  // ---------------------------------------------------------------- caught!
  catchMe() {
    if (!this.free) return;
    const g = this.game;
    this.caughtEta = this.eta(); this.caughtNominal = this.state === 'waiting' ? Infinity : this.nominal(); // how much time was left
    this.state = 'caught'; this.caughtT = 0; this.tagT = 0; this.spin = this.foot ? 0 : 1; this.slide = this.v;
    this.lat = 0;
    if (this.foot) { this.actor.stop(); this.actor.act('handsUp'); this._surrender(); }
    g.fx.dust(_v.copy(this.pos).setY(this.pos.y + 0.4), 24);
  }

  _surrender() {
    const g = this.game, a = this.actor;
    a.bubble(['Okay, okay! You got me!', 'Aw, not again!', 'No fair!'][this.foot ? 1 : this.id === 'rusty' ? 0 : 2], 2.6);
    g.fx.pop('GOTCHA!', _v.copy(this.pos).setY(this.pos.y + 4), '#8fe39f', 3.4);
    g.fx.sparkle(_v.setY(this.pos.y + 1.4), 0xdfe6ee, 26);
    a.cuff(true);
  }

  _caught(dt) {
    const g = this.game, t = (this.caughtT += dt), a = this.actor;
    if (!this.foot) {
      if (t < 1) { // the vehicle spins out and slides to a stop
        this.slide = damp(this.slide, 0, 3, dt);
        const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
        this.pos.x += fx * this.slide * dt; this.pos.z += fz * this.slide * dt;
        this.spinYaw = (this.spinYaw || 0) + dt * 9 * (1 - t);
        this.holder.position.copy(this.pos); this.holder.rotation.set(0, this.yaw + this.spinYaw, 0);
        if (Math.random() < 0.6) g.fx.burst(_v.copy(this.pos).setY(0.8), 2, { colors: [0x9aa3ad, 0xd8d2c4], speed: 3, up: 2, grav: -2, life: 0.8, size: 0.9, grow: 1.6 });
      } else if (!this.out1) { // the villain hops out with hands up
        this.out1 = true;
        a.detach(); const right = this.yaw + this.spinYaw - Math.PI / 2;
        a.place(this.pos.x + Math.sin(right) * 2.6, this.pos.z + Math.cos(right) * 2.6, right);
        a.act('handsUp'); this._surrender(); g.audio.boing();
        g.fx.burst(_v.copy(this.pos).setY(1.2), 18, { colors: [0x9aa3ad, 0xffffff], speed: 4, up: 3, grav: -1, life: 1, size: 1.2, grow: 1.8 });
      }
    }
    a.update(dt);
    // a backup car comes along the road, takes them, and drives off
    if (t > 1.4 && !this.backup) this.backup = new Backup(g, this);
    if (this.backup) this.backup.update(dt);
    if (t > 6) this.vanish();
  }

  // gone from the world (but still kept, so a retry can look up who was caught)
  vanish() {
    this.state = this.state === 'escaped' ? 'escaped' : 'gone';
    this.holder.visible = false; this.actor.show(false);
    if (this.backup) { this.backup.dispose(); this.backup = null; }
  }

  // ---------------------------------------------------------------- snapshots (retry from the last catch)
  snap() { return { state: this.state === 'caught' ? 'gone' : this.state, s: this.s, v: this.v, mult: this.mult, lat: this.lat, weaveT: this.weaveT, trailT: this.trailT }; }
  restore(sn) {
    if (this.backup) { this.backup.dispose(); this.backup = null; }
    Object.assign(this, { s: sn.s, v: sn.v, mult: sn.mult, lat: sn.lat, weaveT: sn.weaveT, trailT: sn.trailT, holdT: 0, holdAt: null, tagT: 0, caughtT: 0, out1: false, spinYaw: 0, popT: 0 });
    this.state = sn.state === 'held' ? 'running' : sn.state;
    const a = this.actor;
    a.cuff(false); a.act(this.foot ? 'idle' : this.ride.bike ? 'ride' : 'sit');
    if (!this.foot && !a.seat) { const [x, y, z] = this.ride.seat; a.attach(this.ride.root, x, y, z); }
    if (this.state === 'gone' || this.state === 'escaped') { this.holder.visible = false; a.show(false); return; }
    this.holder.visible = this.state !== 'waiting' || this.foot;
    if (this.foot) a.show(this.state !== 'waiting'); else a.show(true);
    if (this.foot && this.state === 'waiting') this.holder.visible = false;
    this._place(0);
  }

  // the solid box for bumping: true when a circle (x, z, r) touches it
  touches(x, z, r) {
    if (!this.out) return false;
    const dx = x - this.pos.x, dz = z - this.pos.z, s = Math.sin(this.yaw), c = Math.cos(this.yaw);
    const lx = dx * c - dz * s, lz = dx * s + dz * c, [hx, hz] = this.box;
    const qx = clamp(lx, -hx, hx), qz = clamp(lz, -hz, hz);
    return (lx - qx) ** 2 + (lz - qz) ** 2 < r * r;
  }

  dispose() {
    if (this.backup) this.backup.dispose();
    this.actor.dispose(); this.game.scene.remove(this.holder);
    if (this.def.ride === 'van') this.holder.remove(this.ride.root); // the shared Scoops model is kept for next time
    if (this.cart) this.game.scene.remove(this.cart);
  }
}

// ---------------------------------------------------------------- the backup police car
class Backup {
  constructor(game, villain) {
    this.game = game; this.v = villain; this.t = 0; this.model = buildPoliceCar(); this.boarded = false;
    const r = villain.route, s = villain.s, p = r.at(Math.max(0, s - 32), {}), q = r.at(Math.max(0, s - 7), {});
    const rx = -Math.cos(q.yaw), rz = Math.sin(q.yaw);
    this.from = new THREE.Vector3(p.x, 0, p.z); this.to = new THREE.Vector3(q.x + rx * 1.5, 0, q.z + rz * 1.5);
    this.yaw = Math.atan2(this.to.x - this.from.x, this.to.z - this.from.z) || q.yaw;
    this.model.root.position.copy(this.from); this.model.root.rotation.y = this.yaw;
    game.scene.add(this.model.root);
  }
  update(dt) {
    const t = (this.t += dt), m = this.model, root = m.root, a = this.v.actor;
    flashPoliceLights(m, true, t);
    if (t < 2) { // drive up and stop
      const u = 1 - (1 - t / 2) ** 2; root.position.lerpVectors(this.from, this.to, u);
    } else if (t < 2.9) {
      if (!this.walking) { this.walking = true; a.walkTo({ x: this.to.x, z: this.to.z }, 3); }
    } else if (!this.boarded) {
      this.boarded = true; a.show(false); this.game.audio.door(); this.game.fx.pop('IN YOU GO!', _w.copy(this.to).setY(3.4), '#4f86ff', 2.4);
    } else { // and away
      const sp = (t - 2.9) * 12, fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
      root.position.x += fx * sp * dt; root.position.z += fz * sp * dt;
      if (t > 4.2) root.scale.setScalar(Math.max(0.01, 1 - (t - 4.2) / 1.6));
    }
    root.position.y = Math.max(0, this.game.world.groundHeight(root.position.x, root.position.z));
    for (const w of m.wheels) w.spin.rotation.x += dt * 8;
  }
  dispose() { this.game.scene.remove(this.model.root); }
}

// ---------------------------------------------------------------- Rusty's trash bags
// They bounce out of the back of the truck, roll a little and sit in the road; the police car sends them flying.
export class Bags {
  constructor(game) { this.game = game; this.list = []; }
  drop(p, vx, vz) {
    let b = this.list.find((x) => x.t > 13);
    if (!b) { if (this.list.length >= 8) b = this.list.reduce((a, c) => (a.t > c.t ? a : c)); else { b = { mesh: buildBag().root }; this.game.scene.add(b.mesh); this.list.push(b); } }
    Object.assign(b, { t: 0, vx, vy: 3, vz, spin: (Math.random() - 0.5) * 6 }); b.mesh.visible = true;
    b.mesh.position.copy(p); b.mesh.scale.setScalar(1.4);
    this.game.audio.tone(140, 0.12, { to: 90, vol: 0.1 });
  }
  // car: knocks bags it touches
  update(dt, car) {
    for (const b of this.list) {
      if (!b.mesh.visible) continue;
      b.t += dt; const p = b.mesh.position;
      b.vy -= 22 * dt; p.x += b.vx * dt; p.y += b.vy * dt; p.z += b.vz * dt;
      if (p.y < 0.05) { p.y = 0.05; if (b.vy < -2) { b.vy *= -0.45; this.game.audio.tone(90, 0.06, { vol: 0.05 }); } else b.vy = 0; b.vx *= 0.9; b.vz *= 0.9; }
      b.mesh.rotation.y += b.spin * dt; b.spin = damp(b.spin, 0, 1, dt);
      if (car && p.y < 1.5 && Math.hypot(p.x - car.pos.x, p.z - car.pos.z) < 2.2 && Math.hypot(car.vel.x, car.vel.z) > 3) {
        b.vx = car.vel.x * 1.1 + (Math.random() - 0.5) * 4; b.vz = car.vel.z * 1.1 + (Math.random() - 0.5) * 4; b.vy = 7; b.spin = 12;
        this.game.fx.pop('BOING!', _v.copy(p).setY(2.5), '#9be36a', 2); this.game.audio.boing();
      }
      if (b.t > 14) b.mesh.visible = false;
    }
  }
  clear() { for (const b of this.list) { b.mesh.visible = false; b.t = 99; } }
  dispose() { for (const b of this.list) this.game.scene.remove(b.mesh); this.list.length = 0; }
}
