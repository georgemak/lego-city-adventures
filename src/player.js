// Player controller: walk, run, jump, step up onto low things, drive the car + procedural animation.
import * as THREE from 'three';
import { clamp, damp, lerp, smooth, angleLerp } from './util.js';
import { buildCitizen } from './models.js';
import { WATER_Y, HW, HL, SHORE } from './world.js';

const R = 0.7, GRAV = 32, WALK = 9, RUN = 14, JUMP = 11;
const _c = new THREE.Vector3(), _a = new THREE.Vector3(), _e = new THREE.Euler(), _q = new THREE.Quaternion();

export class Player {
  constructor(scene, world, fx, audio, colA = 0xe8352c, colB = 0x2c7be8) {
    this.scene = scene; this.world = world; this.fx = fx; this.audio = audio;
    this.pos = world.spawn.clone(); this.vel = new THREE.Vector3();
    this.center = new THREE.Vector3();
    this.yaw = 0; this.state = 'air'; this.airTime = 1; this.coyote = 0; this.speed = 0;
    this.c = { ground: false, wall: false, nx: 0, nz: 0, box: null }; this.wallImpact = 0;
    this.wn = new THREE.Vector3(1, 0, 0);
    this.mant = { from: new THREE.Vector3(), to: new THREE.Vector3(), t: 0, dur: 0.3, keep: 4 };
    this.squash = 0; this.animT = 0; this.runPh = 0;
    this.car = null; this.props = null;
    this.events = []; // consumed by main (e.g. 'jump')
    this.setColors(colA, colB);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(0.75, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.renderOrder = 2; scene.add(this.blob);
  }

  setColors(colA, colB) {
    if (this.model) this.scene.remove(this.model.root);
    this.model = buildCitizen(colA, colB);
    this.model.root.scale.setScalar(0.88);
    this.scene.add(this.model.root);
  }

  setNight(n) { const m = this.model; m.mA.emissive.copy(m.mA.color); m.mB.emissive.copy(m.mB.color); m.mA.emissiveIntensity = m.mB.emissiveIntensity = n * 0.28; }

  teleport(p) { this.pos.copy(p); this.vel.set(0, 0, 0); this.state = 'air'; this.airTime = 1; }

  update(dt, input, cam) {
    const v = this.vel, p = this.pos;
    const sy = Math.sin(cam.yaw), cy = Math.cos(cam.yaw);
    const mx = -sy * input.moveY + cy * input.moveX, mz = -cy * input.moveY - sy * input.moveX;
    const mlen = Math.hypot(mx, mz);
    this.wallImpact = 0;
    const fall = -v.y;

    switch (this.state) {
      case 'ground': this._ground(dt, input, mx, mz, mlen); break;
      case 'air': this._air(dt, input, mx, mz, mlen, fall); break;
      case 'mantle': this._mantleStep(dt); break;
      case 'drive': this.car.seat(p); v.copy(this.car.vel); this.yaw = this.car.yaw; break;
    }
    const free = this.state !== 'drive' && this.state !== 'mantle';
    if (free) this._dynamic();
    // fell in the water: climb back out onto the nearest bit of promenade
    if (free && p.y < WATER_Y + 0.3) {
      _a.set(p.x, WATER_Y + 0.2, p.z); this.fx.splash(_a, 50); this.audio.splash();
      const ex = HW + SHORE - 1.5, ez = HL + SHORE - 1.5;
      p.set(clamp(p.x, -ex, ex), 0.2, clamp(p.z, -ez, ez)); v.set(0, 0, 0); this.state = 'air'; this.airTime = 0;
    }
    if (p.x > HW + 980) { p.x = HW + 980; if (v.x > 0) v.x = 0; } // far east shore: keep inside the play area
    this.center.set(p.x, p.y + R, p.z);
    this.speed = v.length();
    this._animate(dt, mlen);
  }

  enterCar(car) { this.car = car; car.driven = true; this.state = 'drive'; car.seat(this.pos); this.vel.set(0, 0, 0); }
  exitCar() {
    const car = this.car; car.driven = false; car.exitSpot(this.pos);
    this.vel.set(car.vel.x * 0.4, 5, car.vel.z * 0.4); this.yaw = car.yaw; this.state = 'air'; this.airTime = 0;
  }

  _move(dt) {
    const v = this.vel, p = this.pos, w = this.world;
    const steps = clamp(Math.ceil((v.length() * dt) / 0.45), 1, 6), h = dt / steps;
    let ground = false, wall = false, nx = 0, nz = 0, box = null;
    for (let s = 0; s < steps; s++) {
      p.addScaledVector(v, h);
      _c.set(p.x, p.y + R, p.z);
      const r = w.collideSphere(_c, R);
      p.set(_c.x, _c.y - R, _c.z);
      if (r.ground) { ground = true; if (v.y < 0) v.y = 0; }
      if (r.ceil && v.y > 0) v.y = 0;
      if (r.wall) {
        wall = true; nx = r.nx; nz = r.nz; box = r.box;
        const vn = v.x * nx + v.z * nz;
        if (vn < 0) { this.wallImpact = Math.max(this.wallImpact, -vn); v.x -= nx * vn; v.z -= nz * vn; }
      }
      const gh = w.groundHeight(p.x, p.z);
      if (gh > -10 && p.y <= gh) { p.y = gh; ground = true; if (v.y < 0) v.y = 0; }
    }
    const c = this.c; c.ground = ground; c.wall = wall; c.nx = nx; c.nz = nz; c.box = box;
  }

  _ground(dt, input, mx, mz, mlen) {
    const v = this.vel, max = input.sprint ? RUN : WALK;
    v.x = damp(v.x, mx * max, 12, dt); v.z = damp(v.z, mz * max, 12, dt); v.y = -3;
    if (mlen > 0.1) this.yaw = angleLerp(this.yaw, Math.atan2(mx, mz), 1 - Math.exp(-14 * dt));
    if (input.jumpPressed) {
      v.y = JUMP; this.state = 'air'; this.airTime = 0; this.squash = -0.3; this.audio.jump(); this.events.push('jump');
      this._move(dt); return;
    }
    this._move(dt);
    const c = this.c;
    // walking into something knee-to-chest high: climb up onto it
    if (c.wall && c.box && -(mx * c.nx + mz * c.nz) > 0.5) {
      const lift = c.box.maxY - this.pos.y;
      if (lift > 0.3 && lift < 1.6 && this._mantle(c.nx, c.nz, c.box.maxY)) return;
    }
    if (!c.ground) { this.coyote += dt; if (this.coyote > 0.12) { this.state = 'air'; this.airTime = 0.2; v.y = Math.max(v.y, -1); } } else this.coyote = 0;
  }

  _air(dt, input, mx, mz, mlen, fall) {
    const v = this.vel;
    this.airTime += dt;
    v.y = Math.max(-60, v.y - GRAV * dt);
    const hs = Math.hypot(v.x, v.z);
    if (mlen > 0.05) {
      v.x += mx * 22 * dt; v.z += mz * 22 * dt;
      const ns = Math.hypot(v.x, v.z), cap = Math.max(hs, WALK);
      if (ns > cap) { v.x *= cap / ns; v.z *= cap / ns; }
    }
    if (hs > 2) this.yaw = angleLerp(this.yaw, Math.atan2(v.x, v.z), 1 - Math.exp(-9 * dt));
    this._move(dt);
    const c = this.c;
    if (c.ground) { this._land(fall); return; }
    // a ledge within reach of the hands: pull up onto it
    if (c.wall && c.box) {
      const lift = c.box.maxY - this.pos.y, into = -(mx * c.nx + mz * c.nz);
      if (lift > 0.3 && lift < 2.0 && (into > 0.2 || this.wallImpact > 2.5)) this._mantle(c.nx, c.nz, c.box.maxY);
    }
  }

  _mantle(nx, nz, topY) {
    const p = this.pos, v = this.vel, w = this.world, tx = p.x - nx * 1.6, tz = p.z - nz * 1.6;
    if (!w.pointInside(tx, topY - 0.1, tz) || w.pointInside(tx, topY + 0.9, tz) || w.pointInside(tx, topY + 1.8, tz)) return false;
    const m = this.mant, lift = topY - p.y;
    m.from.copy(p); m.to.set(tx, topY + 0.03, tz); m.t = 0; m.dur = 0.25 + clamp(lift, 0, 2) * 0.08;
    m.keep = clamp(Math.hypot(v.x, v.z), 2, 6);
    this.wn.set(nx, 0, nz); this.state = 'mantle'; this.yaw = Math.atan2(-nx, -nz); v.set(0, 0, 0);
    this.audio.hup();
    return true;
  }

  _mantleStep(dt) {
    const m = this.mant, p = this.pos;
    m.t += dt; const u = Math.min(1, m.t / m.dur);
    const uy = smooth(Math.min(1, u * 1.6)), uh = smooth(clamp((u - 0.25) / 0.75, 0, 1));
    p.set(lerp(m.from.x, m.to.x, uh), lerp(m.from.y, m.to.y, uy) + Math.sin(u * Math.PI) * 0.2, lerp(m.from.z, m.to.z, uh));
    if (u >= 1) { this.state = 'ground'; this.coyote = 0; this.squash = 0.12; this.vel.set(-this.wn.x * m.keep, 0, -this.wn.z * m.keep); }
  }

  _land(fall) {
    this.state = 'ground'; this.coyote = 0;
    this.squash = clamp(fall / 40, 0.1, 0.5);
    if (fall > 22) { this.fx.dust(this.pos, 18); this.audio.land(true); this.fx.shake = Math.min(0.8, fall / 60); }
    else if (fall > 6) { this.audio.land(false); this.fx.dust(this.pos, 6); }
  }

  // bumping into traffic, the parked car and the big duck in the park
  _dynamic() {
    if (!this.props) return;
    _c.set(this.pos.x, this.pos.y + R, this.pos.z);
    const hit = this.props.dynamic(_c, R, this.vel) || (this.car ? this.car.pushOut(_c, R, this.vel) : null);
    if (hit) this.pos.set(_c.x, _c.y - R, _c.z);
  }

  // ---------------------------------------------------------------- animation
  _animate(dt, mlen) {
    const m = this.model, v = this.vel, p = this.pos, st = this.state;
    const t = (this.animT += dt), hs = Math.hypot(v.x, v.z);
    let aLx = 0, aLz = 0.12, aRx = 0, aRz = -0.12, eL = -0.2, eR = -0.2;
    let lLx = 0, lRx = 0, kL = 0, kR = 0, lean = 0, bob = 0, pitch = 0, headX = 0;

    if (st === 'ground') {
      if (hs > 1) {
        this.runPh += hs * dt * 1.05; const ph = this.runPh, s = Math.sin(ph), amp = Math.min(1, hs / 9);
        lLx = s * amp; lRx = -s * amp; kL = Math.max(0, -Math.cos(ph)) * 1.2 * amp; kR = Math.max(0, Math.cos(ph)) * 1.2 * amp;
        aLx = -s * 0.8 * amp; aRx = s * 0.8 * amp; eL = eR = -0.9 * amp - 0.2;
        lean = 0.06 + hs * 0.01; bob = Math.abs(s) * 0.06;
      } else { aLx = Math.sin(t * 1.6) * 0.05; aRx = -aLx; bob = Math.sin(t * 2.2) * 0.012; headX = Math.sin(t * 0.7) * 0.05; }
    } else if (st === 'air') {
      if (v.y > 2) { aLz = 1.6; aRz = -1.6; lLx = -0.9; kL = 1.3; lRx = 0.4; kR = 0.3; lean = 0.1; }
      else { const w = Math.sin(t * 12); aLz = 1.3 + w * 0.3; aRz = -1.3 + w * 0.3; lLx = Math.sin(t * 10) * 0.4; lRx = -lLx; kL = kR = 0.5; }
    } else if (st === 'mantle') {
      const u = Math.min(1, this.mant.t / this.mant.dur), a = Math.sin(u * Math.PI);
      aLx = aRx = lerp(-2.7, -0.4, u); aLz = 0.25; aRz = -0.25; eL = eR = -0.2 - a * 0.8;
      lLx = -0.2 - a * 1.3; lRx = lLx + 0.5; kL = kR = a * 1.6; pitch = a * 0.35;
    } else if (st === 'drive') {
      const sw = this.car.steer;
      aLx = -1.25 + sw * 0.35; aRx = -1.25 - sw * 0.35; aLz = 0.12; aRz = -0.12; eL = eR = -0.45; lLx = lRx = -1.45; kL = kR = 1.15;
    }

    const k = 1 - Math.exp(-18 * dt), dj = (o, x, y, z) => { o.rotation.x += (x - o.rotation.x) * k; o.rotation.y += (y - o.rotation.y) * k; o.rotation.z += (z - o.rotation.z) * k; };
    dj(m.armL, aLx, 0, aLz); dj(m.armR, aRx, 0, aRz); dj(m.elbowL, eL, 0, 0); dj(m.elbowR, eR, 0, 0);
    dj(m.legL, lLx, 0, 0); dj(m.legR, lRx, 0, 0); dj(m.kneeL, kL, 0, 0); dj(m.kneeR, kR, 0, 0);
    m.body.rotation.x += (lean - m.body.rotation.x) * k;
    m.body.position.y = 0.8 + bob; m.head.rotation.x += (headX - m.head.rotation.x) * k;
    const blink = (t % 3.4) < 0.12 ? 0.15 : 1.12;
    for (const e of m.eyes) e.scale.y += (blink - e.scale.y) * 0.5;

    const root = m.root;
    root.position.copy(p);
    if (st === 'drive') { _e.set(this.car.pitch, this.car.yaw, this.car.roll, 'YXZ'); root.quaternion.setFromEuler(_e); }
    else { _e.set(pitch, this.yaw, 0, 'YXZ'); _q.setFromEuler(_e); root.quaternion.slerp(_q, 1 - Math.exp(-14 * dt)); }
    this.squash = damp(this.squash, 0, 9, dt);
    const s = 0.88, sq = this.squash;
    root.scale.set(s * (1 + sq * 0.35), s * (1 - sq * 0.5), s * (1 + sq * 0.35));
    root.updateMatrixWorld(true);

    // blob shadow
    const fy = this.world.floorBelow(p.x, p.y + 0.5, p.z), hgt = p.y - fy;
    this.blob.position.set(p.x, fy + 0.06, p.z);
    this.blob.scale.setScalar(clamp(1.25 - hgt * 0.012, 0.5, 1.25));
    this.blob.material.opacity = clamp(0.4 - hgt * 0.004, 0.12, 0.4);
    this.blob.visible = fy > WATER_Y + 0.1 && st !== 'drive';
  }
}
