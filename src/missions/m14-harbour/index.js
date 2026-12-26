// Mission 14, Harbour Patrol (adventures/missions/14-harbour-patrol.md), the first level on the water.
// Officer {name} takes the police boat out from the Prison Island jetty: through five buoy gates (throttle, then wide
// turns), a ring thrown to a swimmer drifting away from the swimming pier, Bella's becalmed sailing boat towed home on
// a rope that snaps if you rush (Mission 5's hook), and Big Burt, who hopped into a speedboat on the way to Prison
// Island: bump him three times as he zooms round and round past Finn the friendly shark. Nothing fails: a missed ring is
// thrown again, a snapped rope is hooked again, and Burt just keeps going round.
import * as THREE from 'three';
import { SideQuest } from '../sq-kit/index.js';
import { mapIcon } from '../sq-kit/bits.js';
import { Beacon } from '../m2-taxi/hud.js';
import { Actor, dressOfficer } from '../m4-transport/cast.js';
import { ChainHook } from '../m5-escape/hook.js';
import { mulberry32, damp, angleLerp } from '../../util.js';
import { WATER_Y } from '../../world.js';
import { M, part, torus, box } from '../../models.js';
import { PoliceBoat } from './boat.js';
import { JETTY, GATES, PIER, DROP, LIFEGUARD, MOORING, LOOP, buildHarbour, Swimmer, SailBoat, Speedboat } from './harbour.js';

const CHIEF = { name: 'Chief Marlow', face: '👮', color: '#4f86ff', pitch: 0.8 };
const LOU = { name: 'Lifeguard Lou', face: '🛟', color: '#e8352c', pitch: 1.15 };
const SWIM = { name: 'Sunny the swimmer', face: '🏊', color: '#2c9be8', pitch: 1.3 };
const BELLA = { name: 'Bella', face: '⛵', color: '#ff7eb6', pitch: 1.45 };
const BURT = { name: 'Big Burt', face: '🧔', color: '#ff5fa2', pitch: 0.75 };
const GUS = { name: 'Guard Gus', face: '💂', color: '#5a6b7a', pitch: 0.9 };
const THROW = 9, SLOW = 4;        // the ring and the hook reach this far, from a boat going slower than this (m, m/s)
const ROPE = 9, SAFE = 7;         // the tow rope's length, and the speed it takes without straining (m, m/s)
const QUICK = 90;                 // Burt caught within this many seconds of the Chief's call: a star
const GATE_R = 4.8;               // how close to a gate's middle counts as through it (its buoys are 6 m out)
// where a retry from each checkpoint puts the boat (the start is the jetty, on foot)
const RESUME = { swimmer: { x: 352, z: -936, yaw: -Math.PI / 2 }, tow: { x: 316, z: -932, yaw: Math.PI }, burt: { x: 340, z: -922, yaw: Math.PI / 2 } };
const GUARD = { x: 449.5, z: -823 }; // Guard Gus waits on the jetty for Burt
const CORNER = { x: 436, z: -846 };   // off Prison Island's north-west corner, on the way from the bay to the jetty
const SAVED = new Map();          // the stars' badges so far, kept for a retry from a checkpoint
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const _v = new THREE.Vector3(), _w = new THREE.Vector3();

export default class HarbourPatrol extends SideQuest {
  static checkpoints = ['start', 'swimmer', 'tow', 'burt'];
  static seed = null; // tests set this (or the page uses ?seed=n); ?test plays the same harbour every time

  start(cp = 'start') {
    const g = this.game, p = g.player, kit = this.kit, q = new URLSearchParams(location.search);
    this.cp = cp;
    this.seed = HarbourPatrol.seed ?? (Number(q.get('seed')) || (q.has('test') ? 1414 : (Math.random() * 1e9) | 0));
    const rnd = mulberry32(this.seed);
    // the seeded parts, always drawn in this order: where the swimmer drifts, where Bella is becalmed, how Burt and Finn go round
    const sa = (rnd() * 2 - 1) * 0.8, sd = 12 + rnd() * 6, ba = (rnd() * 2 - 1) * 0.55, bd = 85 + rnd() * 30, byaw = rnd() * Math.PI * 2;
    this.burtA = rnd() * Math.PI * 2; this.burtDir = rnd() < 0.5 ? 1 : -1; this.finnA = rnd() * Math.PI * 2;
    this.badges = { buoys: true, tow: true, ...(SAVED.get(cp) || {}) };
    if (p.state === 'drive') p.exitCar(); p.car = g.car;
    p.setColors('#0a3463', '#0a3463'); dressOfficer(p.model); // the uniform
    // the boat, the pier, the buoys
    const boat = (this.boat = kit.addVehicle(new PoliceBoat(g, JETTY.boat)));
    boat.dock = JETTY.dock; boat.rects.push(PIER);
    this.harbour = buildHarbour(g.scene);
    this.lifeguard = new Actor(g, 'lifeguard', LIFEGUARD); this.lifeguard._ground = () => PIER.y; this.lifeguard.place(LIFEGUARD.x, LIFEGUARD.z, Math.PI);
    this.onJetty = (x, z) => (x < 452.2 ? 0.5 : Math.max(0, g.world.groundHeight(x, z))); // the jetty's planks, then the island
    this.guard = new Actor(g, 'guard'); this.guard._ground = this.onJetty; this.guard.place(GUARD.x, GUARD.z, -Math.PI / 2);
    this.swimmer = new Swimmer(g, DROP.x + Math.sin(sa) * sd, DROP.z - Math.cos(sa) * sd, Math.sin(sa), -Math.cos(sa));
    this.swimmer.drift = false;
    this.bella = new SailBoat(g, MOORING.x + Math.sin(ba) * bd, MOORING.z - Math.cos(ba) * bd, byaw, boat.rects);
    this.burt = null; this.bumps = 0; this.chaseT = 0; this.strain = 0; this.snaps = 0; this.warnT = 0; this.finnT = 0; this.finnSaid = false; this.sharkSaid = 0;
    this.beacon = new Beacon(g.scene, '#ffd21f', 6); this.own(this.beacon);
    // the ring (a life ring on a line, thrown from the side) and the tow rope (the stern hook): Mission 5's chain hook
    const ringHome = part(boat.model.body, torus(0.34, 0.1, 8, 16), M(0xff8a1f), 1.16, 0.62, -0.9); ringHome.rotation.y = Math.PI / 2;
    const coil = part(boat.model.body, torus(0.26, 0.08, 6, 14), M(0xe8d2a0), 0, 0.8, -2.0); coil.rotation.x = Math.PI / 2;
    const rig = (at, hook) => ({ pos: boat.pos, get yaw() { return boat.yaw; }, model: { parts: { hook } }, hookPoint: (out) => boat.point(at[0], at[1], at[2], out) });
    this.ring = this.own(new ChainHook(g, rig([0.9, 1.1, -0.4], ringHome)));
    this.ring.hook.clear(); const lr = part(this.ring.hook, torus(0.4, 0.12, 8, 16), M(0xff8a1f)); lr.rotation.x = Math.PI / 2;
    for (let k = 0; k < 4; k++) part(lr, box(0.16, 0.26, 0.1), M(0xffffff), Math.cos(k * Math.PI / 2) * 0.4, Math.sin(k * Math.PI / 2) * 0.4, 0).rotation.z = k * Math.PI / 2;
    this.tow = this.own(new ChainHook(g, rig([0, 0.8, -2.6], coil)));
    for (const c of [this.ring, this.tow]) c.links.material = new THREE.MeshStandardMaterial({ color: 0xe8d2a0, roughness: 0.9 }); // rope, not chain
    this.ringWas = 'home';
    this.own({ update: (dt) => this._floaters(dt) }); // they keep bobbing behind the results card too
    // the camera: out on the water the "ground" its ray stops at is the sea, not the street level
    const w = g.world, ray = w.rayDist;
    w.rayDist = (ox, oy, oz, dx, dy, dz, maxD) => {
      if (!this.afloat) return ray.call(w, ox, oy, oz, dx, dy, dz, maxD);
      for (let s = 0.8; s <= maxD; s += 0.8) { if (w.pointInside(ox + dx * s, oy + dy * s, oz + dz * s)) return s - 0.8; if (oy + dy * s < WATER_Y + 0.5) return s - 0.4; }
      return maxD;
    };
    this.mapDraw((ctx, ui) => {
      const s = this.stage;
      if (s === 'buoys') { const q2 = GATES[this.gate]; if (q2) mapIcon(ctx, ui, q2.x, q2.z, '🛟', '#ffd21f', 6); }
      if (s === 'swimmer' || s === 'reel') mapIcon(ctx, ui, this.swimmer.pos.x, this.swimmer.pos.z, '🏊', '#ffffff', 6);
      if (s === 'drop') mapIcon(ctx, ui, DROP.x, DROP.z, '🏖️', '#ffd21f', 6);
      if (s === 'bella') mapIcon(ctx, ui, this.bella.pos.x, this.bella.pos.z, '⛵', '#ffffff', 6);
      if (s === 'tow') mapIcon(ctx, ui, MOORING.x, MOORING.z, '🏠', '#ffd21f', 6);
      if (this.burt && (s === 'burt' || s === 'caught')) mapIcon(ctx, ui, this.burt.pos.x, this.burt.pos.z, '🧔', '#ff8a1f', 7);
      if (s === 'home') mapIcon(ctx, ui, JETTY.boat.x, JETTY.boat.z, '🏝️', '#ffd21f', 6);
    });
    this.taught = new Set(['W']);
    if (cp === 'start') {
      this.gate = 0;
      p.teleport(_v.set(JETTY.hero.x, 0.6, JETTY.hero.z)); p.yaw = -Math.PI / 2; g.cam.yaw = p.yaw + Math.PI; g.cam.first = true;
      g.ui.showBanner('HARBOUR PATROL', 'Hop in the police boat!', 3.2, '#0055bf');
      this.say(CHIEF, 'Officer {name}, welcome to Harbour Patrol! Hop in the police boat.');
      this.go('board');
    } else {
      this.gate = GATES.length; this.taught = new Set(['W', 'AD', 'S', ...(cp === 'swimmer' ? [] : ['F'])]);
      const at = RESUME[cp]; boat.place(at.x, at.z, at.yaw); kit.enter(boat); g.cam.first = true;
      if (cp === 'swimmer') this._swimmerCall();
      else if (cp === 'tow') { this.swimmer.dispose(); this.swimmer = null; this._bellaCall(); }
      else { this.swimmer.dispose(); this.swimmer = null; this._moorBella(); this._burtCall(); }
    }
  }

  say(who, text, secs) { super.say(who, text.replace(/\{name\}/g, this.game.save.name || 'Hero'), secs); } // the speech box shows the name too
  get afloat() { const p = this.game.player; return !!this.boat && p.state === 'drive' && p.car === this.boat; }

  // the key bar grows as each control is taught
  _keys() {
    const t = this.taught, k = ['<b>W</b> go'];
    if (t.has('AD')) k.push('<b>A/D</b> steer');
    if (t.has('S')) k.push('<b>S</b> slow down');
    if (t.has('F') && (this.stage === 'swimmer' || this.stage === 'bella')) k.push(`<b>F</b> ${this.stage === 'bella' ? 'hook the rope' : 'throw the ring'}`);
    if (this.boat.atDock) k.push('<b>C</b> hop out');
    this.boat.keys = [...k, '<b>H</b> leave', '<b>P</b> pause'].join(' · ');
  }
  _teach(key, who, line) { if (this.taught.has(key)) return; this.taught.add(key); this.say(who, line); }

  update(dt) {
    const b = this.boat;
    this._keys();
    for (const e of b.events) this._bumped(e);
    if (this.stage === 'home' && !this.afloat && b.atDock) this._handover(); // hopped out at the jetty with Burt in tow
    if (!this.afloat && !['board', 'handover', 'done'].includes(this.stage)) { this.objective('🚤 Get back in the police boat (C)'); this.waypoint(b.pos, '🚤 Police boat', '#0055bf'); return; }
    switch (this.stage) {
      case 'board':
        this.objective('🚤 Hop in the police boat (C)');
        this.waypoint(b.pos, '🚤 Police boat', '#0055bf');
        if (this.afloat) { this.say(CHIEF, 'Hold W to go! Drive through the buoys.'); this._gate(); this.go('buoys'); }
        break;
      case 'buoys': this._buoys(); break;
      case 'swimmer': this._swimmer(); break;
      case 'reel': this._reel(dt); break;
      case 'drop': this._drop(); break;
      case 'thanks': if (this.st > 3) this._bellaCall(); break;
      case 'bella': this._bella(); break;
      case 'tow': this._tow(dt); break;
      case 'moor': this._glide(dt); if (this.st > 2.2) this._burtCall(); break;
      case 'burt': this._burt(dt); break;
      case 'caught': this._caught(); break;
      case 'home': this._home(dt); break;
      case 'handover': if (this.st > 3.5) this._win(); break;
    }
    if (this.promptText) this.prompt(this.promptText); // main.js clears it every frame while driving
    this.promptText = '';
  }

  // everything that floats: the buoys, the swimmer, Bella, Burt and Finn, and what the boat can bump into
  _floaters(dt) {
    const g = this.game, b = this.boat, sh = g.props.prisonIsland.shark, obs = [];
    this.harbour.update(dt, this.stage === 'buoys' || this.stage === 'board' ? this.gate : GATES.length);
    for (const q of this.harbour.gates) for (const bu of q.buoys) obs.push({ x: bu.x, z: bu.z, r: 0.75, what: 'buoy', buoy: bu });
    for (const m of g.props.prisonIsland.boats) obs.push({ x: m.position.x, z: m.position.z, r: 2.4, what: 'boat' });
    this.lifeguard.update(dt); this.guard.update(dt);
    if (this.swimmer) { this.swimmer.update(dt); if (this.swimmer.afloat && this.stage !== 'reel') obs.push({ x: this.swimmer.pos.x, z: this.swimmer.pos.z, r: 1.4, what: 'swimmer' }); }
    if (this.bella) { this.bella.update(dt); for (const c of this.bella.circles([{}, {}])) obs.push({ ...c, r: 1.5, what: 'bella' }); }
    if (this.burt) { this.burt.update(dt); for (const c of this.burt.circles([{}, {}])) obs.push({ ...c, r: 1.5, what: 'burt', own: true }); }
    // Finn: the island's own shark swims round inside Burt's circuit (out of the buoy course); bumped, he dives for a moment
    this.finnA -= dt * 0.35;
    sh.position.set(LOOP.x + Math.cos(this.finnA) * 13, WATER_Y - 0.35 + Math.sin(this.t * 2) * 0.1, LOOP.z + Math.sin(this.finnA) * 13); sh.rotation.y = -this.finnA + Math.PI;
    if ((this.finnT -= dt) > 0) sh.position.y -= 2.2 * Math.min(1, this.finnT * 2);
    else obs.push({ x: sh.position.x, z: sh.position.z, r: 1.8, what: 'shark' });
    b.obstacles = obs;
  }

  _bumped(e) {
    const g = this.game, b = this.boat;
    if (e.impact > 3 && this.stage === 'buoys') this.badges.buoys = false;
    if (e.what === 'buoy') e.ob.buoy.tilt = Math.min(0.6, e.impact * 0.08);
    else if (e.what === 'shark' && e.impact > 1.5) {
      this.finnT = 1.6; g.fx.splash(_v.set(e.ob.x, WATER_Y + 0.2, e.ob.z), 40); g.audio.splash();
      if (this.t - this.sharkSaid > 6) { this.sharkSaid = this.t; this.say(CHIEF, 'Oops! Sorry, Finn! Steer round his fin.'); }
    } else if (e.what === 'swimmer' && e.impact > 2 && this.t - (this.careT || -9) > 5) { this.careT = this.t; this.say(SWIM, 'Whoa! Slow down near me, please!'); }
    else if (e.what === 'burt' && this.stage === 'burt' && Math.abs(b.speed) > 3 && e.impact > 2.5 && this.t - (this.bumpT || -9) > 1.2) this._burtBump();
  }

  // ---------------------------------------------------------------- 1. out through the buoys
  _gate() { const q = GATES[this.gate]; if (q) this.waypoint({ x: q.x, y: WATER_Y, z: q.z }, `🛟 Buoy ${this.gate + 1} of ${GATES.length}`, '#ffd21f'); }
  _buoys() {
    const g = this.game, b = this.boat, q = GATES[this.gate];
    this.objective(`🛟 Drive between the buoys (${this.gate}/${GATES.length})`);
    this.hud.meter('buoys', { icon: '🛟', text: `${this.gate}/${GATES.length} buoys` });
    if (Math.hypot(b.pos.x - q.x, b.pos.z - q.z) > GATE_R) return;
    g.audio.coin(3 + this.gate); g.fx.pop('DING!', _v.set(q.x, WATER_Y + 4, q.z), '#ffd21f', 3); g.fx.sparkle(_v.set(q.x, WATER_Y + 1, q.z), 0xffd21f, 16);
    this.gate++;
    if (this.gate === 1) this._teach('AD', CHIEF, 'Now steer with A and D. Boats turn wide, so start turning early!');
    if (this.gate === 3) this._teach('S', CHIEF, 'Great steering! Let go of W to slow down. S slows you down even more.');
    if (this.gate < GATES.length) { this._gate(); return; }
    this.hud.meter('buoys', null);
    SAVED.set('swimmer', { ...this.badges }); this.cp = 'swimmer';
    this._swimmerCall();
  }

  // ---------------------------------------------------------------- 2. the swimmer on the lilo
  _swimmerCall() {
    this.swimmer.drift = true; this.lifeguard.act('point', 3);
    this.say(LOU, 'Help! A swimmer is drifting away on a lilo! Pull up beside her, nice and slowly.');
    this.go('swimmer');
  }
  _swimmer() {
    const b = this.boat, s = this.swimmer, d = Math.hypot(b.pos.x - s.pos.x, b.pos.z - s.pos.z), slow = Math.abs(b.speed) < SLOW, close = d < THROW;
    if (Math.hypot(s.pos.x - DROP.x, s.pos.z - DROP.z) > 45) s.drift = false; // no further than this
    this.waypoint(s.pos, '🏊 Swimmer', '#2c9be8');
    if (this.ring.attached) { this.say(SWIM, 'Got it! Thank you!'); this.go('reel'); return; }
    // a throw that fell short: a splash, and try again
    if (this.ringWas === 'miss' && this.ring.state === 'back') { this.game.fx.splash(_v.copy(this.ring.pos).setY(WATER_Y + 0.2), 20); this.game.audio.splash(); this.say(CHIEF, 'Missed! Get a bit closer, go slowly, and throw again.'); }
    this.ringWas = this.ring.state;
    if (d < 20) this._teach('F', CHIEF, 'Stop right beside the swimmer, then press F to throw the ring!');
    this.objective(d > 20 ? '🏊 Go to the swimmer on the lilo' : !slow ? '🐢 Slow down beside the swimmer' : !close ? '🐢 A little closer, slowly…' : '🛟 Press F to throw the ring!');
    if (close && slow && !this.ring.busy) this.promptText = '🛟 Press <b>F</b> to throw the ring!';
    if (!this.input.actionPressed || this.ring.busy || d > 20) return;
    if (close && slow) this.ring.throw((out) => out.set(s.pos.x, WATER_Y + 0.35, s.pos.z));
    else { // too far or too fast: it lands short, towards her
      this.ring.throw(null); const k = Math.max(1, Math.min(d - 3, 7)) / d;
      this.ring.miss.set(b.pos.x + (s.pos.x - b.pos.x) * k, WATER_Y + 0.15, b.pos.z + (s.pos.z - b.pos.z) * k);
    }
  }
  _reel(dt) {
    const b = this.boat, s = this.swimmer, side = b.point(1.8, 0, -0.6, _v);
    this.objective('🛟 Pulling the swimmer in…'); s.drift = false;
    if (s.pull(side.x, side.z, dt) > 0.6 && this.st < 4) return;
    s.board(b); this.ring.reset();
    this.say(SWIM, 'Phew! Can you take me back to the pier, please?');
    this.beacon.set(DROP.x, DROP.z); this.beacon.group.position.y = WATER_Y;
    this.waypoint({ x: DROP.x, y: WATER_Y, z: DROP.z }, '🏖️ Swimming pier', '#ffd21f');
    this.go('drop');
  }
  _drop() {
    const b = this.boat, d = Math.hypot(b.pos.x - DROP.x, b.pos.z - DROP.z);
    this.objective(d > 8 ? '🏖️ Take the swimmer back to the pier' : '🐢 Stop by the end of the pier');
    if (d > 7 || Math.abs(b.speed) > 3) return;
    const s = this.swimmer; s.land(DROP.x - 0.5, PIER.y, PIER.z0 + 1.6); s.actor.walkTo({ x: LIFEGUARD.x + 1.2, z: LIFEGUARD.z + 0.6 }, 2); s.actor.act('wave', 3);
    this.lifeguard.act('cheer', 2.5); this.beacon.hide();
    this.say(SWIM, 'Thank you, Officer {name}! You are a real lifesaver!'); this.kit.give(3); this.game.audio.cheer();
    SAVED.set('tow', { ...this.badges }); this.cp = 'tow';
    this.waypoint(null); this.go('thanks');
  }

  // ---------------------------------------------------------------- 3. Bella's sailing boat, towed home
  _bellaCall() {
    this.say(BELLA, 'Yoo-hoo! My sailing boat has lost its wind! Can you tow me home?');
    this.go('bella');
  }
  _bella() {
    const b = this.boat, bow = this.bella.bow(_w), d = Math.hypot(b.pos.x - bow.x, b.pos.z - bow.z), slow = Math.abs(b.speed) < SLOW, close = d < THROW;
    this.waypoint(this.bella.pos, '⛵ Bella', '#ff7eb6');
    if (this.tow.attached) {
      this.say(CHIEF, 'Hooked! Now tow her home slowly. Too fast, and the rope will snap!');
      this.beacon.set(MOORING.x, MOORING.z); this.beacon.group.position.y = WATER_Y;
      this.waypoint({ x: MOORING.x, y: WATER_Y, z: MOORING.z }, "🏠 Bella's mooring", '#ffd21f');
      this.strain = 0; this.go('tow'); return;
    }
    if (d < 25) this._teach('hook', CHIEF, 'Stop by the front of her boat, and press F to hook the rope on.');
    this.objective(this.tow.busy ? '🪝 Hooking on…' : d > 25 ? "⛵ Go to Bella's sailing boat" : !slow ? "🐢 Slow down by Bella's boat" : !close ? '🐢 Closer to the front of her boat…' : '🪝 Press F to hook the rope on!');
    if (this.tow.busy) return;
    if (close && slow) this.promptText = '🪝 Press <b>F</b> to hook the rope on!';
    if (this.input.actionPressed && close && slow) this.tow.throw((out) => this.bella.bow(out));
    else if (this.input.actionPressed && d < 25) this.toast(!slow ? 'Slow down first!' : 'A bit closer!', '#ff7eb6');
  }
  _tow(dt) {
    const g = this.game, b = this.boat, end = b.point(0, 0.8, -2.6, _v);
    b.load = 1;
    const tight = this.bella.tow(end.x, end.z, ROPE, dt), fast = Math.abs(b.speed) - SAFE;
    this.strain = tight && fast > 0 ? this.strain + fast * 0.3 * dt : Math.max(0, this.strain - 0.5 * dt);
    this.hud.meter('rope', { icon: '🪢', label: 'Rope', value: 1 - this.strain, color: this.strain < 0.4 ? '#35b85a' : this.strain < 0.7 ? '#ffc91f' : '#e8352c' });
    this.objective(this.strain > 0.4 ? '🐢 Too fast! Let go of W!' : '⛵ Tow Bella home, slowly!');
    if (this.strain > 0.4 && (this.warnT -= dt) <= 0) { this.warnT = 4; this.say(BELLA, 'Not so fast! The rope!'); }
    if (this.strain >= 1) { // SNAP: no harm done, hook it on again
      this.tow.release(true); b.load = 0; this.strain = 0; this.snaps++; this.badges.tow = false; this.hud.meter('rope', null);
      g.fx.pop('SNAP!', _w.set(end.x, end.y + 2.5, end.z), '#ff7a5a', 3); this.beacon.hide();
      this.say(BELLA, 'Oh! The rope snapped!'); this.say(CHIEF, 'No problem. Go back to Bella and press F to hook her again.');
      this.go('bella'); return;
    }
    if (Math.hypot(this.bella.pos.x - MOORING.x, this.bella.pos.z - MOORING.z) < 10) {
      this.tow.release(); b.load = 0; this.hud.meter('rope', null); this.beacon.hide();
      this.bella.v.x = this.bella.v.z = 0; this.bella.wind = 1; this.bella.actor.act('cheer', 3);
      g.audio.whoosh(); g.fx.confetti(_w.set(MOORING.x, WATER_Y + 3, MOORING.z), 60);
      this.say(BELLA, 'Home sweet home! And look, the wind is back! Thank you, Officer!'); this.kit.give(3);
      SAVED.set('burt', { ...this.badges }); this.cp = 'burt';
      this.go('moor');
    }
  }
  // Bella glides in to tie up beside her mooring, sail full of wind
  _glide(dt) { const s = this.bella; s.pos.x = damp(s.pos.x, MOORING.x + 3.5, 1.5, dt); s.pos.z = damp(s.pos.z, MOORING.z, 1.5, dt); s.yaw = angleLerp(s.yaw, 0, 1 - Math.exp(-1.5 * dt)); }
  _moorBella() { const s = this.bella; s.pos.set(MOORING.x + 3.5, WATER_Y, MOORING.z); s.yaw = 0; s.wind = 1; }

  // ---------------------------------------------------------------- 4. Big Burt round and round, and Finn the shark
  _burtCall() {
    const g = this.game;
    this.burt = new Speedboat(g, this.burtA, this.burtDir, this.boat.rects); this.boat.lights = true;
    this.say(CHIEF, 'Officer {name}! On his way to Prison Island, Big Burt hopped into a speedboat! Bump his boat three times!');
    this.chaseT = 0; this.bumps = 0; this.go('burt');
  }
  _burt(dt) {
    const b = this.boat, u = this.burt, d = Math.hypot(b.pos.x - u.pos.x, b.pos.z - u.pos.z);
    this.chaseT += dt;
    this.waypoint(u.pos, '🧔 Big Burt', '#ff8a1f');
    this.hud.meter('bumps', { icon: '💥', text: `${this.bumps}/3 bumps` });
    this.objective(`🚤 Bump Big Burt's speedboat! (${this.bumps}/3)`);
    if (!this.finnSaid && Math.hypot(b.pos.x - LOOP.x, b.pos.z - LOOP.z) < LOOP.r + 30) { this.finnSaid = true; this.say(CHIEF, 'That is Finn, the friendly shark. Steer round his fin!'); }
    if (d < 30 && (this.laughT = (this.laughT || 0) - dt) <= 0) { this.laughT = 9; u.actor.bubble('Wheee! 😜', 2); this.say(BURT, ['Wheee! Nobody catches Big Burt!', 'Just one more lap!', 'Brrrm brrrm!'][Math.floor(this.t / 9) % 3]); }
  }
  _burtBump() {
    const g = this.game, u = this.burt;
    this.bumpT = this.t; this.bumps++; u.bump();
    g.audio.wham(); g.fx.shake = Math.max(g.fx.shake, 0.3); g.fx.splash(_v.set(u.pos.x, WATER_Y + 0.3, u.pos.z), 30);
    g.fx.pop(`BUMP ${this.bumps}!`, _v.set(u.pos.x, WATER_Y + 5, u.pos.z), '#ffd21f', 3.4);
    this.hud.meter('bumps', { icon: '💥', text: `${this.bumps}/3 bumps` });
    if (this.bumps < 3) { this.say(BURT, this.bumps === 1 ? 'Hey! Mind my paint!' : 'Oof! My hat nearly fell off!'); return; }
    // three: his engine coughs and stops, hands up
    u.stopped = true; u.actor.act('handsUp'); g.fx.burst(_v.set(u.pos.x, WATER_Y + 1.5, u.pos.z), 20, { colors: [0x8a8f99, 0x5a5f66], speed: 2, up: 3, grav: -2, life: 1.4, size: 0.9, grow: 2 });
    g.fx.pop('GOTCHA!', _v.set(u.pos.x, WATER_Y + 6.5, u.pos.z), '#ffd21f', 4); g.audio.coin(6);
    this.say(BURT, 'All right, all right, I give up! I only wanted one more boat ride!');
    this.hud.meter('bumps', null); this.waypoint(null); this.go('caught');
  }
  // caught: cuffs on, then the rope goes on his bow (no button: that was step 3) and you tow him to the jetty
  _caught() {
    const b = this.boat, u = this.burt, bow = u.bow(_w), d = Math.hypot(b.pos.x - bow.x, b.pos.z - bow.z);
    if (this.st > 1.5 && !u.actor.cuffed) { u.actor.cuff(true); u.actor.act('sulk'); this.say(CHIEF, 'Got him! Now tow Burt back to the jetty.'); }
    if (!u.actor.cuffed) { this.objective('🚔 Got him!'); return; }
    if (this.tow.attached) {
      this.beacon.set(JETTY.boat.x, JETTY.boat.z); this.beacon.group.position.y = WATER_Y;
      this.go('home'); return;
    }
    this.objective("🚤 Pull up next to Burt's boat");
    this.waypoint(u.pos, '🧔 Big Burt', '#ff8a1f');
    if (d < THROW + 3 && !this.tow.busy) this.tow.throw((out) => this.burt.bow(out));
  }
  _home(dt) {
    const b = this.boat, end = b.point(0, 0.8, -2.6, _v);
    b.load = 1; this.burt.tow(end.x, end.z, ROPE, dt);
    // out in the bay the pointer goes round the island's corner first, then into the jetty
    const bay = b.pos.x > CORNER.x - 6 && b.pos.z < CORNER.z + 4, to = bay ? CORNER : JETTY.boat;
    this.waypoint({ x: to.x, y: WATER_Y, z: to.z }, '🏝️ The jetty', '#ffd21f');
    if (!b.atDock || Math.abs(b.speed) > 3) { this.objective('🚔 Tow Burt back to the jetty'); return; }
    this.objective('🚪 Press C to hop out onto the jetty!'); this.promptText = '🚪 Press <b>C</b> to hop out!';
    this._teach('C', CHIEF, 'You made it! Press C to hop out onto the jetty.');
  }
  // Burt hops onto the jetty in front of the hero, and Guard Gus walks him back to the prison
  _handover() {
    const g = this.game, p = g.player, u = this.burt, a = u.actor;
    this.tow.reset(); this.boat.load = 0; this.beacon.hide(); this.waypoint(null); this.objective('🚔 Well done!');
    p.yaw = Math.PI; g.cam.yaw = 0; g.cam.pitch = 0.25; // looking up the jetty, at Burt and Gus
    a.detach(); a._ground = this.onJetty; a.place(448.8, -817, Math.PI); a.cuff(true); a.act('sulk');
    g.fx.sparkle(_v.set(a.pos.x, a.pos.y + 1, a.pos.z), 0xffd21f, 16); g.audio.boing();
    this.guard.walkTo([{ x: 449.5, z: -819 }, { x: 456, z: -818 }, { x: 466, z: -814 }], 1.6); a.follow(this.guard, 1.6);
    this.say(GUS, 'Thank you, Officer! Come on, Burt, back to your cell.');
    this.say(BURT, 'Can I have another boat ride tomorrow?');
    this.go('handover');
  }

  _win() {
    const kit = this.kit, quick = this.chaseT < QUICK, have = [this.badges.buoys, this.badges.tow, quick], n = have.filter(Boolean).length;
    this.go('done'); this.boat.lights = false;
    const stars = 1 + Math.min(2, n), first = kit.sticker('harbourHero');
    kit.celebrate('HARBOUR HERO!', `Everyone safe, Burt caught${first ? ' · Sticker: Harbour Hero 🚤' : ''}`, '#0055bf', this.boat.pos);
    this.say(CHIEF, 'Super sailing, Officer {name}! The harbour is safe again.');
    SAVED.clear();
    const how = [`🛟 ${have[0] ? '✅' : '❌'}`, `⛵ ${have[1] ? '✅' : '❌'}`, `🚤 ${clock(this.chaseT)} ${have[2] ? '✅' : '❌'}`].join(' · ');
    const next = !have[0] ? 'drive through the buoys without a bump' : !have[1] ? 'tow Bella home without snapping the rope' : `catch Burt in under ${clock(QUICK)}`;
    this.win({ stars, coins: 20, note: `${how}${stars < 3 ? ` · Next ⭐: ${next}` : ''}` });
  }

  end() {
    const g = this.game, p = g.player, afloat = this.afloat;
    delete g.world.rayDist; // back to the World's own (start() set ours on the instance)
    for (const o of [this.swimmer, this.bella, this.burt, this.lifeguard, this.guard]) if (o) o.dispose();
    this.swimmer = this.bella = this.burt = null;
    if (this.harbour) g.scene.remove(this.harbour.group);
    if (this.boat) { this.kit.removeVehicle(this.boat); this.boat.dispose(); }
    g.ui.setPrompt('');
    p.car = g.car; p.setColors(g.save.shirt, g.save.pants); // out of the uniform
    // back on dry land: the jetty the boat left from (unless the hero already stands there)
    if (afloat || p.pos.y < WATER_Y + 1) { p.teleport(_v.set(JETTY.hero.x, 0.6, JETTY.hero.z)); p.yaw = -Math.PI / 2; g.cam.yaw = p.yaw + Math.PI; g.cam.first = true; }
  }
}
