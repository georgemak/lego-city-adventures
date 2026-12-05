// The hero's patrol car: PlayerCar's driving (100 km/h, turbo, handbrake, drifts) under the policeCar model, with the
// light bar flashing while the siren is on. REQUEST(WP-B): becomes a Vehicle with the 'policeCar' profile.
import * as THREE from 'three';
import { PlayerCar } from '../../car.js';
import { buildPoliceCar, flashPoliceLights } from '../../vehicles/models/police-car.js';

export class PatrolCar extends PlayerCar {
  constructor(game) {
    super(game.scene, game.world, game.props, game.fx, game.audio, 0xffffff, 0xffffff);
    this.game = game; this.siren = false; this.flashT = 0;
    this.before = 0; // speed just before this frame's bumps (VanRules reads it)
    flashPoliceLights(this.model, false);
  }

  // same fields as PlayerCar._build, so its driving code works unchanged
  _build() {
    const m = (this.model = buildPoliceCar());
    this.root = m.root; this.body = m.body; this.wheels = m.wheels;
    this.mA = { color: new THREE.Color(0x0055bf) }; this.mB = { color: new THREE.Color(0xffffff) }; // the minimap reads mA
    this.flames = [];
    this.scene.add(this.root);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.scale.set(1.5, 2.7, 1); this.blob.renderOrder = 2; this.scene.add(this.blob);
  }
  setColors() {}

  seat(out) { const s = this.model.seat; return out.set(s.x, s.y + this.heave, s.z).applyQuaternion(this.root.quaternion).add(this.pos); }
  // a point in the car's own space (z along the nose), on the ground
  local(x, z, out) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); return out.set(this.pos.x + x * c + z * s, this.pos.y, this.pos.z - x * s + z * c); }

  update(dt, input) {
    this.before = Math.hypot(this.vel.x, this.vel.z);
    super.update(dt, input);
    if (this.siren) { this.flashT += dt; flashPoliceLights(this.model, true, this.flashT); }
  }

  setSiren(on) { this.siren = on; this.flashT = 0; flashPoliceLights(this.model, on); }

  dispose() {
    this.scene.remove(this.root); this.scene.remove(this.blob);
  }
}
