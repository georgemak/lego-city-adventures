// Third-person chase camera with auto-follow, wall avoidance and speed FOV.
import * as THREE from 'three';
import { clamp, damp, angleLerp } from './util.js';

export class ChaseCam {
  constructor(camera, world) {
    this.camera = camera; this.world = world;
    this.yaw = Math.PI; this.pitch = 0.3; this.dist = 9; this.idle = 5;
    this.target = new THREE.Vector3(); this.first = true; this.fov = 62;
    this.sens = 1;
  }

  update(dt, input, player, shake) {
    const mdx = input.mouseDX, mdy = input.mouseDY;
    if (mdx || mdy || input.lookX || input.lookY) {
      this.yaw -= mdx * 0.0026 * this.sens + input.lookX * 2.4 * dt;
      this.pitch += mdy * 0.0022 * this.sens + input.lookY * 1.6 * dt;
      this.idle = 0;
    } else this.idle += dt;
    const v = player.vel, hs = Math.hypot(v.x, v.z), st = player.state, drive = st === 'drive';
    if (this.idle > (drive ? 0.3 : 0.9) && hs > 4) {
      const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw), fd = (v.x * fx + v.z * fz) / hs;
      if (fd > -0.4) {
        const rate = (drive ? 3.4 : st === 'air' ? 2.4 : 1.3) * clamp(hs / 12, 0.3, 1);
        this.yaw = angleLerp(this.yaw, Math.atan2(-v.x, -v.z), 1 - Math.exp(-rate * dt));
      }
      this.pitch = damp(this.pitch, 0.3, 0.8, dt);
    }
    this.pitch = clamp(this.pitch, -0.7, 1.3);
    const tx = player.pos.x, ty = player.pos.y + 1.55, tz = player.pos.z;
    if (this.first) { this.target.set(tx, ty, tz); this.first = false; }
    else { const k = 1 - Math.exp(-16 * dt); this.target.x += (tx - this.target.x) * k; this.target.y += (ty - this.target.y) * k; this.target.z += (tz - this.target.z) * k; }
    const want = clamp(8.5 + player.speed * 0.075, 8.5, 12.5) + (drive ? 2 : 0);
    const cp = Math.cos(this.pitch), dx = Math.sin(this.yaw) * cp, dy = Math.sin(this.pitch), dz = Math.cos(this.yaw) * cp;
    const free = Math.max(1.6, this.world.rayDist(this.target.x, this.target.y, this.target.z, dx, dy, dz, want + 0.6) - 0.5);
    this.dist = free < this.dist ? damp(this.dist, free, 30, dt) : damp(this.dist, Math.min(free, want), 3.5, dt);
    const cam = this.camera;
    cam.position.set(this.target.x + dx * this.dist, this.target.y + dy * this.dist, this.target.z + dz * this.dist);
    if (shake > 0) { cam.position.x += (Math.random() - 0.5) * shake * 0.5; cam.position.y += (Math.random() - 0.5) * shake * 0.5; }
    cam.lookAt(this.target.x, this.target.y + 0.4, this.target.z);
    const fov = 62 + clamp(player.speed - 12, 0, 34) * 0.5;
    this.fov = damp(this.fov, fov, 4, dt);
    if (Math.abs(cam.fov - this.fov) > 0.05) { cam.fov = this.fov; cam.updateProjectionMatrix(); }
  }
}
