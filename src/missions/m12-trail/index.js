// Mission 12, The Brick Trail (adventures/missions/12-brick-trail.md).
// Detective {name}'s first case, and the first level played on foot. Rusty got away from the police van on the way to Brick Rock:
// drive the police car to the van door left on avenue 6 and find three glowing clues round it, ask three people what
// they saw (they answer with pictures in speech bubbles), follow a trail of orange bricks to the Old Garage and count
// them, then the raid: Rusty and Raven give up and go back to Brick Rock, next to Burt and Flo. Every find adds a picture
// to the clue board, so nothing has to be read. No clock and no way to fail: on foot the glowing spots show where to go, and after a
// while the screen arrow comes too. Stars: for never needing that arrow, and for the brick count right first time.
import * as THREE from 'three';
import { SideQuest } from '../sq-kit/index.js';
import { Figure, emojiSprite, mat } from '../sq-kit/bits.js';
import { Beacon } from '../m2-taxi/hud.js';
import { Actor } from '../m4-transport/cast.js';
import { SirenSound, makeWay } from '../m4-transport/rules.js';
import { PatrolCar } from '../m6-jailbreak/patrol-car.js';
import '../m6-jailbreak/looks.js'; // Big Burt's and Sticky Flo's looks
import { flashPoliceLights } from '../../vehicles/models/police-car.js';
import { STATION } from '../../city/landmarks/police-station.js';
import { count } from '../../quiz/questions.js';
import { M, part, box, cyl, torus } from '../../models.js';
import { mulberry32, clamp, lerp, smooth } from '../../util.js';
import { CLUES, PARK, WITNESSES, TRAIL, AT_DOOR, GANG, PILE, BACKUP, CELLS, YARD, picURL, buildDoor, buildClue, picBubble, brickMesh, backupCar, parkedBike, buildCells } from './props.js';

const HINT = 20;    // seconds on foot without a find before the screen arrow shows the way (that is a hint)
const ARRIVE = 30;  // metres from an area's parking spot that count as there
const NUM = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'];
const CHIEF = { name: 'Chief Marlow', face: '👮', color: '#4f86ff', pitch: 0.8 };
const RADIO = { ...CHIEF, face: '📻' };
const ME = { name: 'Detective {name}', face: '🕵️', color: '#c9862b', pitch: 1.1 };
const FRANK = { name: 'Frank', face: '🌭', color: '#ffd21f', pitch: 0.85 };
const MILO = { name: 'Milo', face: '🧒', color: '#ff7eb6', pitch: 1.55 };
const COOK = { name: 'Cook', face: '🧑‍🍳', color: '#2bb5b0', pitch: 1.15 };
const RUSTY = { name: 'Rusty', face: '🦹‍♀️', color: '#ff8a1f', pitch: 1.2 };
const RAVEN = { name: 'Raven', face: '🏍️', color: '#b0243a', pitch: 1.05 };
const BURT = { name: 'Big Burt', face: '🧔', color: '#ff5fa2', pitch: 0.75 };
const FLO = { name: 'Sticky Flo', face: '👩‍🦰', color: '#35b85a', pitch: 1.35 };
// the four places of the case, in order: the pointer while driving, the Chief on arrival, what to do there on foot
const AREAS = [
  { icon: '🚪', name: 'the van door', look: '🔍 Find the 3 glowing clues', arrive: 'There is the van door! Hop out with C, and look for three glowing clues.' },
  { icon: '🌭', name: "Frank's Hot Dog Hut", look: '❓ Ask Frank, and the kid at the car wash', arrive: 'Hop out and ask Frank, and the kid at the car wash. Did they see anything?' },
  { icon: '🚀', name: 'the Rocket Diner', look: '❓ Ask the cook', arrive: 'Hop out and ask the cook!' },
  { icon: '🧱', name: 'the brick trail', look: '🧱 Follow the orange bricks, and count them!', arrive: 'Look! Orange bricks on the pavement! Hop out and follow them. Count them as you go!' },
];
const SAID = [
  [FRANK, 'I saw a red motorbike! It went vroom, right past my hut!'],
  [MILO, 'There were two people on it! One was all orange, like a carrot!'],
  [COOK, 'They zoomed off that way. South! Down to the bottom of the town!'],
];
const CSS = `#sqhud .m12b { display: flex; gap: 8px; justify-content: center; margin: 6px 0; }
#sqhud .m12s { width: 64px; height: 64px; box-sizing: border-box; border-radius: 14px; border: 3px dashed #c9c3d9; color: #c9c3d9; font-size: 34px; line-height: 58px; }
#sqhud .m12s.on { border: 3px solid #1d1530; background: #fff8dc; color: #1d1530; font-size: 40px; }
#sqhud .m12s img { width: 52px; height: 52px; margin-top: 3px; }
#sqhud .m12s.new { animation: m12pop 0.5s cubic-bezier(0.2, 1.6, 0.4, 1); }
@keyframes m12pop { 0% { transform: scale(0.3); } 100% { transform: scale(1); } }`;
const SAVED = new Map(); // hints and the maths so far, for a retry from a checkpoint
const _v = new THREE.Vector3(), _w = new THREE.Vector3();

export default class BrickTrail extends SideQuest {
  static checkpoints = ['start', 'clues', 'witnesses', 'trail', 'raid'];
  static seed = null; // tests set this (or the page uses ?seed=n); ?test plays the same case every time

  start(cp = 'start') {
    const g = this.game, p = g.player, S = g.scene, kit = this.kit, q = new URLSearchParams(location.search);
    if (!document.getElementById('m12css')) { const st = document.createElement('style'); st.id = 'm12css'; st.textContent = CSS; document.head.appendChild(st); }
    // the seeded parts: which spot each clue lies on, and how many bricks the trail has (5–8) and where
    this.seed = this.constructor.seed ?? (Number(q.get('seed')) || (q.has('test') ? 1212 : (Math.random() * 1e9) | 0));
    const rnd = mulberry32(this.seed), n = 5 + Math.floor(rnd() * 4), mid = TRAIL.slice(1, -1);
    this.spots = CLUES.map((c) => c.spots[Math.floor(rnd() * c.spots.length)]);
    while (mid.length > n - 2) mid.splice(Math.floor(rnd() * mid.length), 1);
    this.trail = [TRAIL[0], ...mid, TRAIL[TRAIL.length - 1]].map((t) => ({ x: t.x + (rnd() - 0.5) * 3, z: t.z + (rnd() - 0.5) * 1.6, yaw: rnd() * 3 }));
    if (p.state === 'drive') p.exitCar(); p.car = g.car;
    this.car = kit.addVehicle(new PatrolCar(g)); this.car.label = 'police car'; this.car.mapIcon = '🚓';
    this.siren = new SirenSound(g.audio); this.actors = new Map(); // who is talking, by speaker name
    this.chief = this.own(new Actor(g, 'chief')); this.chief.place(STATION.chief.x, STATION.chief.z, STATION.chief.yaw); this.actors.set(CHIEF.name, this.chief);
    this.own(buildDoor(S));
    this.beacon = this.own(new Beacon(S, '#ffd21f', 5));
    this.camPos = new THREE.Vector3(); this.camLook = new THREE.Vector3(); this.shot = null;
    this.own({ update: (dt) => this._shot(dt) }); // a cut-scene camera, still there under the results card
    this.queue = []; this.sayT = 0; this.targets = []; this.got = []; this.wpKey = ''; this.gang = [];
    const was = SAVED.get(cp) || {}; this.hints = was.hints || 0; this.firstTry = was.firstTry ?? true;
    p.setColors('#c9a86a', '#3a3f55'); dressDetective(p.model);
    this.cp = cp;
    if (cp === 'start') {
      this.car.place(STATION.car.x, STATION.car.z, STATION.car.yaw);
      p.teleport(_v.set(STATION.chief.x + 2.6, 0.5, STATION.chief.z)); p.yaw = -Math.PI / 2; g.cam.yaw = p.yaw + Math.PI; g.cam.first = true;
      g.ui.showBanner('THE BRICK TRAIL', 'Detective time!', 3.2, this.meta.color);
      this.say(CHIEF, 'Detective {name}! Rusty got away from the police van on the way to Brick Rock!');
      this.say(CHIEF, 'Someone pulled the van door right off. Drive to the door, and look for clues!');
      this.say(CHIEF, 'Hop in the police car. Press C!');
      this.go('brief');
    } else if (cp === 'clues') {
      this._park(0, false); this.k = 0; this._arrive();
    } else {
      this.got = cp === 'witnesses' ? [0, 1, 2] : [0, 1, 2, 3, 4, 5]; this._board();
      if (cp === 'witnesses') { this._park(0, true); this._driveTo(1); }
      else if (cp === 'trail') { this._park(2, true); this._driveTo(3); }
      else { this._park(3, false); this._raid(); }
    }
  }

  get inCar() { const p = this.game.player; return p.state === 'drive' && p.car === this.car; }
  get quiet() { return !this.queue.length && this.sayT <= 0; }

  // the police car at an area's parking spot, the hero in it or standing beside it
  _park(k, inside) {
    const g = this.game, P = PARK[k];
    this.car.place(P.x, P.z, P.yaw);
    if (inside) this.kit.enter(this.car);
    else { const p = g.player; p.teleport(this.car.exitSpot(_v)); p.yaw = P.yaw; g.cam.yaw = P.yaw + Math.PI; g.cam.first = true; }
  }

  // ---------------------------------------------------------------- talking: one line after another
  say(who, text, now = false) {
    const name = this.game.save.name || 'friend';
    if (who.name.includes('{name}')) who = { ...who, name: who.name.replace('{name}', name) };
    text = text.replace(/\{name\}/g, name);
    if (now) { this.queue.length = 0; this._speak(who, text, true); }
    else if (this.sayT > 0 || this.queue.length) this.queue.push([who, text]);
    else this._speak(who, text);
  }
  _speak(who, text, now = false) {
    const secs = 1.4 + text.length * 0.062, a = this.actors.get(who.name);
    this.sayT = secs; this.hud.say(who, text, secs + 0.6);
    if (a && a.visible) a.talk(secs * 0.85);
    this.game.audio.speak(text, who.pitch || 1, 1, now);
  }
  // the screen arrow, only set again when it changes
  point(pos, label) {
    const key = pos ? `${pos.x},${pos.z},${label}` : '';
    if (key !== this.wpKey) { this.wpKey = key; this.waypoint(pos, label, this.meta.color); }
  }

  // ---------------------------------------------------------------- every frame
  update(dt) {
    const g = this.game, car = this.car, input = this.input;
    if ((this.sayT -= dt) <= 0 && this.queue.length) this._speak(...this.queue.shift());
    // the siren (R) clears the traffic; it goes quiet when the hero gets out
    if (input.pressed.has('KeyR') && this.inCar) { car.setSiren(!car.siren); g.audio.tone(car.siren ? 620 : 440, 0.1, { vol: 0.15 }); }
    if (car.siren && !this.inCar) car.setSiren(false);
    this.siren.update(dt, car.siren); if (car.siren) makeWay(g, car, dt);
    this._barrier(); g.landmarks.policeStation.update(dt); g.landmarks.safehouse.update(dt);
    for (const t of this.targets) {
      if (t.kind === 'brick' && !t.found) { t.obj.rotation.y += dt * 1.6; t.obj.position.y = 0.6 + Math.sin(this.t * 3 + t.x) * 0.15; }
      if (t.ask) t.ask.position.y = t.bubbleAt.y + Math.sin(this.t * 3) * 0.15;
      if (t.bub && (t.bubT -= dt) <= 0) { t.bub.parent.remove(t.bub); t.bub = null; }
    }
    switch (this.stage) {
      case 'brief':
        this.objective(this.inCar ? '' : '🚓 Hop in the police car (C)'); this.point(car.pos, '🚓 Police car');
        this.chief.face(g.player.pos.x, g.player.pos.z);
        if (this.inCar) this._driveTo(0);
        break;
      case 'drive': this._drive(); break;
      case 'search': this._search(dt); break;
      case 'raid': this._raiding(dt); break;
      case 'prison': this._jailed(); break;
    }
  }

  // the station's barrier lifts for the police car and drops behind it
  _barrier() {
    const b = this.game.landmarks.policeStation.barrier, v = this.car.pos, d = Math.hypot(v.x - STATION.gate.x, v.z - STATION.gate.z);
    if (this.inCar && d < 16) b.open(); else if (d > 18) b.close();
  }

  // ---------------------------------------------------------------- driving between the areas: the arrow always shows
  _driveTo(k) {
    const P = PARK[k];
    this.k = k; this.go('drive'); this.beacon.set(P.x, P.z);
    if (this.inCar) this.point(P, `${AREAS[k].icon} ${cap(AREAS[k].name)}`);
  }
  _drive() {
    const g = this.game, a = AREAS[this.k], P = PARK[this.k], p = g.player.pos;
    if (Math.hypot(p.x - P.x, p.z - P.z) < ARRIVE) { this._arrive(); return; }
    const walking = !this.inCar && Math.hypot(p.x - this.car.pos.x, p.z - this.car.pos.z) > 4;
    this.objective(walking ? '🚓 Get in the police car (C)' : `${a.icon} Drive to ${a.name}`);
    if (walking) this.point(this.car.pos, '🚓 Police car'); else this.point(P, `${a.icon} ${cap(a.name)}`);
  }

  _arrive() {
    const k = this.k;
    this.beacon.hide(); this.point(null);
    this.say(RADIO, AREAS[k].arrive);
    this.targets = this._targets(k); this.idleT = 0; this.hinting = false;
    if (k === 0) { this.cp = 'clues'; this._board(); }
    this.go('search');
  }

  // what there is to find in area k
  _targets(k) {
    const g = this.game, S = g.scene, glow = (x, z, y, color) => { const b = this.own(new Beacon(S, color, 2.2)); b.set(x, z); b.group.position.y = y; return b; };
    if (k === 0) return CLUES.map((c, i) => {
      const [x, z] = this.spots[i], y = Math.max(0, g.world.groundHeight(x, z));
      return { kind: 'clue', slot: i, x, z, r: 2.4, name: c.name, say: c.say, obj: this.own(buildClue(S, c.id, x, z, y)), glow: glow(x, z, y, '#ffd21f') };
    });
    if (k === 3) {
      this.glow = this.own(new Beacon(S, '#ff8a1f', 1.8));
      return this.trail.map((t) => { const b = this.own(brickMesh(1.4)); b.position.set(t.x, 0.6, t.z); b.rotation.y = t.yaw; S.add(b); return { kind: 'brick', x: t.x, z: t.z, r: 2.3, obj: b }; });
    }
    return (k === 1 ? [0, 1] : [2]).map((i) => {
      const w = WITNESSES[i], at = w.at, y = Math.max(0, g.world.groundHeight(at.x, at.z));
      let fig = null;
      if (w.id === 'kid') { fig = this.own(new Figure(S, { shirt: 0xff7eb6, pants: 0x2c7be8, x: at.x, z: at.z, y, yaw: w.yaw, hat: 'beanie', hatColor: 0xffc91f, scale: 0.6 })); fig.hold(new THREE.Mesh(box(0.4, 0.25, 0.3), mat(0xffe14d))); fig.play('hold', 1e9); } // with a car wash sponge
      if (w.id === 'cook') fig = this.own(new Figure(S, { shirt: 0xffffff, pants: 0x2bb5b0, skin: 0xffe2c8, x: at.x, z: at.z, y, yaw: w.yaw, hat: 'chef', apron: 0xf06292 }));
      const bubbleAt = w.bubble || { x: at.x, y: y + (w.id === 'kid' ? 2.6 : 3.4), z: at.z };
      const ask = this.own(emojiSprite('❓', 1.5)); ask.material.depthTest = false; ask.renderOrder = 20; ask.position.set(bubbleAt.x, bubbleAt.y, bubbleAt.z); S.add(ask);
      return { kind: 'witness', slot: 3 + i, x: at.x, z: at.z, r: 3.6, name: w.name, pic: w.pic, fig, ask, bubbleAt, say: SAID[i], cook: w.id === 'cook', glow: glow(at.x, at.z, y, '#7fd4ff') };
    });
  }

  // ---------------------------------------------------------------- on foot in an area
  _search(dt) {
    const g = this.game, k = this.k, P = PARK[k], p = g.player.pos, a = AREAS[k];
    let next = null, best = Infinity;
    for (const t of this.targets) { const d = Math.hypot(p.x - t.x, p.z - t.z); if (!t.found && d < best) { best = d; next = t; } }
    if (k === 3) this.glow.set(next.x, next.z); // the next brick of the trail glows
    if (Math.min(best, Math.hypot(p.x - P.x, p.z - P.z)) > 80) { this.objective(`${a.icon} Back to ${a.name}`); this.point(P, `${a.icon} ${cap(a.name)}`); return; }
    if (!this.onFoot()) { this.objective('🚪 Hop out of the car (C) to look around!'); this.point(null); this.idleT = 0; return; }
    this.objective(a.look);
    // a long look round with nothing found: the arrow comes to help (counted as a hint)
    if ((this.idleT += dt) > HINT) { if (!this.hinting) { this.hinting = true; this.hints++; } this.point(next, next.kind === 'brick' ? '🧱' : next.kind === 'clue' ? '🔍' : '❓'); }
    else this.point(null);
    if (next && best < next.r && Math.abs(p.y - 0.2) < 3) this._found(next);
  }

  _found(t) {
    const g = this.game, S = g.scene, p = g.player.pos;
    t.found = true; this.idleT = 0; this.hinting = false; this.point(null);
    if (t.glow) t.glow.hide();
    if (t.kind === 'brick') {
      this.picked = (this.picked || 0) + 1; S.remove(t.obj);
      g.fx.sparkle(_v.set(t.x, 0.8, t.z), 0xff8a1f, 18); g.fx.pop(String(this.picked), _v.setY(2.8), '#ff8a1f', 3.4);
      g.audio.coin(2 + this.picked); g.audio.speak(NUM[this.picked - 1] + '!', 1.25, 1.1, true);
      if (this.picked === this.trail.length) this.glow.hide();
    } else {
      g.audio.coin(5); g.fx.sparkle(_v.set(t.x, 1.4, t.z), 0xffe14d, 26); g.fx.pop(t.name.toUpperCase() + '!', _v.setY(3.4), '#ffe14d', 2.6);
      this.got.push(t.slot); this._board(t.slot);
      if (t.ask) { S.remove(t.ask); t.ask = null; t.bub = this.own(picBubble(t.pic)); t.bub.position.set(t.bubbleAt.x, t.bubbleAt.y + 0.6, t.bubbleAt.z); S.add(t.bub); t.bubT = 8; }
      if (t.fig) { if (t.cook) { t.fig.lookAt(t.x, t.z + 10); t.fig.play('give', 4); } else { t.fig.lookAt(p.x, p.z); t.fig.play('wave', 2.5); } } // the cook points south
      this.say(...(Array.isArray(t.say) ? t.say : [ME, t.say]), true); // the answer comes at once
    }
    if (this.targets.every((x) => x.found)) this._areaDone();
  }

  _areaDone() {
    const k = this.k;
    if (k === 0) { this.cp = 'witnesses'; this._save(); this.say(RADIO, "Three clues! Now let's find someone who saw them. Drive to Frank's Hot Dog Hut by the park."); this._driveTo(1); }
    else if (k === 1) { this.say(RADIO, 'Good work! The cook at the Rocket Diner saw something too.'); this._driveTo(2); }
    else if (k === 2) { this.cp = 'trail'; this._save(); this.say(RADIO, 'South! Follow the arrow, and look out for orange bricks.'); this._driveTo(3); }
    else this._maths();
  }
  _save() { SAVED.set(this.cp, { hints: this.hints, firstTry: this.firstTry }); }

  // the clue board: three clues on top, what the three witnesses saw below; "?" until found
  _board(fresh = -1) {
    const slot = (i) => {
      const on = this.got.includes(i), pic = i < 3 ? `<img src="${picURL(CLUES[i].id)}">` : WITNESSES[i - 3].pic;
      return `<div class="m12s${on ? ' on' : ''}${i === fresh ? ' new' : ''}">${on ? pic : '?'}</div>`;
    };
    this.hud.card('🔍 CLUES', `<div class="m12b">${[0, 1, 2].map(slot).join('')}</div><div class="m12b">${[3, 4, 5].map(slot).join('')}</div>`);
  }

  // ---------------------------------------------------------------- the end of the trail: count, then the raid
  _maths() {
    const g = this.game, n = this.trail.length;
    this.go('maths'); this.point(null); this.objective(''); this.lock(g.player.pos);
    const q = { ...count(n), skill: n <= 5 ? 'count5' : 'count10', text: 'How many bricks did you find?', speech: 'The bricks stop at this old garage! How many orange bricks did you find?' };
    g.quiz.ask({ q, title: '🔍 Detective maths' }, (r) => { this.firstTry = !!(r && r.firstTry); this.cp = 'raid'; this._save(); this._raid(); });
  }

  _raid() {
    const g = this.game, S = g.scene, p = g.player;
    this.go('raid'); this.point(null); this.objective(''); this.beat = 0;
    if (p.state === 'drive') p.exitCar();
    p.teleport(_v.set(AT_DOOR.x, 0.5, AT_DOOR.z)); this.lock(AT_DOOR); this.face(AT_DOOR.x, AT_DOOR.z + 10);
    this.backup = BACKUP.map((b) => { const m = backupCar(S); this.own(m.root); m.root.rotation.y = Math.PI / 2; return { m, b }; });
    this.own(parkedBike(S)); // the red motorbike the witnesses saw
    this.gang = [['rusty', RUSTY], ['raven', RAVEN]].map(([id, who]) => this._actor(id, who, ...GANG[id], Math.atan2(AT_DOOR.x - GANG[id][0], AT_DOOR.z - GANG[id][1])));
    this.shot = [[352, 6, 792], [334, 2, 812], true];
    this.say(RADIO, "Backup is here! Knock knock. Open up, it's the police!", true);
    for (let k = 0; k < 4; k++) g.audio.tone(880, 0.22, { to: 520, type: 'sawtooth', vol: 0.06, delay: k * 0.3 });
  }

  _actor(id, who, x, z, yaw) { const a = this.own(new Actor(this.game, id, { x, z, yaw })); this.actors.set(who.name, a); return a; }

  // backup drives up, the roll-up door opens, Rusty and Raven give up, and there are the stolen bricks
  _raiding() {
    const g = this.game, t = this.st, door = g.landmarks.safehouse.door, [rusty, raven] = this.gang;
    const u = smooth(clamp(t / 3, 0, 1));
    for (const { m, b } of this.backup) { m.root.position.set(lerp(b.from[0], b.to[0], u), 0, lerp(b.from[1], b.to[1], u)); flashPoliceLights(m, true, t); }
    if (t > 3 && !door.isOpen) { door.open(); g.audio.tone(110, 0.8, { to: 160, type: 'sawtooth', vol: 0.1 }); }
    if (this.beat === 0 && t > 4.4) {
      this.beat = 1; this.shot = [[339.5, 3.4, 816.5], [330, 1.2, 830], true];
      rusty.act('handsUp'); raven.act('handsUp');
      this.say(RUSTY, 'Okay, okay! You found us!', true); this.say(RAVEN, 'Aw, man. Caught by a detective!');
    } else if (this.beat === 1 && this.quiet) {
      this.beat = 2; this.shot = [[331.5, 3.6, 831], [323.5, 0.8, 842.5], true];
      g.fx.sparkle(_v.set(PILE.x, 1.6, PILE.z), 0xffd21f, 40); g.fx.pop('STOLEN BRICKS!', _v.set(PILE.x, 3.4, PILE.z), '#ff8a1f', 3);
      this.say(CHIEF, 'And look: all the stolen bricks! Case closed!');
    } else if (this.beat === 2 && this.quiet) this._prison();
  }

  // ---------------------------------------------------------------- back to Brick Rock, next to Burt and Flo's cell
  _prison() {
    const g = this.game, S = g.scene, p = g.player, [c0, c1] = CELLS;
    this.go('prison');
    g.ui.showBanner('BRICK ROCK PRISON', 'Back behind bars!', 3.2, this.meta.color); this.hud.tint('#1d1530', 0.6, 0.7);
    this.own(buildCells(S));
    this.gang.forEach((a, i) => { a.place(c0.x + (i ? 1.4 : -1.4), c0.z, 0); a.act('sulk'); });
    for (const [id, who, dx] of [['burt', BURT, -1.4], ['flo', FLO, 1.4]]) this._actor(id, who, c1.x + dx, c1.z, -0.5).act('wave');
    p.teleport(_v.set(YARD.x, 0.5, YARD.z)); this.lock(YARD); this.face(CELLS[1].x, CELLS[1].z);
    this.chief.place(YARD.x + 2.2, YARD.z + 0.6); this.chief.face(CELLS[0].x, CELLS[0].z); this.actors.set(CHIEF.name, this.chief);
    this.shot = [[YARD.x - 1, 4.2, YARD.z + 8], [CELLS[0].x + 5, 1.3, CELLS[0].z + 1], true];
    this.say(BURT, 'Psst! Rusty! Raven! We are in the cell next door!', true);
    this.say(FLO, 'Hello, neighbours! Did you bring any bricks?');
    this.say(RUSTY, 'Aw, man! Next time I will hide better.');
    this.say(CHIEF, 'Great detective work, {name}! The whole brick gang is in Brick Rock.');
  }
  _jailed() { if (this.quiet && this.st > 4) this._win(); }

  _win() {
    const kit = this.kit, stars = 1 + (this.hints === 0 ? 1 : 0) + (this.firstTry ? 1 : 0), first = kit.sticker('detectiveBadge');
    this.go('done'); SAVED.clear();
    kit.celebrate('CASE CLOSED!', `Well done, Detective!${first ? ' · Sticker: Detective Badge 🔍' : ''}`, this.meta.color, this.game.player.pos);
    const tips = [this.hints ? 'find everything before the arrow comes' : '', this.firstTry ? '' : 'count the bricks right first time'].filter(Boolean);
    this.win({ stars, coins: 15 + 5 * stars, note: tips.length ? `${cap(tips.join(', or '))}, for ${'⭐'.repeat(stars + 1)}` : 'Every clue found without the arrow, and the bricks counted right first time!' });
  }

  // the cut-scene camera: snaps to a new shot, then drifts gently
  _shot(dt) {
    if (!this.shot) return;
    const [at, look, snap] = this.shot, cam = this.game.camera, k = snap ? 1 : 1 - Math.exp(-2 * dt);
    this.camPos.lerp(_v.set(...at), k); this.camLook.lerp(_w.set(...look), k); this.shot[2] = false;
    cam.position.copy(this.camPos); cam.lookAt(this.camLook);
  }

  end() {
    const g = this.game, p = g.player, L = g.landmarks;
    this.shot = null;
    if (this.car) { this.kit.removeVehicle(this.car); this.car.dispose(); }
    p.car = g.car; p.setColors(g.save.shirt, g.save.pants); // out of the detective's coat
    L.policeStation.barrier.snap(false); L.safehouse.door.snap(false);
    g.ui.setPrompt('');
    if (this.stage === 'prison' || this.stage === 'done') { p.teleport(g.world.spawn); p.yaw = 0; g.car.reset(); g.cam.yaw = Math.PI; g.cam.first = true; } // home from Brick Rock's yard
  }
}

const cap = (s) => s[0].toUpperCase() + s.slice(1);

// the detective's look: a tan coat (setColors), a brown cap and a big magnifying glass in the right hand
function dressDetective(m) {
  const [, hat, brim] = m.head.children, brown = M(0x6b4a2a); hat.material = brown; brim.material = brown;
  const glass = new THREE.Group(); glass.position.set(0, -0.12, 0.1); m.handR.add(glass);
  part(glass, cyl(0.035, 0.035, 0.3, 8), M(0x3a2516), 0, -0.05, 0);
  part(glass, torus(0.15, 0.035, 8, 20), M(0xffd21f, { metalness: 0.5, roughness: 0.3 }), 0, 0.25, 0);
  part(glass, new THREE.CircleGeometry(0.15, 20), new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.5, side: THREE.DoubleSide }), 0, 0.25, 0);
}
