// The police helicopter's searchlight (Mission 10): a soft beam from the nose, slanting forward and down at 45° (so
// the bright spot is in front of the helicopter, where the chase camera can see it) to whatever it hits first: road,
// roof, park or sea. The spot grows with height; above MAX_ALT it is too faint to pin anyone down.
import * as THREE from 'three';
import { clamp } from '../../util.js';
import { WATER_Y } from '../../world.js';

export const MAX_ALT = 80;
export const SLANT = Math.PI / 4;                       // the beam's angle from straight down
const REACH = 125;                                      // how far the beam reaches (MAX_ALT at 45°, and a bit)
const _s = new THREE.Vector3(), _d = new THREE.Vector3(), DOWN = new THREE.Vector3(0, -1, 0);

export class Searchlight {
  constructor(scene) {
    this.scene = scene;
    const add = (o) => ({ transparent: true, depthWrite: false, ...o });
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 1, 1, 24, 1, true).translate(0, -0.5, 0),
      new THREE.MeshBasicMaterial(add({ color: 0xfff1a8, opacity: 0.14, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })));
    this.spot = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial(add({ color: 0xffe680, opacity: 0.5, blending: THREE.AdditiveBlending })));
    this.edge = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial(add({ color: 0xffd21f, opacity: 0.9 })));
    for (const m of [this.beam, this.spot, this.edge]) { m.renderOrder = 5; m.frustumCulled = false; m.visible = false; scene.add(m); }
    this.c = new THREE.Vector3(); this.r = 4; this.ok = false; this.on = false;
  }

  update(heli, world, on) {
    this.on = on;
    for (const m of [this.beam, this.spot, this.edge]) m.visible = on;
    if (!on) { this.ok = false; return; }
    const p = heli.pos, fx = Math.sin(heli.yaw), fz = Math.cos(heli.yaw), sn = Math.sin(SLANT), cs = Math.cos(SLANT);
    _s.set(p.x + fx * 1.3, p.y + 0.75, p.z + fz * 1.3);                  // the lamp under the nose
    const d = world.rayDist(_s.x, _s.y, _s.z, fx * sn, -cs, fz * sn, REACH), hit = d < REACH;
    const cx = _s.x + fx * sn * d, cz = _s.z + fz * sn * d, cy = Math.max(world.floorBelow(cx, _s.y - cs * d + 1, cz), WATER_Y);
    const alt = _s.y - cy;
    this.ok = hit && alt <= MAX_ALT;
    this.r = clamp(3.5 + alt * 0.12, 4, 12);
    this.c.set(cx, cy, cz);
    _d.set(cx - _s.x, cy - _s.y, cz - _s.z); const len = Math.max(0.5, _d.length()); _d.divideScalar(len);
    this.beam.position.copy(_s); this.beam.quaternion.setFromUnitVectors(DOWN, _d); this.beam.scale.set(this.r, len, this.r);
    this.beam.material.opacity = this.ok ? 0.14 : 0.05;
    this.spot.position.set(cx, cy + 0.14, cz); this.spot.scale.setScalar(this.r); this.spot.material.opacity = this.ok ? 0.5 : 0.15;
    this.edge.position.set(cx, cy + 0.16, cz); this.edge.scale.setScalar(this.r); this.edge.material.opacity = this.ok ? 0.9 : 0.25;
  }

  // is this point (a fugitive's feet) in the light?
  lit(q) { return this.on && this.ok && Math.hypot(q.x - this.c.x, q.z - this.c.z) < this.r + 0.8 && Math.abs(q.y - this.c.y) < 5; }

  dispose() { for (const m of [this.beam, this.spot, this.edge]) { this.scene.remove(m); m.geometry.dispose(); m.material.dispose(); } }
}
