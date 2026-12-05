// Who is who in Special Delivery: the voices (name, face, colour, pitch for audio.speak), the people who sign for the
// boxes, and the courier's uniform on the hero (turquoise jacket, dark-blue vest and cap, sand trousers, glasses).
// REQUEST(WP-D): costumes.dress('courier') and npc/NPC should replace this.
import * as THREE from 'three';
import { M, part, box, cyl, torus, addOutline } from '../../models.js';
import { Figure } from '../sq-kit/bits.js';
import { PARTY } from '../sq-balloons/props.js';

export const VOICES = {
  bea: { name: 'Boss Bea', face: '📦', color: '#ffb21f', pitch: 1.0 },
  toy: { name: 'Mrs Tinker (toy shop)', face: '🧸', color: '#ff7eb6', pitch: 1.3 },
  fred: { name: 'Foreman Fred', face: '👷', color: '#fe8a18', pitch: 0.85 },
  wash: { name: 'Sudsy (car wash)', face: '🧽', color: '#2c9be8', pitch: 1.1 },
  pip: { name: 'Pip', face: '🎂', color: '#ffd21f', pitch: 1.6 },
  mum: { name: "Pip's mum", face: '👩', color: '#8a4be8', pitch: 1.25 },
  blaze: { name: 'Captain Blaze', face: '👨‍🚒', color: '#d62b1f', pitch: 0.9 },
  courier: { name: 'You', face: '🧑', color: '#20b2c0', pitch: 1.15 },
};

// the people, as sq-kit Figures: where they stand comes from the places in shops.js / the landmarks
export const LOOKS = {
  bea: { shirt: 0xffb21f, pants: 0x0a3463, hat: 'beanie', hatColor: 0x0a3463 },
  toy: { shirt: 0xff7eb6, pants: 0x2c7be8, apron: 0xffd21f, skin: 0xffd9b8 },
  fred: { shirt: 0xfe8a18, pants: 0x2c3f6b, hat: 'helmet', hatColor: 0xffd21f, skin: 0xd9a273 },
  wash: { shirt: 0x2c9be8, pants: 0xf8f8f4, hat: 'beanie', hatColor: 0xffffff, skin: 0x8a5a3a },
  mascot: { shirt: 0x7fd4ff, pants: 0x7fd4ff, hat: 'beanie', hatColor: 0xffffff, scale: 1.15 },
  mum: { shirt: 0x8a4be8, pants: 0x3a3f55, skin: 0xd9a273, hat: 'flower', hatColor: 0xffb3c7 },
  pip: { shirt: 0xffd21f, pants: 0x8a4be8, skin: 0xd9a273, hat: 'party', hatColor: 0x8a4be8, scale: 0.72 },
  blaze: { shirt: 0xd62b1f, pants: 0x20242e, hat: 'helmet', hatColor: 0xd62b1f },
};
export function person(scene, look, at) { return new Figure(scene, { ...LOOKS[look], x: at.x, y: at.y != null ? at.y : 0.2, z: at.z, yaw: at.yaw || 0 }); }

// The Balloons side quest's Pip, at the party on the pavement outside the house: found by where it stands, so Pip
// can jump for joy when the presents arrive. null if that side quest is not in the world.
export function findPartyPip(scene) {
  let best = null;
  for (const o of scene.children) {
    if (!o.isGroup && !o.isObject3D) continue;
    if (Math.abs(o.scale.x - 0.72) > 0.01 || Math.hypot(o.position.x - (PARTY.x + 0.3), o.position.z - (PARTY.z - 3.1)) > 0.3) continue;
    best = o; break;
  }
  return best;
}

// the courier's uniform on the hero's figure (rebuilt by player.setColors, so call it after that)
export function dressCourier(player) {
  player.setColors('#20b2c0', '#d9c39a');
  const f = player.model, navy = M(0x0a3463), ink = M(0x1d1530, { roughness: 0.3 });
  const [, cap, brim] = f.head.children;           // the figure's own cap and brim become the courier's cap
  cap.material = navy; brim.material = navy;
  const plain = (m) => { m.userData.noOutline = true; return m; };
  addOutline(part(f.body, cyl(0.272, 0.272, 0.36, 14), navy, 0, 0.3, 0), 0.02);              // the vest
  plain(part(f.body, box(0.2, 0.2, 0.04), M(0xffffff), 0.11, 0.38, 0.27));                 // the badge: a red 2×2 brick
  plain(part(f.body, box(0.14, 0.09, 0.04), M(0xe8352c), 0.11, 0.38, 0.29));
  for (const x of [0.075, 0.145]) plain(part(f.body, cyl(0.022, 0.022, 0.03, 8), M(0xe8352c), x - 0.035, 0.43, 0.29));
  for (const s of [-1, 1]) { const r = plain(part(f.head, torus(0.085, 0.016, 6, 16), ink, s * 0.13, 0.0, 0.345)); r.rotation.set(0, 0, 0); } // glasses
  plain(part(f.head, box(0.09, 0.02, 0.02), ink, 0, 0.01, 0.35));
  return f;
}

// a small brick-coloured confetti shower: little 2×2 bricks that fall and fade (the win)
export class BrickConfetti {
  constructor(scene, at, n = 70) {
    this.scene = scene; this.t = 0; this.parts = [];
    const geo = new THREE.BoxGeometry(0.3, 0.14, 0.3), cols = [0xe8352c, 0xffd21f, 0x2c7be8, 0x35b85a, 0xffffff, 0xfe8a18];
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: cols[i % cols.length], transparent: true }));
      m.position.set(at.x + (Math.random() - 0.5) * 3, at.y + Math.random() * 2, at.z + (Math.random() - 0.5) * 3);
      const a = Math.random() * Math.PI * 2, s = 4 + Math.random() * 6;
      m.userData.v = new THREE.Vector3(Math.cos(a) * s, 7 + Math.random() * 7, Math.sin(a) * s);
      m.userData.w = new THREE.Vector3(Math.random() * 8, Math.random() * 8, Math.random() * 8);
      scene.add(m); this.parts.push(m);
    }
    this.geo = geo;
  }
  get done() { return this.t > 3.2; }
  update(dt) {
    this.t += dt;
    for (const m of this.parts) {
      const v = m.userData.v, w = m.userData.w; v.y -= 14 * dt; v.multiplyScalar(Math.exp(-0.8 * dt));
      m.position.addScaledVector(v, dt); if (m.position.y < 0.3) { m.position.y = 0.3; v.set(0, 0, 0); }
      m.rotation.x += w.x * dt; m.rotation.y += w.y * dt; m.rotation.z += w.z * dt;
      m.material.opacity = Math.min(1, Math.max(0, 3.2 - this.t));
    }
  }
  dispose() { for (const m of this.parts) { this.scene.remove(m); m.material.dispose(); } this.parts.length = 0; this.geo.dispose(); }
}
