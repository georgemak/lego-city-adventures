// Mission 13, Build It! (adventures/missions/13-build-it.md).
// At the building site, dig three scoops of sand with the digger into the dump truck; drive the truck to the big lawn
// in the park and tip it; then stack big bricks with the mobile crane, following a picture plan card. What you build
// stays in the city: a playground the first time, then a statue, then a little bridge (plans.js), each replay the next.
// Nothing fails: spilled sand is scooped again, a dropped brick hops back to its pallet. Stars count the oopses.
import * as THREE from 'three';
import { SideQuest, getKit } from '../sq-kit/index.js';
import { makeVehicle } from '../sq-kit/vehicles.js';
import { mapIcon, groundRing, emojiSprite } from '../sq-kit/bits.js';
import { person, VOICES } from '../m7-delivery/cast.js';
import { buildDumpTruck } from '../../vehicles/models/dump-truck.js';
import { Digger, Crane, HOOK } from './machines.js';
import { PLOTS, PLANS, COLORS, SAND, Y, BW, BH, BD, makePlan, shuffle, slotAt, brickMesh, sandPad, planCard, showBuild, hideBuild, decorateBuilds } from './plans.js';
import { minus, count } from '../../quiz/questions.js';
import { mulberry32, clamp, smooth, angleDiff } from '../../util.js';

const FRED = VOICES.fred;
const SCOOPS = 3;
// at the building site (adventures/city-map.md): the digger in the sand inside the gate, its pile to the south, the
// truck beside it with its nose to the gate, and the camera that watches the digging from the west
const SITE = {
  digger: { x: 248, z: 487.5, swing: -0.2 }, heap: { x: 247.2, z: 492.1, r: 2.3 }, truck: { x: 251.8, z: 483.6, yaw: Math.PI },
  hero: { x: 246.6, z: 483.6 }, fred: { x: 244.4, z: 481.4 }, cam: [240, 8.8, 480.5], look: [249.6, 1.2, 488.4],
};
// round each plot (x east, z south of the plot's middle): the crane behind the build, three pallets in a row to its
// north, where the truck tips (south-east, the side it comes from), Fred, the crane camera (east, looking west at the
// build: W moves the hook away from you, A to the left), and where the hook can go
const AT = { crane: [-8, -4], pallets: [[1.5, -7], [1.5, -10.2], [1.5, -13.4]], ring: [9, 10], fred: [5.5, 5.5], cam: [12.5, 9.5, -2.6], look: [-1, 1.8, -2.6], area: [-4, -15, 4, 4.6] };
const GRAB = 1.9, SNAP = 2.2, PALLET = 0.15;  // how close the hook must be to a pallet / the glowing spot (m), pallet height
const KEYS_TRUCK = '<b>W/S</b> drive · <b>A/D</b> steer · <b>F</b> tip the sand · <b>C</b> get out · <b>P</b> pause';
const SANDFX = { colors: [SAND, 0xd9b96a, 0xf3e2b0], speed: 3, up: 2.5, grav: 12, life: 0.8, size: 0.32 };
const DOME = new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2);
const SAVED = { seed: null, oops: 0 };       // kept for a retry from a checkpoint
const NAME = { red: 'red', blue: 'blue', yellow: 'yellow' };
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _u = new THREE.Vector3();

export default class BuildIt extends SideQuest {
  static checkpoints = ['start', 'haul', 'stack'];
  static seed = null; // set (or ?seed=…) to fix the plan's colours; ?test uses 1313
  static decorate(game) { getKit(game); decorateBuilds(game); }

  start(cp = 'start') {
    const g = this.game, p = g.player, kit = this.kit, car = g.car, q = new URLSearchParams(location.search);
    if (cp === 'start' || SAVED.seed == null) { SAVED.seed = BuildIt.seed ?? (Number(q.get('seed')) || (q.has('test') ? 1313 : (Math.random() * 1e9) | 0)); SAVED.oops = 0; }
    this.seed = SAVED.seed; this.rnd = mulberry32(this.seed); this.oops = SAVED.oops; this.cp = cp;
    this.k = (g.save.builds || []).length % PLANS.length; this.P = PLOTS[this.k]; this.plan = PLANS[this.k];
    this.young = (g.save.age || 7) <= 6;
    this.cols = makePlan(this.k, this.rnd, this.young);
    this.palCols = shuffle(Object.keys(COLORS), this.rnd); // which pallet holds which colour
    this.load = 0; this.placed = 0; this.taught = 0; this.hs = 'free'; this.carry = null; this.asked = false; this.won = false;
    this.hops = []; this.spills = []; this.boxes = []; this.bricks = []; this.wk = 0; this.workCam = null; this.tipT = 0;
    if (p.state === 'drive') p.exitCar(); p.car = car;
    if (Math.hypot(car.pos.x - 252, car.pos.z - 472) < 16) car.place(234, 470.4, Math.PI / 2); // out of the truck's way
    const site = g.landmarks && g.landmarks.buildingSite, near = (o, x, z) => Math.abs(o.x - x) < 0.3 && Math.abs(o.z - z) < 0.3;
    this.barrier = site && site.barrier;
    if (this.barrier) this.barrier.open();
    // the site's little parked excavator (m7-delivery/shops.js) would fill the digging camera's view: it has the day off
    this.little = site && site.group.children.find((o) => o.isGroup && near(o.position, 236, 494));
    this.littleBox = this.little && g.world.colliders.find((b) => near({ x: b.minX, z: b.minZ }, 234.2, 492.2));
    if (this.little) { this.little.visible = false; if (this.littleBox) { const b = this.littleBox; this.littleY = [b.minY, b.maxY]; b.minY = -500; b.maxY = -499; } }
    hideBuild(this.k); // a replay builds this plot again

    // the site: the digger, its sand pile, the dump truck
    this.digger = kit.addVehicle(new Digger(g, SITE.digger));
    this.digger.sandAt = (m) => this._sandAt(m);
    this.heap = this._sand(SITE.heap.x, SITE.heap.z, SITE.heap.r, 0.62);
    this.truck = kit.addVehicle(makeVehicle(g, buildDumpTruck(), { ...SITE.truck, label: 'dump truck', icon: '🚚', max: 15, turbo: 19, half: [1.3, 3.7], height: 3.2, reach: 6.5, ends: 2.6, blob: [2.3, 4.2] }));
    this.truck.keys = KEYS_TRUCK; this.truck.halfLength = 3.7; this.truck.enterable = false; // once it is full
    // traffic queues behind the truck even while it is parked on a road (main.js lists only what the hero drives)
    const pv = (this._pv = g.props.vehicles); g.props.vehicles = () => [...pv(), this.truck];
    this.digCam = { pos: new THREE.Vector3(...SITE.cam), look: new THREE.Vector3(...SITE.look) };

    // the plot: sand (after the tip), the crane, three pallets of bricks, the glowing outline
    const P = this.P, L = (a, y = Y) => new THREE.Vector3(P.x + a[0], y, P.z + a[1]);
    this.ringAt = L(AT.ring);
    this.ring = this.own(groundRing(g.scene, 5, 0xffd21f)); this.ring.position.set(this.ringAt.x, Y + 0.05, this.ringAt.z); this.ring.visible = false;
    this.pad = this.own(sandPad()); this.pad.position.set(P.x, Y, P.z); g.scene.add(this.pad); this.pad.visible = false;
    const cam = { pos: new THREE.Vector3(P.x + AT.cam[0], AT.cam[1], P.z + AT.cam[2]), look: new THREE.Vector3(P.x + AT.look[0], AT.look[1], P.z + AT.look[2]) };
    const f = new THREE.Vector2(cam.look.x - cam.pos.x, cam.look.z - cam.pos.z).normalize();
    const A = AT.area, area = { x0: P.x + A[0], z0: P.z + A[1], x1: P.x + A[2], z1: P.z + A[3] };
    this.crane = kit.addVehicle(new Crane(g, { x: P.x + AT.crane[0], z: P.z + AT.crane[1], yaw: 0 }, area, { x: f.x, z: f.y }, { x: -f.y, z: f.x }, { x: P.x + 1, z: P.z - 4 }));
    this.crane.enterable = false; this.craneCam = cam;
    this.pallets = this.palCols.map((c, i) => this._pallet(c, L(AT.pallets[i])));
    this.ghosts = this.plan.slots.map((s) => this._ghost(slotAt(P, s, new THREE.Vector3())));
    this.mark = this.own(groundRing(g.scene, 0.9, 0xffffff)); this.mark.visible = false;
    this.line = this.own(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 6).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false })));
    g.scene.add(this.line); this.line.visible = false;
    this.qmark = this.own(emojiSprite('❓', 1.5)); g.scene.add(this.qmark); this.qmark.visible = false;
    this.fred = this.own(person(g.scene, 'fred', { x: SITE.fred.x, z: SITE.fred.z }));
    this.own({ update: (dt) => { this._hops(dt); this._camera(dt); } }); // owned: they go on under the results card
    this.mapDraw((ctx, ui) => {
      if (this.stage === 'haul' || this.stage === 'toTruck') mapIcon(ctx, ui, this.ringAt.x, this.ringAt.z, '🏗️', '#ffd21f', 7);
    });

    if (cp === 'start') {
      p.teleport(_v.set(SITE.hero.x, 0.6, SITE.hero.z)); p.yaw = 0; g.cam.yaw = Math.PI; g.cam.first = true;
      this.fred.lookAt(p.pos.x, p.pos.z);
      g.ui.showBanner('BUILD IT!', 'Dig, haul and build!', 3.2, this.meta.color);
      this.say(FRED, `Hello, Builder {name}! Let's build a ${this.plan.name} in the park. First we need sand. Hop in the digger!`);
      this.go('board');
    } else {
      this.digger.enterable = false; this.truck.enterable = cp === 'haul';
      this._fill(SCOOPS);
      if (cp === 'haul') { kit.enter(this.truck); g.cam.first = true; this._haul0(); }
      else {
        this.truck.place(this.ringAt.x + 2, this.ringAt.z, Math.PI / 2); this.truck.enterable = false; this._fill(0);
        this.pad.visible = true; this._fred();
        kit.enter(this.crane); g.cam.first = true; this._stack0(); this._crane0();
      }
    }
    this._meters();
  }

  get checkpoint() { return this.cp; }

  // ---------------------------------------------------------------- pieces
  _sand(x, z, r, h) { const m = this.own(new THREE.Mesh(DOME, new THREE.MeshLambertMaterial({ color: SAND }))); m.position.set(x, Y, z); m.scale.set(r, h * r, r); m.receiveShadow = true; this.game.scene.add(m); return m; }
  _pallet(c, at) {
    const g = this.game, grp = this.own(new THREE.Group()), n = this.cols.filter((x) => x === c).length + 1; // one spare: always a choice
    grp.position.copy(at); g.scene.add(grp);
    const wood = new THREE.Mesh(new THREE.BoxGeometry(2.5, PALLET, 2.8), new THREE.MeshLambertMaterial({ color: 0xb7864a }));
    wood.position.y = PALLET / 2; wood.castShadow = wood.receiveShadow = true; grp.add(wood);
    const pal = { c, at, grp, stack: [] };
    for (let i = 0; i < n; i++) this._stackOn(pal, brickMesh(c));
    const h = PALLET + Math.ceil(n / 2) * BH;
    this.boxes.push(g.world.addCollider(at.x - 1.25, 0, at.z - 1.4, at.x + 1.25, Y + h, at.z + 1.4));
    return pal;
  }
  // bricks lie two side by side on a pallet, in layers
  _spot(pal, i, out) { return out.set((i % 2 ? 0.6 : -0.6), PALLET + Math.floor(i / 2) * BH, 0); }
  _stackOn(pal, b) { pal.grp.add(b); this._spot(pal, pal.stack.length, b.position); b.rotation.set(0, 0, 0); b.scale.set(1, 1, 1); b.userData.pal = pal; pal.stack.push(b); }
  _ghost(at) {
    const g = this.game, m = this.own(new THREE.Mesh(new THREE.BoxGeometry(BD + 0.14, BH + 0.06, BW + 0.14), new THREE.MeshBasicMaterial({ color: 0xfff3a0, transparent: true, opacity: 0, depthWrite: false })));
    m.position.set(at.x, at.y + BH / 2 + 0.03, at.z); m.renderOrder = 2;
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3 }));
    m.add(e); m.userData.edge = e; m.userData.at = at.clone(); m.visible = false; g.scene.add(m); return m;
  }
  _fill(n) { this.load = n; this.truck.model.fill(n / SCOOPS); }
  _fred() { const P = this.P; this.fred.pos.set(P.x + AT.fred[0], Y, P.z + AT.fred[1]); this.fred.lookAt(P.x, P.z); }
  _meters() {
    const h = this.hud, st = this.stage;
    h.meter('load', st === 'board' || st === 'dig' ? { icon: '🚚', text: `${this.load}/${SCOOPS} scoops` } : null);
    h.meter('bricks', st === 'stack' || st === 'toCrane' || st === 'maths' ? { icon: '🧱', text: `${this.placed}/${this.cols.length} bricks` } : null);
  }
  _card() { this.hud.card('📋 The plan', planCard(this.k, this.cols, this.placed, this.young)); }
  _in(v) { const p = this.game.player; return p.state === 'drive' && p.car === v; }

  // ---------------------------------------------------------------- every frame
  update(dt) {
    if (this.barrier) this.barrier.update(dt);
    switch (this.stage) {
      case 'board': case 'dig': this._dig(); break;
      case 'toTruck': this._toTruck(); break;
      case 'haul': this._haul(); break;
      case 'tip': this._tip(dt); break;
      case 'toCrane': this._toCrane(); break;
      case 'stack': case 'maths': this._stack(dt); break;
    }
  }

  // The digger and the crane stand still while you work them, so the camera stands still too, where it sees all of it
  // (the digger, its pile and the truck; the crane's hook, the pallets and the outline). It blends in and out.
  _camera(dt) {
    const g = this.game, want = this.stage === 'tip' ? this.tipCam : this._in(this.digger) ? this.digCam : this._in(this.crane) ? this.craneCam : null;
    if (want) this.workCam = want;
    this.wk = clamp(this.wk + (want ? dt : -dt) / 0.8, 0, 1);
    if (!this.wk || !this.workCam) return;
    const k = smooth(this.wk), cam = g.camera, w = this.workCam, t = g.cam.target;
    _v.set(t.x, t.y + 0.4, t.z).lerp(w.look, k);
    cam.position.lerp(w.pos, k); cam.lookAt(_v);
  }

  // ---------------------------------------------------------------- 1. dig
  _sandAt(m) {
    if (m.y > Y + 1.7) return null;
    const s = this.spills.find((o) => Math.hypot(m.x - o.position.x, m.z - o.position.z) < 1.9), h = SITE.heap;
    return s || (Math.hypot(m.x - h.x, m.z - h.z) < h.r + 0.8 ? this.heap : null);
  }
  // over any part of the truck counts: being kind about where the sand lands
  _overTruck(m) {
    const t = this.truck, sn = Math.sin(t.yaw), cs = Math.cos(t.yaw), dx = m.x - t.pos.x, dz = m.z - t.pos.z;
    return Math.abs(dx * cs - dz * sn) < 2.2 && Math.abs(dx * sn + dz * cs + 0.3) < 4.2;
  }
  _dig() {
    const g = this.game, d = this.digger;
    for (const e of d.events) this._digEvent(e);
    if (this.stage !== 'board' && this.stage !== 'dig') return;
    if (!this._in(d)) { this.objective('🚜 Get in the digger'); this.waypoint(d.pos, '🚜 Digger', '#ffc21f'); return; }
    if (this.stage === 'board') { this.go('dig'); this.waypoint(null); this.say(FRED, 'Hold F to scoop up some sand!'); }
    this.objective(`🚜 Fill the truck with sand · ${this.load}/${SCOOPS}`);
    const m = d.mouth(_v), busy = d.arm !== 'up' && d.arm !== 'lift';
    let tip = '';
    if (!d.full && !busy) {
      const s = this.spills[0], aim = s ? s.position : SITE.heap, turn = angleDiff(d.swing, Math.atan2(aim.x - d.pos.x, aim.z - d.pos.z));
      tip = this._sandAt(_w.copy(m).setY(Y)) ? '🫳 Hold <b>F</b> to dig' : `${turn > 0 ? '⬅️ <b>A</b>' : '➡️ <b>D</b>'} turn to the sand`;
    } else if (d.full) {
      const turn = angleDiff(d.swing, Math.atan2(this.truck.pos.x - d.pos.x, this.truck.pos.z - d.pos.z));
      tip = this._overTruck(m) ? '✋ Let go of <b>F</b> to drop the sand!' : `Keep holding <b>F</b> · ${turn > 0 ? '⬅️ <b>A</b>' : '➡️ <b>D</b>'} turn to the truck`;
    }
    this.prompt(tip);
  }
  _digEvent(e) {
    const g = this.game, d = this.digger;
    if (e.type === 'scoop') {
      g.fx.burst(e.at, 14, SANDFX); g.audio.noise(0.4, { f: 700, to: 200, type: 'lowpass', vol: 0.35 });
      if (e.sand === this.heap) this.heap.scale.y = Math.max(0.6, this.heap.scale.y - 0.1);
      else { this.spills.splice(this.spills.indexOf(e.sand), 1); g.scene.remove(e.sand); }
      if (!this.scooped) { this.scooped = true; this.say(FRED, 'Super scoop! Keep holding F, and turn to the truck with A.'); }
    } else if (e.type === 'empty') this.toast('No sand there!', '#c98a00');
    else if (e.type === 'dump') {
      const m = e.at;
      g.fx.burst(m, 18, { ...SANDFX, up: 0, speed: 2 });
      if (this._overTruck(m)) {
        this._fill(this.load + 1); g.audio.land(true); g.fx.pop(`${this.load}/${SCOOPS}`, _w.copy(this.truck.pos).setY(4.2), '#ffd21f', 2.4);
        if (this.load >= SCOOPS) this._loaded();
        else this.say(FRED, this.load === 1 ? 'Into the truck! Two more scoops.' : 'One more scoop!');
      } else if (this._sandAt(_w.copy(m).setY(Y)) === this.heap) {
        this.toast('Back on the pile!', '#c98a00'); this.say(FRED, 'Hold F until you are over the truck, then let go.');
      } else {
        const k = 4.6 / Math.max(1, Math.hypot(m.x - d.pos.x, m.z - d.pos.z)); // where the bucket digs when it turns back there
        this.spills.push(this._sand(d.pos.x + (m.x - d.pos.x) * k, d.pos.z + (m.z - d.pos.z) * k, 0.9, 0.5)); this.oops++; g.audio.tone(320, 0.25, { to: 160, vol: 0.2 });
        this.say(FRED, 'Oops, some sand fell out. Scoop it up again!');
      }
    }
    this._meters();
  }
  _loaded() {
    this.cp = 'haul'; SAVED.oops = this.oops; this.digger.enterable = false; this.truck.enterable = true;
    this.game.audio.cheer(); this.toast('The truck is full! 🚚', '#35b85a');
    this.say(FRED, 'The truck is full! Press C to hop out, and jump in the dump truck.');
    this.go('toTruck'); this._meters();
  }

  // ---------------------------------------------------------------- 2. haul
  _toTruck() {
    if (this._in(this.truck)) { this._haul0(); return; }
    this.objective('🚚 Get in the dump truck');
    if (this._in(this.digger)) this.prompt('Press <b>C</b> to get out of the digger');
    else this.waypoint(this.truck.pos, '🚚 Dump truck', '#ffc21f');
  }
  _haul0() {
    this.ring.visible = true; this._fred();
    this.waypoint(this.ringAt, '🏗️ The park', '#ffd21f');
    this.say(FRED, 'Drive the sand to the big lawn in the park. Follow the arrow! I will meet you there.');
    this.go('haul'); this._meters();
  }
  _haul() {
    const t = this.truck, d = Math.hypot(t.pos.x - this.ringAt.x, t.pos.z - this.ringAt.z);
    if (!this._in(t)) { this.objective('🚚 Get back in the dump truck'); this.waypoint(t.pos, '🚚 Dump truck', '#ffc21f'); return; }
    this.waypoint(this.ringAt, '🏗️ The park', '#ffd21f');
    this.objective(d > 40 ? '🚚 Drive the sand to the park' : '🟡 Stop in the yellow ring');
    if (this.st < 6) this.prompt('<b>W</b> to drive · <b>A</b> / <b>D</b> to steer');
    if (d < 5) {
      this.prompt('Press <b>F</b> to tip the sand!');
      if (this.input.actionPressed) { t.frozen = true; this.waypoint(null); this.ring.visible = false; this.go('tip'); this.game.audio.tone(140, 1.2, { to: 220, vol: 0.18 }); }
    }
  }
  _tip(dt) {
    const g = this.game, t = this.truck, m = t.model, u = this.st, P = this.P;
    m.parts.hinge.rotation.x = -0.95 * (u < 1.4 ? smooth(u / 1.4) : u < 2.8 ? 1 : Math.max(0, 1 - (u - 2.8) / 1.2));
    this.objective('🚚 Tipping the sand…');
    const back = _v.set(t.pos.x - Math.sin(t.yaw) * 5, Y, t.pos.z - Math.cos(t.yaw) * 5);
    if (!this.tipCam) { // from the side, seeing the back of the truck and the plot; from the east, away from the crane
      const mid = new THREE.Vector3((back.x + P.x) / 2, 1, (back.z + P.z) / 2), side = new THREE.Vector3(P.z - back.z, 0, back.x - P.x).normalize();
      if (side.x < 0) side.negate();
      this.tipCam = { pos: mid.clone().addScaledVector(side, 15).setY(8.5), look: mid };
    }
    if (u > 0.8 && u < 2.6) { // the sand slides out of the back
      const k = clamp((u - 0.8) / 1.6, 0, 1);
      this._fill(SCOOPS * (1 - k));
      if (!this.dumpHeap) { this.dumpHeap = this._sand(back.x, back.z, 0.1, 0.55); g.audio.noise(1.4, { f: 500, to: 150, type: 'lowpass', vol: 0.4 }); }
      this.dumpHeap.scale.set(0.2 + 2.2 * k, (0.2 + 2.2 * k) * 0.55, 0.2 + 2.2 * k);
      if (Math.random() < dt * 30) g.fx.burst(_w.copy(back).setY(1.4), 3, SANDFX);
    }
    if (u > 3.4 && !this.spread) { this.spread = true; this.say(FRED, 'Lovely sand! I will spread it out for you. Whoosh!'); g.audio.whoosh(); }
    if (this.spread) { // Fred's magic rake: the heap flies over and flattens into the plot's sand
      const k = clamp((u - 3.4) / 1.4, 0, 1), h = this.dumpHeap;
      h.position.lerpVectors(back, _w.set(P.x, Y, P.z), smooth(k)); h.scale.set(2.4 * (1 - k) + 0.1, 1.3 * (1 - k) + 0.02, 2.4 * (1 - k) + 0.1);
      if (Math.random() < dt * 20) g.fx.dust(_u.set(h.position.x, Y + 0.3, h.position.z), 3);
      if (k >= 1) {
        g.scene.remove(h); this.pad.visible = true; g.fx.dust(_u.set(P.x, Y + 0.3, P.z), 24); g.audio.land(true);
        m.parts.hinge.rotation.x = 0; t.frozen = false; t.enterable = false;
        this.cp = 'stack'; SAVED.oops = this.oops;
        this.say(FRED, 'Now hop in the crane, and stack the bricks like the plan!');
        this._stack0();
      }
    }
  }

  // ---------------------------------------------------------------- 3. stack
  _stack0() {
    this.crane.enterable = true; this._card(); this.go('toCrane'); this._meters();
    for (const gh of this.ghosts) gh.visible = true;
  }
  _toCrane() {
    if (this._in(this.crane)) { this._crane0(); return; }
    this.objective('🏗️ Get in the crane');
    if (this._in(this.truck)) this.prompt('Press <b>C</b> to get out of the truck');
    else this.waypoint(this.crane.pos, '🏗️ Crane', '#ffc21f');
  }
  _crane0() {
    this.waypoint(null); this.go('stack'); this.hs = 'free'; this._meters();
    if (!this.taught) this.say(FRED, 'Use W A S D to move the hook. It swings, so go gently!');
    this.hook0 = this.crane.T.clone();
  }
  _palletNear(h) { let best = null, bd = GRAB; for (const p of this.pallets) { const d = Math.hypot(h.x - p.at.x, h.z - p.at.z); if (d < bd) { bd = d; best = p; } } return best; }

  _stack(dt) {
    const g = this.game, c = this.crane, H = c.H, n = this.cols.length, i = this.placed, want = this.cols[i];
    // where the hook is, or where you steered the boom while it still swings: the nearer one counts (kind)
    const near = (x, z) => Math.min(Math.hypot(H.x - x, H.z - z), Math.hypot(c.T.x - x, c.T.z - z));
    const slot = i < n ? this.ghosts[i].userData.at : null, dSlot = slot ? near(slot.x, slot.z) : 1e9;
    // the glowing spot for the next brick, the mark under the hook, and a line down from it
    this.ghosts.forEach((gh, j) => { gh.visible = j >= i; gh.material.opacity = j === i ? 0.4 + 0.18 * Math.sin(this.t * 5) : 0; gh.userData.edge.material.opacity = j === i ? 0.95 : 0.25; });
    this.qmark.visible = !!slot && this.young && i === n - 1; if (slot) this.qmark.position.set(slot.x + 0.4, slot.y + BH + 1.4, slot.z);
    const pal = this._palletNear(H) || this._palletNear(c.T), bottom = c.hy - (this.carry ? HOOK.drop : 1.1);
    const good = this.carry ? dSlot < SNAP || pal === this.carry.userData.pal : !!(pal && pal.stack.length);
    this.mark.visible = this.line.visible = true; this.mark.position.set(H.x, Y + 0.06, H.z); this.mark.material.color.set(good ? 0x35e06a : 0xffffff);
    this.line.position.set(H.x, Y, H.z); this.line.scale.y = Math.max(0.01, bottom - Y);
    if (this.stage === 'maths') return;
    if (!this._in(c) && this.hs === 'free') { this.objective('🏗️ Get back in the crane'); this.waypoint(c.pos, '🏗️ Crane', '#ffc21f'); return; }
    this.waypoint(null);
    this.objective(`🧱 Build it like the plan · ${i}/${n}`);
    switch (this.hs) {
      case 'free': {
        c.lock = false; c.pull = null; c.wantY = HOOK.carry;
        if (this.taught === 0 && Math.hypot(c.T.x - this.hook0.x, c.T.z - this.hook0.z) > 2.5) { this.taught = 1; this.say(FRED, 'Now move the hook over a pallet, and press F to grab a brick.'); }
        if (!this.carry) {
          this.prompt(pal && pal.stack.length ? '🪝 Press <b>F</b> to grab a brick' : this.taught === 0 ? '<b>W A S D</b> move the hook' : this.taught === 1 ? '🪝 Move the hook over a pallet' : '');
          if (pal && pal.stack.length && this.input.actionPressed) { this.grab = pal; this.hs = 'grab'; c.lock = true; c.pull = this._spot(pal, pal.stack.length - 1, _v).add(pal.at).clone(); }
        } else {
          this.prompt(dSlot < SNAP ? '🧱 Press <b>F</b> to put it down' : pal === this.carry.userData.pal ? 'Press <b>F</b> to put it back' : this.taught < 3 ? '✨ Move the brick over the glowing spot' : '');
          if (this.input.actionPressed) {
            if (dSlot < SNAP) {
              if (this.carry.userData.color === want) { this.hs = 'place'; c.lock = true; c.pull = new THREE.Vector3(slot.x, 0, slot.z); }
              else this._wrong();
            } else this._drop(!pal, !!pal); // over a pallet it just goes home
          }
        }
        break;
      }
      case 'grab': case 'place': { // the winch's rules: over the spot, hold steady, lower; up again once it is done
        const to = c.pull, there = Math.hypot(c.T.x - to.x, c.T.z - to.z) < 0.2 && c.steady;
        const y = this.hs === 'grab' ? this.grab.at.y + this._spot(this.grab, this.grab.stack.length - 1, _w).y : slot.y;
        this.prompt('');
        if (!there) { c.wantY = c.hy; this.objective('✋ Hold steady…'); break; }
        c.wantY = y + HOOK.drop;
        if (c.hy > c.wantY + 0.04) break;
        if (this.hs === 'grab') this._grabbed(); else this._placed(slot);
        break;
      }
      case 'lift':
        c.wantY = HOOK.carry; c.pull = null;
        if (c.hy > HOOK.carry - 1.2) { this.hs = 'free'; c.lock = false; }
        break;
    }
  }
  _grabbed() {
    const g = this.game, pal = this.grab, b = pal.stack.pop();
    this.carry = b; this.crane.hang(b); this.hs = 'lift'; g.audio.hup(); g.audio.door();
    if (this.taught < 2) { this.taught = 2; this.say(FRED, this.young && this.placed === this.cols.length - 1 ? 'Which colour comes next?' : 'Look at the plan! Put the brick on the glowing spot, and press F.'); }
  }
  _placed(slot) {
    const g = this.game, b = this.carry, w = g.world;
    this.crane.hang(null); this.carry = null;
    g.scene.add(b); b.position.copy(slot); b.rotation.set(0, 0, 0); b.scale.set(1.06, 0.88, 1.06); this.bricks.push(b);
    this.boxes.push(w.addCollider(slot.x - BD / 2, slot.y, slot.z - BW / 2, slot.x + BD / 2, slot.y + BH, slot.z + BW / 2));
    this.squash = b; this.squashT = 0;
    g.audio.land(false); g.audio.pop(); g.fx.sparkle(_v.copy(slot).setY(slot.y + BH), 0xffffff, 16); g.fx.dust(_v.copy(slot).setY(slot.y + 0.1), 8);
    this.placed++; this.hs = 'lift'; this.taught = Math.max(this.taught, 3);
    this._card(); this._meters();
    const n = this.cols.length;
    if (this.placed >= n) { this._done(); return; }
    if (this.young && this.placed === n - 1) this.say(FRED, 'What comes next? Look at the pattern!');
    else if (!this.young && !this.asked && this.placed === Math.floor(n / 2)) this._maths();
    else this.say(FRED, ['Perfect!', 'Nice and straight!', 'Great stacking!', 'Super!'][this.placed % 4]);
  }
  // the wrong colour: it hops off the hook and back to its pallet
  _wrong() {
    const g = this.game, want = this.cols[this.placed], b = this.carry;
    this.oops++; g.audio.tone(300, 0.3, { to: 150, vol: 0.2 }); g.fx.pop('OOPS!', b.getWorldPosition(_v).setY(_v.y + 2), '#ff8a1f', 2.4);
    this.say(FRED, this.young && this.placed === this.cols.length - 1 ? 'Not that one. Look at the pattern again!' : `Oops! The plan needs a ${NAME[want]} one here.`);
    this._drop(false, true);
  }
  // let go of the brick: it falls, then hops home to its pallet (counted when it is a real drop)
  _drop(counted, hop = false) {
    const g = this.game, b = this.carry, at = b.getWorldPosition(new THREE.Vector3());
    this.crane.hang(null); this.carry = null; g.scene.add(b); b.position.copy(at); b.rotation.set(0, 0, 0);
    this.hops.push({ b, pal: b.userData.pal, phase: hop ? 'home' : 'fall', t: 0, vy: 0, from: at.clone() });
    if (counted) { this.oops++; this.say(FRED, 'Whoops! Never mind, it goes back to its pallet.'); g.audio.whoosh(); }
  }
  _hops(dt) {
    const g = this.game;
    if (this.squash) { this.squashT += dt; const k = Math.min(1, this.squashT / 0.25); this.squash.scale.set(1.06 - 0.06 * k, 0.88 + 0.12 * k, 1.06 - 0.06 * k); if (k >= 1) this.squash = null; }
    for (let i = this.hops.length - 1; i >= 0; i--) {
      const h = this.hops[i], b = h.b; h.t += dt;
      if (h.phase === 'fall') {
        h.vy -= 22 * dt; b.position.y += h.vy * dt; b.rotation.z += dt * 2;
        if (b.position.y <= Y) { b.position.y = Y; b.rotation.z = 0; g.audio.land(false); g.fx.dust(_v.copy(b.position), 8); h.phase = 'rest'; h.t = 0; }
      } else if (h.phase === 'rest') { if (h.t > 0.45) { h.phase = 'home'; h.t = 0; h.from.copy(b.position); g.audio.boing(); } }
      else {
        const k = Math.min(1, h.t / 0.75), to = this._spot(h.pal, h.pal.stack.length, _v).add(h.pal.at);
        b.position.lerpVectors(h.from, to, k); b.position.y += Math.sin(k * Math.PI) * 3; b.rotation.y = k * Math.PI * 2;
        if (k >= 1) { this._stackOn(h.pal, b); this.hops.splice(i, 1); g.fx.sparkle(_v.copy(h.pal.at).setY(h.pal.at.y + 1.5), 0xffffff, 6); }
      }
    }
  }

  // ages 7–10: halfway up, how many more bricks to finish?
  _maths() {
    const g = this.game, Q = g.quiz, n = this.cols.length, k = this.placed, left = n - k;
    let q;
    if (Q.knows('miss10') || Q.skill.id === 'miss10') q = { kind: 'missing', skill: 'miss10', a: k, b: n, answer: left, text: `${k} + ? = ${n}`, speech: `The plan has ${n} bricks. ${k} are on. How many more bricks to finish it?` };
    else if (Q.knows('sub10') || Q.skill.id === 'sub10') q = { ...minus(n, k), skill: 'sub10', speech: `The plan has ${n} bricks and ${k} are on. How many more bricks to finish it?` };
    else q = { ...count(left), skill: 'count5', text: 'How many more?', speech: 'How many more bricks to finish it? Count them!' };
    this.asked = true; this.go('maths'); this.prompt('');
    this.say(FRED, 'Halfway! Quick question, builder.');
    Q.ask({ q, title: '🧱 Builder maths' }, (r) => { if (r && r.right) this.kit.give(2); if (this.stage === 'maths') this.go('stack'); });
  }

  // ---------------------------------------------------------------- 4. it stays
  _done() {
    const g = this.game, s = g.save, kit = this.kit, P = this.P, plan = this.plan;
    this.go('done'); this.won = true; this.cp = 'start'; SAVED.seed = null;
    s.builds = [...(s.builds || []), this.cols.slice()]; g.persist();
    for (const b of this.bricks) g.scene.remove(b);
    for (const gh of this.ghosts) gh.visible = false;
    for (const pal of this.pallets) pal.grp.visible = false; // the spares go back to the yard, out of the way
    this.mark.visible = this.line.visible = this.qmark.visible = false; this.hud.card(null); this.prompt('');
    showBuild(g, this.k, this.cols); // the city's own copy: it stays after the mission
    const stars = this.oops <= 3 ? 3 : this.oops <= 6 ? 2 : 1, first = kit.sticker('builder'), next = PLANS[s.builds.length % PLANS.length];
    kit.celebrate(`${plan.name.toUpperCase()} BUILT!`, `It stays in the park · next time: ${next.icon} a ${next.name}${first ? ' · Sticker: Master Builder 🏗️' : ''}`, this.meta.color, _v.set(P.x, BH * 3, P.z));
    this.say(FRED, `We did it! A brand new ${plan.name} for the park. Come back and we will build a ${next.name}!`);
    this.fred.play('cheer', 4);
    const oops = this.oops === 1 ? '1 oops' : `${this.oops} oopses`;
    this.win({ stars, coins: 20, note: stars === 3 ? `${plan.icon} Built with ${oops}!` : `${oops} · ${stars === 2 ? '3' : '6'} or fewer for ${'⭐'.repeat(stars + 1)}` });
  }

  end() {
    const g = this.game, kit = this.kit;
    for (const v of [this.digger, this.truck, this.crane]) if (v) { kit.removeVehicle(v); v.dispose(); }
    g.player.car = g.car;
    if (this._pv) g.props.vehicles = this._pv;
    if (this.barrier) this.barrier.snap(false);
    if (this.little) { this.little.visible = true; if (this.littleBox) [this.littleBox.minY, this.littleBox.maxY] = this.littleY; }
    for (const b of this.boxes || []) { b.minY = -500; b.maxY = -499; } // the world has no removeCollider
    for (const b of this.bricks || []) g.scene.remove(b);
    for (const h of this.hops || []) g.scene.remove(h.b);
    if (!this.won) hideBuild(this.k, true); // what stood on this plot before
    if (this.hud) this.hud.card(null);
    g.ui.setPrompt('');
  }
}
