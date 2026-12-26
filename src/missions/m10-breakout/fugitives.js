// The five escaped prisoners of Mission 10 (adventures/missions/10-big-break-out.md) and the ways they flee: Rusty on
// foot off the Prison Island causeway, Big Burt in a stolen speedboat, Sticky Flo round the park, Muddy Max in his
// grey car on a road loop, and Sly Sid hiding on a rooftop. When the searchlight has pinned one down, a police car
// (or the police boat) glides in, hands go up, and the cuffs go on. Sid has to be picked up by the helicopter itself.
import * as THREE from 'three';
import { angleLerp, clamp } from '../../util.js';
import { ax, sz, WATER_Y } from '../../world.js';
import { M, part, group, box, cyl, sphere, cone, addOutline, buildCitizen } from '../../models.js';
import { textTexture } from '../../textures.js';
import { Actor, LOOKS } from '../m4-transport/cast.js';
import { buildMuscleCar } from '../../vehicles/models/muscle-car.js';
import { buildPoliceCar, flashPoliceLights } from '../../vehicles/models/police-car.js';
import { emojiSprite } from '../sq-kit/bits.js';
import '../m6-jailbreak/looks.js'; // Big Burt, Sticky Flo and Muddy Max

const NORMAL = /[?&]m10=normal\b/.test(location.search);
const _v = new THREE.Vector3();
const plain = (m) => { m.userData.noOutline = true; return m; };

// Sly Sid: stripes, an orange beanie and dark glasses
if (!LOOKS.sid) LOOKS.sid = () => {
  const f = buildCitizen(0x20242e, 0x20242e, 0xe8b48a);
  for (const y of [0.12, 0.24, 0.36, 0.48]) plain(part(f.body, cyl(0.262, 0.262, 0.05, 14), M(0xf4f4f0), 0, y, 0));
  const [, cap, brim] = f.head.children; cap.visible = brim.visible = false;
  const hat = group(f.head, 0, 0.12, 0), o = M(0xff8a1f, { roughness: 0.9 });
  part(hat, sphere(0.39, 16, 10), o, 0, 0.02, 0, 1, 0.8, 1); part(hat, cyl(0.4, 0.4, 0.14, 16), o, 0, -0.06, 0);
  plain(part(f.head, box(0.5, 0.1, 0.06), M(0x111111), 0, 0.02, 0.34));
  addOutline(hat, 0.03);
  return f;
};

// ---------------------------------------------------------------- where they go
// a loop round a few blocks in the right-hand lane: centre-line corners in driving order → lane corners
function laneLoop(corners) {
  const n = corners.length, dir = (a, b) => { const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz); return { x: dx / d, z: dz / d }; };
  return corners.map((q, i) => {
    const a = dir(corners[(i - 1 + n) % n], q), b = dir(q, corners[(i + 1) % n]);
    return { x: q.x - a.z * 4.6 - b.z * 4.6, z: q.z + a.x * 4.6 + b.x * 4.6 };
  });
}
const P = (x, z) => ({ x, z });
export const FUGITIVES = [
  { id: 'rusty', name: 'Rusty Rivers', short: 'Rusty', look: 'rusty', kind: 'runner', face: '🦹‍♀️', color: '#ff8a1f', pitch: 1.2, speed: NORMAL ? 5.5 : 4.5,
    call: 'Rusty is running off the Prison Island causeway! Find her with the searchlight!', hint: 'near the Prison Island causeway', oops: 'Eek! A helicopter!',
    loop: [P(444, -798), P(380, -798), P(380, -714), P(294, -714), P(294, -798), P(380, -798)], again: 1 },
  { id: 'burt', name: 'Big Burt', short: 'Burt', look: 'burt', kind: 'boat', face: '🧔', color: '#ff5fa2', pitch: 0.75, speed: NORMAL ? 11 : 9,
    call: 'Big Burt stole a speedboat! He is zooming round in the sea east of the island.', hint: 'in a speedboat on the sea', oops: 'Vroom vroom! You will never catch me!',
    circle: { x: 600, z: -560, r: 70 } },
  { id: 'flo', name: 'Sticky Flo', short: 'Flo', look: 'flo', kind: 'runner', face: '👩‍🦰', color: '#35b85a', pitch: 1.35, speed: NORMAL ? 5.5 : 4.5,
    call: 'Sticky Flo is running round and round the duck pond in the park!', hint: 'in the park, round the duck pond', oops: 'Oh no, the light!',
    loop: [P(-70, -400), P(70, -400), P(70, -210), P(-70, -210), P(-70, -400)], again: 1 },
  { id: 'max', name: 'Muddy Max', short: 'Max', look: 'max', kind: 'car', face: '🧢', color: '#8a8f99', pitch: 0.9, speed: NORMAL ? 12 : 10,
    call: 'Muddy Max is driving his grey car round the blocks south of the start building!', hint: 'in a grey car, south of the start building', oops: 'Faster, faster!',
    loop: laneLoop([P(ax(3), sz(12)), P(ax(6), sz(12)), P(ax(6), sz(15)), P(ax(3), sz(15))]) },
  { id: 'sid', name: 'Sly Sid', short: 'Sid', look: 'sid', kind: 'roof', face: '🕶️', color: '#ff8a1f', pitch: 1.05, speed: 2.4,
    call: 'Sly Sid is hiding on a rooftop near the police station. Shine the light on every roof!', hint: 'on a rooftop near the police station', oops: 'Hey! Turn that light off!',
    near: P(-220, 250) },
];

// the flat roof Sid hides on: a medium one near `near`
export function pickRoof(world, near) {
  let best = null, bd = 1e9;
  for (const r of world.rooftops) {
    if (r.y < 16 || r.y > 60 || r.w < 20 || r.d < 20) continue;
    const d = Math.hypot(r.x - near.x, r.z - near.z); if (d < bd) { bd = d; best = r; }
  }
  return best || { x: near.x, z: near.z, y: 0.2, w: 30, d: 30 };
}

// ---------------------------------------------------------------- boats
export function boatModel(hull, trim, police = false) {
  const root = new THREE.Group(), body = group(root);
  const h = M(hull), t = M(trim), dark = M(0x20242e), glass = new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.5, roughness: 0.1 });
  part(body, box(2.2, 0.8, 4.4), h, 0, 0.2, -0.2);
  const bow = part(body, cone(1.1, 1.6, 4), h, 0, 0.2, 2.75); bow.rotation.x = Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.scale.set(1.4, 1, 0.5);
  part(body, box(2.3, 0.18, 4.5), t, 0, 0.66, -0.2);
  plain(part(body, box(1.8, 0.6, 0.08), glass, 0, 1.05, 0.9)).rotation.x = -0.4;
  part(body, box(0.5, 0.9, 0.5), dark, 0, 0.6, -2.55);                          // the outboard motor
  let lights = null;
  if (police) {
    const word = new THREE.MeshBasicMaterial({ map: textTexture('POLICE', { w: 512, h: 120, color: '#ffffff', stroke: '#0a3463', size: 96, italic: false }), transparent: true });
    for (const s of [-1, 1]) { const w = plain(part(body, new THREE.PlaneGeometry(2.4, 0.55), word, s * 1.11, 0.25, -0.2)); w.rotation.y = s * Math.PI / 2; }
    const red = new THREE.MeshBasicMaterial({ color: 0xff3030 }), blu = new THREE.MeshBasicMaterial({ color: 0x2f7bff });
    part(body, box(0.12, 0.9, 0.12), dark, 0, 1.2, -0.6);
    plain(part(body, box(0.3, 0.2, 0.3), red, -0.2, 1.7, -0.6)); plain(part(body, box(0.3, 0.2, 0.3), blu, 0.2, 1.7, -0.6));
    lights = { red: [red], blue: [blu] };
  }
  addOutline(root, 0.035);
  return { root, body, lights };
}

// ---------------------------------------------------------------- the police arriving to make the arrest
class Backup {
  constructor(game, target, boat) {
    this.game = game; this.boat = boat;
    this.model = boat ? boatModel(0xf6f8fb, 0x0055bf, true) : buildPoliceCar();
    game.scene.add(this.model.root);
    const w = game.world, y = boat ? WATER_Y + 0.05 : target.y;
    let a = 0;
    for (let k = 0; k < 8; k++) { // a clear approach on the same level (water for the boat)
      const t = (k * Math.PI) / 4, ok = [8, 14, 20].every((d) => {
        const x = target.x + Math.cos(t) * d, z = target.z + Math.sin(t) * d, f = w.floorBelow(x, target.y + 3, z);
        return boat ? f <= WATER_Y + 0.01 : Math.abs(f - target.y) < 1.2;
      });
      if (ok) { a = t; break; }
    }
    this.from = new THREE.Vector3(target.x + Math.cos(a) * 22, y, target.z + Math.sin(a) * 22);
    this.to = new THREE.Vector3(target.x + Math.cos(a) * 4.5, y, target.z + Math.sin(a) * 4.5);
    this.yaw = Math.atan2(this.to.x - this.from.x, this.to.z - this.from.z); this.t = 0;
    this.update(0);
  }
  update(dt) {
    this.t += dt;
    const k = 1 - (1 - Math.min(this.t / 1.6, 1)) ** 3, r = this.model.root;
    r.position.lerpVectors(this.from, this.to, k); r.rotation.y = this.yaw;
    if (this.boat) r.position.y = WATER_Y + 0.05 + Math.sin(this.t * 3) * 0.06;
    flashPoliceLights(this.model, true, this.t);
  }
  dispose() { this.game.scene.remove(this.model.root); }
}

// ---------------------------------------------------------------- one fugitive
export class Fugitive {
  constructor(game, def, roof) {
    Object.assign(this, def); this.def = def; this.game = game;
    this.pos = new THREE.Vector3(); this.spotted = false; this.state = 'run'; this.t = 0; this.ct = 0; this.extra = [];
    this.marker = emojiSprite('❗', 2.6); this.marker.visible = false; this.marker.renderOrder = 8; game.scene.add(this.marker);
    const s = game.scene;
    if (def.kind === 'runner') {
      this.actor = new Actor(game, def.look, def.loop[0]); this.i = 0; this._go();
    } else if (def.kind === 'roof') {
      this.roof = roof; const y = roof.y;
      this.actor = new Actor(game, def.look, { x: roof.x, z: roof.z });
      this.actor._ground = () => y; this.actor.place(roof.x, roof.z);
      const ix = Math.max(3, roof.w / 2 - 5), iz = Math.max(3, roof.d / 2 - 5);
      this.loop = [P(roof.x - ix, roof.z - iz), P(roof.x + ix, roof.z - iz), P(roof.x + ix, roof.z + iz), P(roof.x - ix, roof.z + iz)]; this.i = 0; this._go();
    } else if (def.kind === 'boat') {
      this.boat = boatModel(0xff8a1f, 0xf6f8fb); s.add(this.boat.root); this.a = 0;
      this.actor = new Actor(game, def.look); this.actor.attach(this.boat.root, 0, 0.55, -0.9); this.actor.act('sit');
    } else if (def.kind === 'car') {
      this.car = buildMuscleCar(); s.add(this.car.root); this.i = 1; this.cp = { ...def.loop[0] }; this.yaw = 0;
    }
    this.update(0);
  }
  get finished() { return this.state === 'caught' && this.ct > 3.4; }

  _go() { this.actor.walkTo(this.kind === 'roof' ? this.loop[this.i] : this.loop.slice(this.i === 0 ? 1 : this.again), this.speed); }

  panic() {
    if (this.spotted) return; this.spotted = true; this.speed *= this.kind === 'roof' ? 1.8 : 1.3;
    if (this.actor && this.kind !== 'boat') { this.actor.speed = this.speed; this.actor.bubble(this.oops, 2.4); }
  }

  update(dt) {
    this.t += dt;
    const w = this.game.world;
    if (this.kind === 'runner' || this.kind === 'roof') {
      if (this.state === 'run' && this.actor.arrived) { this.i = this.kind === 'roof' ? (this.i + 1) % this.loop.length : this.again; this._go(); }
      this.actor.update(dt); this.pos.copy(this.actor.pos);
    } else if (this.kind === 'boat') {
      const c = this.circle, r = this.boat.root;
      if (this.state === 'run') this.a += (this.speed / c.r) * dt;
      const x = c.x + Math.cos(this.a) * c.r, z = c.z + Math.sin(this.a) * c.r;
      r.position.set(x, WATER_Y + 0.05 + Math.sin(this.t * 3) * 0.08, z);
      r.rotation.set(this.state === 'run' ? -0.08 : 0, Math.atan2(-Math.sin(this.a), Math.cos(this.a)), Math.sin(this.t * 2) * 0.04);
      if (this.state === 'run' && dt > 0 && Math.random() < dt * 10) this.game.fx.splash(_v.set(x - Math.cos(r.rotation.y) * 0, WATER_Y, z), 2);
      this.actor.update(dt); this.pos.set(x, WATER_Y + 0.3, z);
    } else if (this.kind === 'car') {
      if (this.state === 'run') {
        let step = this.speed * dt;
        while (step > 0) {
          const q = this.loop[this.i], dx = q.x - this.cp.x, dz = q.z - this.cp.z, d = Math.hypot(dx, dz);
          if (d <= step) { this.cp.x = q.x; this.cp.z = q.z; step -= d; this.i = (this.i + 1) % this.loop.length; } else { this.cp.x += (dx / d) * step; this.cp.z += (dz / d) * step; step = 0; }
        }
        const q = this.loop[this.i]; this.yaw = angleLerp(this.yaw, Math.atan2(q.x - this.cp.x, q.z - this.cp.z), 1 - Math.exp(-8 * dt));
      }
      const y = Math.max(0, w.groundHeight(this.cp.x, this.cp.z));
      this.car.root.position.set(this.cp.x, y, this.cp.z); this.car.root.rotation.y = this.yaw;
      if (this.car.wheels && this.state === 'run') for (const wh of this.car.wheels) wh.spin.rotation.x += (this.speed * dt) / (wh.r || 0.5);
      this.pos.set(this.cp.x, y, this.cp.z);
      if (this.actor) this.actor.update(dt);
    }
    if (this.state === 'caught') {
      this.ct += dt;
      for (const e of this.extra) e.update(dt);
      if (this.actor && this.ct > 1.7 && !this.actor.cuffed && this.kind !== 'roof') { this.actor.cuff(true); this.actor.act('sulk'); }
    }
    this.marker.position.set(this.pos.x, this.pos.y + 4.4 + Math.sin(this.t * 5) * 0.25, this.pos.z);
  }

  // the light has pinned them down
  gotcha() {
    if (this.state === 'caught') return;
    this.state = 'caught'; this.ct = 0; this.marker.visible = false;
    const g = this.game;
    if (this.kind === 'car') { // Max hops out of the car with his hands up
      const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
      this.actor = new Actor(g, this.look, { x: this.cp.x - fz * 2.4, z: this.cp.z + fx * 2.4, yaw: this.yaw + Math.PI / 2 });
    }
    if (this.actor) { this.actor.stop(); this.actor.act(this.kind === 'roof' ? 'wave' : 'handsUp', this.kind === 'roof' ? 0 : 1.7); }
    if (this.kind !== 'roof') this.extra.push(new Backup(g, this.pos, this.kind === 'boat'));
  }

  dispose() {
    this.game.scene.remove(this.marker);
    if (this.actor) this.actor.dispose();
    if (this.boat) this.game.scene.remove(this.boat.root);
    if (this.car) this.game.scene.remove(this.car.root);
    for (const e of this.extra) e.dispose(); this.extra.length = 0;
  }
}
