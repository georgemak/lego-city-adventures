// Mission 7, Special Delivery (adventures/missions/07-special-delivery.md).
// The courier drives the yellow Brick Box van round town: lift the side gate with the big lever at the van's front
// corner (only when stopped), take the hand truck off the back, pick the boxes whose pictures match the clipboard, open
// the shop's door or gate, push the wobbly stack into the green ring and sign. A tutorial at the warehouse, five
// deliveries against "Shop closes in…", then back to the dock. The warehouse and Pip's house are city landmarks; the
// toy shop and the building site are built at load (shops.js); the van, hand truck, boxes, people and HUD live in this
// folder.
import * as THREE from 'three';
import { Mission } from '../mission.js';
import { angleDiff, mulberry32 } from '../../util.js';
import { ax, sz } from '../../world.js';
import { buildWarehouse, WAREHOUSE } from '../../city/landmarks/warehouse.js';
import { buildPipsHouse, PIPS } from '../../city/landmarks/pips-house.js';
import { clearGround } from '../../city/landmarks/parts.js';
import { roadDistance } from '../m2-taxi/roads.js';
import { Beacon } from '../m2-taxi/hud.js';
import { emojiSprite } from '../sq-kit/bits.js';
import { DeliveryVan } from './van.js';
import { HandTruck } from './handtruck.js';
import { Parcel, PICTURES } from './boxes.js';
import { buildShops, MissionProps, TOY, SITE, CARWASH, FIRE } from './shops.js';
import { Hud } from './hud.js';
import { Route } from './route.js';
import { GateRule } from './gate.js';
import { VOICES as V, person, findPartyPip, dressCourier, BrickConfetti } from './cast.js';
import { SLOT_COLUMNS, LEVER } from '../../vehicles/models/delivery-van.js';

// Normal and Easy (Helper mode, after two fails at the same checkpoint) from the brief. Times in s, distances in m.
const TUNE = {
  normal: { push: 0.66, limits: [0.9, 0.6, 0.45], timer: [60, 8], everyOther: false },
  easy: { push: 0.7, limits: [1.0, 0.7, 0.55], timer: [75, 7], everyOther: true },
  gateHold: 0.8, doorHold: 1.5, reach: 1.7, ring: 1.7, closeAfter: 20, lostAt: 120, arrive: 16, near: 60, nudge: 8,
};
// the tip when a shop closes: what went wrong on that try (a box off the open gate, a box off the wobbly stack, a wrong
// picture), else where the child got stuck (still driving, or at the shop)
const HINTS = {
  gate: "Close the van gate before you drive — then you won't drop boxes!",
  wobble: 'Push the hand truck slowly and turn gently — then the boxes stay on!',
  wrong: 'Look at the pictures on the clipboard, and take only those boxes!',
  drive: 'Follow the orange arrows — they show the quickest way!',
  work: 'Follow the arrow and listen to Boss Bea — she tells you every step!',
};
const ORANGE = '#ff8a1f', GREEN = '#35e06a';
const garden = { x0: PIPS.gate.x, z0: PIPS.gate.z - 8, x1: PIPS.gate.x + 38.2, z1: PIPS.gate.z + 18 };
// the fire station's own door (Mission 8's landmark) when it has one, else the stand-in door in shops.js
const fireDoor = (L, props) => { const fs = L.fireStation; return (fs && fs.doors && fs.doors[1]) || props.fireDoor; };

// the five addresses, in order. want: the classic order (?test); each run picks as many from the shop's pool instead.
// {0} in a line is the first box's picture.
const STOPS = [
  { key: 'toyShop', title: 'Tiny Bricks Toy Shop', icon: '🧸', want: ['raceCar'], pool: ['raceCar', 'robot', 'ball', 'train', 'dino', 'puzzle'], bay: TOY.bay, ring: TOY.ring, keeper: 'toy', at: TOY.keeper,
    door: { gate: (L) => L.toyShop.shutter, spot: TOY.spot, hold: TUNE.doorHold, name: 'the shutter', inside: TOY.inside },
    hello: 'Hello! Lift the shutter, my {0} goes in the green ring!', thanks: 'My {0} is here!' },
  { key: 'buildingSite', title: 'Building site', icon: '🏗️', want: ['excavator', 'excavator'], pool: ['excavator', 'bricks', 'hammer', 'spanner', 'toolbox'], bay: SITE.bay, ring: SITE.ring, keeper: 'fred', at: SITE.keeper,
    door: { gate: (L) => L.buildingSite.barrier, spot: SITE.button, hold: 0, name: 'the barrier', inside: SITE.inside },
    hello: 'Press the green button and the barrier goes up! Careful, the sand is soft.', thanks: 'Just what we need! Brilliant!' },
  { key: 'carWash', title: 'Bubbles Car Wash shop', icon: '🫧', want: ['sponge', 'sponge'], pool: ['sponge', 'soap', 'shampoo', 'broom'], bay: CARWASH.bay, ring: CARWASH.ring, keeper: 'wash', at: CARWASH.keeper,
    door: null, hello: 'Come on in, the door is open!', thanks: 'Bubbles for everyone!' },
  { key: 'pip', title: "Pip's House", icon: '🎂', want: ['spaceship', 'teddy', 'party'], pool: ['spaceship', 'teddy', 'party', 'present', 'balloon', 'unicorn', 'crown'], bay: PIPS.bay, ring: PIPS.ring, keeper: 'mum', at: PIPS.mum,
    door: { gate: (L) => L.pipsHouse.gate, spot: PIPS.gateSpot, hold: 0, name: 'the garden gate', inside: garden },
    hello: "Pip's presents! Up the garden path, please. Mind the step!", thanks: 'Happy birthday to ME!', thanksBy: 'pip' },
  { key: 'fireStation', title: 'Fire Station 1', icon: '🚒', want: ['fireTruck'], pool: ['fireTruck', 'extinguisher', 'helmet', 'siren'], big: true, bay: FIRE.bay, ring: FIRE.ring, keeper: 'blaze', at: FIRE.keeper,
    door: { gate: fireDoor, spot: FIRE.button, hold: 0, name: 'the big door', inside: null },
    hello: 'Press the red button to open the big door!', thanks: 'Woo-hoo, a new {0}!' },
];
// the classic run's shelves after the tutorial: [slot = column × 2 + shelf (0 lower, 1 upper), picture, stop]
const LAYOUT = [[0, 'excavator', 1], [1, 'excavator', 1], [2, 'sponge', 2], [3, 'sponge', 2], [4, 'spaceship', 3], [5, 'teddy', 3], [6, 'party', 3], [7, 'raceCar', 0]];
const CLASSIC = 7007; // the seed ?test plays: the classic orders and shelves, so the checks keep their meaning
const shuffle = (rnd, a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// What each shop orders, picked from its own pool, and where the small boxes ride: two to a column, the one for the
// earlier stop on top, so at every stop a hand reaches the wanted boxes without moving another. (The first stop's box
// is always on top: in the tutorial its slot is the one left free.)
function plan(seed) {
  if (seed === CLASSIC) return { want: STOPS.map((s) => s.want), layout: LAYOUT };
  const rnd = mulberry32(seed), want = STOPS.map((s) => shuffle(rnd, s.pool.slice()).slice(0, s.want.length));
  const small = shuffle(rnd, want.flatMap((w, k) => (STOPS[k].big ? [] : w.map((pic) => [pic, k])))), layout = [];
  for (let c = 0; c < SLOT_COLUMNS.length; c++) {
    const [lo, up] = [small[2 * c], small[2 * c + 1]].sort((a, b) => b[1] - a[1]);
    layout.push([c * 2, ...lo], [c * 2 + 1, ...up]);
  }
  return { want, layout };
}
const fill = (line, want) => line.replace('{0}', PICTURES[want[0]].label);
const WH_DOOR = { gate: (L) => L.warehouse.rollerDoor, spot: WAREHOUSE.crank, hold: TUNE.doorHold, name: 'the warehouse door', inside: { x0: WAREHOUSE.hall.x0, z0: WAREHOUSE.hall.z0, x1: WAREHOUSE.hall.x1 + 0.5, z1: WAREHOUSE.hall.z1 } };
const HERO = { x: WAREHOUSE.bea.x + 2.2, z: WAREHOUSE.bea.z + 2.4 };
// the two steps at the gate lever (at: where the lever is now)
const GATE_UP = (at) => ({ key: 'gate', text: 'Lift the side gate: press F at the big red lever', at, label: '🕹️ Gate lever', say: 'Press Action at the big red lever to lift the gate!' });
const GATE_DOWN = (at) => ({ key: 'close', text: 'Close the side gate: press F at the lever', at, label: '🕹️ Gate lever', say: 'Close the gate with the lever before you drive!' });
const inRect = (p, r) => !!r && p.x > r.x0 && p.x < r.x1 && p.z > r.z0 && p.z < r.z1;
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const _v = new THREE.Vector3(), _w = new THREE.Vector3();

export default class SpecialDelivery extends Mission {
  static checkpoints = ['start', 'd1', 'd2', 'd3', 'd4', 'd5'];
  static seed = null; // tests set this (or the page uses ?seed=n) for the same orders every time; ?test plays the classic run

  // the warehouse, Pip's house, the toy shop and the building site are part of the city, mission or not
  static decorate(game) {
    const L = game.landmarks || (game.landmarks = {});
    L.warehouse = buildWarehouse(game); L.pipsHouse = buildPipsHouse(game);
    Object.assign(L, buildShops(game));
    clearGround(game, CARWASH.bay.x - 2.5, CARWASH.bay.z - 6, ax(6) - 2, CARWASH.bay.z + 6);       // the car wash bay
    clearGround(game, FIRE.door.x + 0.6, FIRE.bay.z - 6, ax(2) - 2, FIRE.crate.z + 1.5);            // the fire station's kerb
  }

  begin(checkpoint) {
    if (!this.hud) this._setup();
    const g = this.game, p = g.player, van = this.van;
    this.cp = checkpoint || 'start';
    this._orders();
    // the first stop to play: the checkpoint's, else the tutorial (−1), which a courier who finished it once skips
    const k0 = this.cp !== 'start' ? +this.cp.slice(1) - 1 : g.missions.isDone(this.meta.id) ? 0 : -1;
    this.easy = (this.fails[this.cp] || 0) >= 2;
    const T = this.tune;
    this.truck.limits = T.limits.slice();
    this.hud.hideCard(); this.hud.tabletClose(); this.hud.clock(null); this.hud.hold('', null); this.hud.gateWarning(false);
    this.queue.length = 0; this.sayT = 0; this.signing = null; this.holdT = 0; this.holdKey = null; this.lock = false;
    for (const d of this.doors) { d.gate(g.landmarks, this.props).snap(false); d.t = 0; }
    if (p.state === 'drive' && p.car !== van) p.exitCar();
    this._stock(k0);
    van.frozen = false; van.setGate(false, true); this.rule.reset(); this.pipHop = 0;
    for (const k in this.people) { const f = this.people[k]; f.pos.set(f.home.x, f.home.y, f.home.z); f.root.rotation.y = f.home.yaw; f.play('idle', 0); }
    if (this.easy) g.ui.showBanner('HELPER MODE', 'More time, steadier boxes', 2.4, '#8fe39f');

    if (this.cp === 'start') { this.stats = { dropped: 0, wrong: 0, perfect: 0 }; this.k = -1; }
    if (k0 < 0) {
      if (p.state === 'drive') p.exitCar();
      van.place(WAREHOUSE.bay.x, WAREHOUSE.bay.z, WAREHOUSE.bay.yaw);
      p.teleport(_v.set(HERO.x, 0.6, HERO.z)); p.yaw = Math.atan2(WAREHOUSE.bea.x - HERO.x, WAREHOUSE.bea.z - HERO.z);
      g.cam.yaw = p.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
      this.stage = 'tutorial'; this.st = 0; this.said = new Set(); this.idleT = 0; this.oops = {}; this.phase = 'tutorial'; this.clockT = null;
      this.route.set(null); this.beacon.hide(); this.bayMark.visible = false; this.props.showRing(null);
      g.ui.showBanner('SPECIAL DELIVERY', 'Talk with Boss Bea!', 3.2, ORANGE);
      this.say('bea', 'Welcome to Brick Box Delivery, {name}! Five shops are waiting for their boxes. Lift the gate, load the hand truck, and push the boxes right to the door. Careful — tall stacks wobble!');
    } else {
      const from = k0 ? STOPS[k0 - 1].bay : WAREHOUSE.bay;
      van.place(from.x, from.z, from.yaw);
      if (!this.driving) { p.enterCar(van); g.ui.setDriving(true); }
      g.cam.yaw = from.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
      if (this.cp === 'start') this._startStop(0, false, 'Welcome back, {name}! The van is all loaded. Follow the orange arrows to the toy shop!');
      else this._startStop(k0, true);
    }
  }

  // The orders and the shelves: new ones for each run from the start, the same ones for a retry and for a fresh start
  // at a checkpoint (pause menu, select screen), which finds the run's seed in the save.
  _orders() {
    if (this.stops && this.cp !== 'start') return;
    const id = this.meta.id, q = new URLSearchParams(location.search), prog = this.game.save.progress || (this.game.save.progress = {}), mine = prog[id] || {};
    this.seed = SpecialDelivery.seed ?? (this.cp !== 'start' ? mine.seed : undefined) ?? (Number(q.get('seed')) || (q.has('test') ? CLASSIC : (Math.random() * 1e9) | 0));
    prog[id] = { ...mine, seed: this.seed };
    const { want, layout } = plan(this.seed);
    this.layout = layout;
    this.stops = STOPS.map((s, k) => ({ ...s, want: want[k], hello: fill(s.hello, want[k]), thanks: fill(s.thanks, want[k]) }));
  }

  get tune() { return this.easy ? TUNE.easy : TUNE.normal; }
  get assist() { return this.game.assist || (this.easy ? 1.3 : 1); }
  get driving() { const p = this.game.player; return p.state === 'drive' && p.car === this.van; }
  get onFoot() { const s = this.game.player.state; return s === 'ground' || s === 'air' || s === 'mantle'; }
  get stop() { return this.stops[this.k] || null; }

  _setup() {
    const g = this.game, S = g.scene, p = g.player;
    this.hud = new Hud(g); this.queue = []; this.sayT = 0; this.fails = {}; this.stats = { dropped: 0, wrong: 0, perfect: 0 };
    this.van = new DeliveryVan(g); this.truck = new HandTruck(g, this.van); this.truck.sand = [SITE.sand];
    this.rule = new GateRule(g, this.van); this.route = new Route(S);
    this.beacon = new Beacon(S, '#ffb21f', 4); this.props = new MissionProps(g);
    this.parcels = []; this.arms = null;
    this.doors = [WH_DOOR, ...STOPS.filter((s) => s.door).map((s) => s.door)].map((d) => ({ ...d, t: 0 }));
    // the people
    const at = (o, y = 0.2) => ({ x: o.x, y, z: o.z });
    const face = (o, t) => Math.atan2(t.x - o.x, t.z - o.z);
    this.people = {
      bea: person(S, 'bea', { ...at(WAREHOUSE.bea), yaw: WAREHOUSE.bea.yaw }),
      toy: person(S, 'toy', { ...at(TOY.keeper), yaw: face(TOY.keeper, TOY.ring) }),
      fred: person(S, 'fred', { ...at(SITE.keeper), yaw: face(SITE.keeper, SITE.ring) }),
      wash: person(S, 'wash', { ...at(CARWASH.keeper), yaw: Math.PI / 2 }),
      mascot: person(S, 'mascot', { ...at(CARWASH.mascot), yaw: Math.PI / 2 }),
      mum: person(S, 'mum', { ...at(PIPS.mum, PIPS.ring.y), yaw: PIPS.mum.yaw }),
      blaze: person(S, 'blaze', { ...at(FIRE.keeper), yaw: Math.PI / 2 }),
    };
    for (const k in this.people) { const f = this.people[k]; f.home = { x: f.pos.x, y: f.pos.y, z: f.pos.z, yaw: f.root.rotation.y }; }
    this.partyPip = findPartyPip(S);
    if (!this.partyPip) { this.people.pip = person(S, 'pip', { x: PIPS.mum.x - 0.3, y: PIPS.ring.y, z: PIPS.mum.z + 1.3, yaw: -Math.PI / 2 }); const f = this.people.pip; f.home = { x: f.pos.x, y: f.pos.y, z: f.pos.z, yaw: f.root.rotation.y }; }
    // the yellow delivery bay painted on the road at the next address, and the arrow over the box a hand would take
    this.bayMark = bayMarker(); this.bayMark.visible = false; S.add(this.bayMark);
    this.pointer = emojiSprite('👇', 0.7); this.pointer.visible = false; S.add(this.pointer);
    this.wpPos = new THREE.Vector3(); this.pin = { moveX: 0, moveY: 0 }; this.pushMag = 0; this.pushDir = { x: 0, y: 1 };
    this.wasDriving = false; this.won = false; this.gateSaid = -99; this.wobbleSaid = -99;
    p.car = this.van; // people on foot bump into the van
    dressCourier(p);
    this._hook();
  }

  // ---------------------------------------------------------------- hooks into the hero's car and the hero
  // The van moves inside the hero car's update (so it has moved before the hero sits in it), and the hero walks slower,
  // without jumping, while pushing the hand truck. Chain-safe: other code may wrap these too.
  _hook() {
    const g = this.game, car = g.car, p = g.player, van = this.van, self = this;
    const prevCar = car.update, hc = function (dt, input) { prevCar.call(this, dt, input); if (hc.on) van.update(dt, input); };
    const prevP = p.update, hp = function (dt, input, cam) {
      if (hp.on && self.truck.mode === 'push' && this.state !== 'drive') input = self._pushInput(dt, input);
      prevP.call(this, dt, input, cam);
      if (hp.on) self._afterPlayer(dt);
    };
    hc.on = hp.on = true; car.update = hc; p.update = hp;
    this.hooks = { car, prevCar, hc, p, prevP, hp };
  }
  _unhook() {
    const h = this.hooks; if (!h) return;
    h.hc.on = h.hp.on = false;
    if (h.car.update === h.hc) h.car.update = h.prevCar;
    if (h.p.update === h.hp) h.p.update = h.prevP;
    this.hooks = null;
  }

  // push mode: slower, no sprint or jump, and the walking speed eases in and out so the stack only wobbles on purpose
  _pushInput(dt, input) {
    const o = this.pin, want = Math.min(1, Math.hypot(input.moveX, input.moveY));
    Object.assign(o, input);
    if (want > 0.05) { this.pushDir.x = input.moveX / want; this.pushDir.y = input.moveY / want; }
    this.pushMag = want > this.pushMag ? Math.min(want, this.pushMag + 2.5 * dt) : Math.max(want, this.pushMag - 4 * dt);
    const k = this.pushMag * this.truck.speedMul(this.tune.push);
    o.moveX = this.pushDir.x * k; o.moveY = this.pushDir.y * k;
    o.sprint = false; o.jump = false; o.jumpPressed = false;
    return o;
  }

  _afterPlayer(dt) {
    const g = this.game, p = g.player, m = p.model, truck = this.truck;
    if (p.state === 'drive') return;
    if (truck.mode === 'push') {
      const fell = truck.update(dt, p, this.t);
      if (fell) this._fell(fell, 'wobble');
      for (const a of [m.armL, m.armR]) a.rotation.x = -1.05;
      m.armL.rotation.z = 0.2; m.armR.rotation.z = -0.2; m.elbowL.rotation.x = m.elbowR.rotation.x = -0.35;
    } else if (this.arms) {
      for (const a of [m.armL, m.armR]) a.rotation.x = -1.35;
      m.armL.rotation.z = 0.32; m.armR.rotation.z = -0.32; m.elbowL.rotation.x = m.elbowR.rotation.x = -0.25;
    }
  }

  // ---------------------------------------------------------------- talking
  say(who, text, now = false) {
    const v = typeof who === 'string' ? V[who] : who;
    text = text.replace('{name}', this.game.save.name || 'friend');
    if (now) { this.queue.length = 0; this._speak(v, text, true); }
    else if (this.sayT > 0 || this.queue.length) this.queue.push([v, text]);
    else this._speak(v, text);
  }
  _speak(v, text, now = false) {
    const secs = 1.4 + text.length * 0.062;
    this.sayT = secs; this.hud.say(v, text, secs + 0.6);
    this.game.audio.speak(text, v.pitch, 1, now);
  }

  // Bea says each step once per stop (the tutorial counts as one), and again after 8 s of the child doing nothing:
  // no key, stick or button, nobody talking and no maths card. She waits for a quiet moment, so a step the child has
  // already done is never said late.
  _coach(goal, dt, input) {
    const wait = this.sayT > 0 || this.queue.length || this.game.quiz.active;
    this.idleT = wait || input.keys.size || input.moveX || input.moveY || input.action || input.jump || input.vehiclePressed ? 0 : this.idleT + dt;
    if (wait || !goal || !goal.say) return;
    if (this.said.has(goal.key) && this.idleT < TUNE.nudge) return;
    this.said.add(goal.key); this.idleT = 0; this.say('bea', goal.say);
  }

  // ---------------------------------------------------------------- the boxes
  // a fresh set of boxes for a checkpoint: what is still to deliver from stop k on, on the shelves (k −1: the tutorial,
  // with the first stop's box on the pallet in the warehouse)
  _stock(k) {
    const g = this.game, van = this.van, truck = this.truck;
    for (const p of this.parcels) p.dispose();
    this.parcels.length = 0; this.arms = null; truck.parcels.length = 0; this.first = null;
    van.slots.fill(null); van.bigBox = null;
    if (truck.mode !== 'mounted') truck.mount();
    for (const [slot, pic, stop] of this.layout) {
      if (stop < Math.max(0, k)) continue;
      const p = new Parcel(g, pic); this.parcels.push(p);
      if (k < 0 && stop === 0) { p.place(WAREHOUSE.pallet.x, WAREHOUSE.pallet.z, 0.3, WAREHOUSE.pallet.y); p.where = 'pallet'; this.first = p; }
      else van.putOnShelf(p, slot);
    }
    const big = new Parcel(g, this.stops.find((s) => s.big).want[0], true); this.parcels.push(big); van.putOnShelf(big);
  }

  // what the current order still wants, minus the boxes in `load` that match it: { left: [picture], bad: [Parcel], good: [Parcel] }
  _match(load) {
    const s = this.stop, left = s && this.phase === 'work' ? s.want.filter((w, i) => !this.done[i]) : [];
    const good = [], bad = [];
    for (const p of load) { const i = left.indexOf(p.picture); if (i >= 0) { left.splice(i, 1); good.push(p); } else bad.push(p); }
    return { left, good, bad };
  }
  get load() { return this.truck.mode === 'push' ? this.truck.parcels : this.arms ? [this.arms] : []; }
  _wanted(p) { return this._match([p]).good.length > 0; }
  get fallen() { return this.parcels.filter((p) => p.where === 'ground' && p.alert); }

  // a box fell (wobble or the open gate)
  _fell(p, why) {
    const g = this.game;
    this.stats.dropped++; this.oops[why] = true;
    g.fx.pop(why === 'gate' ? 'WHOOPS!' : 'BONK!', _v.copy(p.pos).setY(p.pos.y + 1.2), '#ff8a1f', 2.6);
    g.audio.tone(160, 0.12, { to: 70, type: 'square', vol: 0.16 });
    if (why === 'gate') this.say('bea', 'Close the gate before you drive!', true);
    this.say('courier', 'Oops, a box fell! Pick it up with Action.', why !== 'gate');
  }

  _pickUp(p) {
    const truck = this.truck;
    p.showAlert(false);
    if (p.where === 'shelf') this.van.takeFromShelf(p);
    if (truck.mode === 'push') { truck.load(p); }
    else { this.arms = p; p.attach(this.game.player.model.root, 0, 1.12, 0.62, 'arms'); this.game.audio.tone(330, 0.08, { to: 420, vol: 0.12 }); }
    if (this.stage === 'tutorial' && p === this.first) this.game.fx.pop('GOT IT!', _v.copy(this.game.player.pos).setY(this.game.player.pos.y + 2.6), '#8fe39f', 2);
  }

  // onto a free shelf slot near column col (the big box onto the floor)
  _shelve(p, col) {
    const van = this.van;
    if (p.big) { if (van.bigBox) return false; van.putOnShelf(p); }
    else { const slot = van.freeSlot(col); if (slot < 0) return false; van.putOnShelf(p, slot); }
    if (this.arms === p) this.arms = null; else this.truck.remove(p);
    this.game.audio.tone(420, 0.08, { to: 330, vol: 0.12 });
    return true;
  }

  // ---------------------------------------------------------------- stops
  _startStop(k, retry = false, line = null) {
    const g = this.game, s = this.stops[k];
    this.k = k; this.cp = 'd' + (k + 1); this.stage = 'deliver'; this.phase = 'drive'; this.st = 0;
    if (retry && this.mark && this.mark.cp === this.cp) this.stats = { ...this.mark.stats }; // a retry forgets the failed try
    else this.mark = { cp: this.cp, stats: { ...this.stats } };
    this.done = s.want.map(() => false); this.firstTry = true; this.parked = false; this.crate = null; this.said = new Set(); this.idleT = 0; this.oops = {};
    const from = k ? STOPS[k - 1].bay : WAREHOUSE.bay, d = roadDistance(from, s.bay), [a, b] = this.tune.timer;
    this.clockT = (a + d / b) * this.assist;
    this.route.set(s.bay); this.beacon.set(s.bay.x, s.bay.z); this.props.showRing(null);
    this.bayMark.position.set(s.bay.x, 0.03, s.bay.z); this.bayMark.rotation.y = s.bay.yaw; this.bayMark.visible = true;
    g.ui.showBanner(`${s.icon} ${s.title.toUpperCase()}`, `Delivery ${k + 1} of 5`, 2.6, ORANGE);
    if (!retry) g.audio.coin(4);
    this.say('bea', line || (k === 0 ? 'Now drive to the Tiny Bricks Toy Shop! Follow the orange arrows.' : `Next stop: ${s.title}! Follow the orange arrows.`), !retry);
  }

  // the van is at the address: check the parking, say hello
  _arrive() {
    const s = this.stop, van = this.van, g = this.game;
    this.phase = 'work'; this.st = 0; this.beacon.hide(); this.route.set(null);
    this.props.showRing(s.ring);
    if (this._parkedIn(s.bay)) { this.stats.perfect++; g.fx.pop('PERFECT PARKING! +1', _v.copy(van.pos).setY(van.pos.y + 4), '#8fe39f', 2.6); g.audio.coin(7); }
    this.say(s.keeper, s.hello, true);
    this.people[s.keeper].play('wave', 2.5);
  }
  // fully inside the painted bay, pointing the right way, stopped
  _parkedIn(bay) {
    const van = this.van, s = Math.sin(bay.yaw), c = Math.cos(bay.yaw), dx = van.pos.x - bay.x, dz = van.pos.z - bay.z;
    const along = dx * s + dz * c, side = dx * c - dz * s;
    return Math.abs(along) < 1.3 && Math.abs(side) < 0.75 && Math.abs(angleDiff(van.yaw, bay.yaw)) < 0.2 && van.still;
  }

  _handOver(load) {
    const g = this.game, s = this.stop, { left, good, bad } = this._match(load), who = s.keeper;
    if (bad.length) {
      this.firstTry = false; this.stats.wrong++; this.oops.wrong = true;
      const want = [...new Set(left.length ? left : s.want)].map((w) => PICTURES[w].label).join(' and the ');
      this.say(who, `That's not mine — I ordered the ${want}!`, true);
      this.people[who].play('wave', 1.5); g.audio.tone(220, 0.18, { to: 160, type: 'triangle', vol: 0.15 });
      return;
    }
    // the right boxes: stacked by the shopkeeper
    let n = this.done.filter(Boolean).length;
    for (const p of good) {
      const i = s.want.findIndex((w, j) => w === p.picture && !this.done[j]); this.done[i] = true;
      if (this.arms === p) this.arms = null; else this.truck.remove(p);
      const f = this.people[who].pos, r = s.ring, t = 0.55;
      p.place(f.x + (r.x - f.x) * t + (n % 2) * 0.1, f.z + (r.z - f.z) * t, 0.2, (r.y || 0.2) + Math.floor(n / 1) * 0 + (n >= 1 ? n * p.size : 0)); p.where = 'given';
      n++;
    }
    g.audio.coin(5);
    if (this.done.every(Boolean)) {
      this.phase = 'sign'; this.signing = { t: -1 }; this.clockT = null; this.hud.clock(null);
      this.hud.tabletOpen(V[who].name);
      this.say(who, 'Please sign here!', true);
    } else this.say(who, 'Thank you! There is more, please bring it too.', true);
  }

  _sign(dt, input) {
    const g = this.game, s = this.stop, sg = this.signing;
    g.ui.setPrompt(sg.t < 0 ? '✍️ Press <b>F</b> to sign' : '');
    if (sg.t < 0) { if (input.actionPressed) { sg.t = 0; g.audio.tone(700, 0.5, { to: 900, type: 'triangle', vol: 0.05 }); } return; }
    sg.t += dt; this.hud.scribble(sg.t / 0.9);
    if (sg.t >= 0.9 && !sg.thanked) {
      sg.thanked = true;
      g.audio.cheer(); g.audio.coin(9);
      this.people[s.keeper].play('cheer', 3);
      if (s.key === 'pip') this.pipHop = 3;
      if (s.key === 'carWash') this.people.mascot.play('dance', 3);
      this.say(s.thanksBy || s.keeper, s.thanks, true);
      g.fx.confetti(_v.set(s.ring.x, (s.ring.y || 0.2) + 2, s.ring.z), 40);
    }
    if (sg.t < 2) return;
    this.hud.tabletClose(); this.signing = null; this.phase = 'pack'; this.props.showRing(null);
    if (s.key === 'fireStation') {
      this.crate = new Parcel(g, 'crate'); this.parcels.push(this.crate); this.crate.place(FIRE.crate.x, FIRE.crate.z, 0.4); this.crate.showAlert(true);
      this.say('blaze', 'Could you take this empty crate back to the warehouse?', true);
    } else { this.say('bea', 'Well done! Put the hand truck back and close the gate.'); this.said.add('back').add('close'); } // that line said the next two steps
  }

  // ---------------------------------------------------------------- every frame
  update(dt) {
    const g = this.game, input = g.input, van = this.van, L = g.landmarks;
    this.st += dt;
    if ((this.sayT -= dt) <= 0 && this.queue.length) this._speak(...this.queue.shift());
    this._vehicleKey(input);
    if (this.driving) g.audio.engine(true, van.speed, van.turbo);
    L.warehouse.update(dt); L.pipsHouse.update(dt); L.toyShop.update(dt); L.buildingSite.update(dt); this.props.update(dt);
    const fd = fireDoor(L, this.props); if (fd !== this.props.fireDoor && fd.update) fd.update(dt);
    for (const k in this.people) this.people[k].update(dt);
    this._pip(dt);
    for (const p of this.parcels) p.update(dt, this.t);
    if (this.confetti) { this.confetti.update(dt); if (this.confetti.done) { this.confetti.dispose(); this.confetti = null; } }

    this['_' + this.stage](dt, input);
    if (!this.hud) return; // the stage ended the mission

    this.beacon.update(dt);
    this.route.update(dt, van.pos.x, van.pos.z, this.driving && !!this.route.to);
    this.hud.update(dt, this._marks());
    this.wasDriving = this.driving;
  }

  // C next to the van gets in (main.js only knows the hero's own car); the hand truck and an armful go back on first
  _vehicleKey(input) {
    const g = this.game, p = g.player, van = this.van;
    if (!this.onFoot || this.stage === 'results' || this.stage === 'failed' || this.signing) return;
    if (!van.inReach(p.pos)) return;
    if (!(input.vehiclePressed && !this.wasDriving)) return;
    this._packAway();
    p.enterCar(van); g.cam.yaw = van.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.idle = 1;
    g.audio.door(); g.ui.setDriving(true); g.ui.setPrompt('');
  }
  // everything the hero holds goes onto the van by magic (the kid pressed C: they want to drive)
  _packAway() {
    const van = this.van, truck = this.truck;
    for (const p of [...truck.parcels, ...(this.arms ? [this.arms] : [])]) {
      if (!this._shelve(p, 0)) { if (this.arms === p) this.arms = null; else truck.remove(p); p.place(van.pos.x, van.pos.z, 0); this.van.local(-2.6, 0, _v); p.place(_v.x, _v.z, 0); p.showAlert(true); }
    }
    if (truck.mode !== 'mounted') truck.mount();
  }

  // the shared part of every stage: the gate on the move, on-foot actions, doors closing by themselves, lost boxes
  _play(dt, input) {
    const g = this.game, van = this.van;
    // the side gate while driving
    const r = this.rule.update(dt, this.tune.everyOther);
    this.hud.gateWarning(r.warn);
    if (r.chime) { g.audio.tone(988, 0.12, { type: 'square', vol: 0.08 }); g.audio.tone(784, 0.18, { type: 'square', vol: 0.08, delay: 0.14 }); if (this.t - this.gateSaid > 8) { this.gateSaid = this.t; this.say('bea', 'Close the gate!', true); } }
    if (r.thrown) this._fell(r.thrown, 'gate');
    // the stack is about to go
    if (this.truck.mode === 'push' && this.truck.parcels.length > 1 && this.truck.wobble > this.truck.limit * 0.75 && this.t - this.wobbleSaid > 12) {
      this.wobbleSaid = this.t; this.say('bea', "Slow and steady — don't let the boxes wobble!", true);
    }
    // boxes left far behind come back to the van (still counted as dropped)
    for (const p of this.fallen) if (dist(p.pos, g.player.pos) > TUNE.lostAt && this._shelve(p, 0)) this.say('bea', 'Someone found a lost box and put it back on your van!');
    this._autoClose(dt);
    if (this.driving) this._inVan(dt, input);
    else if (this.onFoot) this._actions(dt, input);
    else { this.hud.hold('', null); g.ui.setPrompt(''); }
    // the arrow over the box a hand would take
    this._pointer();
  }

  // in the driving seat: hold Action while stopped to work the side gate
  _inVan(dt, input) {
    const g = this.game, van = this.van;
    this.pointer.visible = false;
    if (!van.still) { this.holdT = 0; this.hud.hold('', null); if (van.gateOpen) g.ui.setPrompt('⚠️ Stop and hold <b>F</b> to close the gate'); else g.ui.setPrompt(''); return; }
    const text = van.gateOpen ? 'Hold <b>F</b> to close the side gate' : '';
    if (input.action && !this.lock) {
      this.holdT += dt; this.hud.hold(van.gateOpen ? 'Closing the gate…' : 'Lifting the gate…', this.holdT / TUNE.gateHold);
      if (this.holdT >= TUNE.gateHold) { van.setGate(!van.gateOpen); this.lock = true; this.holdT = 0; this.hud.hold('', null); }
    } else { if (!input.action) this.lock = false; this.holdT = 0; this.hud.hold('', null); }
    g.ui.setPrompt(text);
  }

  // on foot: what Action does here, first match wins
  _context() {
    const g = this.game, L = g.landmarks, p = g.player.pos, van = this.van, truck = this.truck, push = truck.mode === 'push', s = this.stop;
    // 1. the drop ring
    if (this.stage === 'deliver' && this.phase === 'work' && (dist(p, s.ring) < TUNE.ring || (push && dist(truck.pos, s.ring) < TUNE.ring))) {
      const load = this.load;
      if (load.length) {
        if (s.door && !s.door.gate(L, this.props).isOpen) return { key: 'ring', text: `Open ${s.door.name} first!` };
        return { key: 'ring', text: '📦 Press <b>F</b> to hand over the boxes', press: () => this._handOver(load) };
      }
    }
    // 2. a box on the ground or the pallet
    let best = null, bd = TUNE.reach;
    for (const q of this.parcels) {
      if (q.where !== 'ground' && q.where !== 'pallet') continue;
      const qp = q.pos, d = Math.min(dist(qp, p), push ? dist(qp, truck.pos) : 99);
      if (d < bd && Math.abs(qp.y - p.y) < 2.2) { bd = d; best = q; }
    }
    if (best) {
      const name = `the ${best.label} box`;
      if (push && (truck.room < best.units || (best.big && truck.parcels.length))) return { key: 'pick', text: 'The hand truck is full!' };
      if (!push && (best.big || this.arms)) return { key: 'pick', text: best.big ? 'Too heavy! Fetch the hand truck from the van.' : 'Your arms are full!' };
      return { key: 'pick', text: `Press <b>F</b> to pick up ${name}`, press: () => this._pickUp(best) };
    }
    // 3. a door or a gate to open
    const door = this.stage === 'tutorial' ? this.doors[0] : s && s.door && this.phase === 'work' ? s.door : null;
    if (door && dist(p, door.spot) < 1.5) {
      const gate = door.gate(L, this.props);
      if (!gate.isOpen) {
        const open = () => this._openDoor(door, gate);
        // the shutter and the roller door have a number lock: crank them, then answer a sum (game.quiz)
        const lock = () => this.game.quiz.ask({ title: `🔢 Number lock on ${door.name}` }, open);
        return door.hold ? { key: 'door', text: `Hold <b>F</b> to open ${door.name} 🔢`, hold: door.hold, run: lock } : { key: 'door', text: `Press <b>F</b> to open ${door.name}`, press: open };
      }
    }
    // 4. the back of the van: the hand truck
    const l = van.toLocal(p);
    if (l.z < -2.2 && l.z > -4.8 && Math.abs(l.x) < 1.9) {
      if (truck.mode === 'mounted') return { key: 'rear', text: '🛒 Press <b>F</b> to take the hand truck', press: () => { truck.push(g.player); if (this.arms) { const a = this.arms; this.arms = null; truck.load(a); } } };
      if (push) {
        if (truck.parcels.length) return { key: 'rear', text: 'Put the boxes on the shelves first!' };
        return { key: 'rear', text: '🛒 Press <b>F</b> to put the hand truck back', press: () => truck.mount() };
      }
    }
    // 5. the big lever at the front corner works the gate, and only the lever: F at the shelves never shuts it
    if (l.x < -0.6 && l.x > -3.2 && l.z > 1.5 && l.z < 3.8) {
      if (van.gateMoving) return { key: 'lever', text: '' };
      const open = van.gateOpen;
      return { key: 'lever', text: `🕹️ Press <b>F</b> to ${open ? 'close' : 'lift'} the gate`, press: () => (van.still ? van.setGate(!open) : this.say('bea', 'Stop the van first!', true)) };
    }
    // 6. the right side of the van: the shelves (a step short of the lever, so the two never mix)
    if (l.x < -0.9 && l.x > -4 && l.z > -3.1 && l.z < 1.3) { const side = this._shelfAction(); return { key: 'side', side, text: side.text, press: side.run }; }
    return null;
  }

  // what F at the shelves does: { text, run } or a hint
  _shelfAction() {
    const van = this.van, truck = this.truck, push = truck.mode === 'push', g = this.game;
    if (!van.gateOpen) return { text: 'Lift the gate with the big lever at the front 🕹️' };
    if (van.gateMoving) return { text: '' };
    const col = this._column();
    // an armful, or a box on the truck that the clipboard does not want, goes back on the shelf
    if (this.arms) return { text: `Press <b>F</b> to put the ${this.arms.label} box on the shelf`, run: () => this._shelve(this.arms, col) || this.say('courier', 'The shelves are full!', true) };
    if (push) {
      const bad = [...truck.parcels].reverse().find((p) => !this._wanted(p));
      if (bad) return { text: `Press <b>F</b> to put the ${bad.label} box ${this.phase === 'work' ? 'back' : 'on the shelf'}`, run: () => this._shelve(bad, col) || this.say('courier', 'The shelves are full!', true) };
      const top = this._takeable(col);
      if (!top) return { text: 'Walk along the van to pick a box' };
      if (truck.room < top.units || (top.big && truck.parcels.length)) return { text: 'The hand truck is full! Push it to the green ring.' };
      return { text: `Press <b>F</b> to take the ${top.label} box`, run: () => { van.takeFromShelf(top); truck.load(top); }, box: top };
    }
    return { text: this.phase === 'work' ? 'Take the hand truck from the back of the van first' : 'Close the gate with the big lever at the front 🕹️' };
  }
  // the shelf column in front of the hero (or the hand truck's nose)
  _column() {
    const p = this.truck.mode === 'push' ? this.truck.pos : this.game.player.pos, l = this.van.toLocal(p);
    let best = 0, bd = Infinity;
    SLOT_COLUMNS.forEach((z, i) => { const d = Math.abs(l.z - z); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  // the box a hand reaches first there: in the nearest column with one (the big box when the shelves are bare there)
  _takeable(col) {
    const van = this.van;
    for (const c of [col, col - 1, col + 1]) if (c >= 0 && c < SLOT_COLUMNS.length && van.topOf(c)) return van.topOf(c);
    return van.bigBox;
  }
  _pointer() {
    const s = this.ctx && this.ctx.side, b = s && s.box;
    this.pointer.visible = !!b;
    if (b) { const p = b.pos; this.pointer.position.set(p.x, p.y + 0.75 + Math.sin(this.t * 6) * 0.08, p.z); }
  }

  _openDoor(door, gate) {
    const g = this.game;
    gate.open(); door.t = 0;
    g.audio.tone(900, 0.06, { type: 'square', vol: 0.12 }); g.audio.tone(140, 0.5, { to: 220, type: 'sawtooth', vol: 0.06 });
    if (this.stop && this.stop.key === 'carWash') return;
    if (this.stage === 'deliver') this.people[this.stop.keeper].play('wave', 2);
  }

  _actions(dt, input) {
    const g = this.game, ctx = (this.ctx = this._context());
    if (!ctx) { this.holdT = 0; this.hud.hold('', null); g.ui.setPrompt(''); if (!input.action) this.lock = false; return; }
    g.ui.setPrompt(ctx.text);
    if (ctx.press) { this.hud.hold('', null); if (input.actionPressed) { ctx.press(); this.lock = true; } if (!input.action) this.lock = false; return; }
    if (ctx.hold) {
      if (input.action && !this.lock) {
        if (this.holdKey !== ctx.key) { this.holdKey = ctx.key; this.holdT = 0; }
        this.holdT += dt; this.hud.hold('Keep holding <b>F</b>…', this.holdT / ctx.hold);
        if (this.holdT >= ctx.hold) { ctx.run(); this.holdT = 0; this.lock = true; this.hud.hold('', null); }
      } else { if (!input.action) this.lock = false; this.holdT = 0; this.hud.hold('', null); }
      return;
    }
    this.hud.hold('', null); if (!input.action) this.lock = false;
  }

  // gates close by themselves 20 s after the courier (and the hand truck) left them
  _autoClose(dt) {
    const g = this.game, p = g.player.pos, tp = this.truck.mode === 'push' ? this.truck.pos : p;
    for (const d of this.doors) {
      const gate = d.gate(g.landmarks, this.props);
      if (!gate.isOpen) { d.t = 0; continue; }
      const near = (q) => dist(q, d.spot) < 10 || inRect(q, d.inside);
      if (near(p) || near(tp)) { d.t = 0; continue; }
      if ((d.t += dt) >= TUNE.closeAfter) { gate.close(); d.t = 0; }
    }
  }

  // the Balloons party's Pip (or ours) jumps for joy
  _pip(dt) {
    const f = this.partyPip || (this.people.pip && this.people.pip.root);
    if (!f) return;
    if (this.pipHop > 0) { this.pipHop -= dt; f.position.y = (this.partyPip ? 0.2 : PIPS.ring.y) + Math.abs(Math.sin(this.pipHop * 9)) * 0.5; if (this.pipHop <= 0) f.position.y = this.partyPip ? 0.2 : PIPS.ring.y; }
  }

  // ---------------------------------------------------------------- stage: the tutorial at the warehouse
  _tutorial(dt, input) {
    this._play(dt, input);
    const goal = this._tutorialGoal();
    if (!goal) { this.hud.clipboard(null); this._startStop(0); return; }
    this._coach(goal, dt, input);
    this._show(goal);
    const rc = this.first;
    this.hud.clipboard({ title: '📦 Warehouse', want: [rc.picture], done: [rc.where === 'shelf'], big: false, truck: this._truckList(), dropped: this.fallen.length });
  }
  _tutorialGoal() {
    const L = this.game.landmarks, van = this.van, truck = this.truck, rc = this.first, name = rc.label;
    const side = { x: van.local(-2.6, -1.2, _w).x, z: _w.z }, rear = { x: van.local(0, -3.6, _w).x, z: _w.z }, lever = { x: van.local(LEVER.x, LEVER.z, _w).x, z: _w.z };
    if (rc.where === 'pallet' && !L.warehouse.rollerDoor.isOpen) return { key: 'door', text: 'Open the warehouse door: hold F at the crank', at: WAREHOUSE.crank, label: '🔧 Crank', say: 'First, open the warehouse door. Hold Action at the crank!' };
    if (rc.where === 'pallet' || rc.where === 'ground') {
      if (truck.mode === 'mounted') return { key: 'truck', text: 'Take the hand truck from the back of the van', at: rear, label: '🛒 Hand truck', say: 'Take the hand truck from the back.' };
      return { key: 'pallet', text: `Push the hand truck to the ${name} box`, at: rc.pos, label: `📦 ${name[0].toUpperCase() + name.slice(1)} box`, say: `Push it to the ${name} box on the pallet, and press Action.` };
    }
    if (rc.where === 'truck' || rc.where === 'arms') {
      if (!van.gateOpen) return GATE_UP(lever);
      return { key: 'shelf', text: 'Put the box on a shelf: press F', at: side, label: '🚚 Shelves', say: 'Now press Action to put the box on a shelf.' };
    }
    if (truck.mode !== 'mounted') return { key: 'back', text: 'Put the hand truck back on the van', at: rear, label: '🛒 Back of the van', say: 'Put the hand truck back on the van.' };
    if (van.gateOpen || van.gateMoving) return GATE_DOWN(lever);
    return null;
  }

  // ---------------------------------------------------------------- stage: a delivery
  _deliver(dt, input) {
    const g = this.game, s = this.stop, van = this.van;
    if (this.phase === 'sign') { this._sign(dt, input); this._clip(); return; }
    this._play(dt, input);
    if (this.clockT != null) {
      if (!g.quiz.active) this.clockT -= dt; // a number lock's maths card stops the shop clock
      this.hud.clock(this.clockT);
      if (this.clockT <= 0) { this._fail('Oh no, the shop closed!', HINTS[['gate', 'wobble', 'wrong'].find((k) => this.oops[k]) || (this.phase === 'drive' ? 'drive' : 'work')]); return; }
    }
    if (this.phase === 'drive' && dist(van.pos, s.bay) < TUNE.arrive && van.still) this._arrive();
    if (this.phase === 'pack' && this._packed()) {
      if (this.k < STOPS.length - 1) this._startStop(this.k + 1); else this._startReturn();
      return;
    }
    const goal = this._deliverGoal();
    if (this.phase !== 'sign') this._coach(goal, dt, input); // the boxes were just handed over: the tablet talks next
    this._show(goal);
    this._clip();
  }
  _packed() {
    const van = this.van;
    if (this.crate && this.crate.where !== 'shelf') return false;
    return this.truck.mode === 'mounted' && !this.arms && !van.gateOpen && !van.gateMoving && !this.fallen.some((p) => dist(p.pos, van.pos) < TUNE.near);
  }
  _deliverGoal() {
    const g = this.game, s = this.stop, van = this.van, truck = this.truck, L = g.landmarks;
    const side = { x: van.local(-2.6, -1.2, _w).x, z: _w.z }, rear = { x: van.local(0, -3.6, _w).x, z: _w.z }, lever = { x: van.local(LEVER.x, LEVER.z, _w).x, z: _w.z };
    const fallen = this.fallen.filter((p) => dist(p.pos, g.player.pos) < TUNE.near || dist(p.pos, van.pos) < TUNE.near);
    if (fallen.length && !(this.phase === 'drive' && this.driving && !van.still && dist(fallen[0].pos, van.pos) > 25)) {
      if (this.driving) return { text: 'A box fell off! Stop and pick it up', at: fallen[0].pos, label: '❗ Box' };
      return { text: 'Pick up the box that fell', at: fallen[0].pos, label: '❗ Box' };
    }
    if (this.phase === 'drive') {
      if (!this.driving) return { key: 'in', text: 'Get in the van: press C', at: van.pos, label: '🚚 Van', say: 'Hop back in the van!' };
      // the gate chime and "Next stop" already say these two
      if (van.gateOpen) return { text: 'Stop and close the side gate!', at: s.bay, label: `${s.icon} ${s.title}` };
      return { text: `Drive to ${s.title}`, at: s.bay, label: `${s.icon} ${s.title}` };
    }
    if (this.phase === 'work') {
      const { left, bad } = this._match(this.load);
      if (this.driving) return { key: 'out', text: 'Get out (C) and lift the side gate', at: lever, label: '🕹️ Gate lever', say: 'Hop out of the van!' };
      if (bad.length) return { key: 'bad', text: `Not on the clipboard! Put the ${bad[0].label} box back`, at: side, label: '🚚 Shelves', say: 'That box is not on the clipboard. Put it back!' };
      if (!left.length) {
        const gate = s.door && s.door.gate(L, this.props);
        if (gate && !gate.isOpen) return { key: 'door', text: `Open ${s.door.name}`, at: s.door.spot, label: `${s.icon} ${s.title}`, say: `Now open ${s.door.name}!` };
        return { key: 'ring', text: 'Push the boxes into the green ring', at: s.ring, label: `${s.icon} Drop ring`, say: 'Push the boxes into the green ring!' };
      }
      if (!van.gateOpen) return GATE_UP(lever);
      if (truck.mode !== 'push' && !this.arms) return { key: 'truck', text: 'Take the hand truck from the back of the van', at: rear, label: '🛒 Hand truck', say: 'Take the hand truck from the back.' };
      const names = [...new Set(left)].map((w) => PICTURES[w].label);
      if (this.load.length && (truck.mode !== 'push' || truck.room < 1)) return { key: 'ring', text: 'Push the boxes into the green ring', at: s.ring, label: `${s.icon} Drop ring`, say: 'Push the boxes into the green ring!' };
      return { key: 'load', text: `Load the ${names.join(' and the ')}: match the clipboard!`, at: side, label: '🚚 Shelves', say: 'Match the picture on the clipboard!' };
    }
    // pack up
    if (this.crate && this.crate.where !== 'shelf') return { key: 'crate', text: this.crate.where === 'ground' ? 'Take the empty crate back to the van' : 'Put the crate on a shelf', at: this.crate.where === 'ground' ? this.crate.pos : side, label: '📦 Crate', say: 'Put the crate on a shelf in the van!' };
    if (this.arms) return { key: 'shelf', text: 'Put the box on a shelf', at: side, label: '🚚 Shelves', say: 'Now press Action to put the box on a shelf.' };
    if (truck.mode !== 'mounted') return { key: 'back', text: 'Put the hand truck back on the van', at: rear, label: '🛒 Back of the van', say: 'Put the hand truck back on the van.' };
    return GATE_DOWN(lever);
  }
  _clip() {
    const s = this.stop;
    this.hud.clipboard({ title: `${s.icon} ${s.title}`, want: s.want, done: this.done, big: !!s.big, truck: this._truckList(), dropped: this.fallen.length });
  }
  _truckList() { return this.load.map((p) => ({ picture: p.picture, bad: this.stage === 'deliver' && this.phase === 'work' && !this._wanted(p) })); }

  // the objective text and the pointer
  _show(goal) {
    const g = this.game;
    this.hud.objective(goal ? goal.text : '');
    if (goal && goal.at) { this.wpPos.set(goal.at.x, 1.8, goal.at.z); g.ui.setWaypoint({ pos: this.wpPos, label: goal.label, color: ORANGE }); }
    else g.ui.setWaypoint(null);
  }

  // ---------------------------------------------------------------- stage: back to the warehouse
  _startReturn() {
    const g = this.game;
    this.k = STOPS.length; this.stage = 'return'; this.phase = 'return'; this.st = 0; this.clockT = null; this.hud.clock(null);
    const b = WAREHOUSE.bay;
    this.route.set(b); this.beacon.set(b.x, b.z); this.bayMark.visible = false; this.hud.clipboard(null);
    g.ui.showBanner('BACK TO THE WAREHOUSE', 'Park in the loading bay', 2.6, ORANGE);
    this.say('bea', 'All five delivered! Come back to the warehouse and park in the loading bay.', true);
  }
  _return(dt, input) {
    const van = this.van, b = WAREHOUSE.bay;
    this._play(dt, input);
    const goal = !this.driving ? { text: 'Get in the van: press C', at: van.pos, label: '🚚 Van' } : van.gateOpen ? { text: 'Stop and close the side gate!', at: b, label: '📦 Warehouse' } : { text: 'Drive back to the warehouse loading bay', at: b, label: '📦 Warehouse' };
    this._show(goal);
    const s = Math.sin(b.yaw), c = Math.cos(b.yaw), dx = van.pos.x - b.x, dz = van.pos.z - b.z;
    if (Math.abs(dx * s + dz * c) < 3.4 && Math.abs(dx * c - dz * s) < 1.8 && van.still && !van.gateOpen) this._win();
  }

  _win() {
    const g = this.game, van = this.van;
    if (this._parkedIn(WAREHOUSE.bay)) { this.stats.perfect++; g.fx.pop('PERFECT PARKING! +1', _v.copy(van.pos).setY(van.pos.y + 4), '#8fe39f', 2.6); }
    van.frozen = true; this.route.set(null); this.beacon.hide(); g.ui.setWaypoint(null); g.ui.setPrompt(''); this.hud.objective(''); this.hud.gateWarning(false);
    this.confetti = new BrickConfetti(g.scene, _v.set(WAREHOUSE.bea.x, 3, WAREHOUSE.bea.z));
    g.fx.confetti(_v.set(van.pos.x, 4, van.pos.z)); g.audio.fanfare();
    this.people.bea.play('cheer', 4);
    this.say('bea', "Every box delivered! You're our best courier!", true);
    const st = this.stats;
    this.stars = st.dropped === 0 && st.wrong === 0 ? 3 : st.dropped <= 2 ? 2 : 1;
    this.coins = 20 + 5 * this.stars + st.perfect;
    const note = this.stars === 3 ? 'No box fell and every picture was right!' : st.dropped ? `${st.dropped} box${st.dropped > 1 ? 'es' : ''} fell, but you picked them all up!` : 'Every box arrived!';
    this.hud.winCard({ stars: this.stars, coins: this.coins, note });
    this.stage = 'results'; this.st = 0;
  }
  _results(dt, input) {
    if (this.st < 1 || !input.actionPressed) return;
    const s = this.game.save;
    s.stickers = s.stickers || []; if (!s.stickers.includes('brickBoxCourier')) s.stickers.push('brickBoxCourier');
    this.won = true;
    this.win({ stars: this.stars, coins: this.coins });
  }

  _fail(why, hint) {
    const g = this.game;
    this.fails[this.cp] = (this.fails[this.cp] || 0) + 1;
    this.stage = 'failed'; this.st = 0; this.van.frozen = true;
    this.hud.failCard(why, hint); this.hud.clock(null); this.hud.hold('', null); this.hud.gateWarning(false); this.hud.tabletClose();
    this.route.set(null); this.beacon.hide(); this.props.showRing(null); this.pointer.visible = false;
    g.ui.setWaypoint(null); g.ui.setPrompt('');
    g.audio.tone(330, 0.25, { to: 160, type: 'triangle', vol: 0.18 });
    this.say('bea', `${why} Let's try that delivery again.`, true);
  }
  _failed(dt, input) { if (this.st > 0.6 && input.actionPressed) this.begin(this.cp); }

  // what the minimap shows on top of the city
  _marks() {
    const pins = [], s = this.stop;
    if (this.stage === 'deliver' && s) pins.push({ x: s.bay.x, z: s.bay.z, color: '#ffb21f', icon: s.icon });
    if (this.stage === 'return' || this.stage === 'tutorial') pins.push({ x: WAREHOUSE.bay.x, z: WAREHOUSE.bay.z, color: '#ffb21f', icon: '📦' });
    if (!this.driving && this.stage !== 'results') pins.push({ x: this.van.pos.x, z: this.van.pos.z, color: '#f2cd37', icon: '🚚' });
    for (const p of this.fallen) { const q = p.pos; pins.push({ x: q.x, z: q.z, color: '#ff5a4f', icon: '❗', blink: true }); }
    return { route: this.driving && this.route.to ? this.route.points : null, pins };
  }

  cleanup() {
    const g = this.game, p = g.player, L = g.landmarks;
    if (!this.hud) return;
    this._unhook();
    if (p.state === 'drive' && p.car === this.van) { p.exitCar(); g.ui.setDriving(false); }
    p.car = g.car;
    for (const q of this.parcels) q.dispose();
    this.parcels.length = 0; this.arms = null; this.truck.parcels.length = 0;
    p.setColors(g.save.shirt, g.save.pants); // out of the uniform
    if (this.won) { p.teleport(g.world.spawn); p.yaw = 0; g.car.reset(); g.cam.yaw = Math.PI; g.cam.first = true; } // home, like the other adventures
    g.ui.setWaypoint(null); g.ui.setPrompt('');
    for (const d of this.doors) d.gate(L, this.props).snap(false);
    if (this.partyPip) this.partyPip.position.y = 0.2;
    this.truck.dispose(); this.van.dispose(); this.rule = null;
    this.hud.dispose(); this.route.dispose(); this.beacon.dispose(); this.props.dispose();
    for (const k in this.people) this.people[k].dispose();
    g.scene.remove(this.bayMark); this.bayMark.geometry.dispose(); this.bayMark.material.map.dispose(); this.bayMark.material.dispose();
    g.scene.remove(this.pointer); this.pointer.material.dispose();
    if (this.confetti) { this.confetti.dispose(); this.confetti = null; }
    this.hud = null;
  }
}

// a yellow box painted on the road: 3 × 6.4 m, with "DELIVERY" across it
function bayMarker() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d');
  g.strokeStyle = '#ffd21f'; g.lineWidth = 10; g.setLineDash([22, 12]); g.strokeRect(6, 6, 116, 244);
  g.save(); g.translate(64, 128); g.rotate(-Math.PI / 2); g.fillStyle = 'rgba(255,210,31,0.9)'; g.font = '900 30px Impact, "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DELIVERY', 0, 0); g.restore();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(3, 6.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  m.renderOrder = 2;
  return m;
}
