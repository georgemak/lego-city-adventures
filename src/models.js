// Shared model-building helpers + the player's figure.
import * as THREE from 'three';

const cache = new Map();
function geo(key, make) { let g = cache.get(key); if (!g) { g = make(); cache.set(key, g); } return g; }
export const sphere = (r, w = 16, h = 12) => geo(`s${r},${w},${h}`, () => new THREE.SphereGeometry(r, w, h));
export const box = (x, y, z) => geo(`b${x},${y},${z}`, () => new THREE.BoxGeometry(x, y, z));
export const cyl = (a, b, h, n = 12) => geo(`c${a},${b},${h},${n}`, () => new THREE.CylinderGeometry(a, b, h, n));
export const cone = (r, h, n = 12) => geo(`k${r},${h},${n}`, () => new THREE.ConeGeometry(r, h, n));
export const capsule = (r, l) => geo(`p${r},${l}`, () => new THREE.CapsuleGeometry(r, l, 4, 10));
export const torus = (r, t, a = 8, b = 24) => geo(`t${r},${t},${a},${b}`, () => new THREE.TorusGeometry(r, t, a, b));

export function M(color, o = {}) { return new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0, ...o }); }
export function part(parent, g, mat, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) {
  const m = new THREE.Mesh(g, mat);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true;
  parent.add(m); return m;
}
export function group(parent, x = 0, y = 0, z = 0) { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; }

const outlineMat = new THREE.MeshBasicMaterial({ color: 0x191326, side: THREE.BackSide });
export function addOutline(root, t = 0.035) {
  const list = [];
  root.traverse((o) => { if (o.isMesh && !o.userData.noOutline && !o.material.transparent) list.push(o); });
  for (const m of list) {
    if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere();
    const R = m.geometry.boundingSphere.radius * Math.max(m.scale.x, m.scale.y, m.scale.z) || 1;
    const o = new THREE.Mesh(m.geometry, outlineMat);
    o.scale.setScalar(1 + t / R); o.userData.noOutline = true;
    m.add(o);
  }
}

// A chunky city kid: cap and shirt in colour A, trousers in colour B. Faces +Z. Feet at y=0.
export function buildCitizen(colA, colB, skin = 0xf2c296) {
  const root = new THREE.Group();
  const mA = M(colA), mB = M(colB), mS = M(skin, { roughness: 0.6 }), mK = M(0x191326), mShoe = M(0x3a2c24);
  const body = group(root, 0, 0.8, 0);
  part(body, capsule(0.25, 0.3), mA, 0, 0.27, 0);
  part(body, cyl(0.262, 0.262, 0.09, 14), mB, 0, 0.07, 0); // belt line
  part(body, cyl(0.258, 0.2, 0.24, 14), mB, 0, -0.05, 0); // hips
  const head = group(body, 0, 0.76, 0);
  part(head, sphere(0.36, 20, 16), mS, 0, 0, 0, 1, 0.96, 1);
  const cap = part(head, new THREE.SphereGeometry(0.375, 20, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), mA, 0, 0.04, 0);
  cap.scale.set(1, 0.85, 1);
  part(head, box(0.5, 0.05, 0.3), mA, 0, 0.08, 0.38).rotation.x = 0.12; // brim
  part(head, sphere(0.06), mS, 0, -0.04, 0.35); // nose
  const eyes = [];
  for (const s of [-1, 1]) {
    const eye = part(head, sphere(0.055), mK, s * 0.13, 0.0, 0.32, 1, 1.12, 0.6);
    eye.userData.noOutline = true; eyes.push(eye);
  }
  const smile = part(head, new THREE.TorusGeometry(0.1, 0.022, 6, 12, Math.PI), mK, 0, -0.1, 0.33);
  smile.rotation.z = Math.PI; smile.userData.noOutline = true;
  const limb = (x, y, upR, upL, loR, loL, mat, endMat, foot) => {
    const a = group(body, x, y, 0);
    part(a, capsule(upR, upL), mat, 0, -(upL / 2 + upR) + 0.02, 0);
    const j = group(a, 0, -(upL + upR * 2) + 0.06, 0);
    part(j, capsule(loR, loL), mat, 0, -(loL / 2 + loR) + 0.03, 0);
    const end = foot
      ? part(j, sphere(0.14), endMat, 0, -(loL + loR * 2) + 0.02, 0.05, 1, 0.75, 1.35)
      : part(j, sphere(0.095), endMat, 0, -(loL + loR * 2) + 0.04, 0);
    return [a, j, end];
  };
  const [armL, elbowL, handL] = limb(0.315, 0.45, 0.08, 0.2, 0.075, 0.18, mA, mS, false);
  const [armR, elbowR, handR] = limb(-0.315, 0.45, 0.08, 0.2, 0.075, 0.18, mA, mS, false);
  const [legL, kneeL] = limb(0.13, 0.02, 0.1, 0.2, 0.09, 0.2, mB, mShoe, true);
  const [legR, kneeR] = limb(-0.13, 0.02, 0.1, 0.2, 0.09, 0.2, mB, mShoe, true);
  addOutline(root, 0.03);
  return { root, body, head, armL, armR, elbowL, elbowR, handL, handR, legL, legR, kneeL, kneeR, eyes, mA, mB };
}
