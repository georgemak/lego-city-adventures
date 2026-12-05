// The yellow fire extinguisher from the truck's clear locker. On foot, hold Action: a white foam cone (6 m, ±20°)
// that never runs out and takes hp off every fire inside it. On Easy the hero turns to face a fire close by.
import * as THREE from 'three';
import { M, part, cyl, sphere, box, addOutline } from '../../models.js';

const RANGE = 6, HALF = (20 * Math.PI) / 180;
const _v = new THREE.Vector3(), _w = new THREE.Vector3();

export class Extinguisher {
  constructor(game) {
    this.game = game; this.has = false; this.spraying = false; this.puffT = 0; this.soundT = 0;
    const g = (this.mesh = new THREE.Group());
    part(g, cyl(0.12, 0.12, 0.5, 12), M(0xf2cd37), 0, -0.2, 0.05);
    part(g, sphere(0.12, 12, 8), M(0xf2cd37), 0, 0.05, 0.05, 1, 0.6, 1);
    part(g, box(0.06, 0.12, 0.2), M(0x20242e), 0, 0.12, 0.1);
    part(g, cyl(0.04, 0.05, 0.22, 8), M(0x20242e), 0, 0.08, 0.26).rotation.x = Math.PI / 2;
    part(g, box(0.18, 0.08, 0.02), M(0xe8352c), 0, -0.2, 0.18);
    addOutline(g, 0.02);
    g.visible = false;
  }

  take(player) { this.has = true; this._attach(player); this.mesh.visible = true; }
  stow() { this.has = false; this.spraying = false; this.mesh.visible = false; if (this.mesh.parent) this.mesh.parent.remove(this.mesh); }
  _attach(player) { const h = player.model.handR; if (this.mesh.parent !== h) { h.add(this.mesh); this.mesh.position.set(0, -0.05, 0.08); } }

  // where the foam comes out and which way (the way the hero faces)
  nozzle(player, out) { const y = player.yaw; return out.set(player.pos.x + Math.sin(y) * 0.6, player.pos.y + 1.0, player.pos.z + Math.cos(y) * 0.6); }

  // hold: Action is held. fires: Fires. turnTo: on Easy, face the nearest fire within 8 m. Call after player.update.
  update(dt, hold, fires, turnTo) {
    const g = this.game, p = g.player;
    this.spraying = false;
    if (!this.has) return;
    if (p.model.handR !== this.mesh.parent) this._attach(p); // the hero's model was rebuilt
    const onFoot = p.state === 'ground' || p.state === 'air';
    if (!hold || !onFoot) return;
    this.spraying = true;
    if (turnTo) {
      const f = fires.nearest(p.pos, 8);
      if (f) { const want = Math.atan2(f.pos.x - p.pos.x, f.pos.z - p.pos.z); let d = want - p.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); p.yaw += d * Math.min(1, dt * 8); }
    }
    // arms out in front, holding the bottle
    const m = p.model; m.armR.rotation.x = -1.35; m.armL.rotation.x = -1.2; m.armL.rotation.z = -0.25; m.elbowR.rotation.x = -0.2;
    const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw);
    this.nozzle(p, _v);
    if ((this.puffT -= dt) <= 0) {
      this.puffT = 0.025;
      for (let k = 0; k < 2; k++) {
        const a = (Math.random() - 0.5) * 2 * HALF * 0.8, s = 7 + Math.random() * 3, c = Math.cos(a), sn = Math.sin(a);
        const dx = fx * c + fz * sn, dz = fz * c - fx * sn;
        g.fx.spawn(_v.x, _v.y, _v.z, dx * s, (Math.random() - 0.3) * 1.6, dz * s, 0.75, 0.35, Math.random() < 0.7 ? 0xffffff : 0xdfe9f2, 3, 2.2, 2.2);
      }
    }
    if ((this.soundT -= dt) <= 0) { this.soundT = 0.18; g.audio.noise(0.24, { f: 3400, type: 'highpass', vol: 0.08 }); }
    // which fires are in the cone
    for (const s of fires.slots) {
      if (!s.burning) continue;
      fires.centre(s, _w);
      const dx = _w.x - p.pos.x, dz = _w.z - p.pos.z, d = Math.hypot(dx, dz);
      if (d > RANGE + 0.5 * s.size || Math.abs(_w.y - (p.pos.y + 1)) > 3.5) continue;
      const ang = Math.abs(Math.atan2(dx * fz - dz * fx, dx * fx + dz * fz));
      if (d < 1.2 || ang < HALF + 0.08) s.foam = true;
    }
  }

  dispose() { this.stow(); this.mesh.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose(); }); }
}
