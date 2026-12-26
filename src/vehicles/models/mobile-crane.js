// The mobile crane for Build It!: a long yellow truck standing on four outriggers, with a turntable at the back that
// carries the operator's cab, a counterweight and a two-part telescopic boom. The hook hangs from the boom tip on a
// cable; it is a separate group, because it swings in the world, not on the truck. Faces +Z, wheels on y = 0.
// parts: turntable (rotation.y = slew), boom (rotation.x = −lift), inner (position.z = how far it slides out),
// tip (the pulley at the end). hook: the hook block (place it in the world), with slings (shown while carrying).
// cable: a unit-long cylinder hanging down from its origin, stretched from the tip to the hook each frame.
import * as THREE from 'three';
import { M, part, group, box, cyl, torus, addOutline } from '../../models.js';

const YEL = 0xffc21f, DARK = 0x2a2d33, BLACK = 0x15171d, GREY = 0x6c6e68, RED = 0xe8352c;
export const CRANE = { turnZ: -1.8, pivotY: 1.15, pivotZ: 0.5, base: 7.2, ext: 8.4, seat: [-0.85, 0.35, 0.35] };

export function buildMobileCrane() {
  const root = new THREE.Group(), body = group(root);
  const yel = M(YEL, { roughness: 0.4 }), dark = M(DARK), black = M(BLACK), grey = M(GREY);
  const glass = new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.42, roughness: 0.1 });
  const plain = (m) => { m.userData.noOutline = true; m.castShadow = false; return m; };
  part(body, box(2.6, 1.0, 9.6), yel, 0, 1.25, 0);
  part(body, box(2.62, 0.18, 9.62), dark, 0, 0.82, 0);
  // the driver's cab at the front left
  part(body, box(1.2, 1.3, 1.6), yel, 0.65, 2.4, 4.0);
  plain(part(body, box(1.0, 0.8, 0.05), glass, 0.65, 2.55, 4.81));
  plain(part(body, box(0.05, 0.7, 1.2), glass, 1.26, 2.55, 4.0));
  part(body, box(1.0, 0.3, 0.06), black, 0, 1.3, 4.82);
  // outriggers: beams out to the sides with feet on the ground
  for (const s of [-1, 1]) for (const z of [-3.9, 3.3]) {
    part(body, box(1.5, 0.3, 0.45), dark, s * 1.95, 1.0, z);
    part(body, box(0.26, 1.0, 0.26), grey, s * 2.6, 0.5, z);
    part(body, box(0.75, 0.1, 0.75), dark, s * 2.6, 0.05, z);
  }
  // the turntable: the operator's cab on the right, the counterweight at the back, the boom on a pivot
  const turntable = group(body, 0, 1.75, CRANE.turnZ);
  part(turntable, cyl(1.1, 1.1, 0.25, 18), dark, 0, 0.12, 0);
  part(turntable, box(2.3, 0.6, 2.6), yel, 0, 0.55, -0.4);
  part(turntable, box(2.3, 1.0, 1.0), grey, 0, 0.75, -1.8);
  part(turntable, box(1.0, 0.55, 1.4), yel, -0.85, 0.98, 0.35);
  for (const x of [-1.3, -0.4]) for (const z of [-0.3, 1.0]) part(turntable, box(0.1, 0.84, 0.1), yel, x, 1.66, z);
  for (const z of [-0.33, 1.04]) plain(part(turntable, box(0.85, 0.8, 0.04), glass, -0.85, 1.66, z));
  for (const x of [-1.34, -0.36]) plain(part(turntable, box(0.04, 0.8, 1.2), glass, x, 1.66, 0.35));
  part(turntable, box(1.1, 0.1, 1.5), black, -0.85, 2.12, 0.35);
  for (const s of [-1, 1]) part(turntable, box(0.2, 1.0, 0.7), dark, s * 0.6, 1.0, CRANE.pivotZ);
  const boom = group(turntable, 0, CRANE.pivotY, CRANE.pivotZ);
  part(boom, box(0.95, 0.95, CRANE.base), yel, 0, 0, CRANE.base / 2);
  part(boom, box(0.99, 0.12, CRANE.base - 0.4), black, 0, 0.46, CRANE.base / 2);   // a dark stripe on top
  part(boom, cyl(0.17, 0.17, 3.0, 8), grey, 0, -0.65, 1.6).rotation.x = Math.PI / 2;  // the lifting ram
  const inner = group(boom, 0, 0, 0);
  part(inner, box(0.66, 0.66, CRANE.base), M(0xffd85a, { roughness: 0.4 }), 0, 0, CRANE.base / 2 + 0.2);
  const tip = group(inner, 0, -0.1, CRANE.base + 0.4);
  part(tip, cyl(0.38, 0.38, 0.5, 14), black, 0, 0, 0).rotation.z = Math.PI / 2;
  part(tip, box(0.7, 0.5, 0.8), yel, 0, 0.2, -0.2);
  addOutline(root, 0.035);
  // wheels: four axles
  const tyre = M(0x20242e);
  for (const x of [-1, 1]) for (const z of [3.1, 1.7, -1.7, -3.1]) {
    const w = group(root, x * 1.15, 0.64, z);
    part(w, cyl(0.64, 0.64, 0.52, 16), tyre).rotation.z = Math.PI / 2;
    part(w, cyl(0.3, 0.3, 0.56, 10), grey).rotation.z = Math.PI / 2;
    addOutline(w, 0.035);
  }

  // the hook block: yellow and black, a red hook under it, and two slings that hold a brick
  const hook = new THREE.Group();
  part(hook, box(0.7, 0.75, 0.45), yel, 0, 0, 0);
  for (const y of [-0.15, 0.15]) part(hook, box(0.72, 0.1, 0.47), black, 0, y, 0);
  part(hook, cyl(0.07, 0.07, 0.4, 8), grey, 0, -0.55, 0);
  const h = part(hook, torus(0.2, 0.06, 8, 16), M(RED), 0, -0.85, 0); h.rotation.y = Math.PI / 2;
  const slings = group(hook, 0, 0, 0);
  for (const s of [-1, 1]) { const l = plain(part(slings, cyl(0.035, 0.035, 1.25, 6), black, 0, -1.12, s * 0.42)); l.rotation.x = -s * 0.75; }
  addOutline(hook, 0.03);
  slings.visible = false;
  const cable = plain(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 6).translate(0, -0.5, 0), black));
  return { root, body, turntable, boom, inner, tip, hook, slings, cable, seat: CRANE.seat, dims: { w: 2.6, l: 9.6, h: 3.2 } };
}
