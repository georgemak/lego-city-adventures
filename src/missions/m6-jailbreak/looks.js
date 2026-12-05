// The new faces of Mission 6 (adventures/models.md): Big Burt, Sticky Flo and Muddy Max, plus the hero's lime hi-vis
// vest. They join Mission 4's looks (Rusty, Raven, the Chief, the guards) so its Actor can play them.
// REQUEST(WP-D): costumes.dress('burt' | 'flo' | 'max') should replace this.
import * as THREE from 'three';
import { buildCitizen, M, part, group, box, sphere, cyl, addOutline } from '../../models.js';
import { textTexture } from '../../textures.js';
import { LOOKS } from '../m4-transport/cast.js';

const INK = 0x1d1530;
const plain = (m) => { m.userData.noOutline = true; return m; };
function noCap(f) { const [, cap, brim] = f.head.children; cap.visible = brim.visible = false; }

// a knitted beanie with a turn-up
function beanie(f, color) {
  noCap(f);
  const hat = group(f.head, 0, 0.12, 0), m = M(color, { roughness: 0.9 });
  part(hat, sphere(0.39, 16, 10), m, 0, 0.02, 0, 1, 0.8, 1);
  part(hat, cyl(0.4, 0.4, 0.14, 16), m, 0, -0.06, 0);
  addOutline(hat, 0.03);
}
// black and white prison stripes round the body
function stripes(f) {
  for (const y of [0.12, 0.24, 0.36, 0.48]) plain(part(f.body, cyl(0.262, 0.262, 0.05, 14), M(0xf4f4f0), 0, y, 0));
}

const extra = {
  // big, black-and-white stripes, a black beanie
  burt() {
    const f = buildCitizen(0x20242e, 0x20242e, 0xf0c09a);
    stripes(f); beanie(f, 0x20242e);
    f.body.scale.set(1.18, 1, 1.18);
    for (const s of [-1, 1]) plain(part(f.head, box(0.14, 0.04, 0.03), M(0x3a2516), s * 0.13, 0.12, 0.34)).rotation.z = s * 0.3; // grumpy brows
    return f;
  },
  // green beanie, striped shirt, a sack of stolen bricks with a "$"
  flo() {
    const f = buildCitizen(0x20242e, 0x3a3f55, 0xffd9b8);
    stripes(f); beanie(f, 0x35b85a);
    const hair = M(0xd27b2a, { roughness: 0.8 });
    for (const s of [-1, 1]) addOutline(part(f.head, sphere(0.13, 10, 8), hair, s * 0.3, -0.12, -0.05), 0.03); // pigtails
    const sack = group(f.body, 0, 0.36, -0.36);
    addOutline(part(sack, sphere(0.3, 12, 10), M(0xc9a86a, { roughness: 0.9 }), 0, 0, 0, 1, 1.15, 0.9), 0.03);
    const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshBasicMaterial({ map: textTexture('$', { w: 128, h: 128, color: '#1d1530', stroke: '#c9a86a', bg: '#c9a86a', size: 100, italic: false }) }));
    tag.position.set(0, 0, -0.28); tag.rotation.y = Math.PI; sack.add(plain(tag));
    return f;
  },
  // muddy overalls, a backwards cap
  max() {
    const f = buildCitizen(0x6b5a3a, 0x4a6b8a, 0xe8b48a);
    const [, cap, brim] = f.head.children;
    cap.material = M(0xe8352c); brim.material = M(0xe8352c); brim.position.z = -0.38; brim.rotation.x = -0.12; // backwards
    plain(part(f.body, box(0.36, 0.3, 0.04), M(0x4a6b8a), 0, 0.3, 0.24)); // the bib
    for (const s of [-1, 1]) plain(part(f.body, box(0.06, 0.4, 0.04), M(0x4a6b8a), s * 0.15, 0.5, 0.24));
    for (const [x, y] of [[0.12, 0.1], [-0.1, 0.38], [0.05, -0.05]]) plain(part(f.body, sphere(0.06, 8, 6), M(0x5a4426), x, y, 0.25, 1.4, 1, 0.4)); // mud
    return f;
  },
};
for (const k in extra) if (!LOOKS[k]) LOOKS[k] = extra[k];

// the lime hi-vis vest over the hero's uniform (Mission 6 adds it to the police costume)
export function hiVis(f) {
  const vest = group(f.body, 0, 0.3, 0), lime = M(0xbbe90b, { roughness: 0.5 }), silver = M(0xdfe6ee, { metalness: 0.5, roughness: 0.3 });
  part(vest, cyl(0.272, 0.272, 0.42, 14), lime, 0, 0, 0);
  for (const y of [-0.1, 0.08]) plain(part(vest, cyl(0.276, 0.276, 0.035, 14), silver, 0, y, 0));
  plain(part(vest, box(0.12, 0.44, 0.04), M(0x0a3463), 0, 0, 0.265)); // the uniform shows between the panels
  return vest;
}
