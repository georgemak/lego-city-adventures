// Frank's Hot Dog Hut on the park's south pavement: a red-and-white striped hut with a giant hot dog on the roof,
// Frank behind the counter flipping sausages, steam from the grill. Always in the world (placed by decorate).
import * as THREE from 'three';
import { part, group, box, capsule, cyl, addOutline } from '../../models.js';
import { mat, block, sign, Figure } from '../sq-kit/bits.js';

export const HUT = { x: 20, z: -62 };            // the hut's centre (on the park lawn edge)
export const COUNTER = { x: 20, z: -58.4 };       // where the hero stands to order
const Y = 0.24;                                    // the park lawn

export function buildHut(game) {
  const g = new THREE.Group(); g.position.set(HUT.x, Y, HUT.z); game.scene.add(g);
  const red = 0xe8352c, white = 0xfdf6ec, dark = 0x3a2c24;
  // walls: back, sides, the low front under the counter; vertical stripes on the front and sides
  block(g, 4.2, 2.8, 0.2, white, 0, 1.4, -1.4);
  for (const s of [-1, 1]) block(g, 0.2, 2.8, 3, white, s * 2.0, 1.4, 0);
  block(g, 4.2, 1.0, 0.2, white, 0, 0.5, 1.4);
  for (let i = 0; i < 7; i++) { const x = -1.8 + i * 0.6; block(g, 0.3, 1.02, 0.04, red, x, 0.5, 1.52); }
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) block(g, 0.04, 2.82, 0.3, red, s * 2.12, 1.4, -1.2 + i * 0.6);
  block(g, 4.6, 0.14, 0.8, 0xc9a26b, 0, 1.08, 1.55);                 // the counter
  block(g, 4.8, 0.25, 3.6, red, 0, 2.9, 0.1);                         // roof slab
  const awn = block(g, 4.6, 0.08, 1.3, white, 0, 2.55, 1.95); awn.rotation.x = 0.35; // awning
  for (let i = 0; i < 4; i++) { const a = block(g, 0.55, 0.09, 1.31, red, -1.7 + i * 1.15, 2.55, 1.95); a.rotation.x = 0.35; }
  // inside: grill and a stack of buns
  block(g, 1.6, 0.9, 0.7, 0x2f3440, -0.9, 0.45, -0.9); block(g, 1.5, 0.05, 0.6, 0x1b1b1f, -0.9, 0.92, -0.9);
  for (let i = 0; i < 4; i++) part(g, capsule(0.07, 0.3), mat(0xb5532a), -1.4 + i * 0.3, 0.98, -0.9).rotation.z = Math.PI / 2;
  // the giant hot dog on the roof
  const dog = group(g, 0, 3.75, 0.1);
  for (const s of [-1, 1]) { const b = part(dog, capsule(0.42, 2.6), mat(0xe3a857), 0, 0, s * 0.32); b.rotation.z = Math.PI / 2; }
  const saus = part(dog, capsule(0.33, 3.3), mat(0xb5532a), 0, 0.25, 0); saus.rotation.z = Math.PI / 2;
  for (let i = 0; i < 9; i++) { const m = part(dog, box(0.42, 0.07, 0.1), mat(0xffd21f), -1.6 + i * 0.4, 0.6, (i % 2 ? 0.08 : -0.08)); m.rotation.y = i % 2 ? 0.7 : -0.7; }
  for (const s of [-1, 1]) block(g, 0.12, 0.6, 0.12, dark, s * 1.2, 3.3, 0.1);
  // menu board
  sign(g, 'HOT DOGS', 2.6, 0.7, { bg: '#ffd21f', color: '#e8352c', x: 0, y: 2.2, z: 1.56, size: 80 });
  sign(g, "FRANK'S", 2.2, 0.55, { bg: '#e8352c', color: '#fff', x: 0, y: 3.18, z: 1.92, size: 70 });
  // stools in front
  for (const s of [-1, 1]) { part(g, cyl(0.28, 0.28, 0.1, 12), mat(red), s * 1.2, 0.7, 2.6); part(g, cyl(0.06, 0.06, 0.65, 6), mat(0x8a8f99), s * 1.2, 0.33, 2.6); }
  addOutline(g, 0.03);
  game.world.addCollider(HUT.x - 2.2, 0, HUT.z - 1.6, HUT.x + 2.2, 3.1, HUT.z + 1.6, true);
  // Frank behind the counter, facing the park path
  const frank = new Figure(game.scene, { shirt: 0xffffff, pants: 0x3a3f55, skin: 0xe8b48a, x: HUT.x + 0.6, y: Y, z: HUT.z + 0.7, yaw: 0, hat: 'paper', apron: 0xffffff });
  frank.play('flip', 1e9);
  return { group: g, frank, grill: new THREE.Vector3(HUT.x - 0.9, Y + 1.1, HUT.z - 0.9) };
}

// A hot dog to hold: bun in three bites, sausage, toppings on top. Faces +X along its length.
const TOP = {
  ketchup: { icon: '🍅', label: 'Ketchup', color: 0xe8352c },
  mustard: { icon: '🟡', label: 'Mustard', color: 0xffd21f },
  onions: { icon: '🧅', label: 'Onions', color: 0xf4efe6 },
  pickles: { icon: '🥒', label: 'Pickles', color: 0x5fa83a },
};
export const TOPPINGS = Object.keys(TOP).map((id) => ({ id, ...TOP[id] }));

export function buildHotDog(toppings = []) {
  const g = new THREE.Group(), bites = [];
  for (let i = 0; i < 3; i++) {
    const seg = new THREE.Group(); seg.position.x = (i - 1) * 0.2; g.add(seg); bites.push(seg);
    for (const s of [-1, 1]) part(seg, box(0.21, 0.11, 0.08), mat(0xe3a857), 0, 0, s * 0.06);
    part(seg, box(0.21, 0.08, 0.07), mat(0xb5532a), 0, 0.04, 0);
  }
  const addTop = (id) => {
    const c = TOP[id].color;
    bites.forEach((seg, i) => {
      if (id === 'ketchup' || id === 'mustard') { const m = part(seg, box(0.14, 0.02, 0.025), mat(c), 0, 0.09 + (id === 'mustard' ? 0.015 : 0), 0); m.rotation.y = (i % 2 ? 0.6 : -0.6) * (id === 'mustard' ? -1 : 1); }
      else if (id === 'onions') for (let k = 0; k < 3; k++) part(seg, box(0.03, 0.03, 0.03), mat(c), -0.06 + k * 0.06, 0.1, (k % 2 ? 0.02 : -0.02));
      else part(seg, cyl(0.035, 0.035, 0.015, 8), mat(c), 0.03, 0.1, 0).rotation.x = Math.PI / 2;
    });
  };
  for (const t of toppings) addTop(t);
  g.userData.bites = bites; g.userData.addTop = addTop;
  return g;
}
