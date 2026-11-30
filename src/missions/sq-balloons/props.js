// Bella's balloon cart by the duck pond, Pip's party on the pavement outside Pip's house, and a springy bunch of
// balloons the hero carries (in the hand on foot, tied to the roof in a vehicle).
import * as THREE from 'three';
import { part, group, box, sphere, cyl, cone, addOutline } from '../../models.js';
import { mat, block, sign, Figure } from '../sq-kit/bits.js';
import { POND } from '../../props.js';
import { ax, bz } from '../../world.js';

export const COLORS = [
  { id: 'red', icon: '🔴', label: 'Red', color: 0xe8352c },
  { id: 'blue', icon: '🔵', label: 'Blue', color: 0x2c7be8 },
  { id: 'yellow', icon: '🟡', label: 'Yellow', color: 0xffd21f },
  { id: 'green', icon: '🟢', label: 'Green', color: 0x35b85a },
  { id: 'purple', icon: '🟣', label: 'Purple', color: 0x8a4be8 },
];
export const CART = { x: POND.x, z: POND.z + POND.r + 10 };      // south shore of the pond
export const ORDER = { x: CART.x, z: CART.z + 2.6 };              // where the hero stands to buy
export const PARTY = { x: ax(7) + 11.2, z: bz(4) + 32 };          // on the pavement outside Pip's house (block 7,4)
const LAWN = 0.24;
const NO_DRAG = { x: 0, z: 0 };

const balloonGeo = new THREE.SphereGeometry(0.42, 14, 10);
const knotGeo = new THREE.ConeGeometry(0.08, 0.14, 6);
export function balloonMesh(color) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(balloonGeo, new THREE.MeshStandardMaterial({ color, roughness: 0.25, metalness: 0.05 }));
  b.scale.set(1, 1.2, 1); b.castShadow = true; g.add(b);
  const k = new THREE.Mesh(knotGeo, mat(color)); k.position.y = -0.55; k.rotation.x = Math.PI; g.add(k);
  return g;
}

export function buildCart(game) {
  const g = new THREE.Group(); g.position.set(CART.x, LAWN, CART.z); game.scene.add(g);
  block(g, 2.2, 0.9, 1.2, 0xfff1cf, 0, 0.75, 0);
  for (let i = 0; i < 5; i++) block(g, 0.44, 0.92, 1.22, COLORS[i].color, -0.88 + i * 0.44, 0.75, 0, { roughness: 0.4 }).scale.z = 1.01;
  for (const x of [-0.8, 0.8]) part(g, cyl(0.3, 0.3, 0.12, 12), mat(0x2f3440), x, 0.3, 0.62).rotation.x = Math.PI / 2;
  part(g, cyl(0.05, 0.05, 2.6, 6), mat(0x8a8f99), 0.9, 1.9, 0);
  sign(g, "BELLA'S BALLOONS", 2.4, 0.42, { bg: '#ff5fa2', color: '#fff', x: 0, y: 1.42, z: 0.62, size: 70 });
  addOutline(g, 0.03);
  // the big bunch floating over the cart
  const bunch = [], lines = [];
  for (let i = 0; i < 18; i++) {
    const c = COLORS[i % 5].color, m = balloonMesh(c), a = i * 2.4, r = 0.4 + (i % 4) * 0.3;
    m.position.set(0.9 + Math.cos(a) * r, 4.0 + (i % 5) * 0.45, Math.sin(a) * r); g.add(m);
    bunch.push({ m, base: m.position.clone(), ph: i * 0.7 }); lines.push(0.9, 3.2, 0, 0, 0, 0);
  }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3));
  const strings = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xf2f2f2 })); g.add(strings);
  game.world.addCollider(CART.x - 1.1, 0, CART.z - 0.6, CART.x + 1.1, 1.3, CART.z + 0.6);
  const bella = new Figure(game.scene, { shirt: 0xff7eb6, pants: 0x8a4be8, skin: 0xd9a273, x: CART.x - 1.6, y: LAWN, z: CART.z + 0.6, yaw: 0, hat: 'flower', hatColor: 0xffd21f });
  return {
    group: g, bella, bunch,
    update(dt, t) {
      const pos = strings.geometry.attributes.position;
      bunch.forEach((b, i) => {
        b.m.position.set(b.base.x + Math.sin(t * 0.9 + b.ph) * 0.15, b.base.y + Math.sin(t * 1.3 + b.ph) * 0.12, b.base.z + Math.cos(t * 0.8 + b.ph) * 0.15);
        pos.setXYZ(i * 2 + 1, b.m.position.x, b.m.position.y - 0.6, b.m.position.z);
      });
      pos.needsUpdate = true; bella.update(dt);
    },
  };
}

// Pip's party: a table with a cake and presents, a banner on poles, Pip and two friends in party hats.
export function buildParty(game) {
  const g = new THREE.Group(); g.position.set(PARTY.x, 0.2, PARTY.z); game.scene.add(g);
  block(g, 1.2, 0.08, 2.6, 0xffffff, 0, 0.82, 0); // tablecloth top
  for (const x of [-0.5, 0.5]) for (const z of [-1.1, 1.1]) block(g, 0.08, 0.8, 0.08, 0xa9713f, x, 0.4, z);
  part(g, cyl(0.35, 0.35, 0.3, 16), mat(0xff9ecb), 0, 1.0, 0); part(g, cyl(0.36, 0.36, 0.06, 16), mat(0xffffff), 0, 1.18, 0);
  const candles = [];
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; part(g, cyl(0.025, 0.025, 0.18, 6), mat(COLORS[i % 5].color), Math.cos(a) * 0.2, 1.3, Math.sin(a) * 0.2); const f = part(g, cone(0.03, 0.08, 6), new THREE.MeshBasicMaterial({ color: 0xffb21f }), Math.cos(a) * 0.2, 1.43, Math.sin(a) * 0.2); f.visible = false; candles.push(f); }
  for (const [z, c] of [[-0.85, 0x2c7be8], [0.8, 0x35b85a]]) { block(g, 0.4, 0.35, 0.4, c, 0.15, 1.04, z); block(g, 0.42, 0.06, 0.08, 0xffd21f, 0.15, 1.2, z); }
  for (const z of [-2.2, 2.2]) block(g, 0.08, 3.2, 0.08, 0x8a8f99, 1.1, 1.6, z);
  sign(g, 'HAPPY BIRTHDAY PIP!', 4.2, 0.7, { bg: '#ffd21f', color: '#e8352c', x: 1.1, y: 2.9, z: 0, ry: -Math.PI / 2, size: 70 });
  addOutline(g, 0.03);
  game.world.addCollider(PARTY.x - 0.6, 0, PARTY.z - 1.3, PARTY.x + 0.6, 1.0, PARTY.z + 1.3);
  const kids = [
    new Figure(game.scene, { shirt: 0x35b85a, pants: 0x2c7be8, skin: 0xffd9b8, x: PARTY.x, z: PARTY.z - 2.0, yaw: 0, hat: 'party', hatColor: 0xe8352c, scale: 0.7 }),
    new Figure(game.scene, { shirt: 0xff7eb6, pants: 0x3a3f55, skin: 0x8a5a3a, x: PARTY.x, z: PARTY.z + 2.0, yaw: Math.PI, hat: 'party', hatColor: 0x2c7be8, scale: 0.7 }),
    new Figure(game.scene, { shirt: 0xffd21f, pants: 0x8a4be8, skin: 0xd9a273, x: PARTY.x + 0.3, z: PARTY.z - 3.1, yaw: -Math.PI / 2, hat: 'party', hatColor: 0x8a4be8, scale: 0.72 }),
  ];
  return { group: g, kids, pip: kids[2], candles, tied: [] };
}

// The bunch the hero carries: each balloon on a spring towards its spot above the anchor, strings drawn as lines.
export class Bunch {
  constructor(scene) {
    this.scene = scene; this.items = [];
    this.lines = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xf2f2f2 }));
    this.lines.frustumCulled = false; scene.add(this.lines); this.t = 0; this._lines();
  }
  get count() { return this.items.length; }
  add(color, from) {
    const m = balloonMesh(color), i = this.items.length;
    m.position.copy(from); this.scene.add(m);
    const a = i * 2.2;
    this.items.push({ m, color, vel: new THREE.Vector3(), off: new THREE.Vector3(Math.cos(a) * 0.45 * (1 + i * 0.08), 2.1 + (i % 3) * 0.35, Math.sin(a) * 0.45 * (1 + i * 0.08)) });
    this._lines();
  }
  pop(i = this.items.length - 1) { const b = this.items.splice(i, 1)[0]; if (b) { this.scene.remove(b.m); this._lines(); } return b; }
  _lines() { this.lines.geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(this.items.length * 6), 3)); }
  update(dt, anchor, drag = NO_DRAG) {
    this.t += dt;
    const pos = this.lines.geometry.attributes.position;
    this.items.forEach((b, i) => {
      const tx = anchor.x + b.off.x + Math.sin(this.t * 1.3 + i) * 0.2 - drag.x * 0.06, ty = anchor.y + b.off.y, tz = anchor.z + b.off.z + Math.cos(this.t * 1.1 + i) * 0.2 - drag.z * 0.06;
      b.vel.x += ((tx - b.m.position.x) * 22 - b.vel.x * 5) * dt; b.vel.y += ((ty - b.m.position.y) * 22 - b.vel.y * 5) * dt; b.vel.z += ((tz - b.m.position.z) * 22 - b.vel.z * 5) * dt;
      b.m.position.addScaledVector(b.vel, dt);
      pos.setXYZ(i * 2, anchor.x, anchor.y, anchor.z); pos.setXYZ(i * 2 + 1, b.m.position.x, b.m.position.y - 0.6, b.m.position.z);
    });
    pos.needsUpdate = true;
  }
  dispose() { for (const b of this.items) this.scene.remove(b.m); this.items.length = 0; this.scene.remove(this.lines); }
}
