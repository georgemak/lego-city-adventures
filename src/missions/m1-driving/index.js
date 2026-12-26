// Mission 1 — Driving Lessons (adventures/missions/01-driving-lessons.md).
// Instructor Ivy teaches the hero to go, stop, reverse and steer in the driving-school yard, then takes them round the
// block: six traffic lights, all right turns, and a 30 zone by the park. Running a red light in the city fails the
// lesson; so do three warnings (pavement, bumps, speeding). The hero's own car is the learner car for the lesson.
import * as THREE from 'three';
import { Mission } from '../mission.js';
import { ax, sz } from '../../world.js';
import { buildDrivingSchool, SCHOOL } from '../../city/landmarks/driving-school.js';
import { Hud } from './hud.js';
import { Ivy } from './ivy.js';
import { Course, decorateCar } from './course.js';
import { CityRules, lightFor, YELLOW_AT, RED_AT } from './rules.js';

const Y = 0.2, LANE = SCHOOL.laneX;
const CAR_START = { x: LANE, z: -23, yaw: 0 };   // in the yard, facing south down the lesson lane
const IVY_SPOT = { x: LANE - 2.7, z: -20.5 };     // beside the passenger door
const HERO_SPOT = { x: LANE, z: -8 };             // where the lesson starts for the hero, facing Ivy
const ZONE = { x0: ax(3), x1: ax(5), z0: sz(10) - 10, z1: sz(10) + 10, limit: 35 / 3.6 }; // street 10 by the park (shown as 30)
// the school's own ground: inside the fence, plus the bit of pavement in front of the gate (not "the pavement")
const SCHOOL_BLOCK = (x, z) => (x > SCHOOL.yard.x0 && x < SCHOOL.yard.x1 && z > SCHOOL.yard.z0 && z < SCHOOL.yard.z1) ||
  (x > SCHOOL.gate.x0 - 3 && x < SCHOOL.gate.x1 + 3 && z >= SCHOOL.yard.z1 - 1 && z < SCHOOL.gate.z + 5);

// the lap round the block: six lights, the way the car comes in, and whether it turns right or goes straight on
const DIRS = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] };
const LIGHTS = [
  { a: 3, s: 11, d: 'W', turn: 'right' },
  { a: 3, s: 10, d: 'N', turn: 'right', force: true },
  { a: 4, s: 10, d: 'E', turn: 'straight' },
  { a: 5, s: 10, d: 'E', turn: 'right', force: true },
  { a: 5, s: 11, d: 'S', turn: 'right' },
  { a: 4, s: 11, d: 'W', turn: 'straight' },
].map((L) => {
  const [dx, dz] = DIRS[L.d], rx = -dz, rz = dx; // (rx, rz): the driver's right
  const cx = ax(L.a), cz = sz(L.s), lane = (k) => ({ x: cx - dx * k + rx * 4.6, z: cz - dz * k + rz * 4.6 });
  return {
    ...L, dx, dz, cx, cz, axis: dz ? 'a' : 's', exit: L.turn === 'right' ? [rx, rz] : [dx, dz],
    stop: lane(10), sign: lane(-2), start: { ...lane(66), yaw: Math.atan2(dx, dz) }, pos: new THREE.Vector3(cx, 1.5, cz),
  };
});
const GATE_POS = new THREE.Vector3(LANE, 1.5, SCHOOL.gate.z + 4);
const NEEDS_CAR = new Set(['goStop', 'reverse', 'slalom', 'yardLight', 'city', 'park']);
const NICE = ['Well done!', 'Great driving!', 'Super!', 'Nice and safe!', 'You are a natural!'];

export default class DrivingLessons extends Mission {
  static checkpoints = ['start', 'slalom', 'city1', 'city2', 'city3', 'city4', 'city5', 'city6'];

  // the driving school is part of the city, lesson or not
  static decorate(game) { (game.landmarks || (game.landmarks = {})).drivingSchool = buildDrivingSchool(game.scene, game.world); }

  begin(checkpoint) {
    const g = this.game, car = g.car;
    if (!this.hud) {
      this.hud = new Hud(document.getElementById('hud'));
      this.ivy = new Ivy(g.scene);
      this.course = new Course(g.scene);
      this.course.addSchoolSigns([[ZONE.x0 + 14, sz(10) + 11, -Math.PI / 2], [ZONE.x1 - 12, sz(10) + 11, -Math.PI / 2]]);
      this.undoCar = decorateCar(car);
      this.rules = new CityRules(g, { tol: 1.5, zone: ZONE, skip: SCHOOL_BLOCK });
      this.light = g.landmarks.drivingSchool.light;
      this.queue = []; this.sayT = 0;
      this.totalWarn = 0; this.perfect = 0; this.ranRed = false;
    }
    car.allowTurbo = false; car.seatX = 0.42; car.frozen = false;
    this.hud.hideCard(); this.rules.reset(); this.course.showGates(false); this.course.show(null);
    this.course.stopLineAt(null); this.course.turnArrowAt(null); this.course.pointAt(null);
    this.cityWarn = 0; this.hud.warnings(0, 0); this.hud.light(null); this.stageT = 0; this.outT = 0;
    this.queue.length = 0; this.won = false; this.zoneSaid = false; this.goSaid = false; this.lightT = 0; this.praisedYard = false;

    if (checkpoint === 'start' || !checkpoint) {
      if (g.player.state === 'drive') g.player.exitCar();
      car.place(CAR_START.x, CAR_START.z, CAR_START.yaw);
      this.ivy.standAt(IVY_SPOT.x, Y, IVY_SPOT.z, 0);
      g.player.teleport(new THREE.Vector3(HERO_SPOT.x, Y + 0.3, HERO_SPOT.z)); g.player.yaw = Math.PI;
      g.cam.yaw = 0; g.cam.pitch = 0.3; g.cam.first = true;
      this.light.set('G'); this.course.resetCones();
      this.totalWarn = 0; this.perfect = 0; this.ranRed = false;
      this._stage('meet');
      this.say('Hello, {name}! Come over here, I am by the car!');
    } else if (checkpoint === 'slalom') {
      this._seat(LANE, -21, 0);
      this.light.set('G'); this.course.resetCones();
      this._stage('slalom');
    } else {
      const i = Math.max(0, Math.min(5, parseInt(checkpoint.slice(4), 10) - 1 || 0)), L = LIGHTS[i];
      if (this.mark && this.mark.i === i) { this.totalWarn = this.mark.totalWarn; this.perfect = this.mark.perfect; } // a retry forgets the failed try
      this._seat(L.start.x, L.start.z, L.start.yaw);
      this.light.set('G');
      g.props.phase = RED_AT[L.axis]; // the light ahead is red: practise stopping for it
      this._stage('city', i);
    }
  }

  // hero and Ivy in the learner car, standing still at (x, z)
  _seat(x, z, yaw) {
    const g = this.game, car = g.car, pl = g.player;
    car.place(x, z, yaw);
    if (pl.state !== 'drive') pl.enterCar(car);
    this.ivy.board(car);
    g.cam.yaw = yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
  }

  // ---------------------------------------------------------------- talking
  say(text, now = false) {
    text = text.replace('{name}', this.game.save.name || 'friend');
    if (now) { this.queue.length = 0; this._speak(text, true); }
    else if (this.sayT > 0 || this.queue.length) this.queue.push(text);
    else this._speak(text);
  }
  _speak(text, now = false) {
    const secs = 1.4 + text.length * 0.062;
    this.sayT = secs; this.hud.say(text, secs + 0.6); this.ivy.talk(secs * 0.85);
    this.game.audio.speak(text, 1.15, 1, now);
  }

  // ---------------------------------------------------------------- stages
  _stage(name, target = 0) {
    this.stage = name; this.stageT = 0; this.stopT = 0;
    const c = this.course;
    c.show(null); c.pointAt(null); this._wp(null);
    switch (name) {
      case 'meet': this._obj('Walk over to Instructor Ivy'); c.pointAt(IVY_SPOT.x, 2.6, IVY_SPOT.z); break;
      case 'getIn': this._obj('Get in the learner car — press C'); c.pointAt(this.game.car.pos.x, 2.6, this.game.car.pos.z); break;
      case 'goStop': this._obj('Drive to the green box and STOP'); c.show('go'); c.pointAt(LANE, 1.5, -11); break;
      case 'reverse': this._obj('Hold S to back up into the blue box'); c.show('back'); c.pointAt(LANE, 1.5, -21); break;
      case 'slalom': this.gate = 0; this.prevZ = this.game.car.pos.z; this._obj('Drive through the green gates'); this.course.showGates(true, 0); break;
      case 'yardLight': this.waitT = 0; this._obj('Stop at the red light — wait for green'); c.pointAt(LANE, 1.5, SCHOOL.stopZ - 3); break;
      case 'city': this._target(target); this.course.showGates(false); break;
      case 'park': this._obj('Park in the yellow FINISH box'); c.show('finish'); c.pointAt(LANE, 1.5, 5); break;
    }
  }

  // the objective line and the screen pointer, remembered so they come back after a trip out of the car
  _obj(text) { this.objText = text; this.hud.objective(text); }
  _wp(w) { this.wpNow = w; this.game.ui.setWaypoint(w); }

  // the part of the lesson a restart goes back to
  get checkpoint() {
    if (this.stage === 'failed') return this.failCp || 'start';
    if (this.stage === 'city') return 'city' + (Math.min(this.target, LIGHTS.length - 1) + 1);
    return this.stage === 'slalom' ? 'slalom' : 'start';
  }
  _target(i) {
    this.target = i; this.entered = false; this.forced = false; this.released = false; this.hinted = false; this.praised = false; this.waitT = 0;
    this.mark = { i, totalWarn: this.totalWarn, perfect: this.perfect }; // the score a retry from this light goes back to
    if (i < LIGHTS.length) {
      const L = LIGHTS[i];
      this._obj(`Light ${i + 1} of 6: ${L.turn === 'right' ? 'turn right ➡' : 'go straight on ⬆'}`);
      this._wp({ pos: L.pos, label: L.turn === 'right' ? '➡ Turn right' : '⬆ Straight on', color: '#35e06a' });
      this.course.turnArrowAt(L.sign, L.dx, L.dz, L.turn);
    } else {
      this._obj('Turn right into the driving school');
      this._wp({ pos: GATE_POS, label: '➡ Driving school', color: '#35e06a' });
      this.course.turnArrowAt({ x: LANE + 8, z: sz(11) - 4.6 }, -1, 0, 'right');
      this.course.stopLineAt(null);
    }
  }

  // ---------------------------------------------------------------- every frame
  update(dt) {
    const g = this.game, car = g.car, pl = g.player, inp = g.input;
    this.stageT += dt;
    this.sayT -= dt; if (this.sayT <= 0 && this.queue.length) this._speak(this.queue.shift());
    this.course.update(dt); this.ivy.update(dt); this.hud.update(dt);
    const driving = pl.state === 'drive' && pl.car === car, speed = Math.hypot(car.vel.x, car.vel.z);
    this.hud.speedo(driving && NEEDS_CAR.has(this.stage), speed * 3.6, this.stage === 'city' && this.rules.inZone(car.pos.x, car.pos.z) ? 30 : 0,
      this.rules.inZone(car.pos.x, car.pos.z) && speed > ZONE.limit);

    if (this.stage === 'failed') { if (this.stageT > 0.6 && inp.actionPressed) this.begin(this.failCp); return; }
    if (this.stage === 'licence') { if (this.stageT > 1.2 && inp.actionPressed) { this.won = true; this.win({ stars: this.stars, coins: this.coins }); } return; }

    // out of the car in the middle of a lesson
    if (NEEDS_CAR.has(this.stage) && !driving) {
      if (this.outT === 0) { g.ui.setWaypoint({ pos: car.pos, label: '🚗 Learner car', color: '#ffe14d' }); this.hud.objective('Get back in the car — press C'); this.hud.light(null); }
      this.outT += dt;
      if (this.outT > 10 && this.outT - dt <= 10) this.say('Hop back in, {name}! We are in the middle of a lesson.', true);
      if (this.stage === 'city' && this.outT > 30) { g.missions.stop(); return; }
      return;
    }
    if (this.outT > 0) { this.outT = 0; this.hud.objective(this.objText); g.ui.setWaypoint(this.wpNow); }

    switch (this.stage) {
      case 'meet': this._meet(); break;
      case 'getIn': if (driving) this._boarded(); break;
      case 'goStop': this._box('go', speed, dt, () => { this.say('Great stop, {name}!'); this.say('Now hold S to go backwards into the blue box. Look behind you!'); this._stage('reverse'); }); break;
      case 'reverse': this._box('back', speed, dt, () => {
        this.say('Brilliant! Now steer with A and D. Drive through the green gates!');
        this._stage('slalom');
      }); break;
      case 'slalom': this._slalom(dt); break;
      case 'yardLight': this._yardLight(dt, speed); break;
      case 'city': this._city(dt, speed); break;
      case 'park': this._box('finish', speed, dt, () => this._licence()); break;
    }
  }

  _meet() {
    const g = this.game, p = g.player.pos;
    if (g.player.state === 'drive' && g.player.car === g.car) { this._boarded(); return; } // jumped straight in: fine!
    const near = Math.hypot(p.x - IVY_SPOT.x, p.z - IVY_SPOT.z) < 3.5;
    if (near) g.ui.setPrompt('👋 Press <b>F</b> to talk to Ivy');
    if (near && g.input.actionPressed) {
      g.ui.setPrompt('');
      this.say('Welcome to Brick City Driving School! Every hero needs a driving licence.', true);
      this.say('Today you learn to go, stop and steer, and the most important rule of all: red means STOP!');
      this.say('Hop in the learner car. Press C!');
      this._stage('getIn');
    }
  }

  _boarded() {
    this.ivy.board(this.game.car);
    this.say("Let's go! Press W to go, and S to stop. Drive to the green box.", true);
    this._stage('goStop');
  }

  // stop inside a painted box for most of a second; the blue box must be reversed into (still facing south)
  _box(name, speed, dt, done) {
    const car = this.game.car;
    const facing = name !== 'back' || Math.abs(Math.atan2(Math.sin(car.yaw), Math.cos(car.yaw))) < 0.6;
    if (this.course.inBox(name, car) && speed < 0.5 && facing) {
      this.stopT += dt;
      if (this.stopT > 0.8) { this.game.audio.coin(4); this.game.fx.sparkle(car.pos.clone().setY(2), 0x35e06a, 20); done(); }
    } else this.stopT = 0;
  }

  _slalom(dt) {
    const g = this.game, car = g.car, c = this.course, gt = c.gates[this.gate];
    const knocked = c.knock(car);
    if (knocked) { this.totalWarn += knocked; g.fx.pop('BONK!', car.pos.clone().setY(3), '#ff7a1a', 2.6); g.audio.pop(); this.say('Oops, a cone! Steer gently.', true); }
    if (gt) {
      c.pointAt(gt.x, 1.5, gt.z);
      const z = car.pos.z;
      if (this.prevZ < gt.z && z >= gt.z) {
        if (Math.abs(car.pos.x - gt.x) < gt.half) {
          g.audio.coin(this.gate * 2); g.fx.sparkle(new THREE.Vector3(gt.x, 1.5, gt.z), 0x35e06a, 16);
          this.gate++; c.showGates(true, this.gate);
          if (this.gate === 2) { this.say('See the little traffic light at the end? Watch it!', true); this.light.set('Y'); this.lightT = 1.2; }
          else this.say(NICE[(Math.random() * NICE.length) | 0]);
        } else this.say('Missed the gate! Back up and drive through the green gap.', true);
      }
      this.prevZ = z;
    }
    if (this.lightT > 0) { this.lightT -= dt; if (this.lightT <= 0) this.light.set('R'); }
    if (this.gate >= c.gates.length) {
      this.light.set('R');
      this.say('Red means STOP. Stop before the white line!', true);
      this._stage('yardLight');
    }
  }

  _yardLight(dt, speed) {
    const g = this.game, car = g.car, front = car.pos.z + Math.cos(car.yaw) * 2.2;
    this.hud.light(this.light.state, SCHOOL.stopZ - front, this.light.state === 'R');
    if (this.light.state !== 'G') {
      if (front > SCHOOL.stopZ + 0.4) { // drove over the line on red
        g.audio.tone(160, 0.4, { to: 80, type: 'square', vol: 0.14 });
        this.say("Whoa! That light was red. Let's try that again!", true);
        car.place(LANE, 2, 0); this.waitT = 0; this.light.set('R');
        return;
      }
      if (speed < 0.5 && front > SCHOOL.stopZ - 14) {
        this.waitT += dt;
        if (this.waitT > 0.3 && !this.praisedYard) { this.praisedYard = true; this.say('Perfect stop! Now wait for green…', true); }
        if (this.waitT > 3) { this.light.set('G'); g.audio.coin(6); this.say('Green means GO! Drive out of the gate and turn right.', true); this.hud.light(null); }
      }
    }
    if (car.pos.z > SCHOOL.gate.z + 3) {
      this.hud.light(null); this.praisedYard = false;
      this.say('Into the city! Follow the green arrows. Red means stop, yellow means get ready, green means go!', true);
      this._stage('city', 0);
    }
  }

  _city(dt, speed) {
    const g = this.game, car = g.car, p = car.pos;
    // rules of the road
    for (const e of this.rules.update(dt)) {
      if (e.type === 'redLight') { this.ranRed = true; this._fail('That light was RED!', 'Watch the light at the top of the screen. Red means stop before the white line.'); return; }
      this._warn(e.type);
      if (this.stage !== 'city') return;
    }
    if (this.rules.inZone(p.x, p.z) && !this.zoneSaid) { this.zoneSaid = true; this.say('Kids are playing here. Slow down to 30!', true); }

    if (this.target >= LIGHTS.length) { // back to the school
      const ah = this.rules.ahead();
      this.hud.light(ah ? ah.state : null, ah ? ah.dist : 0, ah && ah.state === 'R' && ah.dist < 30);
      if (SCHOOL_BLOCK(p.x, p.z) && p.z < SCHOOL.yard.z1 - 1.5) {
        this.course.turnArrowAt(null); this.game.ui.setWaypoint(null); this.hud.light(null);
        this.say('Park in the yellow box.');
        this._stage('park');
      }
      return;
    }
    const L = LIGHTS[this.target], st = lightFor(g.props.phase, L.axis);
    const dist = (L.stop.x - p.x) * L.dx + (L.stop.z - p.z) * L.dz - 2.2; // front of the car to the stop line
    // the light widget: the next light on the lap while coming up to it, else whatever light is ahead
    const near = dist > -2 && dist < 60 && Math.abs((p.x - L.stop.x) * L.dz - (p.z - L.stop.z) * L.dx) < 12;
    const ah = near ? { state: st, dist } : this.rules.ahead();
    this.hud.light(ah ? ah.state : null, ah ? ah.dist : 0, ah && ah.state === 'R' && ah.dist < 30);
    this.course.stopLineAt(L.stop, L.axis === 's' ? 'x' : 'z', 9.2, st === 'R' && dist < 35 && dist > -2);

    // two of the lights turn red as the learner arrives (early enough to stop from their speed), and stay red until
    // the learner has stopped for them, so every lesson practises a real stop
    const left = L.axis === 'a' ? 16 - g.props.phase : 8 - g.props.phase; // seconds of red left (when red)
    if (L.force && !this.forced && dist < Math.max(25, speed * 2.2 + 8) && dist > 6) {
      this.forced = true;
      if (st === 'G') { g.props.phase = YELLOW_AT[L.axis]; this.say('The light is changing! Get ready to stop.', true); this.hinted = true; }
    }
    if (L.force && this.forced && !this.praised && st === 'R' && left < 2.5 && dist > -1) g.props.phase = RED_AT[L.axis];
    if (!this.hinted && st !== 'G' && dist < 45 && dist > 5) { this.hinted = true; this.say('Red light ahead. Get ready to stop.', true); }
    // waiting nicely at a red light
    if (st !== 'G' && speed < 0.5 && dist > -1.5 && dist < 30) {
      this.waitT += dt;
      if (!this.praised && this.waitT > 0.3) { this.praised = true; this.perfect++; g.fx.pop('PERFECT STOP!', p.clone().setY(3.4), '#35e06a', 2.8); g.audio.coin(5); this.say('Perfect stop! Now wait for green…', true); }
      // a held light changes once the learner has waited a little
      if (L.force && !this.released && this.waitT > 3 && st === 'R' && left > 2) { this.released = true; g.props.phase = YELLOW_AT[L.axis === 'a' ? 's' : 'a']; }
    } else this.waitT = 0;
    if (this.praised && st === 'G' && !this.goSaid) { this.goSaid = true; this.say('Green! Off you go!', true); }

    // through the crossing the right way
    const inBox = Math.abs(p.x - L.cx) < 10 && Math.abs(p.z - L.cz) < 10;
    if (inBox) this.entered = true;
    else if (this.entered) {
      this.entered = false;
      const v = car.vel, sp = Math.hypot(v.x, v.z) || 1;
      if ((v.x * L.exit[0] + v.z * L.exit[1]) / sp > 0.5) {
        g.audio.coin(this.target + 3); this.goSaid = false;
        this._target(this.target + 1);
        this.say(this.target >= LIGHTS.length ? 'Last one! Turn right into the driving school.' : NICE[(Math.random() * NICE.length) | 0]);
      } else this.say('Oops, wrong way! Follow the green arrow.', true);
    }
  }

  _warn(kind) {
    const g = this.game;
    this.cityWarn++; this.totalWarn++;
    this.hud.warnings(this.cityWarn, 3);
    g.fx.pop('OOPS!', g.car.pos.clone().setY(3.2), '#ff7a1a', 2.6);
    g.audio.tone(220, 0.25, { to: 140, type: 'square', vol: 0.1 });
    const line = { pavement: 'Bumpy! Stay on the grey road.', crash: 'Ouch! Careful, leave space around you.', speeding: 'Too fast! Kids are playing here. Slow down to 30!' }[kind];
    if (this.cityWarn >= 3) this._fail('Too many bumps!', 'Go slower and stay on the grey road.');
    else this.say(line, true);
  }

  _fail(why, hint) {
    const g = this.game;
    this.failCp = 'city' + (Math.min(this.target, LIGHTS.length - 1) + 1);
    this.stage = 'failed'; this.stageT = 0;
    g.car.frozen = true;
    this.hud.failCard(why, hint); this.hud.light(null);
    g.ui.setWaypoint(null); this.course.turnArrowAt(null); this.course.stopLineAt(null);
    g.audio.tone(180, 0.5, { to: 70, type: 'square', vol: 0.14 });
    this.say(why.startsWith('That light') ? "Whoa! That light was red. Let's try that again!" : "That's too many bumps. Let's practise again!", true);
  }

  _licence() {
    const g = this.game, car = g.car;
    this.stage = 'licence'; this.stageT = 0;
    car.frozen = true;
    // a red light in the city costs the third star, even after a good retry
    this.stars = this.totalWarn === 0 && this.perfect >= 2 && !this.ranRed ? 3 : this.totalWarn <= 1 ? 2 : 1;
    this.coins = 10 + 5 * this.stars;
    const d = new Date();
    this.hud.objective(''); this.hud.light(null); this.hud.warnings(0, 0);
    this.hud.licenceCard({ name: g.save.name || 'Hero', shirt: g.save.shirt || '#e8352c', stars: this.stars, coins: this.coins, date: d.toLocaleDateString() });
    g.fx.confetti(car.pos.clone().setY(3)); g.audio.fanfare();
    this.say('You did it, {name}! Here is your driving licence!', true);
  }

  cleanup() {
    const g = this.game, car = g.car, pl = g.player;
    if (!this.hud) return;
    this.hud.dispose(); this.course.dispose(); this.ivy.dispose(); this.undoCar();
    car.allowTurbo = true; car.frozen = false; car.seatX = 0;
    if (!this.won) { if (pl.state === 'drive' && pl.car === car) pl.exitCar(); car.reset(); }
    g.ui.setWaypoint(null); g.ui.setPrompt('');
    this.light.set('G');
    this.hud = null;
  }
}
