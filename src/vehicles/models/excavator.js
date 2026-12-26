// The digger (an excavator) for Build It!: a yellow body on black tracks, the cab on the left, and a chunky arm in
// three parts (boom, stick, bucket) that swings with the turret. Faces +Z, tracks on y = 0.
// parts: turret (rotation.y = swing), boom, stick, bucket, load (the sand in the bucket), beacon.
// pose(k, tilt): k 0 = arm up (carrying), 1 = bucket down on the ground; tilt = how far the bucket is tipped forward
// (DIG.hold holds the sand, DIG.dig bites into the pile, DIG.dump pours it out). mouth(out): the middle of the bucket.
import * as THREE from 'three';
import { M, part, group, box, cyl, sphere, addOutline } from '../../models.js';

const YEL = 0xffc21f, BLACK = 0x20242e, GREY = 0x6b7280, STEEL = 0xa3a9b2, SAND = 0xe9cf8a;
const D = Math.PI / 180;
// boom and stick angles above level, arm up and arm down; bucket tilts
export const DIG = { up: [65 * D, -40 * D], down: [25 * D, -82 * D], hold: -0.25, dig: 1.3, dump: 2.2 };

export function buildExcavator() {
  const root = new THREE.Group(), yel = M(YEL, { roughness: 0.4 }), black = M(BLACK), grey = M(GREY), steel = M(STEEL, { roughness: 0.35, metalness: 0.3 });
  const glass = new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.45, roughness: 0.1 });
  const plain = (m) => { m.userData.noOutline = true; m.castShadow = false; return m; };
  // tracks on rollers, and the frame between them
  for (const s of [-1, 1]) {
    part(root, box(0.78, 0.78, 3.7), black, s * 1.15, 0.4, 0);
    for (const z of [-1.4, -0.47, 0.47, 1.4]) part(root, cyl(0.26, 0.26, 0.82, 10), grey, s * 1.15, 0.4, z).rotation.z = Math.PI / 2;
  }
  part(root, box(1.6, 0.35, 2.4), grey, 0, 0.75, 0);
  // the turret: body, counterweight, the cab on the left (+x), an engine hood on the right
  const turret = group(root, 0, 0.92, 0);
  part(turret, cyl(0.95, 0.95, 0.2, 16), black, 0, 0.1, 0);
  part(turret, box(2.5, 0.9, 2.7), yel, 0, 0.65, -0.3);
  part(turret, box(2.4, 0.85, 0.75), grey, 0, 0.72, -1.7);
  // the cab: glass all round, so you can see who is driving
  part(turret, box(1.15, 0.5, 1.3), yel, 0.62, 1.35, 0.35);
  for (const [x, z] of [[0.1, -0.26], [1.14, -0.26], [0.1, 0.96], [1.14, 0.96]]) part(turret, box(0.1, 0.96, 0.1), yel, x, 2.07, z);
  part(turret, box(1.25, 0.12, 1.4), black, 0.62, 2.6, 0.35);
  for (const z of [-0.29, 0.99]) plain(part(turret, box(1.0, 0.9, 0.04), glass, 0.62, 2.07, z));
  for (const x of [0.07, 1.17]) plain(part(turret, box(0.04, 0.9, 1.1), glass, x, 2.07, 0.35));
  part(turret, box(1.0, 0.5, 1.4), yel, -0.65, 1.35, -0.6);
  part(turret, cyl(0.08, 0.08, 0.6, 8), black, -0.9, 1.85, -0.9);              // exhaust
  const beacon = plain(part(turret, cyl(0.14, 0.14, 0.2, 10), new THREE.MeshBasicMaterial({ color: 0xffa21f }), 0.62, 2.76, 0.35));
  // the arm: boom, stick and bucket, hinged one on the next (each points along its +z)
  const boom = group(turret, -0.25, 0.63, 0.95);
  part(boom, box(0.5, 0.6, 3.5), yel, 0, 0, 1.7);
  part(boom, cyl(0.12, 0.12, 2.0, 8), steel, 0, -0.42, 1.0).rotation.x = Math.PI / 2;  // the ram
  part(boom, cyl(0.2, 0.2, 0.62, 10), black, 0, 0, 3.4).rotation.z = Math.PI / 2;      // the elbow pin
  const stick = group(boom, 0, 0, 3.4);
  part(stick, box(0.4, 0.46, 2.7), yel, 0, 0, 1.3);
  part(stick, cyl(0.1, 0.1, 1.6, 8), steel, 0, 0.34, 0.9).rotation.x = Math.PI / 2;
  const bucket = group(stick, 0, 0, 2.6);
  // the cup: open at the top when tilt is 0, a back, a bottom, two sides and teeth along the front lip
  const dark = M(0x4a4f5a);
  part(bucket, box(1.15, 0.7, 0.1), dark, 0, -0.3, -0.3);
  part(bucket, box(1.15, 0.1, 0.95), dark, 0, -0.62, 0.15);
  for (const s of [-1, 1]) part(bucket, box(0.08, 0.62, 0.95), dark, s * 0.56, -0.32, 0.15);
  for (let k = 0; k < 4; k++) part(bucket, box(0.14, 0.12, 0.22), steel, -0.42 + k * 0.28, -0.6, 0.7);
  const load = part(bucket, sphere(0.5, 12, 8), M(SAND, { roughness: 0.95 }), 0, -0.35, 0.12, 1.05, 0.55, 0.9);
  load.visible = false;
  addOutline(root, 0.035);

  const at = new THREE.Vector3(0, -0.35, 0.15);
  function pose(k, tilt) {
    const a = DIG.up[0] + (DIG.down[0] - DIG.up[0]) * k, b = DIG.up[1] + (DIG.down[1] - DIG.up[1]) * k;
    boom.rotation.x = -a; stick.rotation.x = a - b; bucket.rotation.x = b + tilt;
  }
  pose(0, DIG.hold);
  return { root, turret, boom, stick, bucket, load, beacon, pose, mouth: (out) => bucket.localToWorld(out.copy(at)), seat: new THREE.Vector3(0.62, 0.85, 0.3) };
}
