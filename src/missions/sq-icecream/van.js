// The Scoops ice-cream van parked by the pier entrance, a cone to hold, and the cheeky seagull.
// REQUEST(WP-D): the van is models.md `iceCreamVan`; move it to src/vehicles/models/ when that folder exists.
import * as THREE from 'three';
import { part, group, box, sphere, cyl, cone, addOutline } from '../../models.js';
import { mat, block, sign, Figure } from '../sq-kit/bits.js';
import { sz } from '../../world.js';

export const VAN = { x: -30, z: sz(21) + 8.4, yaw: Math.PI / 2 }; // kerb of street 21, facing east, hatch towards the promenade
export const HATCH = { x: VAN.x - 0.6, z: VAN.z + 4.2 };                     // where the hero stands to order (on the promenade)

export const FLAVOURS = [
  { id: 'strawberry', icon: '🍓', label: 'Strawberry', color: 0xff8fb3 },
  { id: 'chocolate', icon: '🍫', label: 'Chocolate', color: 0x6b3f22 },
  { id: 'mint', icon: '🌿', label: 'Mint', color: 0x9be3b5 },
  { id: 'vanilla', icon: '🍦', label: 'Vanilla', color: 0xfff1cf },
];

// Local space faces +Z (like the cars); the serving hatch is on the van's right side (−X).
export function buildVan(game) {
  const root = new THREE.Group(), pink = 0xffb3cf, white = 0xffffff, dark = 0x2a2d36;
  // the box, hollow on the right so you can see the vendor through the hatch (z −1.65 … 0.45, y 1.25 … 2.25)
  block(root, 0.1, 1.9, 3.4, pink, 1.05, 1.55, -0.6);
  block(root, 0.1, 0.65, 3.4, pink, -1.05, 0.92, -0.6); block(root, 0.1, 0.25, 3.4, pink, -1.05, 2.37, -0.6);
  block(root, 0.1, 1.0, 0.65, pink, -1.05, 1.75, -1.98); block(root, 0.1, 1.0, 0.65, pink, -1.05, 1.75, 0.78);
  block(root, 2.2, 1.9, 0.1, pink, 0, 1.55, -2.25); block(root, 2.2, 1.9, 0.1, pink, 0, 1.55, 1.05);
  block(root, 2.0, 0.1, 3.3, 0xd9c7d0, 0, 0.62, -0.6);              // floor
  block(root, 2.2, 0.12, 3.4, pink, 0, 2.5, -0.6);                   // roof
  block(root, 2.22, 0.3, 3.42, white, 0, 2.62, -0.6);              // white roof band
  block(root, 0.3, 0.9, 1.2, 0xbfe9ff, 0.8, 1.1, -1.2);              // the freezer inside
  block(root, 2.1, 1.25, 1.5, pink, 0, 1.15, 1.85);                // cab
  const ws = block(root, 1.9, 0.75, 0.06, new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.5 }), 0, 1.45, 2.5); ws.rotation.x = -0.3;
  block(root, 2.24, 0.35, 5.0, white, 0, 0.55, 0);                 // skirt
  block(root, 2.0, 0.3, 0.2, dark, 0, 0.6, 2.56);                  // bumper
  for (const s of [-1, 1]) part(root, sphere(0.16), new THREE.MeshBasicMaterial({ color: 0xfff3c0 }), s * 0.7, 0.95, 2.6).userData.noOutline = true;
  for (const x of [-1, 1]) for (const z of [-1.5, 1.6]) { const w = part(root, cyl(0.45, 0.45, 0.35, 14), mat(dark), x * 1.05, 0.45, z); w.rotation.z = Math.PI / 2; }
  // the hatch: a dark opening with a counter and an awning on the right (−X) side
  block(root, 0.5, 0.1, 2.2, white, -1.3, 1.22, -0.6);              // the counter under the hatch
  const awn = block(root, 1.1, 0.06, 2.4, white, -1.62, 2.4, -0.6); awn.rotation.z = -0.35;
  for (let i = 0; i < 4; i++) { const a = block(root, 1.11, 0.07, 0.3, pink, -1.62, 2.4, -1.65 + i * 0.7); a.rotation.z = -0.35; }
  // the giant cone on the roof
  const big = group(root, 0, 2.8, -0.8);
  const c = part(big, cone(0.55, 1.5, 14), mat(0xe3a857), 0, 0.55, 0); c.rotation.x = Math.PI;
  part(big, sphere(0.6, 16, 12), mat(0xff8fb3), 0, 1.45, 0); part(big, sphere(0.5, 16, 12), mat(0xfff1cf), 0, 1.95, 0);
  part(big, sphere(0.14), mat(0xe8352c), 0, 2.45, 0);
  addOutline(root, 0.035);
  const name = sign(root, 'SCOOPS', 2.6, 0.42, { bg: '#ff5fa2', color: '#fff', x: -1.14, y: 2.62, z: -0.6, ry: -Math.PI / 2, size: 80 });
  sign(root, 'SCOOPS', 2.6, 0.42, { bg: '#ff5fa2', color: '#fff', x: 1.14, y: 2.62, z: -0.6, ry: Math.PI / 2, size: 80 });
  root.position.set(VAN.x, 0, VAN.z); root.rotation.y = VAN.yaw; game.scene.add(root);
  // solid: the van's footprint (it faces east, so its length runs along x)
  const col = game.world.addCollider(VAN.x - 2.6, 0, VAN.z - 1.15, VAN.x + 2.6, 2.9, VAN.z + 1.15);
  // the vendor in the hatch, facing the promenade
  const vendor = new Figure(game.scene, { shirt: 0xff8fb3, pants: 0x3a3f55, skin: 0xf2c296, x: VAN.x - 0.6, y: 0.67, z: VAN.z + 0.45, yaw: 0, hat: 'party', hatColor: 0xffffff, apron: 0xffffff });
  // "back soon" sign shown while the van is borrowed (Mission 6)
  const away = sign(game.scene, 'BACK SOON!', 3, 0.8, { bg: '#ffe14d', color: '#e8352c', x: VAN.x, y: 1.2, z: VAN.z + 1.4, size: 70 });
  away.visible = false;
  return { root, vendor, col, away, name };
}

// a cone or cup with scoops: userData.scoops = the scoop meshes, bottom first
export function buildCone(holder, flavours, sprinkles) {
  const g = new THREE.Group(), scoops = [];
  if (holder === 'cup') { part(g, cyl(0.12, 0.09, 0.16, 12), mat(0xff5fa2), 0, -0.02, 0); }
  else { const c = part(g, cone(0.11, 0.32, 12), mat(0xe3a857), 0, -0.1, 0); c.rotation.x = Math.PI; }
  flavours.forEach((id, i) => {
    const f = FLAVOURS.find((x) => x.id === id);
    const s = part(g, sphere(0.12, 14, 10), mat(f.color), 0, 0.1 + i * 0.16, 0);
    if (sprinkles) for (let k = 0; k < 6; k++) { const a = k * 1.05 + i, b = part(s, box(0.04, 0.012, 0.012), mat([0xe8352c, 0xffd21f, 0x2c7be8, 0x35b85a][k % 4]), Math.cos(a) * 0.1, 0.06, Math.sin(a) * 0.1); b.rotation.y = a; }
    scoops.push(s);
  });
  g.userData.scoops = scoops;
  return g;
}

// A seagull that swoops down to a spot, pecks, and flies off with whatever it grabbed.
export class Seagull {
  constructor(scene, target, prize) {
    this.scene = scene; this.t = 0; this.target = target.clone(); this.prize = prize;
    const g = (this.root = new THREE.Group()), white = mat(0xffffff), grey = mat(0x9aa3ad);
    part(g, sphere(0.35, 12, 8), white, 0, 0, 0, 0.8, 0.8, 1.4);
    part(g, sphere(0.22, 12, 8), white, 0, 0.2, 0.45);
    const beak = part(g, cone(0.07, 0.25, 6), mat(0xffa21f), 0, 0.18, 0.72); beak.rotation.x = Math.PI / 2;
    this.wings = [-1, 1].map((s) => { const w = group(g, s * 0.25, 0.1, 0); part(w, box(0.9, 0.05, 0.4), grey, s * 0.45, 0, 0); return w; });
    addOutline(g, 0.03);
    this.from = new THREE.Vector3(target.x - 30, target.y + 18, target.z - 10);
    this.away = new THREE.Vector3(target.x + 40, target.y + 25, target.z + 30);
    g.position.copy(this.from); scene.add(g);
    this.done = false;
  }
  update(dt) {
    const t = (this.t += dt), g = this.root;
    let p, look;
    if (t < 1.6) { const u = t / 1.6; p = this.from.clone().lerp(this.target, 1 - (1 - u) * (1 - u)); p.y += Math.sin(u * Math.PI) * 3; look = this.target; }
    else if (t < 2.6) { p = this.target.clone(); p.y += 0.3; g.rotation.x = Math.sin(t * 18) * 0.3; look = null; } // peck peck
    else { const u = Math.min(1, (t - 2.6) / 2.2); p = this.target.clone().lerp(this.away, u * u); look = this.away; g.rotation.x = 0; if (this.prize) { this.prize.position.set(0, -0.15, 0.6); g.add(this.prize); } }
    if (look) g.rotation.y = Math.atan2(look.x - g.position.x, look.z - g.position.z);
    g.position.copy(p);
    const flap = t < 1.6 || t > 2.6 ? Math.sin(t * 14) * 0.6 : 0.2;
    this.wings[0].rotation.z = flap; this.wings[1].rotation.z = -flap;
    if (t > 5) this.done = true;
  }
  dispose() { this.scene.remove(this.root); }
}
