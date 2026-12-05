// The police in Part 2: patrol cars driving loops in the south-east, each looking ahead through a cone. The cone is a
// faint triangle of light on the road (and a triangle on the minimap): yellow while patrolling, orange while
// suspicious ("?", a meter fills while Raven is inside it and in plain sight), red while chasing ("!", siren on).
// A chase ends when Raven has been out of sight for a while and far away, or it has gone on too long.
import * as THREE from 'three';
import { angleDiff } from '../../util.js';
import { ax, sz } from '../../world.js';
import { textTexture } from '../../textures.js';
import { STATION } from '../../city/landmarks/police-station.js';
import { lane } from '../m4-transport/gps.js';
import { SirenSound } from '../m4-transport/rules.js';
import { AiCar, Path, loopLane, roadPath } from './ai.js';
import { buildPoliceCar } from './police-car.js';

// REQUEST(WP-C): these are ROUTES.m5PatrolA … E in city/places.js (adventures/city-map.md)
export const LOOPS = {
  A: [[4, 13], [7, 13], [7, 17], [4, 17]],
  B: [[2, 17], [5, 17], [5, 20], [2, 20]],
  C: [[6, 14], [9, 14], [9, 19], [6, 19]],
  D: [[3, 11], [6, 11], [6, 14], [3, 14]],
  E: [[7, 18], [9, 18], [9, 21], [7, 21]],
};
const START = { A: 0.15, B: 0.55, C: 0.35, D: 0.75, E: 0.05 }; // where on its loop each car starts
export const COLORS = { patrol: '#ffd21f', back: '#ffd21f', suspicious: '#ff8a1f', chase: '#ff3030' };
const SIGHT = 70;      // how far a chasing car can still see Raven (any way it looks, if nothing is in between)
const COOL = 3;        // seconds after giving up before a car can get suspicious again

// a flat fan of light: bright at the car, fading out at the far edge
function coneGeometry(len, half) {
  const pos = [0, 0, 0], col = [0.9, 0.9, 0.9], idx = [], N = 10;
  for (let i = 0; i <= N; i++) { const a = -half + (2 * half * i) / N; pos.push(Math.sin(a) * len, 0, Math.cos(a) * len); col.push(0.12, 0.12, 0.12); }
  for (let i = 1; i <= N; i++) idx.push(0, i + 1, i);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
  return g;
}

class Cop {
  constructor(police, id, loop) {
    const g = police.game;
    this.police = police; this.id = id; this.loop = loop; this.via = null;
    this.car = new AiCar(g, buildPoliceCar(), { half: [1.0, 2.3], radius: 1.2, blob: [1.5, 2.6] });
    this.car.gap = 7.5;
    this.state = 'patrol'; this.meter = 0; this.chaseT = 0; this.coolT = 0; this.sees = false; this.lookT = 0;
    this.cone = new THREE.Mesh(police.coneGeo, new THREE.MeshBasicMaterial({ color: COLORS.patrol, vertexColors: true, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    this.cone.renderOrder = 3; g.scene.add(this.cone);
    this.mark = new THREE.Sprite(new THREE.SpriteMaterial({ map: police.tex.q, depthTest: false, transparent: true }));
    this.mark.scale.set(2.4, 2.4, 1); this.mark.renderOrder = 21; this.mark.visible = false; g.scene.add(this.mark);
  }
  get color() { return COLORS[this.state]; }
  patrol(cruise) { this.car.follow(this.loop, { cruise, turnSpeed: 6, lights: true }); this.via = null; }
  dispose() {
    const s = this.police.game.scene;
    this.car.dispose(); s.remove(this.cone); this.cone.material.dispose(); s.remove(this.mark); this.mark.material.dispose();
  }
}

export class Police {
  // tune: { cars: ['A', …], len, half (radians), spot (s), chase (m/s), giveUp (s), bumps, patrol (m/s) }
  constructor(game, bike, tune) {
    this.game = game; this.bike = bike; this.tune = tune; this.cops = []; this.events = [];
    this.coneGeo = coneGeometry(tune.len, tune.half);
    this.tex = {
      q: textTexture('?', { w: 128, h: 128, color: '#ffb31f', stroke: '#1d1530', size: 110, italic: false }),
      x: textTexture('!', { w: 128, h: 128, color: '#ff3030', stroke: '#ffffff', size: 110, italic: false }),
    };
    this.siren = new SirenSound(game.audio);
    this.loops = Object.fromEntries(Object.entries(LOOPS).map(([k, v]) => [k, new Path(loopLane(v), true)]));
    this.spotted = 0; this.bumps = []; this.caught = false; this.unseenT = 0; this.t = 0;
  }

  get chasing() { let n = 0; for (const c of this.cops) if (c.state === 'chase') n++; return n; }

  // the patrols on their loops, and one more car out of the station's yard (it joins loop B)
  start({ station = true } = {}) {
    this.clear();
    const T = this.tune;
    for (const id of T.cars) {
      const cop = new Cop(this, id, this.loops[id]), at = cop.loop.at(cop.loop.len * START[id]);
      cop.car.place(at.x, at.z, Math.atan2(at.dx, at.dz)); cop.patrol(T.patrol);
      this.cops.push(cop);
    }
    if (station) {
      const cop = new Cop(this, 'station', this.loops.B), S = STATION;
      cop.car.place(S.car.x, S.car.z, S.car.yaw);
      cop.via = new Path([{ x: S.car.x, z: S.car.z }, { x: S.car.x + 4, z: S.car.z + 8 }, { x: S.gate.x - 4, z: S.gate.z }, { x: S.gate.x + 4, z: S.gate.z },
        ...lane([{ x: ax(3), z: S.gate.z }, { x: ax(3), z: sz(17) }, { x: ax(4), z: sz(17) }])]);
      cop.car.follow(cop.via, { s: 0, cruise: T.patrol, turnSpeed: 5, lights: true });
      this.cops.push(cop);
    }
    for (const c of this.cops) c.car.avoid = this.cops.map((o) => o.car).filter((o) => o !== c.car).concat(this.extraAvoid || []);
    this.spotted = 0; this.bumps.length = 0; this.caught = false; this.unseenT = 0; this.t = 0;
  }

  // inside the cone and nothing solid in between
  sees(cop, p) {
    const c = cop.car, dx = p.x - c.pos.x, dz = p.z - c.pos.z, d = Math.hypot(dx, dz);
    if (d > this.tune.len) return false;
    if (d < 1) return true;
    if (Math.abs(angleDiff(c.yaw, Math.atan2(dx, dz))) > this.tune.half) return false;
    return this._clear(c, p, d, dx, dz);
  }
  _clear(c, p, d, dx, dz) {
    const ey = c.pos.y + 1.5, ty = p.y + 1.1;
    return this.game.world.rayDist(c.pos.x, ey, c.pos.z, dx / d, (ty - ey) / d, dz / d, d) >= d - 1.2;
  }
  // a chasing car still sees Raven: close, any direction, nothing in between
  inSight(cop, p) {
    const c = cop.car, dx = p.x - c.pos.x, dz = p.z - c.pos.z, d = Math.hypot(dx, dz);
    return d < 1 || (d < SIGHT && this._clear(c, p, d, dx, dz));
  }

  // grace: nobody can spot Raven yet; hidden: in the car-wash tunnel (or the garage); shadow: park or alley (half as fast)
  update(dt, { grace = false, hidden = false, shadow = false } = {}) {
    const T = this.tune, p = this.bike.pos, ev = this.events; ev.length = 0;
    this.t += dt;
    let anySees = false;
    for (const cop of this.cops) {
      const car = cop.car;
      car.update(dt);
      if (cop.via && car.path === cop.via && cop.via.len - car.s < 25) cop.patrol(T.patrol); // out of the station, onto loop B
      if (cop.state === 'back' && car.path !== cop.loop && (car.done || car.path.len - car.s < 6)) { cop.patrol(T.patrol); cop.state = 'patrol'; }
      cop.coolT -= dt;
      // looking: ten times a second is plenty
      if ((cop.lookT -= dt) <= 0) {
        cop.lookT = 0.1;
        const near = Math.abs(p.x - car.pos.x) < SIGHT && Math.abs(p.z - car.pos.z) < SIGHT;
        cop.sees = !hidden && !grace && near && (cop.state === 'chase' ? this.inSight(cop, p) : cop.coolT <= 0 && this.sees(cop, p));
      }
      if (cop.state === 'chase') { cop.chaseT += dt; if (cop.sees) anySees = true; continue; }
      if (cop.sees) {
        cop.meter = Math.min(1, cop.meter + (dt / T.spot) * (shadow ? 0.5 : 1));
        if (cop.state !== 'suspicious') { cop.state = 'suspicious'; car.cruise = Math.min(car.cruise, 6); ev.push({ type: 'suspicious', cop }); }
        if (cop.meter >= 1) this._chase(cop);
      } else if (cop.state === 'suspicious') {
        cop.meter -= 0.5 * dt;
        if (cop.meter <= 0) { cop.meter = 0; cop.state = car.path === cop.loop ? 'patrol' : 'back'; car.cruise = T.patrol; }
      }
    }
    // chases end when Raven is out of sight of every chasing car for 6 s and far away, or after giveUp seconds
    this.unseenT = anySees ? 0 : this.unseenT + dt;
    for (const cop of this.cops) {
      if (cop.state !== 'chase') continue;
      const d = Math.hypot(p.x - cop.car.pos.x, p.z - cop.car.pos.z);
      if ((this.unseenT > 6 && d > 60) || cop.chaseT > T.giveUp) this._lose(cop);
    }
    this.siren.update(dt, this.chasing > 0);
    this._draw();
  }

  _chase(cop) {
    cop.state = 'chase'; cop.meter = 1; cop.chaseT = 0; this.unseenT = 0; this.spotted++;
    cop.car.chase(this.bike, this.tune.chase); cop.car.setFlash(true); cop.car.avoid = [];
    this.events.push({ type: 'chase', cop });
  }

  _lose(cop) {
    const car = cop.car, at = cop.loop.at(cop.loop.project(car.pos.x, car.pos.z).s);
    cop.state = 'back'; cop.meter = 0; cop.coolT = COOL; car.setFlash(false);
    car.target = null; car.follow(roadPath(car.pos, at), { s: 0, cruise: this.tune.patrol, turnSpeed: 6, lights: true });
    car.avoid = this.cops.map((o) => o.car).filter((o) => o !== car).concat(this.extraAvoid || []);
    this.events.push({ type: 'lost', cop });
    if (!this.chasing) this.events.push({ type: 'clear' });
  }

  // a chasing car touched the bike: it backs off for a moment; enough bumps in a short time and Raven is caught
  bump(cop) {
    cop.car.stun = 1.2;
    this.bumps.push(this.t);
    while (this.bumps.length && this.t - this.bumps[0] > 5) this.bumps.shift();
    if (this.bumps.length >= this.tune.bumps) this.caught = true;
  }

  // everyone stops where they are (fail and win screens)
  halt() { for (const c of this.cops) { c.car.stopped = true; } this.siren.update(0, false); }

  // cones on the road, "?" and "!" over the cars
  _draw() {
    for (const cop of this.cops) {
      const car = cop.car, f = 1.8;
      cop.cone.position.set(car.pos.x + Math.sin(car.yaw) * f, car.pos.y + 0.32, car.pos.z + Math.cos(car.yaw) * f);
      cop.cone.rotation.y = car.yaw;
      cop.cone.material.color.set(cop.color);
      const on = cop.state === 'suspicious' || cop.state === 'chase';
      cop.mark.visible = on;
      if (on) {
        cop.mark.material.map = cop.state === 'chase' ? this.tex.x : this.tex.q;
        const s = cop.state === 'chase' ? 2.6 + Math.sin(this.t * 10) * 0.25 : 1.4 + cop.meter * 1.4;
        cop.mark.scale.set(s, s, 1); cop.mark.position.set(car.pos.x, car.pos.y + 4.2, car.pos.z);
      }
    }
  }

  // for the minimap: one triangle per car
  cones() { return this.cops.map((c) => ({ x: c.car.pos.x, z: c.car.pos.z, yaw: c.car.yaw, len: this.tune.len, half: this.tune.half, color: c.color, state: c.state, meter: c.meter })); }
  // the strongest "they are looking at you" right now (0 … 1; 1 while chased)
  get alarm() { let m = 0; for (const c of this.cops) m = Math.max(m, c.state === 'chase' ? 1 : c.meter); return m; }

  clear() { for (const c of this.cops) c.dispose(); this.cops.length = 0; this.siren.update(0, false); }
  dispose() { this.clear(); this.coneGeo.dispose(); this.tex.q.dispose(); this.tex.x.dispose(); }
}
