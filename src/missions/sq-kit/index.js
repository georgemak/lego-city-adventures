// The side quests' toolkit. Phase 1 (garage, HUD, figures …) is not built yet, so this does the little the side
// quests need without touching shared files: it hooks into the game at runtime, once, the first time a side quest
// is loaded (each side quest's static decorate() calls getKit(game)).
//   - extra vehicles the player can drive (garbage truck, helicopter): C gets in and out, they update every frame
//   - timed buffs (Power Pup speed, Bouncy jumps) and floaty gravity while holding balloons
//   - dirt on the hero's car, cleaned at the car wash
//   - "ambient" updates for scenery that moves even when no quest runs (Frank flipping sausages, car-wash brushes)
//   - extra icons on the minimap, and the side-quest HUD (hud.js)
//   - starting side quests at their counters in free play (spot())
// REQUEST(WP-A/WP-B): replace the hooks with garage.update / ui markers / player.speedMul … when those exist.
import * as THREE from 'three';
import { Mission } from '../mission.js';
import { SideHud } from './hud.js';
import { mapIcon } from './bits.js';
import { clamp } from '../../util.js';

const R = 0.7, GRAV = 32; // the player's collision radius and gravity (player.js)
const MUD = new THREE.Color(0x6b4a2b);
const _c = new THREE.Vector3(), _v = new THREE.Vector3();

let kit = null;
export function getKit(game) { if (!kit || kit.g !== game) kit = new Kit(game); return kit; }

class Kit {
  constructor(game) {
    this.g = game; this.hud = new SideHud();
    this.extras = [];          // vehicles besides the hero's car
    this.ambient = new Set();  // fn(dt) called every frame while playing
    this.mapDraws = new Set(); // fn(g, ui) drawn over the minimap
    this.buffs = new Map();    // kind → { mul, t, secs, icon, label, color, onEnd }
    this.gravMul = 1;
    this.spots = []; this.freeT = 0; // where side quests start in free play (spot())
    this.wasDriving = false; this.prevState = game.player.state;
    this.shineT = 0; this.tintT = 0; this.sparkT = 0;
    this._hookCar(); this._hookEngine(); this._hookMap(); this._mudSpots();
  }

  // ---------------------------------------------------------------- hooks
  // The hero car's update runs right before the player's, every frame in play: the perfect moment for us too.
  _hookCar() {
    const car = this.g.car, orig = car.update;
    car.update = (dt, input) => {
      orig.call(car, dt, input);
      try { this.tick(dt, input); } catch (e) { console.error(e); }
    };
  }
  // the engine hum follows whatever the player is driving
  _hookEngine() {
    const a = this.g.audio, orig = a.engine;
    a.engine = (on, speed, turbo) => {
      const p = this.g.player, v = p.state === 'drive' ? p.car : null;
      if (v && v !== this.g.car) { speed = v.speed; turbo = v.turbo; if (v.quiet) on = false; }
      orig.call(a, on, speed, turbo);
    };
  }
  _hookMap() {
    const ui = this.g.ui, orig = ui._drawMap;
    ui._drawMap = (player, car) => {
      orig.call(ui, player, car);
      const g = ui.mctx;
      for (const v of this.extras) if (!v.driven && v.mapIcon) mapIcon(g, ui, v.pos.x, v.pos.z, v.mapIcon, '#fff', 5);
      for (const d of this.mapDraws) d(g, ui);
    };
  }

  // ---------------------------------------------------------------- every frame (before the player moves)
  tick(dt, input) {
    const g = this.g, p = g.player;
    const driving = p.state === 'drive';
    // a vehicle that will not let you out yet (the helicopter in the air): straight back in
    if (!driving && this.wasDriving && this.extras.includes(p.car) && p.car.noExit && p.car.noExit()) {
      p.enterCar(p.car); this.hud.toast(p.car.noExitText || 'Land first!', '#e8352c');
    } else if (!driving && !this.wasDriving && input.vehiclePressed && (p.state === 'ground' || p.state === 'air')) {
      const v = this.nearest(p.pos);
      if (v) this.enter(v);
    }
    if (p.state !== 'drive' && this.extras.includes(p.car)) p.car = g.car; // out of one of ours: the hero car is the one you bump into
    if (p.state !== 'drive') {
      const v = this.nearest(p.pos);
      if (v) g.ui.setPrompt(`🔑 Press <b>C</b> to ${v.verb || 'drive'} the ${v.label || 'vehicle'}!`);
    }
    this._spots(dt, input);
    for (const v of this.extras) v.update(dt, input);
    // a vehicle with its own controls shows them in the key bar
    if (p.state === 'drive' && p.car && p.car.keys && g.ui.keys && g.ui.keys.innerHTML !== p.car.keys) g.ui.keys.innerHTML = p.car.keys;
    // you can't walk through our vehicles either
    if (p.state !== 'drive' && p.state !== 'mantle') {
      _c.set(p.pos.x, p.pos.y + R, p.pos.z);
      for (const v of this.extras) if (v.pushOut(_c, R, p.vel)) p.pos.set(_c.x, _c.y - R, _c.z);
    }
    this._buffs(dt);
    this._dirt(dt);
    for (const f of this.ambient) f(dt);
    this.hud.update(dt);
    this.wasDriving = p.state === 'drive';
  }

  // ---------------------------------------------------------------- vehicles
  addVehicle(v) { if (!this.extras.includes(v)) this.extras.push(v); return v; }
  removeVehicle(v) {
    const i = this.extras.indexOf(v); if (i < 0) return;
    const p = this.g.player;
    if (p.state === 'drive' && p.car === v) { p.exitCar(); p.car = this.g.car; }
    this.extras.splice(i, 1);
  }
  nearest(pos) {
    let best = null, bd = 1e9;
    for (const v of this.extras) {
      if (v.enterable === false || v.driven || !v.inReach(pos)) continue;
      const d = Math.hypot(pos.x - v.pos.x, pos.z - v.pos.z); if (d < bd) { bd = d; best = v; }
    }
    return best;
  }
  enter(v) {
    const g = this.g;
    if (g.player.state === 'drive') g.player.exitCar();
    g.player.enterCar(v); g.audio.door();
    g.cam.yaw = v.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.idle = 1;
  }

  // ---------------------------------------------------------------- starting side quests in the world
  // In free play, standing at a quest's counter (or driving into its lane, drive: true) offers it, and F starts it.
  // The quest's first frame sees the same F, so one press also orders. cant() may return why not (no coins).
  spot(id, at, r, text, { drive = false, cant = null } = {}) { this.spots.push({ id, at, r, text, drive, cant }); }
  _spots(dt, input) {
    const g = this.g, p = g.player;
    if (g.missions.active || g.quiz.active) { this.freeT = 0; return; }
    if ((this.freeT += dt) < 1) return; // not at once: the F that closed a results card must not start the next one
    const at = p.state === 'drive' ? p.car.pos : p.pos;
    for (const s of this.spots) {
      if ((p.state === 'drive') !== s.drive || Math.hypot(at.x - s.at.x, at.z - s.at.z) > s.r || at.y > 4) continue; // not flying over it
      const why = s.cant && s.cant();
      g.ui.setPrompt(why || s.text);
      if (!why && input.actionPressed) g.missions.start(s.id);
      return;
    }
  }

  // ---------------------------------------------------------------- buffs
  // kind 'speed' (run faster) or 'jump' (jump higher). The same kind again (a hot dog after an ice cream) doesn't add
  // up, so jumps stay sane: the bigger boost wins, and it lasts the longer of the two times.
  buff(kind, mul, secs, { icon = '⭐', label = '', color = '#ffe14d', onEnd = null } = {}) {
    const old = this.buffs.get(kind);
    const t = Math.max(secs, old ? old.t : 0);
    if (old && old.mul > mul) { old.t = t; old.secs = Math.max(old.secs, t); return; }
    this.buffs.set(kind, { mul, t, secs: t, icon, label, color, onEnd });
  }
  hasBuff(kind) { return this.buffs.has(kind); }
  _buffs(dt) {
    const g = this.g, p = g.player, w = g.world;
    for (const [kind, b] of this.buffs) {
      b.t -= dt;
      this.hud.meter('buff-' + kind, { icon: b.icon, label: b.label, value: b.t / b.secs, color: b.color });
      if (b.t <= 0) { this.buffs.delete(kind); this.hud.meter('buff-' + kind, null); if (b.onEnd) b.onEnd(); }
    }
    const sp = this.buffs.get('speed'), jp = this.buffs.get('jump');
    // faster legs: move a bit further each frame, with the same collision the player uses
    if (sp && p.state === 'ground') {
      _c.set(p.pos.x + p.vel.x * (sp.mul - 1) * dt, p.pos.y + R, p.pos.z + p.vel.z * (sp.mul - 1) * dt);
      w.collideSphere(_c, R); p.pos.x = _c.x; p.pos.z = _c.z;
      if (Math.hypot(p.vel.x, p.vel.z) > 4 && Math.random() < dt * 14) g.fx.sparkle(_v.set(p.pos.x, p.pos.y + 0.2, p.pos.z), 0xffd23d, 2);
    }
    // a jump just started (ground last frame, air now, going up fast): boost it
    if (jp && p.state === 'air' && this.prevState === 'ground' && p.vel.y > 8) { p.vel.y *= jp.mul; g.audio.boing(); }
    if (this.gravMul < 1 && p.state === 'air') { p.vel.y += GRAV * (1 - this.gravMul) * dt; if (p.vel.y < -7) p.vel.y = -7; }
    this.prevState = p.state;
  }

  // ---------------------------------------------------------------- dirt and shine on the hero's car
  _mudSpots() {
    const car = this.g.car, grp = (this.mud = new THREE.Group()), m = new THREE.MeshLambertMaterial({ color: 0x5a3c22 });
    const spots = [[1.03, 0.55, -1.6], [1.03, 0.7, -0.6], [1.03, 0.5, 0.5], [1.03, 0.62, 1.5], [-1.03, 0.6, -1.3], [-1.03, 0.5, -0.2], [-1.03, 0.68, 0.9], [-1.03, 0.52, 1.8],
      [0.5, 0.88, 1.9], [-0.45, 0.9, 1.4], [0.3, 1.21, -1.7], [-0.6, 1.2, -1.4], [0.7, 0.45, -2.27], [-0.7, 0.45, 2.27]];
    spots.forEach(([x, y, z], i) => {
      const side = Math.abs(x) > 1, end = Math.abs(z) > 2.2, s = 0.28 + ((i * 37) % 10) / 30;
      const b = new THREE.Mesh(new THREE.BoxGeometry(side ? 0.04 : s, end ? s * 0.7 : side ? s * 0.7 : 0.04, end ? 0.04 : s), m);
      b.position.set(x, y, z); b.visible = false; grp.add(b);
    });
    car.root.add(grp);
  }
  get dirt() { return this.g.save.carDirt || 0; }
  _dirt(dt) {
    const g = this.g, car = g.car, s = g.save;
    if (s.carDirt == null) s.carDirt = 0;
    const sp = Math.abs(car.speed || 0);
    if (sp > 0.5 && car.driven) {
      const off = g.world.groundHeight(car.pos.x, car.pos.z) > 0.1; // pavement, park, promenade
      s.carDirt = Math.min(1, s.carDirt + sp * dt * 0.0002 * (off ? 4 : 1));
    }
    if ((this.tintT -= dt) <= 0 && car.mA) {
      this.tintT = 0.25;
      const d = s.carDirt, a = Math.max(0, d - 0.1) * 0.65;
      if (car.setDirt) { if (car.dirtAmount !== a) car.setDirt(MUD, a); } // mud over whatever paint the car has
      else { car.mA.color.set(s.shirt).lerp(MUD, a); car.mB.color.set(s.pants).lerp(MUD, a); }
      this.mud.children.forEach((b, i) => { b.visible = d > 0.12 + i * 0.06; });
      const shiny = this.shineT > 0;
      car.mA.roughness = shiny ? 0.08 : 0.35; car.mA.metalness = shiny ? 0.25 : 0;
      car.mB.roughness = shiny ? 0.1 : 0.4; car.mB.metalness = shiny ? 0.2 : 0;
    }
    this._shine(dt);
  }
  _shine(dt) {
    if (this.shineT <= 0) return;
    this.shineT -= dt; this.sparkT -= dt;
    const v = this.shineVehicle || this.g.car;
    if (this.sparkT <= 0) {
      this.sparkT = 0.22;
      const a = Math.random() * Math.PI * 2;
      this.g.fx.sparkle(_v.set(v.pos.x + Math.cos(a) * 1.1, v.pos.y + 0.8 + Math.random() * 0.8, v.pos.z + Math.sin(a) * 2), 0xffffff, 3);
    }
  }
  // a vehicle comes out of the car wash: clean, and sparkly for a while
  clean(v, secs = 120) {
    if (v === this.g.car) { this.g.save.carDirt = 0; this.tintT = 0; }
    else if ('dirt' in v) v.dirt = 0;
    this.shineVehicle = v; this.shineT = secs; this.tintT = 0;
  }
  dirtOf(v) { return v === this.g.car ? this.dirt : (v.dirt || 0); }

  // ---------------------------------------------------------------- little helpers for quests
  say(who, text, secs) {
    text = text.replace(/\{name\}/g, this.g.save.name || 'friend'); // the speech box shows the name too, not only the voice
    this.hud.say(who, text, secs || Math.min(7, 2 + text.length / 16));
    this.g.audio.speak(text, who.pitch || 1, who.rate || 1);
  }
  pay(n) {
    const s = this.g.save;
    if ((s.coins || 0) < n) return false;
    s.coins -= n; this.g.persist(); this.g.audio.coin(1); this.hud.toast(`-${n} 🪙`, '#c98a00'); this.hud.coins(s.coins);
    return true;
  }
  give(n) { const s = this.g.save; s.coins = (s.coins || 0) + n; this.g.persist(); this.g.audio.coin(4); this.hud.toast(`+${n} 🪙`, '#c98a00'); this.hud.coins(s.coins); }
  sticker(id) { const s = this.g.save; s.stickers = s.stickers || []; if (!s.stickers.includes(id)) { s.stickers.push(id); this.g.persist(); return true; } return false; }
  celebrate(big, sub, color = '#ffe14d', at = null) {
    const g = this.g, p = at || g.player.pos;
    g.ui.showBanner(big, sub, 3.5, color); g.audio.fanfare(); g.fx.confetti(_v.set(p.x, p.y + 2.5, p.z), 110);
  }
}

// ---------------------------------------------------------------- the base class for side quests
// Stages are plain strings: this.go('pay') switches, this.st counts seconds in the current stage.
export class SideQuest extends Mission {
  static decorate(game) { getKit(game); }

  begin(checkpoint) {
    this.kit = getKit(this.game); this.hud = this.kit.hud;
    this.hud.coins(this.game.save.coins || 0);
    this._draws = []; this._ambient = []; this._wp = null; this.lockAt = null;
    this.stage = ''; this.st = 0; this._result = null; this._coins0 = this.game.save.coins || 0;
    this.start(checkpoint);
  }
  start() {}

  // The end: the result is saved at once, then a card shows the stars, the coins earned since the start and an
  // optional note while the closing line plays. F, or a few seconds, ends the quest.
  win(result = {}) {
    if (this._result) return;
    const g = this.game, earned = (g.save.coins || 0) + (result.coins || 0) - this._coins0;
    g.missions.record(this.meta.id, result);
    this._result = result; this._resultT = 0; this.lockAt = null;
    for (const d of this._draws) this.kit.mapDraws.delete(d);
    for (const f of this._ambient) this.kit.ambient.delete(f);
    this.objective(''); this.waypoint(null); this.hud.coins(g.save.coins || 0);
    this.hud.results({ title: this.meta.title, color: this.meta.color, stars: result.stars, coins: earned, note: result.note });
  }

  _tick(dt) {
    if (this._result) { // only the card is left; the quest's own update is over, its figures still move
      this._resultT += dt;
      for (const o of this._owned) if (o.update) o.update(dt);
      if ((this._resultT > 0.8 && this.input.actionPressed) || this._resultT > 8) this.game.missions.stop();
      return;
    }
    this.st += dt; super._tick(dt); if (this.lockAt) this._lock(); this._strand(dt);
  }

  // A hero who got out on a roof and stepped off can't climb back to the helicopter: after a few seconds down
  // below it, they are put back beside it.
  _strand(dt) {
    const h = this.heli, p = this.game.player;
    if (!h || p.state === 'drive' || !h.landed || h.pos.y - p.pos.y < 6) { this.strandT = 0; return; }
    if ((this.strandT = (this.strandT || 0) + dt) < 4) return;
    this.strandT = 0; p.teleport(h.exitSpot(_v));
    this.game.fx.sparkle(_v, 0x7fd4ff, 16); this.hud.toast('Back to the helicopter!', '#2c7be8');
  }
  go(stage) { this.stage = stage; this.st = 0; }
  say(who, text, secs) { this.kit.say(who, text, secs); }
  objective(text) { this.hud.objective(text); }
  toast(t, c) { this.hud.toast(t, c); }
  near(pos, r) { const p = this.game.player.pos; return Math.hypot(p.x - pos.x, p.z - pos.z) < r && Math.abs(p.y - (pos.y || p.y)) < 4; }
  onFoot() { const s = this.game.player.state; return s === 'ground' || s === 'air' || s === 'mantle'; }
  prompt(text) { this.game.ui.setPrompt(text); }
  get input() { return this.game.input; }
  waypoint(pos, label, color = '#ff5fd6') {
    this._wp = pos ? { pos: new THREE.Vector3(pos.x, (pos.y || 0) + 1.5, pos.z), label, color } : null;
    this.game.ui.setWaypoint(this._wp);
  }
  mapDraw(fn) { this.kit.mapDraws.add(fn); this._draws.push(fn); return fn; }
  every(fn) { this.kit.ambient.add(fn); this._ambient.push(fn); return fn; }
  // keep the hero standing on one spot while a choice panel is open
  lock(pos) { const p = this.game.player; this.lockAt = pos ? { x: pos.x, z: pos.z, yaw: p.yaw } : null; }
  _lock() { const p = this.game.player, l = this.lockAt; if (p.state === 'drive') return; p.pos.x = l.x; p.pos.z = l.z; p.vel.x = p.vel.z = 0; p.yaw = l.yaw; }
  // walk the player figure's face towards something
  face(x, z) { const p = this.game.player; p.yaw = Math.atan2(x - p.pos.x, z - p.pos.z); if (this.lockAt) this.lockAt.yaw = p.yaw; }

  cleanup() {
    for (const d of this._draws || []) this.kit.mapDraws.delete(d);
    for (const f of this._ambient || []) this.kit.ambient.delete(f);
    if (this.hud) { this.hud.clear(); }
    if (this._wp) this.game.ui.setWaypoint(null);
    this.lockAt = null;
    this.end();
  }
  end() {}
}

export { clamp };
