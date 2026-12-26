// The tour's stops, the route between them and the sights along the way (adventures/missions/09-city-tour.md).
// A stop is a 14 m bay on the kerb lane of the road the bus is on, with a tour-stop pole at its front end, a shelter
// and a queue spot on the pavement. Built for the mission and removed after it.
import * as THREE from 'three';
import { ax, sz } from '../../world.js';
import { textTexture, makeCanvas, canvasTex } from '../../textures.js';
import { lane, lengthOf } from '../m4-transport/gps.js';

const KERB = 7.9;                // the bus's middle, from the road's centre line, when it is in a bay
// road: 'st' (street, along x) or 'av' (avenue, along z); dir: +1 travelling to +x / +z, −1 the other way
const stop = (id, name, short, icon, road, k, dir, at) => {
  const st = road === 'st', side = st ? dir : -dir;   // right-hand side of the travel direction
  const x = st ? at : ax(k) + side * KERB, z = st ? sz(k) + side * KERB : at;
  const yaw = st ? (dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (dir > 0 ? 0 : Math.PI);
  const fx = Math.sin(yaw), fz = Math.cos(yaw), rx = -fz, rz = fx; // forward, and to the right (the pavement)
  const out = (along, lat) => ({ x: x + fx * along + rx * lat, z: z + fz * along + rz * lat });
  return { id, name, short, icon, road, k, dir, x, z, yaw, fx, fz, line: st ? { x: at, z: sz(k) } : { x: ax(k), z: at },
    pole: out(7.2, 2.7), shelter: out(3.5, 4.2), queue: [0, 1, 2, 3, 4].map((i) => out(5.5 - i * 1.3, 3.2)), off: out(-2, 3.6), out };
};

export const STOPS = [
  stop('tourSquare', 'Tower Square', 'Tower', '🗼', 'st', 12, 1, 0),
  stop('tourPark', 'Park Gate', 'Park', '🌭', 'st', 10, -1, 8),
  stop('tourIsland', 'Prison Island Lookout', 'Island', '🏝️', 'st', 1, 1, 350),
  stop('tourRedBridge', 'Red Bridge', 'Red Bridge', '🌉', 'av', 9, 1, -400),
  stop('tourBlueBridge', 'Blue Bridge', 'Blue Bridge', '⛵', 'av', 9, 1, 440),
  stop('tourPier', 'Pier & Ferris Wheel', 'Pier', '🎡', 'st', 21, -1, 40),
  stop('tourDiner', 'Rocket Diner', 'Diner', '🚀', 'av', 7, -1, 84),
];
// sights: what Gigi talks about, where photos can be taken (r: how close), home: only on the way home
export const SIGHTS = [
  { id: 'carWash', name: 'Bubbles Car Wash', icon: '🫧', x: 84, z: 0, r: 50, fact: 'Bubbles Car Wash! Cars come out so shiny you can see your face in them.' },
  { id: 'start', name: 'The Start Building', icon: '🏠', x: 0, z: 0, r: 50, fact: 'That is the start building, where every Brick City adventure begins!' },
  { id: 'duck', name: 'The Giant Duck', icon: '🦆', x: 0, z: -322, r: 175, fact: 'Look at the giant rubber duck in the pond! It is the biggest duck in the world. Quack quack!' },
  { id: 'pip', name: "Pip's House", icon: '🎂', x: 252, z: -504, r: 60, fact: "This is Pip's house. Pip has the best birthday parties in town!" },
  { id: 'island', name: 'Prison Island', icon: '🏝️', x: 486, z: -798, r: 170, fact: "That's Prison Island! Don't worry, the shark is friendly. Mostly!" },
  { id: 'redBridge', name: 'The Red Bridge', icon: '🌉', x: 440, z: -378, r: 95, fact: 'The Red Bridge hangs from giant steel ropes. Ships sail right underneath!' },
  { id: 'depot', name: 'The City Depot', icon: '♻️', x: 336, z: -168, r: 60, fact: 'The City Depot. Gus and his garbage truck keep Brick City clean and fresh.' },
  { id: 'blueBridge', name: 'The Blue Bridge', icon: '⛵', x: 440, z: 462, r: 95, fact: 'The Blue Bridge is the longest bridge in Brick City. Wave to the sailing boats!' },
  { id: 'garage', name: 'The Old Garage', icon: '🏚️', x: 336, z: 840, r: 60, fact: 'An old garage by the sea. I wonder who keeps a motorbike in there?' },
  { id: 'wheel', name: 'The Ferris Wheel', icon: '🎡', x: 0, z: 984, r: 150, fact: 'The Ferris wheel! From the very top you can see the whole island.' },
  { id: 'scoops', name: 'Scoops Ice Cream', icon: '🍦', x: -30, z: 890, r: 45, fact: 'Scoops ice cream van. Three scoops, if you are lucky!' },
  { id: 'toyShop', name: 'Tiny Bricks Toy Shop', icon: '🧸', x: 84, z: 230, r: 50, fact: 'The Tiny Bricks Toy Shop sells the most amazing brick sets.' },
  { id: 'hospital', name: 'The Hospital', icon: '🏥', x: 168, z: 168, r: 60, fact: 'The hospital, where the doctors and nurses make everyone feel better.' },
  { id: 'diner', name: 'The Rocket Diner', icon: '🚀', x: 252, z: 84, r: 60, fact: 'The Rocket Diner has a real rocket on the roof. The milkshakes are out of this world!' },
  { id: 'tower', name: 'The Big Tower', icon: '🗼', x: 0, z: 168, r: 95, home: true, fact: 'And here is the Big Tower. It is as tall as one hundred and fifty giraffes standing on each other!' },
];

// the two tours from Tower Square, each its own adventure on the menu: its stops (in STOPS), the crossings
// [avenue, street] from each stop to the next (the last leg goes home), the stops after which Gigi asks a maths
// question, and the sights near its roads
const loop = (stops, legs, maths, sights) => ({ stops: stops.map((i) => STOPS[i]), legs, maths: new Set(maths), sights: SIGHTS.filter((s) => sights.includes(s.id)) });
export const LOOPS = {
  north: loop([0, 1, 2, 3], [[[5, 12], [5, 10]], [[3, 10], [3, 5], [8, 5], [8, 1]], [[9, 1]], [[9, 11], [4, 11], [4, 12]]], [1, 3],
    ['carWash', 'start', 'duck', 'pip', 'island', 'redBridge', 'depot', 'diner', 'tower']),
  south: loop([0, 4, 5, 6], [[[9, 12]], [[9, 21]], [[4, 21], [4, 13], [7, 13]], [[7, 11], [4, 11], [4, 12]]], [1, 3],
    ['hospital', 'diner', 'blueBridge', 'garage', 'wheel', 'scoops', 'toyShop', 'carWash', 'start', 'tower']),
};

// the lane the bus follows from stop i of a loop to the next: centre-line points shifted to the right-hand lane
export function legLine(L, i) {
  const a = L.stops[i], b = L.stops[(i + 1) % L.stops.length];
  return lane([a.line, ...L.legs[i].map(([v, s]) => ({ x: ax(v), z: sz(s) })), b.line]);
}
export const legLength = (L, i) => lengthOf(legLine(L, i));

// ---------- what the stops look like ----------
const signs = new Map();
const signTex = (icon) => {
  if (signs.has(icon)) return signs.get(icon);
  const [c, g] = makeCanvas(256, 320);
  g.fillStyle = '#d63a26'; g.fillRect(0, 0, 256, 320); g.fillStyle = '#fff8dc'; g.fillRect(12, 12, 232, 296);
  g.fillStyle = '#d63a26'; g.font = '900 54px Impact, "Arial Black", sans-serif'; g.textAlign = 'center'; g.fillText('TOUR', 128, 74); g.fillText('STOP', 128, 128);
  g.font = '120px "Segoe UI Emoji", "Apple Color Emoji", sans-serif'; g.textBaseline = 'middle'; g.fillText(icon, 128, 228);
  const t = canvasTex(c, { repeat: false }); signs.set(icon, t); return t;
};

export class StopProps {
  constructor(scene, stops) {
    this.scene = scene; this.group = new THREE.Group(); scene.add(this.group);
    const paint = new THREE.MeshBasicMaterial({ color: 0xffd21f, transparent: true, opacity: 0.92, depthWrite: false });
    const pole = new THREE.MeshLambertMaterial({ color: 0x5a5f66 }), roof = new THREE.MeshLambertMaterial({ color: 0xd63a26 });
    const glass = new THREE.MeshLambertMaterial({ color: 0xbfe3f5, transparent: true, opacity: 0.55 }), bench = new THREE.MeshLambertMaterial({ color: 0xa9713f });
    const busWord = textTexture('BUS', { w: 256, h: 96, color: '#ffd21f', stroke: '#1d1530', size: 80, italic: false });
    const word = new THREE.MeshBasicMaterial({ map: busWord, transparent: true, depthWrite: false });
    this.mats = [paint, pole, roof, glass, bench, word]; this.textures = [busWord];
    const add = (geo, mat, x, y, z, ry = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; this.group.add(m); return m; };
    for (const s of stops) {
      const ry = s.yaw;
      // the bay: a yellow outline 14 × 3.4 m and BUS on the road
      for (const [w, d, al, lat] of [[3.4, 0.25, 7, 0], [3.4, 0.25, -7, 0], [0.25, 14, 0, -1.7], [0.25, 14, 0, 1.7]]) {
        const p = s.out(al, lat); const m = add(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), paint, p.x, 0.04, p.z, ry); m.renderOrder = 1;
      }
      const w = add(new THREE.PlaneGeometry(3.2, 1.2).rotateX(-Math.PI / 2), word, s.x, 0.045, s.z, ry + Math.PI); w.renderOrder = 1;
      // the pole with its sign, facing the traffic
      add(new THREE.CylinderGeometry(0.08, 0.08, 3.2, 8), pole, s.pole.x, 1.8, s.pole.z);
      const sign = add(new THREE.PlaneGeometry(0.9, 1.12), new THREE.MeshBasicMaterial({ map: signTex(s.icon), side: THREE.DoubleSide }), s.pole.x, 3.0, s.pole.z, ry + Math.PI / 2);
      this.mats.push(sign.material);
      // the shelter: a red roof, glass back, a bench
      add(new THREE.BoxGeometry(3.8, 0.12, 1.6), roof, s.shelter.x, 2.6, s.shelter.z, ry);
      const back = s.out(3.5, 4.9); add(new THREE.BoxGeometry(3.6, 2.0, 0.06), glass, back.x, 1.5, back.z, ry);
      const b = s.out(3.5, 4.5); add(new THREE.BoxGeometry(2.6, 0.12, 0.45), bench, b.x, 0.7, b.z, ry);
      for (const e of [-1.85, 1.85]) { const q = s.out(3.5 + e, 4.2); add(new THREE.BoxGeometry(0.1, 2.5, 0.1), pole, q.x, 1.45, q.z); }
    }
    // the zebra crossing at the pier stop, from the bay to the promenade
    const pier = stops.find((s) => s.id === 'tourPier'), zebra = new THREE.MeshBasicMaterial({ color: 0xffffff, depthWrite: false });
    this.mats.push(zebra);
    for (let k = 0; pier && k < 7; k++) { const p = pier.out(-9.5, -2 - k * 2.6); const m = add(new THREE.PlaneGeometry(3, 1.2).rotateX(-Math.PI / 2), zebra, p.x, 0.04, p.z, pier.yaw + Math.PI / 2); m.renderOrder = 1; }
  }
  dispose() { this.scene.remove(this.group); this.group.traverse((o) => o.geometry && o.geometry.dispose()); for (const m of this.mats) m.dispose(); for (const t of this.textures) t.dispose(); }
}
