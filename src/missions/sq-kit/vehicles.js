// A drivable vehicle with its own look, using the hero car's driving (PlayerCar) underneath: the car's own model is
// hidden and ours rides on its root. Bigger vehicles get a slower top speed, a bigger "solid" box and extra collision
// spheres at the nose and tail so they don't poke into walls.
// REQUEST(WP-B): replace with garage.spawn(modelId, profileId) once vehicles/profiles exist.
import * as THREE from 'three';
import { PlayerCar } from '../../car.js';
import { clamp } from '../../util.js';

const _c = new THREE.Vector3();

export function makeVehicle(game, model, { x, z, yaw = 0, label = 'vehicle', verb = 'drive', icon = '🚗', max = 20, turbo = 26,
  half = [1.25, 3.0], height = 3, reach = 7, ends = 1.8, blob = [1.8, 3.4] } = {}) {
  const v = new PlayerCar(game.scene, game.world, game.props, game.fx, game.audio, 0xffffff, 0xffffff);
  for (const ch of v.root.children) ch.visible = false; // the hero car's body and wheels
  v.root.add(model.root);
  v.model = model; v.label = label; v.verb = verb; v.mapIcon = icon; v.dirt = 0;
  v.blob.scale.set(blob[0], blob[1], 1);
  const place = (px, pz, py) => { v.pos.set(px, 0, pz); v.yaw = py; v.speed = 0; if (v.vel) v.vel.set(0, 0, 0); if (v._place) v._place(); };
  v.place = place;
  place(x, z, yaw);

  v.inReach = (p) => Math.hypot(p.x - v.pos.x, p.z - v.pos.z) < reach && Math.abs(p.y - v.pos.y) < 4;
  v.seat = (out) => out.set(model.seat ? model.seat[0] : 0, model.seat ? model.seat[1] : 0.6, model.seat ? model.seat[2] : 1.6).applyQuaternion(v.root.quaternion).add(v.pos);
  v.pushOut = (c, r, vel) => { // keep figures out of the box round the vehicle
    const p = v.pos, sn = Math.sin(v.yaw), cs = Math.cos(v.yaw), dx = c.x - p.x, dz = c.z - p.z;
    const lx = dx * cs - dz * sn, lz = dx * sn + dz * cs, ly = c.y - p.y;
    const qx = clamp(lx, -half[0], half[0]), qz = clamp(lz, -half[1], half[1]), qy = clamp(ly, 0, height);
    if ((lx - qx) ** 2 + (ly - qy) ** 2 + (lz - qz) ** 2 >= r * r) return null;
    let ox = lx, oz = lz;
    if (half[0] + r - Math.abs(lx) < half[1] + r - Math.abs(lz)) ox = (lx < 0 ? -1 : 1) * (half[0] + r); else oz = (lz < 0 ? -1 : 1) * (half[1] + r);
    c.x = p.x + ox * cs + oz * sn; c.z = p.z - ox * sn + oz * cs;
    return { kind: 'vehicle' };
  };

  const drive = v.update.bind(v);
  v.update = (dt, input) => {
    drive(dt, input);
    // heavier vehicle: lower top speed
    const top = v.turbo ? turbo : max;
    if (Math.abs(v.speed) > top) {
      const k = top / Math.abs(v.speed); v.speed *= k;
      if (v.vel) { v.vel.x *= k; v.vel.z *= k; }
    }
    // the long nose and tail: two extra spheres keep them out of walls
    const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw);
    let moved = false;
    for (const k of [ends, -ends]) {
      _c.set(v.pos.x + fx * k, v.pos.y + 1.35, v.pos.z + fz * k);
      const ox = _c.x, oz = _c.z, r = game.world.collideSphere(_c, 1.2);
      if (r.wall) { v.pos.x += _c.x - ox; v.pos.z += _c.z - oz; moved = true; if (Math.sign(k) === Math.sign(v.speed) && Math.abs(v.speed) > 3) v.speed *= 0.5; }
    }
    if (moved && v._place) v._place();
    // wheels of our model roll and steer
    if (model.wheels) for (const w of model.wheels) { w.spin.rotation.x += (v.speed * dt) / (w.r || 0.55); if (w.front) w.w.rotation.y = -(v.steer || 0) * 0.45; }
    if (model.update) model.update(dt, v);
  };
  v.dispose = () => { game.scene.remove(v.root); game.scene.remove(v.blob); };
  return v;
}

// wheel helper for vehicle models: a tyre + hub that spins, in a group that can steer
export function wheel(parent, x, y, z, r, w, front, tyreMat, hubMat) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  const spin = new THREE.Group(); g.add(spin);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 16).rotateZ(Math.PI / 2), tyreMat); t.castShadow = true; spin.add(t);
  const h = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.5, r * 0.5, w + 0.04, 10).rotateZ(Math.PI / 2), hubMat); spin.add(h);
  const s = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, r * 0.22, r * 1.2), hubMat); spin.add(s);
  return { w: g, spin, front, r };
}
