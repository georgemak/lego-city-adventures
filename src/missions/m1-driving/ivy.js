// Instructor Ivy: mint cardigan, glasses, a hair bun and a clipboard. She waits by the learner car, then rides in
// the passenger seat and nods along while she talks.
// REQUEST(WP-D): an NPC class with costumes (models.md `instructor`) should replace this hand-built figure.
import * as THREE from 'three';
import { buildCitizen, M, part, sphere, box, torus } from '../../models.js';

const PASSENGER = new THREE.Vector3(-0.45, 0.5, -0.5); // car-local: beside the driver (who sits at +0.42)

export class Ivy {
  constructor(scene) {
    this.scene = scene;
    const f = (this.fig = buildCitizen(0x7fd6b4, 0x5b6374, 0xf2c296));
    // no cap for Ivy: brown hair with a bun, and round glasses
    for (const o of f.head.children) if (o.isMesh && (o.geometry.type === 'BoxGeometry' || (o.geometry.type === 'SphereGeometry' && o.geometry.parameters.thetaLength < 3))) o.visible = false;
    const hair = M(0x6b3e26, { roughness: 0.7 });
    const cap = part(f.head, new THREE.SphereGeometry(0.385, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), hair, 0, 0.03, -0.02);
    cap.scale.set(1, 0.9, 1);
    part(f.head, sphere(0.17), hair, 0, 0.28, -0.3);
    const rim = M(0x1d1530);
    for (const s of [-1, 1]) { const r = part(f.head, torus(0.09, 0.018, 6, 16), rim, s * 0.13, 0.0, 0.35); r.userData.noOutline = true; }
    part(f.head, box(0.08, 0.02, 0.02), rim, 0, 0.01, 0.37).userData.noOutline = true;
    // clipboard in the left hand
    this.clip = part(f.handL, box(0.36, 0.46, 0.04), M(0xa9713f), 0, -0.05, 0.12);
    part(this.clip, box(0.3, 0.36, 0.01), M(0xffffff), 0, -0.02, 0.025);
    f.root.scale.setScalar(0.88);
    scene.add(f.root);
    this.car = null; this.talkT = 0; this.t = 0;
  }

  standAt(x, y, z, yaw) {
    if (this.car) { this.car.root.remove(this.fig.root); this.scene.add(this.fig.root); this.car = null; }
    this.fig.root.position.set(x, y, z); this.fig.root.rotation.set(0, yaw, 0);
  }

  // into the passenger seat (she rides along, so she moves with the car)
  board(car) {
    if (this.car === car) return;
    this.scene.remove(this.fig.root); car.root.add(this.fig.root);
    this.fig.root.position.copy(PASSENGER); this.fig.root.rotation.set(0, 0, 0);
    this.fig.root.scale.setScalar(0.88 / car.root.scale.x);
    this.car = car;
  }

  talk(secs) { this.talkT = Math.max(this.talkT, secs); }

  update(dt) {
    const f = this.fig, t = (this.t += dt), seated = !!this.car;
    this.talkT -= dt;
    const talking = this.talkT > 0, k = 1 - Math.exp(-14 * dt);
    const to = (o, x, z = o.rotation.z) => { o.rotation.x += (x - o.rotation.x) * k; o.rotation.z += (z - o.rotation.z) * k; };
    if (seated) {
      to(f.legL, -1.45); to(f.legR, -1.45); to(f.kneeL, 1.15); to(f.kneeR, 1.15);
      to(f.armL, -0.9, 0.15); to(f.elbowL, -0.9);
      to(f.armR, talking ? -1.2 + Math.sin(t * 9) * 0.35 : -0.5, -0.15); to(f.elbowR, talking ? -0.8 : -0.4);
    } else {
      to(f.legL, 0); to(f.legR, 0); to(f.kneeL, 0); to(f.kneeR, 0);
      to(f.armL, -0.9, 0.15); to(f.elbowL, -1.1);
      to(f.armR, talking ? -1.6 + Math.sin(t * 8) * 0.4 : Math.sin(t * 1.6) * 0.05, talking ? -0.5 : -0.12); to(f.elbowR, talking ? -0.6 : -0.2);
    }
    f.head.rotation.x = talking ? Math.sin(t * 11) * 0.09 : Math.sin(t * 0.8) * 0.04;
    f.head.rotation.y = seated && !talking ? Math.sin(t * 0.5) * 0.25 : 0;
    f.body.position.y = 0.8 + (seated ? 0 : Math.sin(t * 2.2) * 0.012);
  }

  dispose() { this.fig.root.parent && this.fig.root.parent.remove(this.fig.root); }
}
