// Side quest — Bubbles Car Wash (adventures/side-quests/car-wash.md).
// Drive in, stop at the booth to pay, wait for the little light to turn green (the red sports car ahead has to come
// out first), then roll slowly through soap, brushes, rinse and dryers. Hands off the pedals and the conveyor pulls
// you through at the perfect speed; too fast and you miss a spot. Out the other end: sparkly clean.
import * as THREE from 'three';
import { SideQuest, getKit } from '../sq-kit/index.js';
import { buildCarWash, buildSportsCar, STATIONS, TUNNEL, LANE, PAY, BOOTH } from './building.js';
import { angleDiff, clamp, damp } from '../../util.js';
import { sz } from '../../world.js';

const ATTENDANT = { name: 'Wash attendant', face: '🧽', color: '#2c9be8', pitch: 1.1 };
const PRICE = 5, LIMIT = 3.2, CONVEYOR = 2.0; // m/s: the fastest that still washes, and the conveyor's pace
let wash = null, freeUsed = false;
const _v = new THREE.Vector3();

export default class CarWash extends SideQuest {
  static decorate(game) {
    const kit = getKit(game);
    wash = buildCarWash(game);
    wash.busy = 0; // 0 idle … 1 washing: how hard the brushes and fans work
    kit.spot('sq-carwash', PAY, 4, '🫧 Press <b>F</b> to wash your car!', { drive: true, cant: () => (game.save.coins || 0) < PRICE && freeUsed && `🫧 A wash is ${PRICE} 🪙` });
    let t = 0;
    kit.ambient.add((dt) => {
      const p = game.player.pos; t += dt;
      if (Math.abs(p.x - LANE) > 160 || Math.abs(p.z) > 160) return;
      const spin = 1.5 + wash.busy * 9;
      wash.brushes[0].spin.rotation.y += spin * dt; wash.brushes[1].spin.rotation.y -= spin * dt; wash.brushes[2].spin.rotation.y += spin * 0.8 * dt;
      for (const f of wash.fans) f.rotation.y += (2 + wash.busy * 20) * dt;
      wash.attendant.update(dt); wash.mascot.update(dt);
    });
  }

  start() {
    this.paid = false; this.green = false; this.cust = null; this.blocked = false; this.foam = [];
    this.st8 = STATIONS.map((s) => ({ ...s, state: 'todo', max: 0 }));
    this.lastPos = null; this.speed = 0; this.fxT = 0; this.slipped = false; // missed a spot once, even if redone
    this.waypoint({ x: LANE, z: TUNNEL.z0 - 20 }, '🫧 Car wash', '#2c9be8');
    this.go('arrive');
  }

  get vehicle() { const p = this.game.player; return p.state === 'drive' ? p.car : null; }

  update(dt) {
    const g = this.game, v = this.vehicle;
    // measured speed of the vehicle (works whatever moves it: the engine or our conveyor)
    if (v) { if (this.lastPos) this.speed = damp(this.speed, Math.hypot(v.pos.x - this.lastPos.x, v.pos.z - this.lastPos.z) / Math.max(dt, 1e-4), 12, dt); this.lastPos = (this.lastPos || new THREE.Vector3()).copy(v.pos); } else this.lastPos = null;
    this._customer(dt);
    wash.busy = damp(wash.busy, this.stage === 'wash' && v && v.pos.z > TUNNEL.z0 && v.pos.z < TUNNEL.z1 ? 1 : 0, 3, dt);
    switch (this.stage) {
      case 'arrive':
        if (!v) { this.objective('🫧 Drive your car to Bubbles Car Wash (C to get in)'); break; }
        this.objective('🫧 Drive to the car wash and stop at the pay booth');
        if (Math.hypot(v.pos.x - PAY.x, v.pos.z - PAY.z) < 9) { this.waypoint(PAY, '🪙 Pay here', '#ffe14d'); }
        if (Math.abs(v.pos.x - PAY.x) < 4.5 && Math.abs(v.pos.z - PAY.z) < 4 && this.speed < 0.8) this._pay();
        break;
      case 'wait':
        this.objective('🚦 Wait for the green light…');
        if (this.green) { this.go('wash'); this.waypoint(null); this.say(ATTENDANT, 'Green light! Drive in slowly — hands off the pedals and the wash pulls you through.'); break; }
        if (v) this._noJumpingTheLight(v);
        break;
      case 'broke':
        if (this.st > 3) this.game.missions.stop();
        break;
      case 'wash': this._wash(dt, v); break;
    }
  }

  _pay() {
    const g = this.game, s = g.save;
    if ((s.coins || 0) >= PRICE) this.kit.pay(PRICE);
    else if (!freeUsed) { freeUsed = true; this.say(ATTENDANT, 'First wash is free today!'); }
    else { this.say(ATTENDANT, 'A wash is 5 coins. Drive the taxi to earn some!'); this.go('broke'); return; }
    this.paid = true; g.audio.cash ? g.audio.cash() : g.audio.coin(3);
    g.fx.pop('PAID!', _v.set(BOOTH.x - 1, 3, BOOTH.z), '#ffe14d', 2);
    // a customer is still in the wash: the light is red until they come out
    this._spawnCustomer();
    wash.setLight(true);
    this.say(ATTENDANT, 'Thank you! Wait for the green light, please.');
    this.waypoint({ x: LANE, z: TUNNEL.z0 - 3 }, '🚦 Wait', '#e8352c');
    this.go('wait');
  }

  // the red sports car rolls through and away; when it is out of the tunnel the light turns green
  _spawnCustomer() {
    const car = buildSportsCar(); car.root.position.set(LANE, 0.2, TUNNEL.z0 + 10); this.game.scene.add(car.root);
    this.cust = { ...car, d: 0, phase: 'wash' };
    this.own({ dispose: () => this.game.scene.remove(car.root) });
  }
  _customer(dt) {
    const c = this.cust; if (!c) return;
    const r = c.root, sp = c.phase === 'wash' ? 3 : 8;
    for (const w of c.wheels) w.rotation.x += (sp * dt) / 0.42;
    if (c.phase === 'wash') { r.position.z += sp * dt; if (r.position.z > sz(11) - 4.6) c.phase = 'away'; }
    else { // turn right onto street 11 and drive off west
      r.rotation.y = damp(r.rotation.y, -Math.PI / 2, 4, dt); r.position.x -= sp * dt * Math.min(1, Math.abs(r.rotation.y) / 1.5);
      r.position.z = damp(r.position.z, sz(11) - 4.6, 3, dt);
      if (r.position.x < LANE - 60) { this.game.scene.remove(r); this.cust = null; }
    }
    if (!this.green && r.position.z > TUNNEL.z1 + 2) { this.green = true; wash.setLight(false); this.game.audio.hello(3); }
  }

  // driving into the tunnel on red: buzzer, the brushes stay off until you back out
  _noJumpingTheLight(v) {
    const inside = v.pos.z > TUNNEL.z0 - 1.5 && Math.abs(v.pos.x - LANE) < 6;
    if (inside && !this.blocked) { this.blocked = true; this.game.audio.tone(140, 0.5, { type: 'square', vol: 0.15 }); this.say(ATTENDANT, 'Whoa! Wait for the green light, please! Back out a little.'); this.toast('🔴 Red light!', '#e8352c'); }
    if (this.blocked && v.pos.z < TUNNEL.z0 - 4) this.blocked = false;
  }

  _wash(dt, v) {
    const g = this.game;
    if (!v) { this.objective('🫧 Get back in your car!'); return; }
    if (this.blocked) { this.objective('🔙 Back out a little (hold S)'); if (v.pos.z < TUNNEL.z0 - 4) this.blocked = false; return; }
    const inLane = Math.abs(v.pos.x - LANE) < 6, z = v.pos.z, input = this.input;
    const done = this.st8.filter((s) => s.state === 'done').length;
    this.objective(done ? `🫧 Washing… ${done}/4` : '🫧 Drive slowly through the car wash');
    this.hud.meter('wash', { icon: '🫧', text: this.st8.map((s) => `${s.state === 'done' ? '✅' : s.state === 'missed' ? '❌' : s.icon}`).join(' ') });
    // the conveyor: no pedals and pointing south inside the tunnel → it pulls you along, nice and straight
    const inTunnel = inLane && z > TUNNEL.z0 - 14 && z < TUNNEL.z1 + 1; // from the pay booth on, the track pulls you in
    if (inTunnel && Math.abs(input.moveY) < 0.1 && Math.abs(angleDiff(v.yaw, 0)) < 0.9) {
      v.pos.z += CONVEYOR * dt; v.pos.x = damp(v.pos.x, LANE, 1.5, dt); v.yaw = v.yaw + angleDiff(v.yaw, 0) * (1 - Math.exp(-2 * dt));
      if (Math.abs(v.speed) > 0.3) v.speed = damp(v.speed, 0, 4, dt);
      if (v.vel) { v.vel.x = damp(v.vel.x, 0, 4, dt); v.vel.z = damp(v.vel.z, 0, 4, dt); }
    }
    // stations: entering starts it; leaving forward slowly passes it; reversing into a missed one tries again
    for (const s of this.st8) {
      const inside = inLane && z > s.z0 && z < s.z1;
      if (inside && (s.state === 'todo' || s.state === 'missed')) { s.state = 'active'; s.max = 0; }
      if (s.state === 'active') {
        if (inside) { s.max = Math.max(s.max, this.speed); this._effects(s, v, dt); }
        else if (z >= s.z1) {
          if (s.max <= LIMIT) { s.state = 'done'; g.audio.hello(STATIONS.indexOf(STATIONS.find((x) => x.id === s.id))); this.toast(`${s.icon} ${s.label} ✓`, '#2c9be8'); }
          else { s.state = 'missed'; this.slipped = true; g.audio.tone(150, 0.4, { type: 'square', vol: 0.14 }); this.toast('Too fast — you missed a spot!', '#e8352c'); }
        } else s.state = 'todo'; // backed out the way you came
      }
    }
    // out of the exit
    if (z > TUNNEL.z1 + 3 && inLane) {
      const missed = this.st8.filter((s) => s.state !== 'done');
      if (!missed.length) { this._sparkle(v); return; }
      if (!this.nagged) { this.nagged = true; this.say(ATTENDANT, `You missed the ${missed.map((s) => s.label.toLowerCase()).join(' and ')}! Back up and try that bit again.`); }
    } else this.nagged = false;
    // drove off without finishing
    if (Math.hypot(v.pos.x - LANE, v.pos.z - (TUNNEL.z0 + TUNNEL.z1) / 2) > 90) { this.toast('Car wash cancelled'); this.game.missions.stop(); }
  }

  _effects(s, v, dt) {
    const g = this.game, fx = g.fx;
    if ((this.fxT -= dt) > 0) return;
    this.fxT = 0.06;
    const side = Math.random() < 0.5 ? -1 : 1;
    if (s.id === 'soap') {
      const n = wash.nozzles[(Math.random() * wash.nozzles.length) | 0];
      fx.burst(n, 3, { colors: [0xffffff, 0xd8f2ff, 0xffd6ec], speed: 3, up: -1, grav: 4, life: 0.8, size: 0.5, grow: 1 });
      if (this.foam.length < 10) { // foam blobs stick to the car until the rinse
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.22 + Math.random() * 0.15, 8, 6), new THREE.MeshLambertMaterial({ color: 0xffffff }));
        m.position.set((Math.random() - 0.5) * 1.8, 1.0 + Math.random() * 0.6, (Math.random() - 0.5) * 3.6); v.root.add(m); this.foam.push(m);
      }
    } else if (s.id === 'brush') {
      const b = wash.brushes;
      b[0].g.position.x = damp(b[0].g.position.x, v.pos.x - 2.3, 6, 0.06); b[1].g.position.x = damp(b[1].g.position.x, v.pos.x + 2.3, 6, 0.06);
      b[2].g.position.y = damp(b[2].g.position.y, 2.5, 6, 0.06);
      fx.burst(_v.set(v.pos.x + side * 1.2, 1.4, v.pos.z), 3, { colors: [0xffffff, 0xbfe6ff], speed: 4, up: 2, grav: 8, life: 0.5, size: 0.3 });
      if (v.roll !== undefined) v.roll = Math.sin(this.st * 9) * 0.04;
    } else if (s.id === 'rinse') {
      for (const m of this.foam) m.parent && m.parent.remove(m); this.foam.length = 0;
      fx.burst(_v.set(LANE + side * 5.3, 3.2, (s.z0 + s.z1) / 2), 6, { colors: [0x7fc4f5, 0xbfe6ff, 0xffffff], speed: 7, up: 1, grav: 12, life: 0.7, size: 0.3 });
    } else if (s.id === 'dry') {
      fx.burst(_v.set(v.pos.x + side * 0.8, 1.6, v.pos.z), 4, { colors: [0xbfe6ff], speed: 6, up: 3, grav: 6, life: 0.4, size: 0.18 });
      if (Math.random() < 0.3) g.audio.noise(0.25, { f: 500, to: 1400, vol: 0.12 });
    }
    if (s.id !== 'brush') { const b = wash.brushes; b[0].g.position.x = damp(b[0].g.position.x, b[0].home.x, 4, 0.06); b[1].g.position.x = damp(b[1].g.position.x, b[1].home.x, 4, 0.06); b[2].g.position.y = damp(b[2].g.position.y, b[2].home.y, 4, 0.06); }
  }

  _sparkle(v) {
    const g = this.game, kit = this.kit;
    const before = kit.dirtOf(v);
    kit.clean(v, 120);
    wash.attendant.play('wave', 3); wash.mascot.play('cheer', 3);
    g.fx.burst(_v.set(v.pos.x, v.pos.y + 1.2, v.pos.z), 40, { colors: [0xffffff, 0xfff6b0, 0xbfe6ff], speed: 6, up: 3, grav: 3, life: 1.2, size: 0.35 });
    const first = kit.sticker('sparklyClean');
    kit.celebrate('SPARKLY CLEAN!', first ? 'Sticker: Sparkly Clean ✨' : 'Shiny as new!', '#7fd4ff', v.pos);
    this.say(ATTENDANT, before > 0.3 ? 'Wow, it was SO muddy! Now look at it shine!' : 'Shiny as new! Taxi passengers love a clean car.');
    this.win({ stars: this.slipped ? 2 : 3, coins: 0 });
  }

  end() {
    for (const m of this.foam) m.parent && m.parent.remove(m);
    if (this.cust) this.game.scene.remove(this.cust.root);
    if (wash) {
      wash.setLight(false);
      for (const b of wash.brushes) b.g.position.copy(b.home);
    }
  }
}

export { clamp };
