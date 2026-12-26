// The two machines of Build It! that stay put while you work them: the digger and the mobile crane. They are kit
// vehicles (C gets in and out, the key bar shows their own keys, the hero sits in the cab, the engine stays quiet)
// with a solid box in the world, so the dump truck and the hero bump into them.
//   Digger: A / D swing the turret. Hold F: the arm goes down, bites into the sand, comes back up full; let go: the
//           bucket tips out. It reports what happened in events: scoop (with what it dug), empty, dump (where).
//   Crane:  W A S D move the boom tip over the ground; the hook hangs from it on a cable and swings like a pendulum
//           when you start and stop, then settles. The mission sets how high the hook should be (wantY), can pull the
//           tip onto a spot (pull: the forgiving snap) and hangs bricks on the hook (carry).
import * as THREE from 'three';
import { buildExcavator, DIG } from '../../vehicles/models/excavator.js';
import { buildMobileCrane, CRANE } from '../../vehicles/models/mobile-crane.js';
import { clamp, damp } from '../../util.js';

const _v = new THREE.Vector3(), _w = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
export const HOOK = { carry: 8, tip: 10.5, drop: 2.7 }; // hook height while carrying, the boom tip's height, hook to brick bottom

class Machine {
  constructor(game, model, { x, z, yaw = 0 }, { half, height, label, verb, icon, keys }) {
    this.game = game; this.world = game.world; this.model = model; this.root = model.root; game.scene.add(this.root);
    this.pos = new THREE.Vector3(x, Math.max(0, game.world.groundHeight(x, z)), z); this.yaw = this.baseYaw = yaw;
    this.vel = new THREE.Vector3(); this.speed = 0; this.steer = 0; this.pitch = 0; this.roll = 0; this.turbo = false;
    this.driven = false; this.quiet = true; this.events = []; this.half = half;
    Object.assign(this, { label, verb, mapIcon: icon, keys });
    this.root.position.copy(this.pos); this.root.rotation.y = yaw; this.root.updateMatrixWorld(true);
    // the solid box (sunk again on dispose: the world has no removeCollider)
    const c = Math.abs(Math.cos(yaw)), s = Math.abs(Math.sin(yaw)), hx = c * half[0] + s * half[1], hz = s * half[0] + c * half[1];
    this.box = game.world.addCollider(x - hx, 0, z - hz, x + hx, this.pos.y + height, z + hz);
    this.ext = [hx, hz];
  }
  inReach(p) { return Math.abs(p.x - this.pos.x) < this.ext[0] + 2.6 && Math.abs(p.z - this.pos.z) < this.ext[1] + 2.6 && Math.abs(p.y - this.pos.y) < 4; }
  // a free spot beside it, the side with room
  exitSpot(out) {
    const p = this.pos, [hx, hz] = this.ext;
    for (const [dx, dz] of [[hx + 1.2, 0], [-hx - 1.2, 0], [0, hz + 1.2], [0, -hz - 1.2]]) if (!this.world.pointInside(p.x + dx, p.y + 1, p.z + dz)) return out.set(p.x + dx, p.y + 0.3, p.z + dz);
    return out.set(p.x, p.y + 3, p.z);
  }
  pushOut() { return null; } // the world box does it
  dispose() { this.game.scene.remove(this.root); this.box.minY = -500; this.box.maxY = -499; }
}

export class Digger extends Machine {
  constructor(game, at) {
    super(game, buildExcavator(), at, { half: [1.55, 1.9], height: 2.3, label: 'digger', verb: 'drive', icon: '🚜',
      keys: '<b>F</b> hold to dig, let go to drop · <b>A/D</b> turn · <b>C</b> get out · <b>P</b> pause' });
    this.swing = at.swing || 0; this.swingV = 0; this.k = 0; this.tilt = DIG.hold; this.arm = 'up'; this.t = 0; this.full = false;
    this.sandAt = () => null; // the mission says what sand is under the bucket
    this._pose();
  }
  seat(out) { return this.model.turret.localToWorld(out.copy(this.model.seat)); }
  mouth(out) { return this.model.mouth(out); }

  update(dt, input) {
    const d = this.driven && input ? input : null, hold = !!(d && d.action);
    this.events.length = 0;
    this.swingV = damp(this.swingV, -(d ? d.moveX : 0) * (this.k > 0.4 ? 0.5 : 1.15), 6, dt); this.swing += this.swingV * dt;
    switch (this.arm) {
      case 'up': if (hold && !this.full) this.arm = 'down'; else if (!hold && this.full) this._dump(); break;
      case 'down': this.k = Math.min(1, this.k + dt / 0.7); if (!hold) this.arm = 'lift'; else if (this.k >= 1) { this.arm = 'scoop'; this.t = 0; } break;
      case 'scoop':
        if ((this.t += dt) > 0.4) {
          const s = this.sandAt(this.mouth(_v));
          this.full = !!s; this.events.push({ type: s ? 'scoop' : 'empty', sand: s, at: _v.clone() }); this.arm = 'lift';
        }
        break;
      case 'lift': this.k = Math.max(0, this.k - dt / 0.7); if (!hold && this.full) this._dump(); else if (this.k <= 0) this.arm = 'up'; break;
      case 'dump':
        this.t += dt;
        if (this.t > 0.3 && this.full) { this.full = false; this.events.push({ type: 'dump', at: this.mouth(new THREE.Vector3()) }); }
        if (this.t > 0.8) this.arm = this.k > 0 ? 'lift' : 'up';
        break;
    }
    const want = this.arm === 'dump' ? (this.t < 0.6 ? DIG.dump : DIG.hold) : this.arm === 'down' ? DIG.hold + (DIG.dig - DIG.hold) * this.k : DIG.hold;
    this.tilt = damp(this.tilt, want, this.arm === 'scoop' ? 14 : 9, dt);
    this.model.load.visible = this.full;
    this.model.beacon.visible = this.driven && (performance.now() % 900) < 450;
    this._pose();
  }
  _dump() { this.arm = 'dump'; this.t = 0; }
  _pose() {
    const m = this.model;
    m.turret.rotation.y = this.swing - this.baseYaw; m.pose(this.k, this.tilt);
    this.yaw = this.swing; this.root.updateMatrixWorld(true);
  }
}

export class Crane extends Machine {
  // area: { x0, z0, x1, z1 } where the hook may go; fwd / right: which way W and D move it (the camera's view)
  constructor(game, at, area, fwd, right, hook) {
    super(game, buildMobileCrane(), at, { half: [1.4, 4.9], height: 2.6, label: 'crane', verb: 'use', icon: '🏗️',
      keys: '<b>W A S D</b> move the hook · <b>F</b> grab / put down · <b>C</b> get out · <b>P</b> pause' });
    const m = this.model; game.scene.add(m.hook); game.scene.add(m.cable);
    this.area = area; this.fwd = fwd; this.right = right; this.lock = false; this.pull = null; this.carry = null;
    // the turntable's middle in the world, and how high the boom's pivot is
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
    this.C = new THREE.Vector3(this.pos.x + s * CRANE.turnZ, this.pos.y + 1.75 + CRANE.pivotY, this.pos.z + c * CRANE.turnZ);
    const reach = CRANE.base + 0.4 + CRANE.ext, dh = HOOK.tip - this.C.y;
    this.rMax = Math.sqrt(reach * reach - dh * dh) + CRANE.pivotZ - 0.2; this.rMin = 3.5;
    this.T = new THREE.Vector3(hook.x, 0, hook.z); this.Tv = new THREE.Vector2(); // where the boom tip is over
    this.H = this.T.clone(); this.Hv = new THREE.Vector3();                      // the hook, swinging under it
    this.hy = this.wantY = HOOK.carry; this.tipAt = new THREE.Vector3();
    this._pose();
  }
  seat(out) { return this.model.turntable.localToWorld(out.set(CRANE.seat[0], CRANE.seat[1], CRANE.seat[2])); }
  get steady() { return Math.hypot(this.H.x - this.T.x, this.H.z - this.T.z) < 0.35 && Math.hypot(this.Hv.x, this.Hv.z) < 0.9; }
  get hookSpeed() { return Math.hypot(this.Hv.x, this.Hv.z); }

  // hang a brick (or nothing) on the hook
  hang(mesh) {
    const m = this.model;
    if (this.carry && this.carry !== mesh) m.hook.remove(this.carry);
    this.carry = mesh; m.slings.visible = !!mesh;
    if (mesh) { m.hook.add(mesh); mesh.position.set(0, -HOOK.drop, 0); mesh.rotation.set(0, 0, 0); }
  }

  update(dt, input) {
    const d = this.driven && input && !this.lock ? input : null, a = this.area, sp = 4.2;
    const mx = d ? d.moveX : 0, my = d ? d.moveY : 0;
    this.Tv.x = damp(this.Tv.x, (this.fwd.x * my + this.right.x * mx) * sp, 5, dt);
    this.Tv.y = damp(this.Tv.y, (this.fwd.z * my + this.right.z * mx) * sp, 5, dt);
    const T = this.T;
    T.x = clamp(T.x + this.Tv.x * dt, a.x0, a.x1); T.z = clamp(T.z + this.Tv.y * dt, a.z0, a.z1);
    if (this.pull) { const k = 1 - Math.exp(-3 * dt); T.x += (this.pull.x - T.x) * k; T.z += (this.pull.z - T.z) * k; }
    // the boom only reaches so far (and not right under itself)
    const dx = T.x - this.C.x, dz = T.z - this.C.z, r = Math.hypot(dx, dz), rc = clamp(r, this.rMin, this.rMax);
    if (rc !== r) { T.x = this.C.x + (dx / r) * rc; T.z = this.C.z + (dz / r) * rc; }
    // the hook: a damped pendulum under the tip
    const K = 7, C = this.lock ? 4.5 : 2.4, H = this.H, V = this.Hv; // it settles faster while the crane works by itself
    V.x += ((T.x - H.x) * K - V.x * C) * dt; V.z += ((T.z - H.z) * K - V.z * C) * dt;
    H.x += V.x * dt; H.z += V.z * dt;
    this.hy += clamp(this.wantY - this.hy, -2.6 * dt, 2.6 * dt);
    this._pose();
  }

  _pose() {
    const m = this.model, T = this.T, C = this.C;
    const slew = Math.atan2(T.x - C.x, T.z - C.z), r = Math.hypot(T.x - C.x, T.z - C.z) - CRANE.pivotZ, dh = HOOK.tip - C.y;
    m.turntable.rotation.y = slew - this.baseYaw;
    m.boom.rotation.x = -Math.atan2(dh, r);
    m.inner.position.z = clamp(Math.hypot(r, dh) - CRANE.base - 0.4, 0, CRANE.ext);
    this.yaw = slew; this.root.updateMatrixWorld(true);
    const tip = m.tip.getWorldPosition(this.tipAt);
    // the hook hangs towards the tip; the cable runs from the tip to the top of the hook block
    m.hook.position.set(this.H.x, this.hy, this.H.z);
    const dir = _v.subVectors(tip, m.hook.position).normalize();
    m.hook.quaternion.setFromUnitVectors(UP, dir); m.hook.updateMatrixWorld(true);
    const top = _w.copy(m.hook.position).addScaledVector(dir, 0.38), len = tip.distanceTo(top);
    m.cable.position.copy(tip); m.cable.quaternion.setFromUnitVectors(UP, dir.subVectors(tip, top).normalize()); m.cable.scale.set(1, len, 1);
  }

  dispose() { super.dispose(); this.game.scene.remove(this.model.hook); this.game.scene.remove(this.model.cable); }
}
