// Every adventure in the game: eight missions and six side quests. The adventure select screen reads this list.
// The full scenario for each one is in adventures/missions/*.md and adventures/side-quests/*.md.
//
// Each adventure's code lives in its own folder (./m1-driving/index.js …). That file exports its Mission class
// (see ./core.js), or null while it is not built yet: then the card shows "coming soon" and picking it points the
// player to where it will start. Building an adventure only means replacing its own folder; this list stays as it is.
// `hero` is the hero's title on the card; {name} becomes the player's name.
import M1 from './m1-driving/index.js';
import M2 from './m2-taxi/index.js';
import M3 from './m3-ambulance/index.js';
import M4 from './m4-transport/index.js';
import M5 from './m5-escape/index.js';
import M6 from './m6-jailbreak/index.js';
import M7 from './m7-delivery/index.js';
import M8 from './m8-fire/index.js';
import M9, { CityTourSouth as M9S } from './m9-tour/index.js';
import M10 from './m10-breakout/index.js';
import M11 from './m11-medevac/index.js';
import M12 from './m12-trail/index.js';
import M13 from './m13-build/index.js';
import M14 from './m14-harbour/index.js';
import CarWash from './sq-carwash/index.js';
import HotDog from './sq-hotdog/index.js';
import IceCream from './sq-icecream/index.js';
import Balloons from './sq-balloons/index.js';
import SkyTour from './sq-heli/index.js';
import GarbageDay from './sq-garbage/index.js';
import BrickQuiz from './sq-quiz/index.js';

export const ADVENTURES = [
  // ---------- missions ----------
  { id: 'm1', kind: 'mission', n: 1, title: 'Driving Lessons', icon: '🚗', color: '#35b85a', hero: 'Learner {name}', start: 'drivingSchool', requires: [],
    blurb: 'Learn to go, stop and steer. Red means STOP!', cls: M1 },
  { id: 'm2', kind: 'mission', n: 2, title: 'Taxi Dash', icon: '🚕', color: '#ffc91f', hero: 'Cabbie {name}', start: 'taxiRank', requires: ['m1'],
    blurb: 'Pick up three passengers and beat the clock.', cls: M2 },
  { id: 'm3', kind: 'mission', n: 3, title: 'Ambulance Rescue', icon: '🚑', color: '#1fb8a6', hero: 'Medic {name}', start: 'hospital', requires: ['m1'],
    blurb: 'Answer four calls and rush patients to the hospital.', cls: M3 },
  { id: 'm4', kind: 'mission', n: 4, title: 'Prisoner Transport', icon: '🚓', color: '#2c5fd6', hero: 'Officer {name}', start: 'policeStation', requires: ['m1'],
    blurb: 'Drive Rusty Rivers safely to Brick Rock Prison.', cls: M4 },
  { id: 'm5', kind: 'mission', n: 5, title: 'The Great Escape', icon: '🏍️', color: '#b0243a', hero: 'Raven', start: 'diner', requires: ['m4'],
    blurb: 'Free Rusty from the police van and sneak past the patrols.', cls: M5 },
  { id: 'm6', kind: 'mission', n: 6, title: 'Jailbreak Patrol', icon: '🚨', color: '#e8352c', hero: 'Officer {name}', start: 'policeStation', requires: ['m12'],
    blurb: 'The villains broke out! Catch them before the bridges.', cls: M6 },
  { id: 'm7', kind: 'mission', n: 7, title: 'Special Delivery', icon: '📦', color: '#ff8a1f', hero: 'Courier {name}', start: 'warehouse', requires: ['m1'],
    blurb: 'Lift the gate and wheel boxes to shops all over town.', cls: M7 },
  { id: 'm8', kind: 'mission', n: 8, title: 'Fire Rescue', icon: '🚒', color: '#d62b1f', hero: 'Firefighter {name}', start: 'fireStation', requires: ['m1'],
    blurb: 'Race to the fires and spray them out with your ladder hose.', cls: M8 },
  { id: 'm9', kind: 'mission', n: '9N', title: 'City Tour North', icon: '🚌', color: '#d63a26', hero: 'Driver {name}', start: 'tourSquare', requires: ['m1'],
    blurb: 'Drive the double-decker tour bus north: the giant duck, Prison Island and the Red Bridge.', cls: M9 },
  { id: 'm9s', kind: 'mission', n: '9S', title: 'City Tour South', icon: '🚌', color: '#2c7be8', hero: 'Driver {name}', start: 'tourSquare', requires: ['m1'],
    blurb: 'Drive the double-decker tour bus south: the Blue Bridge, the Ferris wheel and the Rocket Diner.', cls: M9S },
  { id: 'm10', kind: 'mission', n: 10, title: 'The Big Break-Out', icon: '🚁', color: '#0055bf', hero: 'Pilot {name}', start: 'helipad', requires: ['m6', 'sq-heli'],
    blurb: 'Five prisoners escaped! Find them from the police helicopter with the searchlight.', cls: M10 },
  { id: 'm11', kind: 'mission', n: 11, title: 'Air Ambulance', icon: '🚑', color: '#069d9f', hero: 'Flight Medic {name}', start: 'hospitalHelipad', requires: ['m3', 'sq-heli'],
    blurb: 'Fly the air ambulance: land at accidents, winch a sailor up, and fly patients to the hospital roof.', cls: M11 },
  { id: 'm12', kind: 'mission', n: 12, title: 'The Brick Trail', icon: '🔍', color: '#d9822b', hero: 'Detective {name}', start: 'policeStation', requires: ['m4'],
    blurb: 'Rusty got away! Find the clues, ask who saw her, and follow the orange bricks.', cls: M12 },
  { id: 'm13', kind: 'mission', n: 13, title: 'Build It!', icon: '🏗️', color: '#ff9f1a', hero: 'Builder {name}', start: 'buildingSite', requires: ['m7'],
    blurb: 'Dig sand with the digger, drive the dump truck to the park, and stack big bricks with the crane.', cls: M13 },
  { id: 'm14', kind: 'mission', n: 14, title: 'Harbour Patrol', icon: '🚤', color: '#0a6fb8', hero: 'Officer {name}', start: 'prisonIsland', requires: ['m6'],
    blurb: 'Drive the police boat: buoys, a swimmer, a tow and Big Burt in a speedboat.', cls: M14 },

  // ---------- side quests: open from the start ----------
  { id: 'sq-carwash', kind: 'side', title: 'Bubbles Car Wash', icon: '🫧', color: '#2c9be8', hero: '{name}', start: 'carWash', requires: [],
    blurb: 'Drive slowly through soap, brushes and dryers until your car sparkles.', cls: CarWash },
  { id: 'sq-hotdog', kind: 'side', title: "Frank's Hot Dog", icon: '🌭', color: '#e8452c', hero: '{name}', start: 'hotDog', requires: [],
    blurb: 'Pick your toppings, eat up and run super fast!', cls: HotDog },
  { id: 'sq-icecream', kind: 'side', title: 'Scoops Ice Cream', icon: '🍦', color: '#ff7eb6', hero: '{name}', start: 'iceCream', requires: [],
    blurb: 'Build a three-scoop cone and eat it before it melts!', cls: IceCream },
  { id: 'sq-balloons', kind: 'side', title: 'Balloons for Pip', icon: '🎈', color: '#8a4be8', hero: '{name}', start: 'balloons', requires: [],
    blurb: "Pick the right colours and carry them to Pip's party without popping.", cls: Balloons },
  { id: 'sq-heli', kind: 'side', title: 'Sky Tour', icon: '🚁', color: '#2c7be8', hero: 'Pilot {name}', start: 'helipad', requires: [],
    blurb: 'Fly the police helicopter through the sky hoops and land on the H.', cls: SkyTour },
  { id: 'sq-garbage', kind: 'side', title: 'Garbage Day', icon: '🗑️', color: '#3f9a3c', hero: '{name}', start: 'depot', requires: [],
    blurb: 'Gus is sick and the city smells! Collect the stinky trash.', cls: GarbageDay },
  { id: 'sq-quiz', kind: 'side', title: 'Brick Quiz', icon: '🧮', color: '#ff7a1a', hero: '{name}', start: 'quizKiosk', requires: [],
    blurb: 'Maths questions with bricks to count. A coin for every answer right first time!', cls: BrickQuiz },
];

export const byId = Object.fromEntries(ADVENTURES.map((a) => [a.id, a]));
