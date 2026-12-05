// The water cannon on the ladder tip, the truck's water tank and the hydrants that fill it.
// Cannon: a pooled stream of light-blue streaks (budget 300, one draw call) shot at 26 m/s that falls with gravity
// (about 35 m at 45°), splashes on what it hits and wets the fires it passes through. Aim assist bends the stream a few
// degrees towards the burning slot the player is roughly aiming at; a ring on the ground shows where it will land.
// Hydrants: blue hydrants that glow when the tank runs low; the hose line runs from one to the truck while filling.
import * as THREE from 'three';
import { damp } from '../../util.js';
import { buildHydrant } from '../../city/landmarks/fire-station.js';

export const SPEED = 26, GRAV = 19;
const POOL = 300, RATE = 110, LIFE = 2.4, DEG = Math.PI / 180;
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _d = new THREE.Vector3();
const ZAX = new THREE.Vector3(0, 0, 1);
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// the low arc that lands on a point d metres away and h metres up, or null when the water can't reach
export function launchPitch(d, h) {
  const v2 = SPEED * SPEED, disc = v2 * v2 - GRAV * (GRAV * d * d + 2 * h * v2);
  if (disc < 0) return null;
  return Math.atan((v2 - Math.sqrt(disc)) / (GRAV * Math.max(0.01, d)));
}

export class Cannon {
  constructor(game, fires) {
    this.game = game; this.fires = fires;
    this.p = new Float32Array(POOL * 3); this.v = new Float32Array(POOL * 3); this.life = new Float32Array(POOL);
    this.next = 0; this.acc = 0; this.alive = 0; this.splashT = 0; this.soundT = 0;
    const geo = new THREE.CylinderGeometry(0.07, 0.05, 1, 5).rotateX(Math.PI / 2);
    this.mesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0x9fdcff, transparent: true, opacity: 0.8, depthWrite: false }), POOL);
    this.mesh.frustumCulled = false; this.mesh.count = 0; game.scene.add(this.mesh);
    // where the water will land
    this.marker = new THREE.Group(); this.marker.visible = false; game.scene.add(this.marker);
    this.ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 1.0, 28), this.ringMat); this.marker.add(ring);
    const dot = new THREE.Mesh(new THREE.CircleGeometry(0.22, 14), this.ringMat); this.marker.add(dot);
    this.marker.renderOrder = 4;
    this.off = { yaw: 0, pitch: 0 }; this.target = null; this.aimT = 0; this.onFire = false;
    this.origin = new THREE.Vector3(); this.yaw = 0; this.pitch = 0;
  }

  get count() { return this.alive; }

  // opts: { on (hose mode), spray (button held, water left), origin, yaw, pitch, assist (degrees across), assistUp (degrees up/down) }
  update(dt, o) {
    this.origin.copy(o.origin); this.yaw = o.yaw; this.pitch = o.pitch;
    this._assist(dt, o);
    if (o.on && (this.aimT -= dt) <= 0) { this.aimT = 0.1; this._predict(); }
    this.marker.visible = !!o.on && this.markerOk;
    if (o.on && o.spray) this._emit(dt); else this.acc = 0;
    this._step(dt);
  }

  // the direction the water leaves the nozzle, assist included
  dir(out) {
    const y = this.yaw + this.off.yaw, p = this.pitch + this.off.pitch, c = Math.cos(p);
    return out.set(Math.sin(y) * c, Math.sin(p), Math.cos(y) * c);
  }

  _assist(dt, o) {
    const lim = (o.assist || 0) * DEG, limUp = (o.assistUp != null ? o.assistUp : o.assist || 0) * DEG;
    let best = null, be = Infinity, wy = 0, wp = 0;
    if (o.on && lim > 0) for (const s of this.fires.slots) {
      if (!s.burning) continue;
      this.fires.centre(s, _v);
      const dx = _v.x - this.origin.x, dz = _v.z - this.origin.z, d = Math.hypot(dx, dz);
      if (d < 1.5 || d > 40) continue;
      const pt = launchPitch(d, _v.y - this.origin.y); if (pt == null) continue;
      const dy = wrap(Math.atan2(dx, dz) - this.yaw), dp = pt - this.pitch;
      if (Math.abs(dy) > lim + 12 * DEG || Math.abs(dp) > limUp + 12 * DEG) continue; // not roughly where we are aiming
      const e = 2 * Math.abs(dy) + Math.abs(dp);
      if (e < be) { be = e; best = s; wy = dy; wp = dp; }
    }
    this.target = best;
    const ty = best ? Math.max(-lim, Math.min(lim, wy)) : 0, tp = best ? Math.max(-limUp, Math.min(limUp, wp)) : 0;
    this.off.yaw = damp(this.off.yaw, ty, 6, dt); this.off.pitch = damp(this.off.pitch, tp, 6, dt);
  }

  // follow the arc until it hits something: the marker goes there, green when the stream passes through a fire
  _predict() {
    const w = this.game.world, f = this.fires;
    this.dir(_d).multiplyScalar(SPEED); _v.copy(this.origin);
    let vy = _d.y; this.onFire = false; this.markerOk = false;
    for (let i = 0; i < 70; i++) {
      const h = 0.035;
      _v.x += _d.x * h; _v.z += _d.z * h; _v.y += vy * h; vy -= GRAV * h;
      for (const s of f.slots) if (s.burning && f.centre(s, _w).distanceToSquared(_v) < 2.2 * 2.2) this.onFire = true;
      const g = Math.max(0, w.groundHeight(_v.x, _v.z));
      if (_v.y <= g || w.pointInside(_v.x, _v.y, _v.z)) {
        this.markerOk = true;
        const onWall = _v.y > g + 0.3;
        this.marker.position.set(_v.x, onWall ? _v.y : g + 0.06, _v.z);
        if (onWall) { this.marker.quaternion.setFromUnitVectors(ZAX, _w.set(-_d.x, 0, -_d.z).normalize()); }
        else this.marker.quaternion.setFromUnitVectors(ZAX, _w.set(0, 1, 0));
        break;
      }
    }
    this.ringMat.color.set(this.onFire ? 0x47e36a : 0xffffff);
  }

  _emit(dt) {
    this.acc += dt * RATE;
    while (this.acc >= 1) {
      this.acc -= 1;
      const i = this.next; this.next = (this.next + 1) % POOL;
      const sp = SPEED * (0.97 + Math.random() * 0.06), yv = this.yaw + this.off.yaw + (Math.random() - 0.5) * 2.4 * DEG, pv = this.pitch + this.off.pitch + (Math.random() - 0.5) * 2.4 * DEG;
      const k = i * 3, back = Math.random() * dt, c = Math.cos(pv); // spread the drops along this frame's stretch of stream
      this.v[k] = Math.sin(yv) * c * sp; this.v[k + 1] = Math.sin(pv) * sp; this.v[k + 2] = Math.cos(yv) * c * sp;
      this.p[k] = this.origin.x + this.v[k] * back; this.p[k + 1] = this.origin.y + this.v[k + 1] * back; this.p[k + 2] = this.origin.z + this.v[k + 2] * back;
      this.life[i] = LIFE;
    }
    if ((this.soundT -= dt) <= 0) { this.soundT = 0.22; this.game.audio.noise(0.3, { f: 2400, type: 'bandpass', q: 0.7, vol: 0.09 }); }
  }

  _step(dt) {
    const w = this.game.world, f = this.fires, fx = this.game.fx, P = this.p, V = this.v, L = this.life;
    this.splashT -= dt;
    let n = 0;
    for (let i = 0; i < POOL; i++) {
      if (L[i] <= 0) continue;
      const k = i * 3;
      L[i] -= dt; V[k + 1] -= GRAV * dt;
      P[k] += V[k] * dt; P[k + 1] += V[k + 1] * dt; P[k + 2] += V[k + 2] * dt;
      _v.set(P[k], P[k + 1], P[k + 2]);
      const hit = f.wetAt(_v, 2.5);
      const g = Math.max(0, w.groundHeight(_v.x, _v.z));
      if (L[i] <= 0 || _v.y <= g || w.pointInside(_v.x, _v.y, _v.z) || (hit && Math.random() < 0.08)) {
        L[i] = 0;
        if (this.splashT <= 0) { this.splashT = 0.04; fx.burst(_v.setY(Math.max(_v.y, g + 0.1)), 3, { colors: [0xbfe6ff, 0xffffff], speed: 4, up: 3, grav: 14, life: 0.6, size: 0.45 }); }
        continue;
      }
      _s.set(1, 1, 0.9); _q.setFromUnitVectors(ZAX, _w.set(V[k], V[k + 1], V[k + 2]).normalize());
      this.mesh.setMatrixAt(n++, _m.compose(_v, _q, _s));
    }
    this.alive = n; this.mesh.count = n;
    if (n) this.mesh.instanceMatrix.needsUpdate = true;
  }

  clear() { this.life.fill(0); this.mesh.count = 0; this.alive = 0; this.marker.visible = false; this.off.yaw = this.off.pitch = 0; }
  dispose() {
    const s = this.game.scene; s.remove(this.mesh); s.remove(this.marker);
    this.mesh.geometry.dispose(); this.mesh.material.dispose(); this.ringMat.dispose();
    this.marker.traverse((o) => { if (o.isMesh) o.geometry.dispose(); });
  }
}

// ---------------------------------------------------------------- the tank
export class Tank {
  constructor(max) { this.max = max; this.level = max; }
  fill() { this.level = this.max; }
  get frac() { return this.level / this.max; }
  get low() { return this.level < 0.3 * this.max; }
  get empty() { return this.level <= 0; }
  use(dt, rate = 5) { this.level = Math.max(0, this.level - rate * dt); }
  add(dt, rate = 25) { this.level = Math.min(this.max, this.level + rate * dt); }
}

// ---------------------------------------------------------------- hydrants
// Each hydrant: { x, z, out (where the hose screws on) }. Some are the landmarks' own, some are put down for a call.
export class Hydrants {
  constructor(game) {
    this.game = game; this.list = []; this.t = 0; this.glowOn = false;
    this.ringGeo = new THREE.RingGeometry(0.8, 1.2, 28).rotateX(-Math.PI / 2);
    this.beamGeo = new THREE.CylinderGeometry(0.45, 0.45, 9, 14, 1, true).translate(0, 4.5, 0);
    this.glowMat = new THREE.MeshBasicMaterial({ color: 0x3aa8ff, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
  }
  // own: also put a hydrant model there (one the landmarks don't have)
  add(x, z, own = false) {
    const h = { x, z, own: null, out: new THREE.Vector3(x, 0.96, z + 0.32) };
    const y = Math.max(0, this.game.world.groundHeight(x, z));
    h.out.y = y + 0.76;
    if (own) { h.own = buildHydrant(x, z, y); this.game.scene.add(h.own); }
    h.glow = new THREE.Group(); h.glow.position.set(x, y + 0.04, z); h.glow.visible = false;
    h.glow.add(new THREE.Mesh(this.ringGeo, this.glowMat), new THREE.Mesh(this.beamGeo, this.glowMat));
    this.game.scene.add(h.glow);
    this.list.push(h);
    return h;
  }
  nearest(p, maxD = Infinity) { let best = null, bd = maxD; for (const h of this.list) { const d = Math.hypot(h.x - p.x, h.z - p.z); if (d < bd) { bd = d; best = h; } } return best; }
  glow(on) { this.glowOn = on; }
  update(dt) {
    this.t += dt;
    for (const h of this.list) h.glow.visible = this.glowOn;
    if (this.glowOn) this.glowMat.opacity = 0.32 + 0.22 * Math.sin(this.t * 5);
  }
  clear() {
    const s = this.game.scene;
    for (const h of this.list) { s.remove(h.glow); if (h.own) s.remove(h.own); }
    this.list.length = 0;
  }
  dispose() { this.clear(); this.ringGeo.dispose(); this.beamGeo.dispose(); this.glowMat.dispose(); }
}

// the hose from a hydrant to the truck: lies on the ground in a lazy curve
export class HoseLine {
  constructor(game) { this.game = game; this.mesh = null; this.mat = new THREE.MeshLambertMaterial({ color: 0xf2e6c9 }); }
  connect(from, to) {
    this.disconnect();
    const a = from.clone(), b = to.clone(), mid = a.clone().lerp(b, 0.5), side = new THREE.Vector3(b.z - a.z, 0, a.x - b.x).normalize().multiplyScalar(Math.min(2, a.distanceTo(b) * 0.2));
    const g0 = Math.max(0, this.game.world.groundHeight(a.x, a.z)) + 0.1;
    const pts = [a, new THREE.Vector3(a.x, g0, a.z).lerp(mid, 0.15), mid.clone().add(side).setY(g0 + 0.02), new THREE.Vector3(b.x, g0, b.z).lerp(mid, 0.12), b];
    this.mesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.09, 6), this.mat);
    this.mesh.castShadow = true; this.game.scene.add(this.mesh);
  }
  get on() { return !!this.mesh; }
  disconnect() { if (!this.mesh) return; this.game.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh = null; }
  dispose() { this.disconnect(); this.mat.dispose(); }
}
