// The player's car. It starts parked by the kerb outside the start building: hop in with the special key and drive it around town.
// Top speed is 100 km/h (turbo 122). The engine pulls hardest at low speed, and the tyres can only hold so much: too
// much gas in a fast turn lets the tail step out into a drift, and Space is the handbrake. Ease off and the tyres grip
// again. The nose dips when braking, the body leans in turns, kerbs bump and walls bounce the car back.
// Adventures read `events` to react to crashes and bumps.
import * as THREE from 'three';
import { clamp, damp } from './util.js';
import { M, part, group, sphere, box, cyl, cone, torus, addOutline } from './models.js';
import { WATER_Y } from './world.js';

// where the car waits at the start: north kerb of the street south of the start building, nose pointing west with the traffic
export const PARKING = { x: -4, z: 33.6, yaw: -Math.PI / 2 };

const CR = 1.3; // collision sphere radius
const TOP = 100 / 3.6, TURBO = 34;        // m/s
const PULL = 15, TURBO_PULL = 24, BRAKE = 22, HANDBRAKE = 8; // m/s²
const GRIP = 12, STEER_RESP = 12;         // how fast sideways sliding dies away, and how fast the nose answers the wheel
const HOLD = 26;                          // m/s² the tyres can push sideways before they let go and the car slides
const SELF = 3.5, FREE_SLIP = 0.16;         // past a small slip angle the nose swings back along the slide, so it never spins out
const _c = new THREE.Vector3(), _v = new THREE.Vector3(), _e = new THREE.Euler(), _tc = new THREE.Color();

export class PlayerCar {
  constructor(scene, world, props, fx, audio, colA, colB) {
    this.scene = scene; this.world = world; this.props = props; this.fx = fx; this.audio = audio;
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3();
    this.yaw = 0; this.speed = 0; this.vy = 0; this.steer = 0; this.pitch = 0; this.roll = 0;
    this.yawRate = 0; this.slip = 0; this.pitchV = 0; this.rollV = 0; this.heave = 0; this.heaveV = 0; this.lastG = 0; this.skidT = 0;
    this.grounded = true; this.driven = false; this.turbo = false; this.handbrake = false; this.bonkT = 0; this.puffT = 0;
    // switches adventures may flip (and put back when they end)
    this.allowTurbo = true;
    this.drift = 1;      // 0: the tyres never let go under gas (a bus), 1: the car drifts
    this.frozen = false; // ignore the controls and roll to a stop (fail screens, cut-scenes)
    this.seatX = 0;      // driver's seat offset across the car (a passenger can sit beside the driver)
    // what happened this frame: { type: 'bonk' | 'hit' | 'kerb' | 'land' | 'skid', impact?, what? }
    this.events = [];
    this._build(colA, colB);
    this.reset();
  }

  // Faces +Z, wheels on y = 0.
  _build(colA, colB) {
    const root = (this.root = new THREE.Group());
    const mA = (this.mA = M(colA, { roughness: 0.35 })), mB = (this.mB = M(colB, { roughness: 0.4 }));
    this.paintA = colA; this.paintB = colB;
    const dark = M(0x20242e), chrome = M(0xdfe6ee, { metalness: 0.8, roughness: 0.25 });
    const body = (this.body = group(root, 0, 0, 0));
    part(body, box(2.0, 0.5, 4.5), mA, 0, 0.62, 0);
    part(body, box(2.04, 0.14, 4.3), mB, 0, 0.5, 0);
    part(body, box(1.8, 0.3, 1.5), mA, 0, 0.93, 1.45).rotation.x = 0.12;
    part(body, box(1.9, 0.38, 1.2), mA, 0, 1.02, -1.6);
    part(body, box(0.5, 0.06, 1.3), mB, 0, 1.1, 1.45).rotation.x = 0.12; // bonnet stripe
    part(body, box(1.5, 0.3, 1.7), dark, 0, 0.9, -0.2);
    part(body, box(1.3, 0.75, 0.2), dark, 0, 1.22, -1.0);
    const glass = part(body, box(1.6, 0.55, 0.06), new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.4, roughness: 0.1 }), 0, 1.27, 0.72);
    glass.rotation.x = -0.45; glass.userData.noOutline = true; glass.castShadow = false;
    part(body, box(1.7, 0.07, 0.08), mB, 0, 1.53, 0.6);
    part(body, torus(0.2, 0.04, 6, 14), dark, 0, 1.15, 0.36).rotation.x = -0.5;
    for (const s of [-1, 1]) {
      part(body, box(0.08, 0.42, 0.1), mB, s * 0.8, 1.38, -2.0);
      part(body, sphere(0.17), new THREE.MeshBasicMaterial({ color: 0xfff3c0 }), s * 0.65, 0.78, 2.24).userData.noOutline = true;
      part(body, box(0.42, 0.14, 0.06), new THREE.MeshBasicMaterial({ color: 0xff3030 }), s * 0.6, 0.86, -2.26).userData.noOutline = true;
      part(body, cyl(0.09, 0.09, 0.4, 8), chrome, s * 0.45, 0.5, -2.35).rotation.x = Math.PI / 2;
    }
    part(body, box(2.1, 0.08, 0.5), mB, 0, 1.6, -2.05); // spoiler
    this.flames = [];
    for (const s of [-1, 1]) { const f = part(body, cone(0.14, 0.9, 8), new THREE.MeshBasicMaterial({ color: 0xffa01f }), s * 0.45, 0.5, -3.0); f.rotation.x = -Math.PI / 2; f.castShadow = false; f.userData.noOutline = true; f.visible = false; this.flames.push(f); }
    this.wheels = [];
    for (const x of [-1, 1]) for (const z of [-1, 1]) {
      const w = group(root, x * 1.08, 0.5, z * 1.45), spin = group(w, 0, 0, 0);
      part(spin, cyl(0.5, 0.5, 0.42, 16), dark).rotation.z = Math.PI / 2;
      part(spin, cyl(0.26, 0.26, 0.46, 10), mB).rotation.z = Math.PI / 2;
      part(spin, box(0.48, 0.12, 0.7), chrome);
      this.wheels.push({ w, spin, front: z > 0 });
    }
    addOutline(root, 0.04);
    this.scene.add(root);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.scale.set(1.5, 2.7, 1); this.blob.renderOrder = 2; this.scene.add(this.blob);
  }

  // paint colours, and mud on top of them (dirt 0 clean … 1 filthy): either can change without undoing the other
  setColors(colA, colB) { this.paintA = colA; this.paintB = colB; this._tint(); }
  setDirt(color, amount) { this.dirtColor = color; this.dirtAmount = amount; this._tint(); }
  _tint() {
    const a = this.dirtAmount || 0;
    this.mA.color.set(this.paintA); this.mB.color.set(this.paintB);
    if (a > 0) { _tc.set(this.dirtColor); this.mA.color.lerp(_tc, a); this.mB.color.lerp(_tc, a); }
  }

  // back to its parking spot
  reset() { this.place(PARKING.x, PARKING.z, PARKING.yaw); this.driven = false; }

  // put the car somewhere, standing still
  place(x, z, yaw) {
    this.pos.set(x, this.groundAt(x, z), z); this.yaw = yaw;
    this.speed = this.vy = this.steer = this.pitch = this.roll = 0; this.vel.set(0, 0, 0); this.grounded = true;
    this.yawRate = this.slip = this.pitchV = this.rollV = this.heave = this.heaveV = 0; this.lastG = this.pos.y;
    this._place();
  }

  groundAt(x, z) { return Math.max(0, this.world.groundHeight(x, z)); }
  inReach(p) { return Math.hypot(p.x - this.pos.x, p.z - this.pos.z) < 6 && Math.abs(p.y - this.pos.y) < 3.6; }
  seat(out) { return out.set(this.seatX, 0.5 + this.heave, -0.5).applyQuaternion(this.root.quaternion).add(this.pos); }

  // Keeps the player on foot from walking through the car.
  pushOut(c, r, vel) {
    const p = this.pos, sn = Math.sin(this.yaw), cs = Math.cos(this.yaw), dx = c.x - p.x, dz = c.z - p.z;
    const lx = dx * cs - dz * sn, lz = dx * sn + dz * cs, ly = c.y - p.y; // car space: lz along the car, lx across it
    const qx = clamp(lx, -1, 1), qz = clamp(lz, -2.3, 2.3), qy = clamp(ly, 0, 1.5);
    if ((lx - qx) ** 2 + (ly - qy) ** 2 + (lz - qz) ** 2 >= r * r) return null;
    let ox = lx, oz = lz;
    if (1 + r - Math.abs(lx) < 2.3 + r - Math.abs(lz)) ox = (lx < 0 ? -1 : 1) * (1 + r); else oz = (lz < 0 ? -1 : 1) * (2.3 + r);
    c.x = p.x + ox * cs + oz * sn; c.z = p.z - ox * sn + oz * cs;
    return { kind: 'playercar' };
  }

  // a free spot beside the car for the player to hop out to (the side with more room wins)
  exitSpot(out) {
    const p = this.pos, w = this.world, lx = Math.cos(this.yaw), lz = -Math.sin(this.yaw), y = p.y + 0.3;
    const free = (dx, dz, d) => !w.pointInside(p.x + dx * d, y + 0.9, p.z + dz * d);
    let best = null, score = -1;
    for (const [dx, dz] of [[lx, lz], [-lx, -lz], [-lz, lx], [lz, -lx]]) {
      if (!free(dx, dz, 2.3)) continue;
      const sc = free(dx, dz, 4.3) ? 2 : 1;
      if (sc > score) { score = sc; best = [dx, dz]; }
    }
    return best ? out.set(p.x + best[0] * 2.3, y, p.z + best[1] * 2.3) : out.set(p.x, p.y + 2.2, p.z);
  }

  _bonk(impact) {
    this.events.push({ type: 'bonk', impact });
    if (this.bonkT > 0) return;
    this.bonkT = 0.6; this.fx.shake = Math.max(this.fx.shake, 0.35);
    this.fx.pop('BONK!', _v.copy(this.pos).setY(this.pos.y + 3), '#ffe14d', 3); this.audio.land(true);
  }

  // input: the player's controls while someone is driving, or null when the car is just rolling to a stop
  update(dt, input) {
    const p = this.pos, w = this.world, drive = this.driven && input && !this.frozen ? input : null;
    const ev = this.events; ev.length = 0;
    const thr = drive ? drive.moveY : 0;
    this.turbo = !!(drive && this.allowTurbo && drive.sprint && thr > 0);
    this.handbrake = !!(drive && drive.handbrake);
    this.bonkT -= dt; this.skidT -= dt;

    // the velocity split into along the nose (s) and sideways (vs)
    const fx0 = Math.sin(this.yaw), fz0 = Math.cos(this.yaw);
    let s = this.vel.x * fx0 + this.vel.z * fz0, vs = this.vel.x * fz0 - this.vel.z * fx0;
    const s0 = s, max = this.turbo ? TURBO : TOP, locked = this.handbrake && this.grounded;
    if (thr > 0.05) {
      // the engine pulls less and less towards top speed; the locked back wheels leave it little to push with
      const pull = (this.turbo ? TURBO_PULL : PULL) * (1 - 0.75 * clamp(s / max, 0, 1) ** 2) * (locked ? 0.3 : 1);
      s = s < max ? Math.min(max, s + thr * (s < 0 ? BRAKE : pull) * dt) : damp(s, max, 3, dt);
    } else if (thr < -0.05) s = Math.max(-10, s + thr * (s > 0 ? BRAKE : 14) * dt);
    else s = damp(s, 0, drive ? 0.8 : this.frozen ? 6 : 3, dt);
    if (locked) s -= Math.sign(s) * Math.min(Math.abs(s), HANDBRAKE * dt);

    // steering: the nose swings round with a little inertia; the faster, the less it turns
    this.steer = damp(this.steer, drive ? drive.moveX : 0, 10, dt);
    // gas, speed and steering together are too much for the back tyres (W + A on a keyboard is 0.7 of each)
    const gas = clamp(thr / 0.7, 0, 1) * clamp((s - 12) / 8, 0, 1) * clamp((Math.abs(this.steer) - 0.25) / 0.4, 0, 1);
    let want = -this.steer * (2.6 / (1 + Math.abs(s) / 26)) * clamp(Math.abs(s) / 5, 0, 1) * Math.sign(s) * (locked ? 1.35 : 1 + 0.4 * gas * this.drift);
    const beta = s > 3 ? Math.atan2(vs, s) : 0; // the angle between the nose and where the car is really going
    want += SELF * Math.sign(beta) * Math.max(0, Math.abs(beta) - FREE_SLIP);
    this.yawRate = this.grounded ? damp(this.yawRate, want, STEER_RESP, dt) : damp(this.yawRate, 0, 3, dt);
    this.yaw += this.yawRate * dt;
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    // the car still moves the old way: turn that into along/sideways for the new heading, then let the tyres grip
    let vx = fx0 * s + fz0 * vs, vz = fz0 * s - fx0 * vs;
    s = vx * fx + vz * fz; vs = vx * fz - vz * fx;
    if (this.grounded) {
      const hold = HOLD * (locked ? 0.3 : 1 - (this.turbo ? 0.42 : 0.32) * gas * this.drift); // … so they hold less, and the tail slides
      vs -= clamp(vs * (1 - Math.exp(-GRIP * dt)), -hold * dt, hold * dt);
    }
    vx = fx * s + fz * vs; vz = fz * s - fx * vs;

    if (drive && drive.hornPressed) { this.audio.honk(); this.fx.pop('BEEP BEEP!', _v.copy(p).setY(p.y + 3), '#ffe14d', 2.6); }

    // move in small steps so thin walls are never skipped; walls bounce the car back and it scrapes along them
    const steps = clamp(Math.ceil((Math.hypot(vx, vz) * dt) / 0.45), 1, 6), h = dt / steps;
    for (let i = 0; i < steps; i++) {
      p.x += vx * h; p.z += vz * h;
      _c.set(p.x, p.y + CR + 0.05, p.z);
      const r = w.collideSphere(_c, CR);
      p.x = _c.x; p.z = _c.z;
      if (r.wall) {
        const vn = vx * r.nx + vz * r.nz;
        if (vn < 0) {
          if (vn < -6) this._bonk(-vn);
          vx -= 1.25 * vn * r.nx; vz -= 1.25 * vn * r.nz;
          vx *= 1 - 2.5 * h; vz *= 1 - 2.5 * h;
        }
      }
    }
    // traffic and the big duck
    _c.set(p.x, p.y + CR + 0.05, p.z); _v.set(vx, this.vy, vz);
    const hit = this.props.dynamic(_c, CR, _v);
    if (hit) {
      const impact = Math.hypot(vx - _v.x, vz - _v.z);
      p.x = _c.x; p.z = _c.z;
      const along = clamp(_v.x * fx + _v.z * fz, -12, 20), side = _v.x * fz - _v.z * fx;
      vx = fx * along + fz * side; vz = fz * along - fx * side;
      ev.push({ type: 'hit', what: hit.kind === 'car' ? 'traffic' : hit.kind, impact });
      if (hit.honk) this.audio.honk();
    }
    // stay on dry land
    if (w.keepOnLand(p, 1.6)) { vx *= 1 - 3 * dt; vz *= 1 - 3 * dt; }
    // height: road and pavement; climbing a kerb at speed gives the body a bump
    const g = this.groundAt(p.x, p.z), hs = Math.hypot(vx, vz);
    if (this.grounded) {
      if (g < p.y - 0.7) this.grounded = false;
      else {
        if (g - this.lastG > 0.12 && hs > 3) { this.heaveV += 0.8 + hs * 0.04; vx *= 0.96; vz *= 0.96; ev.push({ type: 'kerb' }); this.audio.tone(120, 0.08, { to: 70, vol: 0.18 }); }
        else if (this.lastG - g > 0.12 && hs > 3) this.heaveV -= 0.6;
        p.y = damp(p.y, g, 30, dt); this.vy = 0;
      }
    }
    if (!this.grounded) {
      this.vy -= 30 * dt; p.y += this.vy * dt;
      if (p.y <= g) {
        p.y = g;
        if (this.vy < -7) { this.fx.dust(p, 14); this.audio.land(false); ev.push({ type: 'land', vy: this.vy }); }
        this.heaveV += this.vy * 0.12; this.vy = 0; this.grounded = true;
      }
    }
    this.lastG = g;
    this.speed = fx * vx + fz * vz; this.slip = fz * vx - fx * vz; this.vel.set(vx, this.vy, vz);

    // sliding: tyre dust at the back wheels
    if (this.grounded && (Math.abs(this.slip) > 3.5 || (this.handbrake && Math.abs(this.speed) > 8))) {
      if (this.skidT <= 0) {
        this.skidT = 0.06; ev.push({ type: 'skid' });
        for (const sd of [-1, 1]) this.fx.burst(_v.set(p.x - fx * 1.5 + fz * sd, p.y + 0.2, p.z - fz * 1.5 - fx * sd), 1, { colors: [0xd8d2c4, 0x9c968a], speed: 1.5, up: 1, grav: -1, life: 0.5, size: 0.55, grow: 1.4 });
      }
    }

    // body language on springs: follow the slope, nose dips when braking and lifts when speeding up,
    // the body leans out of turns, and bumps make it bounce
    const accel = clamp((this.speed - s0) / Math.max(dt, 1e-4), -45, 45);
    const slope = this.grounded ? Math.atan2(this.groundAt(p.x - fx * 1.5, p.z - fz * 1.5) - this.groundAt(p.x + fx * 1.5, p.z + fz * 1.5), 3) : clamp(-this.vy * 0.03, -0.35, 0.35);
    const pitchT = slope + (this.grounded ? clamp(-accel * 0.004, -0.08, 0.1) : 0);
    const rollT = clamp(this.yawRate * this.speed * 0.0085, -0.22, 0.22);
    this.pitchV += (60 * (pitchT - this.pitch) - 9 * this.pitchV) * dt; this.pitch += this.pitchV * dt;
    this.rollV += (55 * (rollT - this.roll) - 8 * this.rollV) * dt; this.roll += this.rollV * dt;
    this.heaveV += (-90 * this.heave - 11 * this.heaveV) * dt; this.heave = clamp(this.heave + this.heaveV * dt, -0.25, 0.3);
    this.body.position.y = this.heave;
    for (const wh of this.wheels) { wh.spin.rotation.x += (this.speed * dt) / 0.5; if (wh.front) wh.w.rotation.y = -this.steer * 0.45; }
    for (const f of this.flames) { f.visible = this.turbo; f.scale.y = 0.7 + Math.random() * 0.6; }
    this.puffT -= dt;
    if (this.turbo && this.puffT <= 0) { this.puffT = 0.05; this.fx.burst(_v.set(p.x - fx * 2.6, p.y + 0.5, p.z - fz * 2.6), 2, { colors: [0xffffff, 0xffc56e], speed: 2, grav: -2, life: 0.4, size: 0.5, grow: 1.5 }); }
    this._place();
  }

  _place() {
    const p = this.pos;
    this.root.position.copy(p); _e.set(this.pitch, this.yaw, this.roll, 'YXZ'); this.root.quaternion.setFromEuler(_e);
    this.root.updateMatrixWorld(true);
    const fy = this.grounded ? p.y : this.world.floorBelow(p.x, p.y + 0.5, p.z);
    this.blob.position.set(p.x, fy + 0.07, p.z); this.blob.rotation.z = this.yaw; this.blob.visible = fy > WATER_Y + 0.1;
  }
}
