// Who is who in Fire Rescue: the hero's firefighter suit, Captain Blaze, and the people at the calls.
// REQUEST(WP-D): becomes costumes.dress('firefighter') and npc/NPC.
import * as THREE from 'three';
import { M, part, box, sphere, addOutline } from '../../models.js';

const LIME = 0xbbe90b, SILVER = 0xdfe6ee, SUIT = 0x20242e, YELLOW = 0xf2cd37;

// who talks: name, face on the speech bubble, colour, voice pitch, and their look as a Person
export const CAST = {
  captain: { name: 'Captain Blaze', face: '👨‍🚒', color: '#e8352c', pitch: 0.9, look: { shirt: SUIT, pants: SUIT, skin: 0xd9a273, hair: 0x3a2418, hat: 'helmet', helmetColor: 0xffffff, vest: LIME } },
  frank: { name: 'Frank', face: '🌭', color: '#ff8a1f', pitch: 0.85, look: { shirt: 0xffffff, pants: 0x3b4a6b, skin: 0xf2c296, hair: 0x6b4a2a, hat: 'chefHat', apron: 0xe8352c } },
  owner: { name: 'Driver', face: '🧑', color: '#2f9bff', pitch: 1.1, look: { shirt: 0x2f9bff, pants: 0x3a3f4c, skin: 0xb07a4e, hair: 0x1d1530 } },
  cook: { name: 'Cook', face: '🧑‍🍳', color: '#2bb5b0', pitch: 1.15, look: { shirt: 0xffffff, pants: 0x2bb5b0, skin: 0xffe2c8, hair: 0xd9a227, hat: 'chefHat', apron: 0xf06292 } },
  bea: { name: 'Boss Bea', face: '👩‍💼', color: '#ff8a1f', pitch: 1.2, look: { shirt: 0xff8a1f, pants: 0x3a3f4c, skin: 0x8d5a3b, hair: 0x1d1530, vest: 0xffc21f } },
  worker: { name: 'Worker', face: '👷', color: '#ffc21f', pitch: 1.25, look: { shirt: 0x3b6fd6, pants: 0x3a3f4c, skin: 0xf2c296, hair: 0x9c4a22, hat: 'helmet', helmetColor: 0xffc21f } },
  vendor: { name: 'Stall keeper', face: '🎡', color: '#f06292', pitch: 1.1, look: { shirt: 0xf06292, pants: 0x3a3f4c, skin: 0xb07a4e, hair: 0x1d1530 } },
  cat: { name: 'Cat', face: '🐱', color: '#f08a33', pitch: 1.6 },
  people: { name: 'Everyone', face: '🙌', color: '#35b85a', pitch: 1.2 },
};

// ---------------------------------------------------------------- the hero's firefighter suit
// black suit, lime-and-silver reflective stripes, a yellow helmet with a visor. Returns a function that takes it off.
export function dressFirefighter(player) {
  player.setColors('#20242e', '#20242e');
  const m = player.model, extras = [];
  const mat = (c) => M(c), add = (parent, geo, c, x, y, z, sx, sy, sz) => { const o = part(parent, geo, mat(c), x, y, z, sx, sy, sz); extras.push(o); return o; };
  // stripes round the jacket: lime with a silver middle
  for (const y of [0.08, 0.36]) { add(m.body, box(0.6, 0.1, 0.46), LIME, 0, y, 0); const s = add(m.body, box(0.61, 0.035, 0.47), SILVER, 0, y, 0); s.userData.noOutline = true; }
  for (const leg of [m.kneeL, m.kneeR]) { add(leg, box(0.22, 0.07, 0.22), LIME, 0, -0.12, 0); }
  for (const arm of [m.elbowL, m.elbowR]) { add(arm, box(0.19, 0.06, 0.19), LIME, 0, -0.1, 0); }
  // the helmet: a yellow dome with a brim and a clear visor
  const helmet = new THREE.Group(); m.head.add(helmet); extras.push(helmet);
  part(helmet, sphere(0.44, 18, 12), mat(YELLOW), 0, 0.12, -0.02, 1, 0.9, 1.04);
  part(helmet, new THREE.CylinderGeometry(0.5, 0.52, 0.06, 20), mat(YELLOW), 0, 0.02, -0.06);
  part(helmet, box(0.08, 0.1, 0.5), mat(0xe0b52a), 0, 0.5, -0.02);
  const visor = part(helmet, new THREE.SphereGeometry(0.46, 16, 8, Math.PI / 2 - 1.1, 2.2, 1.35, 0.5), new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.45, roughness: 0.1, side: THREE.DoubleSide }), 0, 0.14, 0);
  visor.userData.noOutline = true;
  addOutline(helmet, 0.03);
  m.head.children[1].visible = false; // the hair cap would poke through
  return () => { for (const o of extras) if (o.parent) o.parent.remove(o); };
}
