// Mission 11's calls (adventures/missions/11-air-ambulance.md): who is hurt, where, and what the scene looks like, plus
// the new faces: Dr. Ada the flight doctor, Nurse Noor on the hospital roof, and the four patients.
import * as THREE from 'three';
import { sz, WATER_Y } from '../../world.js';
import { M, part, group, box, cyl, cone, sphere, torus, addOutline, buildCitizen } from '../../models.js';
import { LOOKS } from '../m4-transport/cast.js';
import { HOSPITAL } from '../../city/landmarks/hospital.js';

const plain = (m) => { m.userData.noOutline = true; return m; };
const noCap = (f) => { const [, cap, brim] = f.head.children; cap.visible = brim.visible = false; };
const hair = (f, color, long = false) => {
  const h = group(f.head, 0, 0.06, -0.02), m = M(color, { roughness: 0.8 });
  part(h, new THREE.SphereGeometry(0.39, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), m, 0, 0.02, 0);
  if (long) part(h, box(0.62, 0.5, 0.2), m, 0, -0.3, -0.24);
  addOutline(h, 0.03);
};
const looks = {
  medic() { // Dr. Ada: teal scrubs, a white coat, a stethoscope
    const f = buildCitizen(0x1fb8a6, 0x1fb8a6, 0x8d5a3b); noCap(f); hair(f, 0x1d1530, true);
    for (const s of [-1, 1]) plain(part(f.body, box(0.2, 0.62, 0.06), M(0xf6f8fb), s * 0.16, 0.2, 0.22));
    plain(part(f.body, torus(0.17, 0.025, 6, 16), M(0x20242e), 0, 0.48, 0.12)).rotation.x = Math.PI / 2.4;
    return f;
  },
  nurse() { // Nurse Noor: white with a teal cap
    const f = buildCitizen(0xf6f8fb, 0x1fb8a6, 0xf2c296); const [, cap, brim] = f.head.children; cap.material = M(0x069d9f); brim.visible = false; return f;
  },
  kid() { const f = buildCitizen(0xff7eb6, 0x2c7be8, 0xf2c296); noCap(f); hair(f, 0xd27b2a, true); return f; },
  parent() { const f = buildCitizen(0x35b85a, 0x3a3f55, 0xf2c296); noCap(f); hair(f, 0xd27b2a); return f; },
  sailor() { const f = buildCitizen(0xf6f8fb, 0x14325c, 0xe8b48a); const [, cap, brim] = f.head.children; cap.material = brim.material = M(0x14325c); return f; },
  driver() { const f = buildCitizen(0xffc91f, 0x2c5fd6, 0xc98a5a); noCap(f); hair(f, 0x3a2516); return f; },
};
for (const k in looks) if (!LOOKS[k]) LOOKS[k] = looks[k];

// the hospital's roof helipad (city/landmarks/hospital.js: the taller wing's roof, the round pad with the H)
export const PAD = { x: 179, z: 168 };
export const ROOF_DOOR = { x: 169.5, z: 171 };              // where Nurse Noor waits with the trolley
export { HOSPITAL };

// kind 'land': put down inside the ring; 'winch': hover over it and lower the basket. y: the level of the scene
export const CALLS = [
  { id: 'park', kind: 'land', name: 'The park', icon: '🌳', x: 60, z: -150, y: 0.24, ring: 9, look: 'kid', patient: 'Lily',
    call: 'A girl fell off the climbing frame in the park! Land on the grass inside the ring.', thanks: 'Thank you, doctor! My knee feels better already.' },
  { id: 'boat', kind: 'winch', name: 'Sailing boat', icon: '⛵', x: -120, z: 990, y: WATER_Y, look: 'sailor', patient: 'Captain Sal',
    call: 'A sailor hurt his arm on a boat out at sea, past the pier. We cannot land on water: hover low and use the winch!', thanks: 'Ahoy and thank you! What a ride!' },
  { id: 'bridge', kind: 'land', name: 'The Red Bridge', icon: '🌉', x: 500, z: sz(6), y: 14.0, ring: 6, look: 'driver', patient: 'Dev',
    call: 'Two cars bumped on the Red Bridge. Land on the bridge between the cars, in the ring. Watch the cables!', thanks: 'Phew. Thanks for coming so fast!' },
  { id: 'island', kind: 'land', name: 'Prison Island', icon: '🏝️', x: 490, z: -815.4, y: 15.5, ring: 5, look: 'guard', patient: 'Guard Gus',
    call: 'A guard slipped on the stairs at Prison Island. Land on the round helipad on the prison roof!', thanks: 'Thank you! I will hold the handrail next time.' },
];

// ---------------------------------------------------------------- scene props
export function sailboat() {
  const root = new THREE.Group(), body = group(root);
  const white = M(0xf6f8fb), blue = M(0x2c7be8), wood = M(0xb98a5a), dark = M(0x20242e);
  part(body, box(2.2, 0.9, 5), white, 0, 0.15, 0);
  const bow = part(body, cone(1.1, 1.6, 4), white, 0, 0.15, 3.2); bow.rotation.x = Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.scale.set(1.4, 1, 0.55);
  part(body, box(2.25, 0.16, 5.05), blue, 0, 0.42, 0);
  part(body, box(2.0, 0.1, 4.8), wood, 0, 0.62, 0);
  part(body, cyl(0.08, 0.08, 7, 8), dark, 0, 4.1, 0.6);
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0, 6); sh.lineTo(-3.2, 0); sh.closePath();
  const sail = plain(part(body, new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({ color: 0xfff6dc, side: THREE.DoubleSide, roughness: 0.8 }), 0, 1.0, 0.6));
  sail.rotation.y = Math.PI / 2;
  addOutline(root, 0.035);
  return root;
}
function brickCar(color) {
  const root = new THREE.Group(), c = M(color), dark = M(0x20242e), glass = new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.55, roughness: 0.1 });
  part(root, box(1.9, 0.7, 4), c, 0, 0.65, 0);
  part(root, box(1.7, 0.6, 2), glass, 0, 1.3, -0.2);
  part(root, box(1.75, 0.1, 2.05), c, 0, 1.65, -0.2);
  for (const sx of [-1, 1]) for (const z of [-1.3, 1.3]) part(root, cyl(0.42, 0.42, 0.3, 14), dark, sx * 0.95, 0.42, z).rotation.z = Math.PI / 2;
  addOutline(root, 0.035);
  return root;
}
function trafficCone() {
  const g = new THREE.Group();
  part(g, cone(0.3, 0.8, 12), M(0xff8a1f), 0, 0.4, 0); part(g, cyl(0.2, 0.24, 0.1, 12), M(0xffffff), 0, 0.45, 0); part(g, box(0.7, 0.06, 0.7), M(0xff8a1f), 0, 0.03, 0);
  return g;
}
function climbingFrame() {
  const g = new THREE.Group(), red = M(0xe8352c), yellow = M(0xffc91f);
  for (const x of [-1.2, 1.2]) for (const z of [-1.2, 1.2]) part(g, cyl(0.08, 0.08, 2.6, 8), red, x, 1.3, z);
  for (let y = 0.6; y < 2.7; y += 0.65) for (const z of [-1.2, 1.2]) part(g, cyl(0.05, 0.05, 2.4, 6), yellow, 0, y, z).rotation.z = Math.PI / 2;
  part(g, box(2.6, 0.12, 2.6), yellow, 0, 2.6, 0);
  addOutline(g, 0.03);
  return g;
}

// builds a call's scene: returns { group, boat?, deckY, patientAt, extras: [actors] } — the mission owns the actors
export function buildScene(scene, c) {
  const g = new THREE.Group(); g.position.set(c.x, c.y, c.z); scene.add(g);
  const out = { group: g, patientAt: { x: c.x, z: c.z }, deck: null, boat: null };
  if (c.id === 'park') {
    const f = climbingFrame(); f.position.set(-8, 0, 12); g.add(f);
    out.patientAt = { x: c.x - 6, z: c.z + 9 }; out.parentAt = { x: c.x - 4.5, z: c.z + 10.5 };
  } else if (c.id === 'boat') {
    out.boat = sailboat(); g.add(out.boat); out.deck = 0.68;
  } else if (c.id === 'bridge') {
    const a = brickCar(0x2c9be8), b = brickCar(0xffc91f);
    a.position.set(-10, 0, -2.6); a.rotation.y = Math.PI / 2 + 0.35; b.position.set(-13.6, 0, -1.2); b.rotation.y = -Math.PI / 2 + 0.2; g.add(a, b);
    for (const [x, z] of [[-6, 3], [8, 3], [8, -3], [-17, 3]]) { const k = trafficCone(); k.position.set(x, 0, z); g.add(k); }
    out.patientAt = { x: c.x - 8, z: c.z + 3.2 };
  } else if (c.id === 'island') {
    out.patientAt = { x: c.x + 3.8, z: c.z + 2.2 };
  }
  return out;
}
