// Toy-brick building blocks shared by the city: painted parts, studs, little brick figures and leafy brick trees.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// give every vertex of a geometry one colour, so differently coloured parts can be merged into a single mesh
export function paint(geo, hex) {
  const c = new THREE.Color(hex), n = geo.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return geo;
}

// a stud standing on y = 0 (no bottom: it always sits on something)
export const studGeo = (r, h, n = 10) => mergeGeometries([
  new THREE.CylinderGeometry(r, r, h, n, 1, true).translate(0, h / 2, 0), new THREE.CircleGeometry(r, n).rotateX(-Math.PI / 2).translate(0, h, 0),
]);

// The parts of a brick figure, 1.9 m tall, feet on y = 0, facing +Z.
const B = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
const C = (r, h, y, n = 12, z = 0) => new THREE.CylinderGeometry(r, r, h, n).translate(0, y, z);
const torso = () => [
  new THREE.CylinderGeometry(0.28, 0.37, 0.66, 4, 1).rotateY(Math.PI / 4).scale(1, 1, 0.62).translate(0, 1.12, 0),
  ...[-1, 1].map((s) => new THREE.BoxGeometry(0.15, 0.58, 0.2).rotateZ(s * 0.22).translate(s * 0.34, 1.12, 0)),
];
const hands = () => [-1, 1].map((s) => B(0.13, 0.13, 0.17, s * 0.41, 0.79, 0.02));
const legs = () => [B(0.54, 0.14, 0.32, 0, 0.72, 0), B(0.25, 0.65, 0.32, -0.14, 0.325, 0), B(0.25, 0.65, 0.32, 0.14, 0.325, 0)];
const face = () => [B(0.05, 0.07, 0.03, -0.08, 1.66, 0.195), B(0.05, 0.07, 0.03, 0.08, 1.66, 0.195), B(0.13, 0.03, 0.03, 0, 1.54, 0.195)];
const hairPiece = () => C(0.225, 0.17, 1.78, 12, -0.015);
const all = (list, hex) => list.map((g) => paint(g, hex));

// For crowds: a body and a head to instance. Their colours multiply with each figure's own shirt and skin colour.
export const crowdBody = () => mergeGeometries([...all(torso(), 0xffffff), ...all(legs(), 0x777777)]);
export const crowdHead = () => mergeGeometries([paint(C(0.2, 0.36, 1.63), 0xffffff), paint(hairPiece(), 0x6a4426), ...all(face(), 0x151515)]);

export const SKIN = 0xf6cf3a; // brick-figure yellow

// A whole figure in one geometry, for people who just stand there. hat: a colour adds a peaked cap instead of hair.
export function figure({ shirt, pants, hair = 0x4a3018, hat = null }) {
  return mergeGeometries([
    ...all(torso(), shirt), ...all(legs(), pants), ...all(hands(), SKIN), paint(C(0.2, 0.36, 1.63), SKIN), ...all(face(), 0x151515),
    paint(hairPiece(), hat === null ? hair : hat),
    ...(hat === null ? [] : [paint(B(0.36, 0.05, 0.2, 0, 1.72, 0.27), hat)]),
  ]);
}

// Leaves as stacked round plates with a stud on top, about 1 m in radius around the origin.
export const brickLeaf = () => mergeGeometries([
  new THREE.CylinderGeometry(0.92, 0.72, 0.5, 7).translate(0, -0.5, 0),
  new THREE.CylinderGeometry(0.9, 1.04, 0.5, 7).rotateY(0.45).translate(0, 0, 0),
  new THREE.CylinderGeometry(0.5, 0.74, 0.42, 7).translate(0, 0.46, 0),
  studGeo(0.24, 0.16, 6).translate(0, 0.67, 0),
]);
