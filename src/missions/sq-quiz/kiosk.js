// The Brick Quiz kiosk on the start building's plaza, right where a new player begins: a teal booth with a tower of
// big bricks and a giant question mark on top, and Professor Abacus behind the counter. Always in the world.
import * as THREE from 'three';
import { part, group, cyl, addOutline } from '../../models.js';
import { mat, block, sign, Figure } from '../sq-kit/bits.js';

export const KIOSK = { x: 14, z: 25.4 };     // the booth's centre, on the plaza in front of the start building
export const STAND = { x: 14, z: 28.2 };     // where the player stands to play
const Y = 0.2;                               // the pavement

export function buildKiosk(game) {
  const g = new THREE.Group(); g.position.set(KIOSK.x, Y, KIOSK.z); game.scene.add(g);
  const teal = 0x12b5b0, white = 0xfdf6ec, dark = 0x1d1530;
  // the booth: back and side walls, a low front, the counter and a flat roof
  block(g, 3.2, 2.6, 0.2, teal, 0, 1.3, -0.9);
  for (const s of [-1, 1]) block(g, 0.2, 2.6, 2, teal, s * 1.5, 1.3, 0);
  block(g, 3.2, 1.0, 0.2, white, 0, 0.5, 0.9);
  block(g, 3.5, 0.14, 0.6, 0xffc91f, 0, 1.07, 1.05);
  block(g, 3.6, 0.25, 2.4, 0xe8352c, 0, 2.7, 0);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) part(g, cyl(0.17, 0.17, 0.14, 10), mat(0xe8352c), -1.35 + i * 0.9, 2.89, -0.7 + j * 0.7);
  // a tower of big bricks with the question mark on top
  const tower = group(g, 0, 2.82, 0);
  [[0xffc91f, 0], [0x2c7be8, 0.55], [0x35b85a, 1.1]].forEach(([c, y], k) => {
    block(tower, 1.6 - k * 0.25, 0.55, 1.0, c, (k % 2 ? 0.1 : -0.1), y + 0.28, 0);
    for (const s of [-1, 1]) part(tower, cyl(0.14, 0.14, 0.12, 10), mat(c), s * 0.35 + (k % 2 ? 0.1 : -0.1), y + 0.61, 0);
  });
  sign(g, '?', 1.2, 1.4, { bg: '#ff7a1a', color: '#fff', x: 0, y: 5.1, z: 0, size: 120 });
  sign(g, 'BRICK QUIZ', 3.0, 0.62, { bg: '#ffe14d', color: '#e8352c', x: 0, y: 2.22, z: 0.96, size: 74 });
  // a little board with a sum on it
  sign(g, '3 + 4 = ?', 1.6, 0.6, { bg: '#1d1530', color: '#8fe39f', x: 0, y: 1.6, z: -0.78, size: 70 });
  addOutline(g, 0.03);
  game.world.addCollider(KIOSK.x - 1.6, 0, KIOSK.z - 1.0, KIOSK.x + 1.6, 3.0, KIOSK.z + 1.0, true);
  // Professor Abacus behind the counter, facing the plaza
  const prof = new Figure(game.scene, { shirt: 0x8a4be8, pants: 0x20242e, skin: 0xf6cf3a, x: KIOSK.x + 0.5, y: Y, z: KIOSK.z + 0.1, yaw: 0 });
  prof.play('idle', 1e9);
  void dark;
  return { group: g, prof };
}
