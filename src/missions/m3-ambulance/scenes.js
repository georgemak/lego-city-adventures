// The four calls of Mission 3. Each has two places it can happen (seeded), the patients with what hurts and how to help,
// and the little scene built around them (a hot-dog table, a fallen ladder, dropped bikes …).
import * as THREE from 'three';
import { ax, sz, bz } from '../../world.js';
import { M, part, group, box, cyl, sphere, torus, addOutline } from '../../models.js';
import { kerb } from '../m2-taxi/stops.js';

const G = 0.2;
const mats = new Map();
const mat = (c) => { if (!mats.has(c)) mats.set(c, M(c, { roughness: 0.7 })); return mats.get(c); };
// a scene prop group on the ground at (x, z), built by fn(group)
function prop(scene, x, z, ry, fn, y = G) { const g = group(scene, x, y, z); g.rotation.y = ry; fn(g); addOutline(g, 0.03); return g; }

function ladder(scene, x, z, ry) {
  return [
    prop(scene, x, z, ry, (g) => {
      for (const sx of [-0.3, 0.3]) part(g, box(0.08, 4.4, 0.08), mat(0xffa21f), sx, 0.2, 0).rotation.z = 0.0;
      for (let i = 0; i < 8; i++) part(g, box(0.6, 0.06, 0.06), mat(0xffa21f), 0, -1.8 + i * 0.5, 0);
      g.children.forEach((c) => { c.position.y += 2.1; });
      g.rotation.z = 1.35; g.position.y += 0.1; // lying on its side
    }),
    prop(scene, x + 0.4, z + 2.4, 0, (g) => { part(g, cyl(0.3, 0.24, 0.45, 12), mat(0x2c7be8), 0, 0.22, 0); part(g, torus(0.2, 0.02, 6, 14), mat(0xc9ced6), 0, 0.46, 0); }),
  ];
}
function bikes(scene, x, z) {
  const bike = (px, pz, ry, col) => prop(scene, px, pz, ry, (g) => {
    for (const bx of [-0.55, 0.55]) { const w = part(g, torus(0.42, 0.06, 6, 18), mat(0x1b1b1f), bx, 0.44, 0); w.rotation.y = 0; }
    part(g, box(1.1, 0.07, 0.07), mat(col), 0, 0.62, 0); part(g, box(0.07, 0.45, 0.07), mat(col), -0.1, 0.7, 0); part(g, box(0.07, 0.5, 0.07), mat(col), 0.5, 0.65, 0);
    part(g, box(0.5, 0.06, 0.06), mat(0x20242e), -0.1, 0.95, 0); part(g, box(0.5, 0.06, 0.06), mat(0x20242e), 0.5, 0.98, 0);
    g.rotation.z = 1.25; g.position.y += 0.05; // lying on its side
  });
  return [bike(x - 1, z + 1.6, 0.5, 0xe8352c), bike(x + 2.4, z - 1.2, 2.4, 0x2c7be8)];
}
function contest(scene, x, z) {
  return [
    prop(scene, x - 0.6, z + 2.2, 0, (g) => { part(g, box(2.6, 0.1, 1.1), mat(0xb97e4a), 0, 0.7, 0); for (const sx of [-1.1, 1.1]) for (const sz2 of [-0.4, 0.4]) part(g, box(0.1, 0.7, 0.1), mat(0x8a5a32), sx, 0.35, sz2); part(g, cyl(0.28, 0.2, 0.12, 12), mat(0xffffff), -0.6, 0.82, 0); part(g, cyl(0.18, 0.18, 0.1, 12), mat(0xe8352c), -0.6, 0.9, 0); for (let i = 0; i < 4; i++) part(g, cyl(0.06, 0.06, 0.3, 8), mat(0xb5532a), 0.2 + i * 0.22, 0.84, 0).rotation.z = Math.PI / 2; }),
  ];
}
function pierStall(scene, x, z) {
  return [prop(scene, x + 5, z + 1, 0, (g) => { part(g, box(2.6, 1.0, 1.2), mat(0xff8fb3), 0, 0.5, 0); part(g, box(3.0, 0.1, 1.8), mat(0xffffff), 0, 2.2, 0); for (const sx of [-1.2, 1.2]) part(g, cyl(0.06, 0.06, 1.8, 8), mat(0x8a93a3), sx, 1.3, -0.5); })];
}

// look helpers
const SK = { light: 0xffe2c8, tan: 0xf2c296, brown: 0xb07a4e, dark: 0x8a5a3a };
const P = {
  cleaner: { shirt: 0x2c9be8, pants: 0x3a3f55, skin: SK.brown, hair: 0x1d1530, hat: 'cap', capColor: 0x2c9be8 },
  champ: { shirt: 0xf2a6c4, pants: 0x5a3c28, skin: SK.tan, hair: 0x5a3c28, scale: 1.12, apron: 0xfff2dc },
  cyclistA: { shirt: 0xffd21f, pants: 0x20242e, skin: SK.dark, hair: 0x1d1530, hat: 'helmet', helmetColor: 0x35b85a },
  cyclistB: { shirt: 0xe8352c, pants: 0x20242e, skin: SK.light, hair: 0xd9a227, hat: 'helmet', helmetColor: 0x2c7be8 },
  rider: { shirt: 0x35b85a, pants: 0x2c7be8, skin: SK.tan, hair: 0x6b4a2b },
};

// treat: type 'hold' (secs) | 'press' (times) | 'beat' (times); label on the button; icon; line = what they say
// gift: a little present while Sam gets the stretcher (one F, a bit more heart); what = for Sam's line, line = their thanks
const TEDDY = { what: 'a teddy', label: 'Give a teddy', icon: '🧸' }, JUICE = { what: 'a juice box', label: 'Give a juice box', icon: '🧃' };
const STICKER = { what: 'a brave sticker', label: 'Give a brave sticker', icon: '🦁' }; // a lion, not a star: stars are the score
// The hot dogs come first: the shortest drive (about 350 m), so the first call is for learning the siren and the care
// routine (extraTime: more heart for that). The later calls are longer drives.
export const CALLS = [
  {
    id: 'hotdogs', title: 'Too many hot dogs!', icon: '🌭', intro: 'The hot-dog champion has a tummy ache at {place}.', extraTime: 30,
    places: [
      { label: "Frank's Hot Dog Hut", stop: kerb('s', 10, 8, -1), spot: [{ x: 5, z: -57 }], decor: (s) => contest(s, 5, -60) },
      { label: 'the park gate', stop: kerb('s', 10, -14, -1), spot: [{ x: -16, z: -57 }], decor: (s) => contest(s, -16, -60) },
    ],
    patients: [{ who: 'Hungry Hugo', pitch: 0.85, look: P.champ, pose: 'belly', hurt: 'I ate eleven hot dogs… ooooh.', thanks: '*BUUURP!* Oh! Much better!', treat: { type: 'press', times: 3, label: 'Give some water', icon: '💧' }, burp: true,
      gift: { ...TEDDY, line: 'A teddy! Hugs make tummies better.' } }],
  },
  {
    id: 'ladder', title: 'Ladder tumble', icon: '🪜', intro: 'A window cleaner slipped off a ladder at {place}.',
    places: [
      { label: 'the warehouse', stop: kerb('a', 2, bz(8) + 32, -1), spot: [{ x: -221.6, z: bz(8) + 34 }], decor: (s) => ladder(s, -222.4, bz(8) + 30.5, 0.1) },
      { label: 'the fire station', stop: kerb('a', 2, bz(11) + 32, -1), spot: [{ x: -221.6, z: bz(11) + 36 }], decor: (s) => ladder(s, -222.4, bz(11) + 31, 0.1) },
    ],
    patients: [{ who: 'Wally the window cleaner', pitch: 0.9, look: P.cleaner, pose: 'sit', hurt: 'Yikes, my ankle went all twisty!', thanks: 'Much better! You are a star!', treat: { type: 'hold', secs: 2, label: 'Splint the ankle', icon: '🦶' },
      gift: { ...STICKER, line: 'A sticker for being brave? Wow, thanks!' } }],
  },
  {
    id: 'bikes', title: 'Bike bump', icon: '🚲', intro: 'Two cyclists bumped into each other at {place}. Two patients!',
    places: [
      { label: 'the street by the North Bridge', stop: kerb('s', 6, 262, -1), spot: [{ x: 250, z: sz(6) - 5.4 }, { x: 246, z: sz(6) - 2.6 }], decor: (s) => bikes(s, 252, sz(6) - 4), block: { x: 250, z: sz(6), r: 18 } },
      { label: 'the street near Pip\'s house', stop: kerb('s', 4, 262, -1), spot: [{ x: 250, z: sz(4) - 5.4 }, { x: 246, z: sz(4) - 2.6 }], decor: (s) => bikes(s, 252, sz(4) - 4), block: { x: 250, z: sz(4), r: 18 } },
    ],
    patients: [
      { who: 'Bella the cyclist', pitch: 1.2, look: P.cyclistA, pose: 'sit', hurt: 'My elbow is scraped!', thanks: 'Thank you, Medic!', treat: { type: 'hold', secs: 1.5, label: 'Bandage the elbow', icon: '🩹' },
        gift: { ...JUICE, line: 'Juice! Yum, I feel better.' } },
      { who: 'Benny the cyclist', pitch: 0.95, look: P.cyclistB, pose: 'sit', hurt: 'My helmet saved me, but my head is sore.', thanks: 'Ahh, that is cool!', treat: { type: 'press', times: 2, label: 'Ice pack', icon: '🧊' },
        gift: { ...STICKER, line: 'A brave sticker! I will put it on my helmet!' } },
    ],
  },
  {
    id: 'wheel', title: 'Dizzy on the big wheel', icon: '🎡', intro: 'Somebody got dizzy on the Ferris wheel at {place}.', night: true,
    places: [
      { label: 'the pier', stop: kerb('s', 21, 6, 1), spot: [{ x: 10, z: 895 }], decor: (s) => pierStall(s, 12, 894) },
      { label: 'the pier', stop: kerb('s', 21, -8, 1), spot: [{ x: -4, z: 895 }], decor: (s) => pierStall(s, 12, 894) },
    ],
    patients: [{ who: 'Dizzy Dora', pitch: 1.15, look: P.rider, pose: 'dizzy', hurt: 'Everything is spinning!', thanks: 'It stopped spinning. Thank you!', treat: { type: 'beat', times: 3, label: 'Breathe in… and out…', icon: '🌬️' },
      gift: { ...TEDDY, line: 'A teddy to hug! I feel all cosy now.' } }],
  },
];
