// Tourists for the City Sights Tour: little brick figures (one mesh each, so twenty on a bus stay cheap) with a ticket
// bubble showing the stop they want. They queue at a stop, hop to the front door, ride in a seat (top deck first),
// get off at the middle door at their stop and wander towards the sight. Gigi the guide rides on the top deck.
import * as THREE from 'three';
import { figure } from '../../brick.js';
import { STOPS } from './stops.js';

export const LOOKS = [
  { shirt: 0xf4f1e4, pants: 0x8cc4f0, hair: 0x1d1530 },                 // leafy-shirt tourist
  { shirt: 0xff7eb6, pants: 0x3a3f55, hat: 0xffffff },                 // sun hat
  { shirt: 0x35b85a, pants: 0x5a3c28, hair: 0xc98a3c },                // backpacker
  { shirt: 0x8a4be8, pants: 0x20242e, hair: 0xd9d9d9 },                // grandparent
  { shirt: 0xffc91f, pants: 0x2c7be8, hat: 0xe8352c },                 // school trip cap
  { shirt: 0x1fb8a6, pants: 0xf4f1e6, hair: 0x6a4426 },                // photographer
  { shirt: 0xe8452c, pants: 0x2c7be8, hair: 0x1d1530 },
  { shirt: 0xffffff, pants: 0x35b85a, hat: 0x2c9be8 },
];
const geoms = new Map(), bubbles = new Map();
const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
const geoFor = (i) => { if (!geoms.has(i)) geoms.set(i, figure(LOOKS[i % LOOKS.length])); return geoms.get(i); };
function bubble(icon) {
  if (bubbles.has(icon)) return bubbles.get(icon);
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#fffdf4'; g.strokeStyle = '#1d1530'; g.lineWidth = 8;
  g.beginPath(); g.roundRect(10, 12, 108, 84, 18); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(52, 96); g.lineTo(64, 120); g.lineTo(76, 96); g.closePath(); g.fill(); g.stroke();
  g.font = '58px "Segoe UI Emoji", "Apple Color Emoji", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(icon, 64, 56);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.SpriteMaterial({ map: t, depthTest: false }); bubbles.set(icon, m); return m;
}

export class Tourist {
  constructor(scene, look, dest) {
    this.scene = scene; this.look = look; this.dest = dest; // dest: index into STOPS
    this.mesh = new THREE.Mesh(geoFor(look), mat); this.mesh.castShadow = true; this.mesh.scale.setScalar(0.9);
    this.icon = new THREE.Sprite(bubble(STOPS[dest].icon)); this.icon.scale.setScalar(1.3); this.icon.renderOrder = 6;
    scene.add(this.mesh); scene.add(this.icon);
    this.pos = new THREE.Vector3(); this.target = null; this.state = 'queue'; this.t = Math.random() * 6; this.seat = null; this.grumpy = false;
  }
  place(x, z, yaw = 0) { this.pos.set(x, 0.2, z); this.mesh.position.copy(this.pos); this.mesh.rotation.set(0, yaw, 0); this.target = null; }
  walkTo(x, z, speed = 3) { this.target = { x, z }; this.speed = speed; }
  get arrived() { return !this.target; }
  // sit in a seat of the bus (local position on its root), or stand on the ground again
  sit(bus, spot, top) {
    this.state = 'aboard'; this.seat = { spot, top }; this.icon.visible = false;
    bus.root.add(this.mesh); this.mesh.position.copy(spot); this.mesh.rotation.set(0, 0, 0);
  }
  stand(x, z) {
    if (this.mesh.parent !== this.scene) this.scene.add(this.mesh);
    this.seat = null; this.place(x, z); this.icon.visible = true;
  }
  update(dt, world) {
    this.t += dt;
    if (this.state === 'aboard') { this.mesh.rotation.z = Math.sin(this.t * 2.2) * 0.03; return; }
    const p = this.pos;
    let moving = false;
    if (this.target) {
      const dx = this.target.x - p.x, dz = this.target.z - p.z, d = Math.hypot(dx, dz), step = this.speed * dt;
      if (d <= step) { p.x = this.target.x; p.z = this.target.z; this.target = null; } else { p.x += (dx / d) * step; p.z += (dz / d) * step; this.mesh.rotation.y = Math.atan2(dx, dz); moving = true; }
    }
    p.y = Math.max(0, world.groundHeight(p.x, p.z));
    this.mesh.position.set(p.x, p.y + (moving ? Math.abs(Math.sin(this.t * 9)) * 0.18 : 0), p.z); // brick figures hop along
    this.mesh.rotation.z = moving ? Math.sin(this.t * 9) * 0.08 : 0;
    this.icon.position.set(p.x, p.y + 2.55 + Math.sin(this.t * 3) * 0.1, p.z);
  }
  // where its head is in the world (for camera flashes on the top deck)
  head(out) { return this.mesh.localToWorld(out.set(0, 1.7, 0)); }
  dispose() { if (this.mesh.parent) this.mesh.parent.remove(this.mesh); this.scene.remove(this.icon); }
}

// Gigi the tour guide: stands at the front of the top deck facing the tourists, with a microphone
export function buildGigi() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(figure({ shirt: 0x1fb8a6, pants: 0x20242e, hat: 0xd63a26 }), mat); body.castShadow = true; g.add(body);
  const mic = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, 0.08), new THREE.MeshLambertMaterial({ color: 0x20242e })); mic.position.set(0.3, 1.45, 0.25); mic.rotation.x = -0.6; g.add(mic);
  g.rotation.y = Math.PI; g.scale.setScalar(0.95);
  return g;
}
