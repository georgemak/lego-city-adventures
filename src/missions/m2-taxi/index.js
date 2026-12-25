// Mission 2, Taxi Dash (adventures/missions/02-taxi-dash.md): three fares with a pickup and a delivery timer each.
// Normal passengers want a polite ride (red lights, pavement, crashes and hops cost money, never the mission);
// one RUSH passenger, fare 2 or 3, turns the rules off and pays for stunts instead.
// A timer running out fails the fare; F retries it (a new passenger after a missed pickup, the same one after a late
// delivery). H stops the mission. The taxi, HUD, passengers and helpers all live in this folder.
import * as THREE from 'three';
import { Mission } from '../mission.js';
import { mulberry32 } from '../../util.js';
import { Taxi } from './taxi.js';
import { field } from './roads.js';
import { RANK, DESTS, HOUSES } from './stops.js';
import { POOL, LINES, Passenger } from './passengers.js';
import { TaxiRules } from './rules.js';
import { Stunts } from './stunts.js';
import { TaxiHud, Beacon, StopSign } from './hud.js';

const FARES = 3;
// Easy tuning from the brief (a 7-year-old is driving)
const TUNE = { ring: 8, timerMul: 1.25, pickMin: 300, pickMax: 700, dropMin: 400, dropMax: 700, stopSpeed: 1.5, stuntCap: 25 };
const DOT = { name: 'Dot', icon: '📻', color: '#e0a800', pitch: 1.3 };
const PICK = '#ffd21f', DROP = '#35e06a';
const _v = new THREE.Vector3(), _w = new THREE.Vector3();

export default class TaxiDash extends Mission {
  static checkpoints = ['start'];
  static seed = null; // tests set this (or the page uses ?seed=n) for the same fares every time

  begin() {
    const g = this.game, q = new URLSearchParams(location.search);
    this.seed = TaxiDash.seed ?? (Number(q.get('seed')) || ((Math.random() * 1e9) | 0));
    this.rnd = mulberry32(this.seed);
    this.taxi = new Taxi(g); this.taxi.place(RANK.x, RANK.z, RANK.yaw);
    this.hud = new TaxiHud(g);
    this.pickBeacon = new Beacon(g.scene, PICK, TUNE.ring); this.dropBeacon = new Beacon(g.scene, DROP, TUNE.ring); this.sign = new StopSign(g.scene, PICK);
    this.rules = new TaxiRules(g, this.taxi); this.stunts = new Stunts(g, this.taxi);
    this.passenger = null; this.leaving = [];
    this.fares = []; this.records = []; this.usedPlaces = new Set(); this.usedPeople = new Set();
    this.rushAt = this.rnd() < 0.5 ? 1 : 2; // never the first fare: learn the normal rules first
    this.fareIdx = 0; this.fare = null; this.total = 0; this.pen = 0; this.left = 0;
    this.wasDriving = false; this.route = null; this.routeT = 0; this.lineCD = 0; this.cardT = 0;
    this.pickPos = new THREE.Vector3(); this.dropPos = new THREE.Vector3();
    this._hookCar();
    // the hero stands on the pavement beside the taxi, facing it
    const p = g.player;
    if (p.state === 'drive') p.exitCar();
    p.teleport(_v.set(RANK.px, 0.2, RANK.pz + 1.5)); p.yaw = Math.PI;
    g.cam.yaw = 0; g.cam.pitch = 0.3; g.cam.first = true;
    this.stage = 'getIn';
    g.ui.showBanner('TAXI DASH', 'Hop in the taxi!', 3.2, '#ffc91f');
    g.ui.setWaypoint({ pos: this.taxi.pos, label: '🚕 Taxi', color: '#ffc91f' });
    this.hud.say(DOT, 'Taxi 7, come in! Pick up three passengers and get them where they need to go before the clock runs out!', 6);
  }

  get driving() { const p = this.game.player; return p.state === 'drive' && p.car === this.taxi; }
  get assist() { return this.game.assist || 1; }

  // The taxi moves inside the hero car's update, so it has moved before the player sits in it each frame.
  // Chain-safe: other code may wrap car.update too.
  _hookCar() {
    const car = this.game.car, prev = car.update, taxi = this.taxi;
    const hook = function (dt, input) { prev.call(this, dt, input); if (hook.on) taxi.update(dt, input); };
    hook.on = true; car.update = hook; this.hook = { car, prev, fn: hook };
  }
  _unhookCar() {
    const h = this.hook; if (!h) return;
    h.fn.on = false; if (h.car.update === h.fn) h.car.update = h.prev;
    this.hook = null;
  }

  update(dt) {
    const g = this.game, input = g.input;
    this._vehicleKey(input);
    if (this.driving) g.audio.engine(true, this.taxi.speed, this.taxi.turbo);
    this.lineCD -= dt;
    this.rules.update(dt);
    if (this.passenger) this.passenger.update(dt);
    for (let i = this.leaving.length - 1; i >= 0; i--) {
      const l = this.leaving[i]; l.p.update(dt);
      if ((l.t -= dt) <= 0) { l.p.dispose(); this.leaving.splice(i, 1); }
    }
    this.pickBeacon.update(dt); this.dropBeacon.update(dt);
    this['_' + this.stage](dt, input);
    this._updateRoute(dt);
    this._fareHud();
    this.hud.update(dt, this._marks());
    this.wasDriving = this.driving;
  }

  // C next to the taxi gets in (main.js only knows the hero's own car); getting out is main's usual C
  _vehicleKey(input) {
    const g = this.game, p = g.player, t = this.taxi;
    if (p.state === 'drive') return;
    if ((p.state === 'ground' || p.state === 'air') && t.inReach(p.pos)) {
      if (input.vehiclePressed && !this.wasDriving) {
        p.enterCar(t); g.cam.yaw = t.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.idle = 1;
        g.audio.door(); g.ui.setDriving(true); g.ui.setPrompt('');
      } else g.ui.setPrompt('🚕 Press <b>C</b> to drive the taxi!');
    }
  }

  // ---------------------------------------------------------------- stages
  _getIn() { if (this.driving) this._startFare(0); }

  // mode: undefined = next fare (made in advance if possible), 'reroll' = new passenger and places, 'again' = same fare
  _startFare(i, mode) {
    const g = this.game, t = this.taxi;
    this.fareIdx = i;
    if (!this.fares[i] || mode === 'reroll') this.fares[i] = this._makeFare(i, t.pos);
    const f = (this.fare = this.fares[i]);
    this.cp = { x: t.pos.x, z: t.pos.z, yaw: t.yaw }; // a fail puts the taxi back here
    this.pen = 0; this.broken = {}; this.stunts.reset(); this.hurried = false; this.nearSaid = false;
    if (this.passenger) { this.passenger.dispose(); this.passenger = null; }
    const P = (this.passenger = new Passenger(g, f.who));
    P.place(f.pick.px, f.pick.pz, Math.atan2(f.pick.x - f.pick.px, f.pick.z - f.pick.pz)); P.waving = true;
    this.pickBeacon.set(f.pick.x, f.pick.z); this.dropBeacon.hide(); this.sign.set(f.pick, f.who.icon);
    this.pickPos.set(f.pick.x, 1.5, f.pick.z); this.dropPos.set(f.drop.x, 1.5, f.drop.z);
    g.ui.setWaypoint({ pos: this.pickPos, label: `${f.who.icon} ${f.who.name}`, color: PICK });
    this.left = (20 + f.pickDist / 11) * TUNE.timerMul * this.assist;
    t.setBusy(false); this.route = null; this.routeT = 0;
    this.stage = 'toPickup';
    this.hud.say(DOT, i === 0 && mode !== 'reroll'
      ? `${f.who.name} is waiting at ${f.pick.name}. Follow the yellow arrow!`
      : `Passenger waiting: ${f.who.name}, at ${f.pick.name}!`);
  }

  _toPickup(dt) {
    const t = this.taxi, f = this.fare, P = this.passenger;
    this.left -= dt;
    this.hud.timer(this.left, this.driving ? `🙋 Pick up ${f.who.name}` : '🚕 Get back in the taxi!');
    if (P.arrived) P.waving = true;
    const d = Math.hypot(t.pos.x - f.pick.x, t.pos.z - f.pick.z);
    if (this.fareIdx === 0 && !this.nearSaid && d < 40 && this.driving) { this.nearSaid = true; this.hud.say(DOT, 'Stop in the yellow circle. Honk the horn with B!'); }
    if (this.driving && d < TUNE.ring && Math.abs(t.speed) < TUNE.stopSpeed) { this.stage = 'boarding'; P.waving = false; P.speed = 2.6; }
    else if (this.left <= 0) this._fail('pickup');
  }

  _boarding(dt, input) {
    const g = this.game, t = this.taxi, f = this.fare, P = this.passenger;
    this.hud.timer(this.left, `🚪 ${f.who.name} is getting in…`);
    if (Math.abs(t.speed) > 2 || !this.driving) { // drove off: back to waiting
      P.walkTo(f.pick.px, f.pick.pz); this.stage = 'toPickup';
      if (this.lineCD <= 0) { this._say(f.who, LINES.wait); }
      return;
    }
    if (input.hornPressed && !this.hurried) { this.hurried = true; P.speed = 5.5; this._say(f.who, LINES.hurry); }
    t.door(_w); P.walkTo(_w.x, _w.z, P.speed);
    if (Math.hypot(P.pos.x - _w.x, P.pos.z - _w.z) < 0.35) this._board();
  }

  _board() {
    const g = this.game, t = this.taxi, f = this.fare;
    this.passenger.show(false); g.audio.door(); t.setBusy(true);
    this.left = (f.rush ? 8 + f.dropDist / 15 : 20 + f.dropDist / 10) * TUNE.timerMul * this.assist;
    this.pickBeacon.hide(); this.sign.hide(); this.dropBeacon.set(f.drop.x, f.drop.z);
    g.ui.setWaypoint({ pos: this.dropPos, label: `${f.drop.icon} ${f.drop.name.replace(/^the /, '')}`, color: DROP });
    this.route = null; this.routeT = 0; this.stage = 'toDropoff';
    if (f.rush) {
      g.ui.showBanner('🔥 RUSH! 🔥', 'No rules this time — GO GO GO!', 3, '#ff5a1f');
      g.audio.fanfare();
      this._say(f.who, `${f.who.hello} ${f.drop.name}, fast! ${LINES.rushGo}`, true);
    } else this._say(f.who, `${f.who.hello} ${f.drop.name}, please.`, true);
    // the next passenger is already waiting: show them greyed on the map
    if (this.fareIdx < FARES - 1 && !this.fares[this.fareIdx + 1]) this.fares[this.fareIdx + 1] = this._makeFare(this.fareIdx + 1, f.drop);
  }

  _toDropoff(dt) {
    const t = this.taxi, f = this.fare;
    this.left -= dt;
    this.hud.timer(this.left, this.driving ? `${f.drop.icon} Take ${f.who.name} to ${f.drop.name}` : '🚕 Get back in the taxi!');
    for (const e of this.rules.events) if (f.rush) this._rushEvent(e); else this._ruleBroken(e);
    if (f.rush) this.stunts.update(dt, this.rules, (text, coins) => this._stunt(text, coins));
    const d = Math.hypot(t.pos.x - f.drop.x, t.pos.z - f.drop.z);
    if (this.driving && d < TUNE.ring && Math.abs(t.speed) < TUNE.stopSpeed) this._payUp();
    else if (this.left <= 0) this._fail('delivery');
  }

  // a normal passenger minds the rules: each slip costs money, never the mission
  _ruleBroken(e) {
    const g = this.game, who = this.fare.who;
    const cost = { redLight: 3, pavement: 1, crash: 2, hop: 1 }[e.type];
    if (!cost) return;
    this.pen += cost; this.broken[e.type] = (this.broken[e.type] || 0) + 1;
    if (e.type === 'redLight') { this.left -= 3; g.audio.tone(180, 0.35, { type: 'square', vol: 0.12 }); }
    const label = { redLight: 'RED LIGHT!', pavement: 'SIDEWALK!', crash: 'OUCH!', hop: 'NO HOPS!' }[e.type];
    g.fx.pop(`${label} -${cost}`, _v.copy(this.taxi.pos).setY(this.taxi.pos.y + 3.4), '#ff6b5e', 2.6);
    if (this.lineCD <= 0) this._say(who, LINES[e.type]);
  }

  _rushEvent(e) {
    if (e.type === 'redLight') this._stunt('WHOOSH!', 1);
    else if (e.type === 'crash' && this.lineCD <= 0) this._say(this.fare.who, LINES.rushCrash[(this.rnd() * LINES.rushCrash.length) | 0]);
  }

  _stunt(text, coins) {
    const g = this.game, room = Math.max(0, TUNE.stuntCap - this.stunts.coins), c = Math.min(coins, room);
    this.stunts.coins += c;
    g.fx.pop(c ? `${text} +${c}` : text, _v.copy(this.taxi.pos).setY(this.taxi.pos.y + 3.6), '#8fe39f', 2.8);
    if (c) g.audio.coin(4 + c);
  }

  _payUp() {
    const g = this.game, t = this.taxi, f = this.fare, P = this.passenger;
    const tip = Math.floor(Math.max(0, this.left) / 4), stunts = f.rush ? this.stunts.coins : 0;
    const fare = Math.max(3, 10 + tip - this.pen) + stunts;
    this.total += fare;
    this.records.push({ who: f.who, place: f.drop, tip, pen: this.pen, stunts, fare, rush: f.rush });
    t.door(_w); P.place(_w.x, _w.z, t.yaw - Math.PI / 2); P.show(true); P.calling = false; P.walkTo(f.drop.px, f.drop.pz);
    t.setBusy(false); g.audio.door(); g.audio.coin(10); g.fx.sparkle(_v.copy(t.pos).setY(2), 0xffe14d, 24);
    g.fx.pop(`+${fare} COINS!`, _v.copy(t.pos).setY(t.pos.y + 3.6), '#ffe14d', 3.2);
    this._say(f.who, LINES.thanks[(this.rnd() * LINES.thanks.length) | 0], true);
    this.dropBeacon.hide(); g.ui.setWaypoint(null); this.hud.timer(null);
    this.stage = 'alighting'; this.alightT = 0; this.route = null;
  }

  _alighting(dt) {
    const P = this.passenger;
    this.alightT += dt;
    if (P.arrived) P.waving = true;
    if (this.alightT < 2.2) return;
    this.leaving.push({ p: P, t: 6 }); this.passenger = null;
    if (this.fareIdx < FARES - 1) this._startFare(this.fareIdx + 1);
    else this._showResults();
  }

  _showResults() {
    const g = this.game, recs = this.records;
    const normalPen = recs.filter((r) => !r.rush).reduce((s, r) => s + r.pen, 0);
    const rushStunts = recs.filter((r) => r.rush).reduce((s, r) => s + r.stunts, 0);
    const allPen = recs.reduce((s, r) => s + r.pen, 0);
    this.stars = normalPen === 0 && rushStunts >= 5 ? 3 : allPen <= 5 ? 2 : 1;
    const rows = recs.map((r, i) => `<tr><td>${i + 1}. ${r.who.icon} ${r.who.name} → ${r.place.icon}${r.rush ? ' 🔥' : ''}</td>`
      + `<td class="n">10 + tip ${r.tip}${r.pen ? ` − ${r.pen}` : ''}${r.stunts ? ` + stunts ${r.stunts}` : ''}</td><td class="n">🪙 ${r.fare}</td></tr>`).join('');
    this.hud.card(`<h2>ALL DELIVERED!</h2><div class="stars">${'⭐'.repeat(this.stars)}${'☆'.repeat(3 - this.stars)}</div>`
      + `<table>${rows}</table><div class="total">Total: 🪙 ${this.total}</div><div class="keys">Press <b>F</b> to finish</div>`, '#ffc91f');
    g.fx.confetti(_v.copy(this.taxi.pos).setY(3)); g.audio.fanfare();
    this.hud.say(DOT, this.stars === 3 ? 'Perfect driving, Taxi 7! Best cabbie in Brick City!' : 'Great job, Taxi 7! All passengers delivered!', 5);
    this.stage = 'results'; this.cardT = 0;
  }

  _results(dt, input) {
    this.cardT += dt;
    if (input.actionPressed && this.cardT > 0.8) this.win({ stars: this.stars, coins: this.total });
  }

  _fail(kind) {
    const g = this.game, f = this.fare, P = this.passenger, t = this.taxi;
    const reason = kind === 'pickup' ? `${f.who.name} took the bus!` : `${f.who.name} got out and walked!`;
    const hint = kind === 'pickup' ? 'Follow the yellow arrow. Stop inside the yellow ring.' : 'Use turbo (Shift) on long, straight roads!';
    if (kind === 'delivery') { t.door(_w); P.place(_w.x, _w.z, t.yaw - Math.PI / 2); P.show(true); }
    P.waving = false; P.calling = false; P.walkTo(P.pos.x + Math.sin(t.yaw) * 25, P.pos.z + Math.cos(t.yaw) * 25, 2.2);
    this.leaving.push({ p: P, t: 8 }); this.passenger = null;
    t.setBusy(false); this.pickBeacon.hide(); this.dropBeacon.hide(); this.sign.hide(); g.ui.setWaypoint(null); this.hud.timer(null); this.route = null;
    this.hud.card(`<h2>OOPS!</h2><div>${reason}</div><div class="hint">💡 ${hint}</div>`
      + `<div class="keys">Press <b>F</b> to try again · <b>H</b> to stop</div>`, '#ff5a1f');
    g.audio.tone(330, 0.25, { to: 160, type: 'triangle', vol: 0.18 });
    g.audio.speak(`Oops! ${reason}`, 1.2, 1, true);
    this.stage = 'failed'; this.failKind = kind; this.cardT = 0;
  }

  _failed(dt, input) {
    this.cardT += dt;
    if (input.actionPressed && this.cardT > 0.6) this._retry();
  }

  _retry() {
    const g = this.game, t = this.taxi, p = g.player, cp = this.cp;
    this.hud.card(null);
    t.place(cp.x, cp.z, cp.yaw);
    if (!this.driving) {
      if (p.state === 'drive') p.exitCar();
      p.enterCar(t); g.ui.setDriving(true); g.ui.setPrompt('');
    }
    g.cam.yaw = t.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
    this.rules = new TaxiRules(g, t);
    this._startFare(this.fareIdx, this.failKind === 'pickup' ? 'reroll' : 'again');
  }

  // ---------------------------------------------------------------- choosing fares
  _makeFare(i, from) {
    const rush = i === this.rushAt;
    let people = POOL.filter((p) => !this.usedPeople.has(p.id) && (rush ? p.rush === true : true));
    if (!people.length) people = POOL.filter((p) => (rush ? p.rush !== false : true));
    const who = people[(this.rnd() * people.length) | 0];
    this.usedPeople.add(who.id);
    // pickup: a front door 300–700 m away by road; drop-off: a place this passenger likes, else any place, else a door
    const pickup = this._choose(HOUSES, field(from.x, from.z), TUNE.pickMin, TUNE.pickMax, false);
    this.usedPlaces.add(pickup.s.id);
    const f2 = field(pickup.s.x, pickup.s.z);
    const drop = this._choose(who.wants.map((id) => DESTS[id]), f2, TUNE.dropMin, TUNE.dropMax, true)
      || this._choose(Object.values(DESTS), f2, TUNE.dropMin, TUNE.dropMax, true)
      || this._choose(HOUSES, f2, TUNE.dropMin, TUNE.dropMax, false);
    this.usedPlaces.add(drop.s.id);
    return { i, rush, who, pick: pickup.s, pickDist: pickup.d, drop: drop.s, dropDist: drop.d };
  }

  // a random unused stop whose road distance is in [lo, hi]; unless strict, widen the band until one fits
  _choose(list, fld, lo, hi, strict) {
    const ok = (s) => !this.usedPlaces.has(s.id) && Math.hypot(s.x - RANK.x, s.z - RANK.z) > 30;
    const scored = list.filter(ok).map((s) => ({ s, d: fld.distTo(s.x, s.z) }));
    for (let w = 0; w < (strict ? 1 : 5); w++) {
      const a = lo * (1 - w * 0.2), b = hi * (1 + w * 0.3), c = scored.filter((x) => x.d >= a && x.d <= b);
      if (c.length) return c[(this.rnd() * c.length) | 0];
    }
    return strict || !scored.length ? null : scored[(this.rnd() * scored.length) | 0];
  }

  // ---------------------------------------------------------------- HUD bits
  _say(who, text, force) {
    if (!force && this.lineCD > 0) return;
    this.hud.say({ name: who.name, icon: who.icon, color: '#2c7be8', pitch: who.pitch }, text);
    this.lineCD = 3;
  }

  _updateRoute(dt) {
    const s = this.stage, f = this.fare, target = s === 'toDropoff' ? f && f.drop : (s === 'toPickup' || s === 'boarding') ? f && f.pick : null;
    if (!target) { this.route = null; return; }
    if ((this.routeT -= dt) > 0 && this.route) return;
    this.routeT = 1;
    this.route = field(this.taxi.pos.x, this.taxi.pos.z).pathTo(target.x, target.z);
  }

  _marks() {
    const s = this.stage, f = this.fare, pins = [];
    if (f && (s === 'toPickup' || s === 'boarding')) pins.push({ x: f.pick.x, z: f.pick.z, color: PICK });
    if (f && s === 'toDropoff') {
      pins.push({ x: f.drop.x, z: f.drop.z, color: DROP, shape: 'flag' });
      const next = this.fares[this.fareIdx + 1];
      if (next) pins.push({ x: next.pick.x, z: next.pick.z, color: '#d8d4e4', faded: true });
    }
    return { route: this.route, routeColor: s === 'toDropoff' ? DROP : PICK, pins, taxi: this.driving ? null : this.taxi.pos };
  }

  _fareHud() {
    const s = this.stage, f = this.fare;
    if (s === 'getIn') { this.hud.fare('🚕 <b>Taxi Dash</b><br>Get in the taxi!'); return; }
    const n = Math.min(this.fareIdx + 1, FARES);
    let html = `🚕 <b>Fare ${n}/${FARES}</b>${f && f.rush && s === 'toDropoff' ? '<span class="rush">🔥 RUSH</span>' : ''}<br>🪙 ${this.total}`;
    if (s === 'toDropoff') html += f.rush ? ` <span class="plus">+${this.stunts.coins} stunts</span>` : this.pen ? ` <span class="minus">−${this.pen}</span>` : '';
    this.hud.fare(html);
  }

  cleanup() {
    const g = this.game, p = g.player;
    this._unhookCar();
    if (p.car === this.taxi) {
      if (p.state === 'drive') { p.exitCar(); g.ui.setDriving(false); }
      p.car = g.car;
    }
    g.ui.setWaypoint(null); g.ui.setPrompt('');
    this.taxi.dispose(); this.hud.dispose(); this.pickBeacon.dispose(); this.dropBeacon.dispose(); this.sign.dispose();
    if (this.passenger) this.passenger.dispose();
    for (const l of this.leaving) l.p.dispose();
    this.passenger = null; this.leaving.length = 0;
  }
}
