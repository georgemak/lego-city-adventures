// Named places in Brick City that adventures start at or visit (see adventures/city-map.md).
// Positions come from the grid helpers so they follow the city layout. `pos` is where a pointer should lead:
// a kerbside stop on the road, a gate or a counter on the pavement, never inside a building.
import { ax, sz, bx, bz, PARK } from '../world.js';
import { POND } from '../props.js';

const place = (id, name, icon, x, z, extra = {}) => ({ id, name, icon, pos: { x, z }, ...extra });

export const PLACES = Object.fromEntries([
  place('start', 'Start building', '🏠', 0, 27, { block: [4, 10] }),
  place('quizKiosk', 'Brick Quiz kiosk', '🧮', 14, 28.2), // on the start plaza (missions/sq-quiz/kiosk.js)
  place('drivingSchool', 'Driving School', '🚦', bx(3) + 52, bz(10) + 64, { block: [3, 10] }), // the yard gate (SCHOOL.gate in city/landmarks/driving-school.js)
  place('carWash', 'Bubbles Car Wash', '🫧', bx(5) + 32, bz(10), { block: [5, 10] }), // the entry, off street 10
  place('taxiRank', 'Taxi rank', '🚕', bx(5) + 32, sz(11) + 8.4),
  place('hospital', 'Hospital', '🏥', ax(6) + 8.4, bz(12) + 32, { block: [6, 12] }), // the ambulance bay
  place('hospitalHelipad', 'Hospital roof helipad', '🚁', bx(6) + 43, bz(12) + 32, { block: [6, 12] }), // Mission 11's air ambulance (on the roof, 27.9 m up)
  place('policeStation', 'Police Station', '🚓', bx(2) + 64, bz(15) + 32, { block: [2, 15] }), // the barrier gate
  place('helipad', 'Police helipad', '🚁', bx(2) + 64, bz(15) + 32, { block: [2, 15] }), // reached through the station gate
  place('prison', 'Brick Rock Prison', '🔒', bx(0) + 32, bz(0) + 64, { block: [0, 0] }), // the gate
  place('prisonIsland', 'Prison Island', '🏝️', 452, sz(1)), // the gate at the end of the causeway (city/prison-island.js)
  // the City Sights Tour's stops (missions/m9-tour/stops.js has the bays): the bus waits at Tower Square
  place('tourSquare', 'Tower Square tour stop', '🚌', 0, sz(12) + 7.9),
  place('safehouse', "Rusty's Secret Garage", '🏚️', bx(8) + 32, bz(20), { block: [8, 20] }),
  place('diner', 'Rocket Diner', '🚀', ax(7) + 8.4, bz(11) + 32, { block: [7, 11] }),
  place('fireStation', 'Fire Station', '🚒', ax(2) + 8.4, bz(11) + 32, { block: [1, 11] }),
  place('warehouse', 'Brick Box Warehouse', '📦', ax(2) + 8.4, bz(8) + 32, { block: [1, 8] }),
  place('depot', 'City Depot', '♻️', ax(8) + 8.4, bz(8) + 32, { block: [8, 8] }),
  place('pipsHouse', "Pip's House", '🎂', ax(7) + 8.4, bz(4) + 32, { block: [7, 4] }),
  place('toyShop', 'Tiny Bricks Toy Shop', '🧸', bx(5) + 32, sz(13) + 8.4),
  place('buildingSite', 'Building site', '🏗️', bx(7) + 32, sz(16) + 8.4),
  place('hotDog', "Frank's Hot Dog Hut", '🌭', 20, PARK.z1 - 8),
  place('iceCream', 'Scoops ice-cream van', '🍦', -30, sz(21) + 8.4),
  place('balloons', "Bella's Balloons", '🎈', POND.x, POND.z + POND.r + 8),
  place('northBridge', 'North bridge', '🌉', 384, sz(6)),
  place('southBridge', 'South bridge', '🌉', 384, sz(16)),
  place('tower', 'The Big Tower', '🗼', 0, bz(12) - 6),
  place('pier', 'Pier & Ferris wheel', '🎡', 0, sz(21) + 12),
].map((p) => [p.id, p]));

// Ways through the city that more than one adventure drives: crossings [avenue, street] in order.
export const ROUTES = {
  m4Transport: [[3, 15], [3, 12], [6, 12], [6, 5], [1, 5], [1, 1]], // police station gate → prison gate (Mission 4; Mission 5's van)
  m9Tour: [[5, 12], [5, 10], [3, 10], [3, 5], [8, 5], [8, 1], [9, 1], [9, 21], [4, 21], [4, 13], [7, 13], [7, 11], [4, 11], [4, 12]], // the tour bus loop from Tower Square (Mission 9)
};
