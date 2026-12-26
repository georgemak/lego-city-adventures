// Where taxi passengers wait and where they want to go. Every stop is a kerbside spot in the lane that runs with
// the traffic (so the passenger's pavement is on the taxi's right), plus the pavement spot the passenger stands on.
// REQUEST(WP-C): STOPS / randomStop in city/places.js will replace this.
import { ax, sz, bx, bz, NX, NZ, inPark } from '../../world.js';
import { PLACES } from '../../city/places.js';
import { aveEdge, stEdge } from './roads.js';

// axis 'a' = avenue k (side +1 east half, northbound; −1 west half, southbound)
// axis 's' = street k (side +1 south half, eastbound; −1 north half, westbound)
export function kerb(axis, k, along, side) {
  if (axis === 'a') return { x: ax(k) + side * 8.4, z: along, yaw: side > 0 ? Math.PI : 0, px: ax(k) + side * 11.6, pz: along };
  return { x: along, z: sz(k) + side * 8.4, yaw: side > 0 ? Math.PI / 2 : -Math.PI / 2, px: along, pz: sz(k) + side * 11.6 };
}

// where the taxi waits at the start, across the street from the car wash
export const RANK = kerb('s', 11, bx(5) + 32, 1);

// named places passengers ask for
const dest = (id, name, icon, k) => ({ id, name, icon, ...k });
export const DESTS = Object.fromEntries([
  dest('pier', 'the Pier', '🎡', kerb('s', 21, 0, 1)),
  dest('tower', 'the Big Tower', '🗼', kerb('s', 12, 0, 1)),
  dest('pond', 'the Duck Pond', '🦆', kerb('a', 3, -322, 1)),
  dest('hotDog', "Frank's Hot Dogs", '🌭', kerb('s', 10, 20, -1)),
  dest('diner', 'the Rocket Diner', '🚀', kerb('a', 7, bz(11) + 32, 1)),
  dest('hospital', 'the Hospital', '🏥', kerb('a', 6, bz(12) + 32, 1)),
  dest('police', 'the Police Station', '🚓', kerb('a', 3, bz(15) + 32, -1)),
  dest('start', 'the Start Building', '🏠', kerb('s', 11, 16, -1)),
  dest('pips', "Pip's House", '🎂', kerb('a', 7, bz(4) + 32, 1)),
  dest('toys', 'the Toy Shop', '🧸', kerb('s', 13, bx(5) + 32, 1)),
  dest('fire', 'the Fire Station', '🚒', kerb('a', 2, bz(11) + 32, -1)),
  dest('carWash', 'the Car Wash', '🫧', kerb('s', 10, bx(5) + 32, 1)),
  dest('school', 'the Driving School', '🚦', kerb('s', 11, bx(3) + 32, -1)),
  dest('warehouse', 'the Warehouse', '📦', kerb('a', 2, bz(8) + 32, -1)),
  dest('site', 'the Building Site', '🏗️', kerb('s', 16, bx(7) + 32, 1)),
].map((d) => [d.id, d]));

// what a passenger names their taxi stop after: the places above, plus a few for the corners far from all of them
const MARKS = Object.values(DESTS).map((d) => ({ name: d.name, x: d.px, z: d.pz })).concat([['prison', 'Brick Rock Prison'],
  ['depot', 'the City Depot'], ['iceCream', 'the ice-cream van'], ['northBridge', 'the North Bridge'], ['southBridge', 'the South Bridge']]
  .map(([id, name]) => ({ name, ...PLACES[id].pos })));

// a taxi stop in the middle of every side of every ordinary block (not the park, not a landmark), named after the
// nearest landmark: no ordinary building has a door to look for
function houses() {
  const skip = new Set(['4,12']); // the Big Tower
  for (const p of Object.values(PLACES)) if (p.block) skip.add(p.block.join(','));
  const named = Object.values(DESTS).concat([RANK]), out = [];
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
    if (inPark(i, j) || skip.has(i + ',' + j)) continue;
    const cx = bx(i) + 32, cz = bz(j) + 32;
    const faces = [
      ['n', stEdge(i, j), kerb('s', j, cx, 1)], ['s', stEdge(i, j + 1), kerb('s', j + 1, cx, -1)],
      ['w', aveEdge(i, j), kerb('a', i, cz, 1)], ['e', aveEdge(i + 1, j), kerb('a', i + 1, cz, -1)],
    ];
    faces.forEach(([f, ok, k]) => {
      if (!ok || named.some((d) => Math.hypot(d.x - k.x, d.z - k.z) < 40)) return;
      const d = (m) => Math.hypot(m.x - k.px, m.z - k.pz), m = MARKS.reduce((a, b) => (d(b) < d(a) ? b : a));
      out.push({ id: `h${i}.${j}${f}`, name: `the taxi stop ${d(m) < 120 ? 'by' : 'near'} ${m.name}`, icon: '🏠', ...k });
    });
  }
  return out;
}
export const HOUSES = houses();
