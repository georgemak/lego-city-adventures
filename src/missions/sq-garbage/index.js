// Side quest — Garbage Day (adventures/side-quests/garbage-day.md).
// Gus is sick and Brick City stinks. Drive his garbage truck, stop with a stinky bin on your RIGHT and press F: the arm
// grabs it, lifts it over the container and tips it. Bags in the parks you carry and throw in yourself (slam dunk!).
// When the truck is full, tip it into the pit at the depot. Clean everything and Gus feels better.
import * as THREE from 'three';
import { SideQuest, getKit } from '../sq-kit/index.js';
import { makeVehicle } from '../sq-kit/vehicles.js';
import { mapIcon, emojiSprite } from '../sq-kit/bits.js';
import { buildTruck, buildDepot, buildBin, buildBag, buildStink, BIN_SPOTS, BAG_SPOTS, PIT, GATE, DEPOT, TRUCK_SPAWN } from './depot.js';
import { clamp, lerp } from '../../util.js';

const GUS = { name: 'Gus', face: '🤧', color: '#ff8a1f', pitch: 0.85, rate: 0.95 };
const CAP = 10, REACH = 4.5, REWARD = 25;
let depot = null, truck = null, stink = null;
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _q = new THREE.Quaternion();

// the stinky city: bins (3 north, 3 middle, 2 south) and 4 bags, until the quest has been done once
function makeStink(game) {
  const pick = (list, n) => list.slice().sort(() => Math.random() - 0.5).slice(0, n);
  const items = [];
  const add = (kind, x, z) => {
    const m = kind === 'bin' ? buildBin() : buildBag(), cloud = buildStink(), y = Math.max(0, game.world.groundHeight(x, z));
    m.root.position.set(x, y, z); m.root.rotation.y = Math.random() * 6; cloud.root.position.set(x, y, z);
    game.scene.add(m.root); game.scene.add(cloud.root);
    items.push({ kind, home: new THREE.Vector3(x, y, z), m, cloud, done: false });
  };
  for (const [x, z] of [...pick(BIN_SPOTS.north, 3), ...pick(BIN_SPOTS.middle, 3), ...pick(BIN_SPOTS.south, 2)]) add('bin', x, z);
  for (const [x, z] of pick(BAG_SPOTS, 4)) add('bag', x, z);
  return { items, t: 0, peeyou: 0 };
}
// a ghost of the truck on the road beside the next bin, so a child sees where to stop; the arrow is the way to face
const ghostLine = new THREE.MeshBasicMaterial({ color: 0x8fdc5a, transparent: true, opacity: 0.95, depthWrite: false });
const ghostFill = new THREE.MeshBasicMaterial({ color: 0x8fdc5a, transparent: true, opacity: 0.32, depthWrite: false });
function buildGhost() {
  const g = new THREE.Group(), add = (geo, m, x, z) => { const o = new THREE.Mesh(geo.rotateX(-Math.PI / 2), m); o.position.set(x, 0, z); o.renderOrder = 3; g.add(o); };
  for (const s of [-1, 1]) { add(new THREE.PlaneGeometry(3.2, 0.3), ghostLine, 0, s * 3.15); add(new THREE.PlaneGeometry(0.3, 6.6), ghostLine, s * 1.45, 0); }
  add(new THREE.PlaneGeometry(2.6, 6.0), ghostFill, 0, 0);
  add(new THREE.CircleGeometry(0.8, 3).rotateZ(-Math.PI / 2), ghostLine, 0, 1.6);
  g.visible = false; return g;
}
function clearStink(game) {
  if (!stink) return;
  for (const it of stink.items) { game.scene.remove(it.cloud.root); if (it.kind === 'bag' || !it.done) game.scene.remove(it.m.root); }
  stink = null;
}

export default class GarbageDay extends SideQuest {
  static decorate(game) {
    const kit = getKit(game);
    depot = buildDepot(game);
    kit.spot('sq-garbage', depot.door, 4, '🤧 Press <b>F</b> to help Gus!'); // at his door, or driving into his yard
    kit.spot('sq-garbage', DEPOT, 30, '🚛 Press <b>F</b> to help Gus clean up the city!', { drive: true });
    truck = kit.addVehicle(makeVehicle(game, buildTruck(), { ...TRUCK_SPAWN, label: 'garbage truck', icon: '🚛', max: 17, turbo: 22, half: [1.3, 3.0], height: 3.2, reach: 7, ends: 1.9, blob: [1.9, 3.6] }));
    const done = game.save.progress && game.save.progress['sq-garbage'] && game.save.progress['sq-garbage'].done;
    if (!done) stink = makeStink(game);
    (window.__sq = window.__sq || {}).garbage = () => ({ stink, truck, depot }); // for tools/checks
    let sneeze = 3, t = 0;
    kit.ambient.add((dt) => {
      t += dt;
      const p = game.player.pos;
      truck.model.parts.beacon.material.color.setHex(Math.sin(t * 8) > 0 ? 0xffa21f : 0x7a4a10);
      if (Math.hypot(p.x - DEPOT.x, p.z - DEPOT.z) < 120) {
        depot.gus.update(dt);
        if ((sneeze -= dt) <= 0) { sneeze = 5 + Math.random() * 4; depot.gus.play('sneeze', 1.2); game.fx.pop('ACHOO!', _v.copy(depot.door).setY(3), '#ffffff', 1.8); }
      }
      if (!stink) return;
      stink.t += dt; stink.peeyou -= dt;
      for (const it of stink.items) {
        if (it.done) continue;
        const d = Math.hypot(p.x - it.home.x, p.z - it.home.z);
        if (d < 90) it.cloud.update(stink.t + it.home.x);
        if (d < 3.5 && stink.peeyou <= 0) { // walked or drove into the smell
          stink.peeyou = 4; kit.hud.tint('rgba(120, 200, 60, 0.9)', 0.9, 0.45);
          game.fx.pop('PEE-YOO!', _v.set(p.x, p.y + 3, p.z), '#8fdc5a', 2.6);
          game.audio.tone(300, 0.4, { to: 180, type: 'sawtooth', vol: 0.06 });
        }
      }
    });
  }

  start() {
    const g = this.game;
    if (!stink || stink.items.every((it) => it.done)) { clearStink(g); stink = makeStink(g); }
    this.total = stink.items.length; this.load = 0; this.lift = null; this.dump = null; this.carry = null; this.flying = [];
    this.nextT = 0; this.wrongT = 0; this.ghost = this.own(buildGhost()); g.scene.add(this.ghost);
    g.player.setColors('#ff8a1f', '#ff8a1f'); // Gus's orange overalls
    this.mapDraw((ctx, ui) => {
      for (const it of stink.items) if (!it.done) mapIcon(ctx, ui, it.home.x, it.home.z, it.kind === 'bin' ? '🗑️' : '🛍️', '#8fdc5a', 5);
      mapIcon(ctx, ui, PIT.x, PIT.z, '♻️', '#ffffff', 5);
    });
    this.say(GUS, 'Aaa-CHOO! I am sick and nobody has picked up the trash. Brick City smells HORRIBLE! Can you drive my garbage truck?');
    this.go(g.player.state === 'drive' && g.player.car === truck ? 'collect' : 'getIn');
  }

  get left() { return stink.items.filter((it) => !it.done).length; }
  get inTruck() { const p = this.game.player; return p.state === 'drive' && p.car === truck; }

  update(dt) {
    const g = this.game, p = g.player;
    const left = this.left;
    this.hud.meter('stink', { icon: left ? '😖' : '😊', label: 'Stink-o-meter', value: left / this.total, color: left > this.total / 2 ? '#8fdc5a' : '#ffd21f' });
    this.hud.meter('load', { icon: '🗑️', text: `Truck ${this.load}/${CAP}` });
    this._fill();
    this._flyingBags(dt);
    if (this.lift) { this._lift(dt); return; }
    if (this.dump) { this._dump(dt); return; }
    switch (this.stage) {
      case 'getIn':
        this.objective("🚛 Get in Gus's garbage truck at the City Depot");
        this.waypoint(truck.pos, '🚛 Truck', '#ff8a1f');
        if (this.inTruck) { this.go('collect'); this.say(GUS, 'Stop with a stinky bin on your RIGHT side and press F. Bags you pick up yourself!'); }
        break;
      case 'collect': this._collect(dt); break;
    }
  }

  _collect(dt) {
    const g = this.game, p = g.player, input = this.input;
    const full = this.load >= CAP, left = this.left;
    if (!left && !this.load) { this._win(); return; }
    // where to go next: the pit when full (or all collected), else the nearest stinky thing
    if ((this.nextT -= dt) <= 0) {
      this.nextT = 1; this.ghost.visible = false;
      if (full || !left) this.waypoint(PIT, '♻️ Empty the truck', '#35b85a');
      else {
        let best = null, bd = 1e9; for (const it of stink.items) if (!it.done) { const d = it.home.distanceTo(p.pos); if (d < bd) { bd = d; best = it; } } this.waypoint(best.home, best.kind === 'bin' ? '🗑️ Stinky bin' : '🛍️ Trash bag', '#8fdc5a');
        if (best.kind === 'bin') this._ghost(best);
      }
    }
    this.objective(full ? '♻️ The truck is full! Empty it at the City Depot' : !left ? '♻️ All collected! Empty the truck at the depot' : `🗑️ Collect the stinky trash (${left} left)`);
    this.wrongT -= dt;
    if (this.inTruck) {
      const v = truck, slow = Math.abs(v.speed) < 0.6;
      // empty it into the pit
      if (Math.hypot(v.pos.x - PIT.x, v.pos.z - PIT.z) < PIT.r && this.load) {
        this.prompt(slow ? '♻️ Press <b>F</b> to tip the trash into the pit!' : '♻️ Stop here to empty the truck');
        if (slow && input.actionPressed) this._startDump();
        return;
      }
      if (full) return;
      for (const it of stink.items) {
        if (it.done || it.kind !== 'bin') continue;
        const { lx, lz } = this._local(it.home);
        if (Math.abs(lz) > 3.4 || Math.abs(lx) > 1.3 + REACH) continue;
        if (lx > 0) { if (this.wrongT <= 0) { this.wrongT = 3; this.toast('Get the bin on your RIGHT side!', '#e8352c'); } this.prompt('🗑️ The bin goes on the <b>right</b>!'); return; }
        this.prompt(slow ? '🗑️ Press <b>F</b> to lift the bin!' : '🗑️ Stop next to the bin');
        if (slow && input.actionPressed) this._startLift(it);
        return;
      }
      return;
    }
    // on foot: trash bags
    if (this.carry) {
      const rear = this._rear();
      const near = Math.hypot(p.pos.x - rear.x, p.pos.z - rear.z) < 3.6;
      this.prompt(near ? '🛍️ Press <b>F</b> to throw it in the truck!' : '🛍️ Press <b>F</b> to throw the bag');
      if (input.actionPressed) this._throw(near);
      return;
    }
    if (p.state !== 'ground' && p.state !== 'air') return;
    for (const it of stink.items) {
      if (it.done || it.kind !== 'bag' || it.flying) continue;
      if (Math.hypot(p.pos.x - it.m.root.position.x, p.pos.z - it.m.root.position.z) > 2.3) continue;
      if (full) { this.prompt('🗑️ The truck is full — empty it first!'); return; }
      this.prompt('🛍️ Press <b>F</b> to pick up the bag');
      if (input.actionPressed) {
        this.carry = it; it.m.root.position.set(0, -0.2, 0.25); it.m.root.scale.setScalar(0.75); p.model.handR.add(it.m.root);
        it.cloud.root.visible = false; g.audio.hup();
      }
      return;
    }
  }

  // a point in the truck's own frame: lx < 0 is its right side, lz along it
  _local(pos) {
    const v = truck, sn = Math.sin(v.yaw), cs = Math.cos(v.yaw), dx = pos.x - v.pos.x, dz = pos.z - v.pos.z;
    return { lx: dx * cs - dz * sn, lz: dx * sn + dz * cs };
  }
  // where to stop for a bin: 3 m out on its road side (the side at road height), facing so the bin is on the right
  _ghost(it) {
    const h = it.home, gh = this.ghost;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const y = this.game.world.groundHeight(h.x + dx * 3, h.z + dz * 3); if (y > 0.1) continue;
      gh.position.set(h.x + dx * 3, y + 0.04, h.z + dz * 3); gh.rotation.y = Math.atan2(-dz, dx); gh.visible = true; return;
    }
  }
  _rear() { return _w.set(0, 0, -3.3).applyAxisAngle(_v.set(0, 1, 0), truck.yaw).add(truck.pos); }
  _containerTop() { return new THREE.Vector3(0, 3.2, -0.9).applyAxisAngle(_v.set(0, 1, 0), truck.yaw).add(truck.pos); }

  // ---------------------------------------------------------------- the arm
  _startLift(it) {
    const { lx, lz } = this._local(it.home);
    this.lift = { it, t: 0, lx, lz, hold: truck.pos.clone(), yaw: truck.yaw, attached: false };
    this.game.audio.tone(140, 0.4, { to: 220, type: 'sawtooth', vol: 0.08 }); // hydraulics
  }
  _lift(dt) {
    const g = this.game, L = this.lift, P = truck.model.parts, arm = P.arm, it = L.it, t = (L.t += dt);
    truck.pos.copy(L.hold); truck.yaw = L.yaw; truck.speed = 0; if (truck.vel) truck.vel.set(0, 0, 0); if (truck._place) truck._place();
    // the arm reaches for the bin's handle
    const dX = L.lx + 1.35, dY = 0.85 - 3.0, reachA = Math.atan2(dX, -dY), reachL = Math.hypot(dX, dY), rest = { a: -0.35, l: 2.2, z: 0.2 };
    const pose = (a, l, z) => { arm.rotation.z = a; P.stick.scale.y = l / 2.2; P.fork.position.y = -l; arm.position.z = z; };
    const zz = clamp(L.lz, -2.2, 2.2), e = (u) => u * u * (3 - 2 * u);
    if (t < 0.6) { const u = e(t / 0.6); pose(lerp(rest.a, reachA, u), lerp(rest.l, reachL, u), lerp(rest.z, zz, u)); }
    else if (t < 1.5) {
      if (!L.attached) { L.attached = true; L.binRot = it.m.root.rotation.y; P.fork.attach(it.m.root); it.cloud.root.visible = false; g.audio.tone(90, 0.2, { vol: 0.2 }); }
      const u = e((t - 0.6) / 0.9); pose(lerp(reachA, 2.45, u), lerp(reachL, 2.0, u), lerp(zz, -0.6, u));
    } else if (t < 2.2) { // shake it out
      pose(2.45 + Math.sin(t * 30) * 0.1, 2.0, -0.6);
      if (!L.tipped) { L.tipped = true; it.m.trash.visible = false; this.load++; g.audio.noise(0.5, { f: 600, to: 150, type: 'lowpass', vol: 0.4 }); }
      if (Math.random() < 0.5) g.fx.burst(this._containerTop(), 2, { colors: [0x8a6a4a, 0xe8eef2, 0xff7eb6, 0xffd21f], speed: 2, up: -2, grav: 14, life: 0.5, size: 0.3 });
    } else if (t < 3.0) { const u = e((t - 2.2) / 0.8); pose(lerp(2.45, reachA, u), lerp(2.0, reachL, u), lerp(-0.6, zz, u)); }
    else if (t < 3.5) {
      if (L.attached) { // put the clean bin back where it was
        L.attached = false; g.scene.attach(it.m.root); it.m.root.position.copy(it.home); it.m.root.rotation.set(0, L.binRot, 0);
        it.m.lid.rotation.x = 0; it.m.lid.position.set(0, 1.2, 0); it.done = true;
        g.scene.remove(it.cloud.root); g.fx.sparkle(_v.copy(it.home).setY(1.5), 0x8fdc5a, 18); g.fx.pop('CLEAN!', _v.copy(it.home).setY(2.6), '#8fdc5a', 2.2); g.audio.coin(3);
      }
      const u = e((t - 3.0) / 0.5); pose(lerp(reachA, rest.a, u), lerp(reachL, rest.l, u), lerp(zz, rest.z, u));
    } else { pose(rest.a, rest.l, rest.z); this.lift = null; this.nextT = 0; if (this.load >= CAP) this.say(GUS, 'The truck is full! Tip it into the pit at the depot.'); }
  }

  // ---------------------------------------------------------------- bags
  _throw(intoTruck) {
    const g = this.game, p = g.player, it = this.carry; this.carry = null;
    const from = it.m.root.getWorldPosition(new THREE.Vector3());
    g.scene.attach(it.m.root); it.m.root.scale.setScalar(1); it.m.root.position.copy(from);
    let vel;
    if (intoTruck) { const top = this._containerTop(), d = top.clone().sub(from), T = 0.7; vel = new THREE.Vector3(d.x / T, (d.y + 0.5 * 25 * T * T) / T, d.z / T); }
    else vel = new THREE.Vector3(Math.sin(p.yaw) * 7, 7, Math.cos(p.yaw) * 7);
    it.flying = { vel, t: 0, aimed: intoTruck };
    this.flying.push(it); g.audio.whoosh();
  }
  _flyingBags(dt) {
    const g = this.game;
    for (let i = this.flying.length - 1; i >= 0; i--) {
      const it = this.flying[i], f = it.flying, r = it.m.root;
      f.t += dt; f.vel.y -= 25 * dt; r.position.addScaledVector(f.vel, dt); r.rotation.x += dt * 6;
      const top = this._containerTop(), inBox = Math.hypot(r.position.x - top.x, r.position.z - top.z) < 1.9 && r.position.y < top.y + 0.6 && r.position.y > top.y - 1.6 && f.vel.y < 0;
      if (inBox && this.load < CAP) {
        g.scene.remove(r); it.done = true; it.flying = null; this.flying.splice(i, 1); this.load++;
        g.audio.noise(0.3, { f: 400, type: 'lowpass', vol: 0.35 });
        if (!f.aimed) { g.fx.pop('SLAM DUNK!', _v.copy(top).setY(top.y + 2), '#ffd21f', 2.6); this.kit.give(1); }
        else g.fx.pop('IN!', _v.copy(top).setY(top.y + 1.5), '#8fdc5a', 1.8);
        continue;
      }
      const floor = g.world.floorBelow(r.position.x, r.position.y, r.position.z);
      if (r.position.y <= floor + 0.05) { // missed: it lies here now
        r.position.y = floor; r.rotation.set(0, Math.random() * 6, 0); it.flying = null; this.flying.splice(i, 1);
        it.home.copy(r.position); it.cloud.root.position.copy(r.position); it.cloud.root.visible = true;
        g.audio.land(false);
      }
    }
  }

  // ---------------------------------------------------------------- tipping at the depot
  _startDump() { this.dump = { t: 0, hold: truck.pos.clone(), yaw: truck.yaw }; this.game.audio.tone(120, 0.8, { to: 200, type: 'sawtooth', vol: 0.08 }); }
  _dump(dt) {
    const g = this.game, D = this.dump, t = (D.t += dt), hinge = truck.model.parts.hinge;
    truck.pos.copy(D.hold); truck.yaw = D.yaw; truck.speed = 0; if (truck.vel) truck.vel.set(0, 0, 0);
    hinge.rotation.x = -0.9 * Math.min(1, t / 1.0) * (t < 2.4 ? 1 : Math.max(0, 1 - (t - 2.4) / 0.8));
    if (t > 0.8 && t < 2.2 && Math.random() < 0.6) g.fx.burst(this._rear(), 4, { colors: [0x8a6a4a, 0x6b5a3a, 0xe8eef2, 0xffd21f], speed: 3, up: -1, grav: 12, life: 0.7, size: 0.45 });
    if (t > 1.0 && !D.emptied) { D.emptied = true; this.load = 0; g.audio.noise(1.2, { f: 300, to: 80, type: 'lowpass', vol: 0.45 }); g.fx.shake = 0.3; }
    if (t > 3.2) { hinge.rotation.x = 0; this.dump = null; this.toast('Empty! ♻️', '#35b85a'); this.nextT = 0; }
  }
  _fill() { const f = truck.model.parts.fill, k = this.load / CAP; f.visible = k > 0; f.scale.y = Math.max(0.001, k); f.position.y = 0.15 + 0.8 * k; }

  _win() {
    const g = this.game, kit = this.kit;
    this.go('done');
    depot.gus.play('cheer', 5);
    g.fx.confetti(_v.copy(depot.door).setY(3), 80);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.fx.sparkle(_v.set(g.player.pos.x + Math.cos(a) * 6, g.player.pos.y + 2, g.player.pos.z + Math.sin(a) * 6), 0xfff6b0, 6); }
    this.say(GUS, 'It smells like flowers! Thank you, thank you! Here, take this. Aaa-CHOO!');
    const first = kit.sticker('cleanCity');
    kit.celebrate('CLEAN CITY!', first ? 'Sticker: Clean City ♻️' : 'Brick City smells great!', '#8fdc5a');
    clearStink(g);
    this.win({ stars: 3, coins: REWARD });
  }

  end() {
    const g = this.game;
    g.player.setColors(g.save.shirt, g.save.pants);
    if (this.carry) { const it = this.carry; g.scene.attach(it.m.root); it.m.root.scale.setScalar(1); it.m.root.position.copy(it.home); it.m.root.rotation.set(0, 0, 0); it.cloud.root.visible = true; this.carry = null; }
    for (const it of this.flying || []) { it.flying = null; it.m.root.position.copy(it.home); }
    if (this.lift) { const it = this.lift.it; if (this.lift.attached) { g.scene.attach(it.m.root); it.m.root.position.copy(it.home); it.m.root.rotation.set(0, 0, 0); } it.cloud.root.visible = !it.done; this.lift = null; }
    const P = truck.model.parts; P.arm.rotation.z = -0.35; P.stick.scale.y = 1; P.fork.position.y = -2.2; P.arm.position.z = 0.2; P.hinge.rotation.x = 0;
    this.load = 0; this._fill();
  }
}

export { GATE, emojiSprite };
