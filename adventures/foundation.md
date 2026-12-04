# Foundation: shared systems for every adventure

Everything the missions and side quests stand on. It is split into **work packages (WP)** so that several
workers (subagents) can build it at the same time without touching the same files.

- **Phase 0** – `WP-0 Scaffold` (one worker, short): creates every new file with the interfaces below as working
  stubs and wires them into `main.js`. After it merges, nobody else needs to edit `main.js` except WP-A.
  Part of it is already built (§0).
- **Phase 1** – `WP-A` … `WP-E` in parallel. Each owns a fixed set of files (see the ownership table).
- **Phase 2** – missions and side quests in parallel, each in its own files (see `README.md`).

Read [`city-map.md`](city-map.md) for coordinates and places, and [`models.md`](models.md) for what every vehicle,
figure and item looks like.

---

## 0. Already in the code (build on it, don't replace it)

The adventure select screen is in. **PLAY!** on the start menu (or *Pause → 🗺️ Choose an adventure*) opens
"Choose your adventure!": a **Free Play** card, 8 mission cards and 6 side-quest cards with lock, stars and
"coming soon" states, coins, an info strip, and mouse / arrows / WASD / gamepad / Space navigation. Picking an
adventure that is not built yet is a "coming soon" preview: a banner, a voice line and the screen pointer leading to
where it will start.

| File | What is there | Interface below |
| --- | --- | --- |
| `src/missions/index.js` | `ADVENTURES`: one entry per adventure `{ id, kind, n, title, icon, color, hero, start, requires, blurb, cls }`, and `byId`. It imports one stub per adventure folder (`./m1-driving/index.js` … `./sq-garbage/index.js`, each `export default null` until built) and sets `cls` from it. | §4.7 |
| `src/missions/mission.js` | the `Mission` base class (`checkpoints`, `decorate`, `begin`, `update`, `cleanup`, `own`, `win`). No imports, so adventures can import it without a loop. | §4.7 |
| `src/missions/core.js` | `MissionManager` (unlocks, `card`, `start`, `stop`, `complete`, coming-soon previews, `decorate()` at load). Re-exports `Mission`, but **adventures must not import `core.js`** (see §4.7). | §4.7 |
| `src/city/places.js` | `PLACES[id] = { id, name, icon, pos: {x, z}, block? }` for every start place and landmark in `city-map.md` | §4.5 |
| `src/main.js` | the `game` context, `missions.update(dt)` in the loop, the `select` mode, save fields `progress` and `coins` (new games start with 20) | §4.1 |
| `src/ui.js`, `style.css` | `ui.showSelect(cards, coins)`, `ui.selectInput(...)`, callbacks `onPlay`, `onPick(id)`, `onFreePlay`, `onAdventures`, `onSelectBack`, `onLocked` | §4.7 |
| `tools/checks/select.js` | check for the select screen (listed in `run.cjs`) | — |

`?unlock=all` already unlocks everything. The ids, titles, heroes, start places and `requires` in `ADVENTURES` are
the source of truth; the docs use the same ones.

---

## 1. Design rules (apply to every package)

1. **Made for a 7-year-old.** Short sentences, big icons, a voice line for every instruction (`audio.speak`),
   at most two things to do at once. Every failure is gentle ("Oops!") and retries instantly from a checkpoint.
2. **Never punish twice.** A fail screen always says *why* and gives a *hint*. After two fails at the same checkpoint
   the game offers **Helper mode** (`game.assist`: timers ×1.3, AI speeds ×0.85, bigger catch radii).
3. **No running people over.** Cars never hurt figures. On-foot NPCs step aside, surrender or get "caught"
   by a friendly tag. Crashes are cartoon *BONK!*s.
4. **Keep the existing feel.** Driving keeps Spidey's speeds (24 m/s, turbo 34 m/s) and arcade fun; physics adds
   weight, grip and bounce on top (WP-B).
5. **Own your files.** Never edit a file another package owns. If you need something from a shared module,
   build a local helper in your own file and write `// REQUEST(WP-x): …` so the integration worker can lift it.
6. **No LEGO® branding in the game.** The photos in `reference/` are for shapes and colours only. In game we say
   "Brick City", logos are a plain red 2×2 brick, signs use our own names.
7. **Everything spawned by a mission is cleaned up** by `cleanup()` (win, quit or retry).
8. **Deterministic when tested.** Randomness goes through a seeded `mulberry32` from `util.js`; `?seed=n` fixes it.

---

## 2. Conventions

| Thing | Convention |
| --- | --- |
| Units | metres, seconds, m/s. 1 m/s = 3.6 km/h (the speedometer shows km/h). |
| Axes | +x east, −x west, +z **south**, −z north, +y up. The minimap draws north at the top. |
| Yaw | `0` faces south (+z), `π` north, `π/2` east, `−π/2` west. Forward = `(sin yaw, cos yaw)`. |
| Grid | 9 × 21 blocks. Helpers in `world.js`: `ax(k)` avenue centre x (k 0..9), `sz(k)` street centre z (k 0..21), `bx(i)`, `bz(j)` block min corner (i 0..8, j 0..20). Block = 64 m, road = 20 m. |
| Lanes | Right-hand traffic, lane centre 4.6 m from the road centre. Kerb parking 8.4 m from the centre. See `city-map.md`. |
| Intersection `N(a,s)` | where avenue `a` meets street `s`: `(ax(a), sz(s))`. Routes are lists of `[a, s]`. |
| Traffic lights | One global 16 s cycle in `props.phase`: avenues (north–south) green 0–7, yellow 7–8, red 8–16; streets (east–west) red 0–8, green 8–15, yellow 15–16. AI cars stop 13 m before the intersection centre. |
| Keys | See §4.2. `F`/`Enter`/click = **Action** (context). `C` = get in/out. `R` = siren. In a car `Space` = handbrake (also `X`). `Tab` = big map. `1–4` = choices. |
| Saving | `save.progress[id] = { done, stars }` and `save.coins` (new games start with 20) exist. Still to come: `best` in progress and `save.stickers[]`. Unlocks are computed from `progress` and each entry's `requires`, never stored. |
| Debug URL | Works today: `?unlock=all`. To come (WP-0): `?mission=m4&cp=escape&coins=99&seed=7&assist=1.3`. |
| Tests | `tools/checks/<name>.js`, run with `node tools/checks/run.cjs <name>`. Drive the game with `window.__game`. |

---

## 3. File ownership

| File | Owner | Notes |
| --- | --- | --- |
| `src/main.js`, `index.html` | WP-0 then **WP-A** | Others never edit. |
| `src/missions/core.js`, `mission.js`, `markers.js` | **WP-A** | `mission.js` must stay import-free. |
| `src/missions/index.js` | — | Done: every entry's `cls` is imported from its own folder, so **nobody edits it** (only WP-Z, for new adventures). |
| `src/ui.js`, `style.css` | **WP-A** | |
| `src/vehicles/vehicle.js`, `profiles.js`, `garage.js`, `skids.js` | **WP-B** | `car.js` becomes a thin wrapper or is removed. |
| `src/player.js`, `src/camera.js`, `src/input.js`, `src/audio.js` | **WP-B** | |
| `src/world.js`, `src/street.js` | **WP-C** | |
| `src/city/places.js`, `src/city/landmarks/*.js` | **WP-C** | `places.js` exists with `PLACES[id].pos`; WP-C adds the rest of §4.5. |
| `src/vehicles/models/*.js` | **WP-D** | One file per vehicle model. |
| `src/npc/npc.js`, `src/npc/costumes.js`, `src/models.js` | **WP-D** | |
| `src/items/*.js` | **WP-D** | Props the hero touches (cones, boxes, hand truck …). |
| `src/city/roads.js`, `src/city/rules.js`, `src/city/ai.js` | **WP-E** | |
| `src/props.js` | **WP-E** | Traffic changes only. |
| `src/fx.js` | **WP-A** | Add generic effects only (rings, sparkles); mission-specific effects live in the mission. |
| `src/missions/<folder>/**`, `tools/checks/<id>.js` | that adventure's worker | Folders: `m1-driving`, `m2-taxi`, `m3-ambulance`, `m4-transport`, `m5-escape`, `m6-jailbreak`, `m7-delivery`, `m8-fire`, `sq-carwash`, `sq-hotdog`, `sq-icecream`, `sq-balloons`, `sq-heli`, `sq-garbage`. |
| `src/vehicles/heli.js` | **SQ helicopter** worker | Implements the `Vehicle` interface. |
| `tools/checks/run.cjs` | WP-0 | Today it lists `moves car street select`; WP-0 makes it auto-discover every `tools/checks/*.js`. |

---

## 4. Interfaces (WP-0 writes these as stubs; owners make them real)

The stubs must *run*: methods exist, return sensible defaults (`null`, `[]`, resolved promises), and the game still
plays exactly as today. That lets every Phase 1 package start against the same API on day one.

### 4.1 The game context

`main.js` builds one object and passes it to everything new. The first line exists today; WP-0 adds the rest as
stubs:

```js
const game = {
  scene, camera, renderer, world, props, sky, fx, input, audio, player, cam, car, ui,
  get save() { return save; }, persist: () => persist(),   // save is replaced on "new game", so always read game.save
  garage,            // WP-B  vehicles the player can drive, AI vehicles, collisions between them
  places,            // WP-C  PLACES, STOPS, ROUTES, hydrants, landmark handles
  roads, rules, ai,  // WP-E  road graph, traffic rules, AI drivers
  npc, items, models,// WP-D  figures, props, vehicle models
  missions,          // WP-A  the mission manager
  assist: 1,         // >1 = Helper mode (timers longer, AI slower)
  rnd,               // seeded random for gameplay
  time: 0,           // seconds since start (updated by main)
};
// tests: window.__game.g is the context, window.__game.missions the manager, window.__game.mode the screen
// ('menu' | 'select' | 'play' | 'pause'), window.__game.openSelect(from) opens the select screen.
```

`game.car` is today's `PlayerCar`; once WP-B lands it is the same object as `game.garage.playerCar`.

### 4.2 Input (WP-B, `src/input.js`)

New fields, read like the existing ones:

| Field | Keyboard | Gamepad |
| --- | --- | --- |
| `sirenPressed` | R | LB (4) |
| `handbrake` | Space or X (held) | A (0) or D-pad down (13) |
| `mapPressed` | Tab | D-pad left (14) |
| `choicePressed` | 1, 2, 3, 4 → `1..4`, else `0` | D-pad up/right/down/left while a choice is open |
| `up` / `down` (helicopter) | Space / Shift (held) | A / B |

### 4.3 Vehicles (WP-B, `src/vehicles/*.js`)

```js
// vehicle.js
export class Vehicle {
  constructor(game, { model, profile, colors, name })
  // state (read freely)
  pos; yaw; vel;            // THREE.Vector3 / radians / THREE.Vector3
  speed;                    // signed forward speed m/s
  yawRate; grounded;
  driver;                   // 'player' | 'ai' | null
  model;                    // what models/*.js returned: { root, wheels, parts, dims, lights }
  profile;                  // entry from profiles.js
  // switches (missions set these)
  enterable = true;  locked = false;   // locked: the player cannot get out
  allowHop = true;   allowTurbo = true;
  siren = false;     dirt = 0;         // 0 clean … 1 filthy (visual)
  // per-frame
  controls = { throttle: 0, steer: 0, turbo: false, handbrake: false, hop: false, horn: false };
  events = [];              // filled during update, cleared by garage at the start of each frame
  update(dt)                // integrates physics from controls
  place(x, z, yaw)          // teleport, zero velocity
  setSiren(on)
  seat(out) / exitSpot(out) / inReach(p) / pushOut(c, r, vel)   // same meaning as PlayerCar today
  dispose()
}
// event shapes
// { type: 'bonk', impact }                       hit a wall faster than 6 m/s
// { type: 'hit', what: 'traffic'|'vehicle'|'duck', other, impact }
// { type: 'kerb' }  { type: 'land', vy }  { type: 'skid' }  { type: 'hop' }  { type: 'horn' }

// garage.js
export class Garage {
  list;                                  // every Vehicle in the world
  playerCar;                             // the hero's own car (was PlayerCar)
  current;                               // Vehicle the player is in, or null
  add(v) / remove(v)
  spawn(modelId, profileId, { x, z, yaw, colors }) // models.vehicle(modelId) + new Vehicle → add
  enter(v) / exit()
  nearestEnterable(pos)                   // within reach, enterable, not ai-driven
  update(dt, input)                       // C key, player controls → current, update all, vehicle↔vehicle hits
}
```

### 4.4 Roads, rules and AI (WP-E, `src/city/*.js`)

```js
// roads.js
export const roads = {
  node(a, s),                 // { a, s, x, z } or null where the park removes it
  neighbours(node),
  path(from, to),             // from/to {x,z} → [[a,s], …] shortest drivable route (A*)
  polyline(route),            // lane-centred points with rounded corners [{x,z}, …]
  length(route),              // metres
  intersectionAt(x, z),       // { a, s } when inside a 20×20 crossing, else null
  surface(x, z),              // 'road' | 'crossing' | 'pavement' | 'park' | 'promenade' | 'water'
  laneOf(x, z, yaw),          // { axis: 'a'|'s', k, dir, offset } or null
};

// rules.js
export class TrafficRules {
  watch(vehicle, { redLights = true, pavement = true, crashes = true, speedZones = [], sirenPass = 12 })
  unwatch()
  update(dt)                  // fills events for this frame
  events;                     // [{ type: 'redLight', a, s }, { type: 'pavement', secs }, { type: 'crash', impact },
                              //  { type: 'speeding', limit, speed }, { type: 'sirenTooFast', a, s }]
  ahead();                    // { state: 'G'|'Y'|'R', dist, a, s } for the light the vehicle is driving towards, or null
}

// ai.js
export class AIDriver {
  constructor(game, vehicle, {
    mode = 'route',           // 'route' | 'patrol' | 'chase' | 'flee' | 'park'
    route, to,                // [[a,s],…] or {x,z} (path() is used)
    loop = false,             // patrol: repeat the route
    target,                   // chase/flee: a Vehicle or the player
    obeyLights = true, yieldToSiren = true,
    speed = 12, turnSpeed = 6,// m/s cruising and in corners (× game.assist⁻¹ when assisted)
  })
  update(dt)                  // writes vehicle.controls
  done; progress; remaining;  // finished? metres driven / left
  eta()                       // seconds left at the current speed settings
  setMode(mode, opts)
  dispose()
}
export class Vision {         // a police car's view, drawn as a triangle on the minimap
  constructor(game, vehicle, { len = 45, half = 0.52 })   // half-angle in radians (~30°)
  sees(pos)                   // inside the cone and nothing solid in between (world.rayDist)
  cone()                      // { x, z, yaw, len, half }
}
```

`props.js` additions (WP-E):

```js
props.lightState(axis)        // 'a' (avenues) | 's' (streets) → 'G' | 'Y' | 'R'
props.holdPhase(p)            // freeze the cycle at phase p (null runs it again)
props.knock(i, vx, vz)        // push traffic car i off its lane; it recovers in ~2 s
props.yieldTo(vehicle)        // call every frame while a siren is on: cars ahead pull over, crossing cars wait
props.clearArea(x, z, r, secs)// no traffic within r for a while (scenes, roadblocks)
props.density(mul)            // more or fewer traffic cars (1 = today)
```

### 4.5 Places (WP-C, `src/city/places.js`)

`PLACES` exists today with `{ id, name, icon, pos, block? }` — `pos` is where the screen pointer leads (a kerbside
stop on the road, a gate, or a counter on the pavement; never inside a building). WP-C keeps every existing id and
`pos`, and adds the rest:

```js
export const PLACES = { start: { id, name, icon, pos: {x, z}, block: [i, j], stop: {x, z, yaw}, door: {x, z} }, … };
export const STOPS = [ { id, name, x, z, yaw }, … ];   // ~30 kerbside spots for passengers, patients, parcels
export const ROUTES = { m4Transport: [[3,15],[3,12],[6,12],[6,5],[1,5],[1,1]], … };
export function randomStop(rnd, { from, minDist, maxDist, exclude }) // by road distance
export const hydrants;                                   // [{x, z}] from street.js
export const landmarks;                                  // handles to animated parts, e.g. landmarks.carWash.brushes
```

The full table of places is in [`city-map.md`](city-map.md).

### 4.6 Figures, models and items (WP-D)

```js
// npc/npc.js
export class NPC {
  constructor(game, { costume, x, z, yaw })
  pos; yaw; root; busy;
  walkTo(x, z, { run = false } = {}) // → Promise, walks round walls (simple slide), steps onto kerbs
  follow(target, dist = 2)           // keeps behind a figure or vehicle
  flee(from, speed)                  // runs away along pavements
  act(name)                          // 'idle' | 'wave' | 'cheer' | 'handsUp' | 'sit' | 'lie' | 'eat' | 'sneeze' | 'dance' | 'push' | 'spray'
  board(vehicle, seat = 'back') / alight(vehicle, side)   // hides in / appears beside a vehicle
  bubble(text, secs = 2)             // speech bubble above the head
  update(dt) / dispose()
}
// npc/costumes.js
export const COSTUMES = { learner, instructor, cabbie, medic, nurse, police, chief, guard, raven, rusty, burt, flo, max,
                          courier, firefighter, garbage, vendor, tourist, kid, grandma, … };
export function dress(figure, id)    // adds hats, hair, helmets, vests, glasses to a buildCitizen() figure

// vehicles/models/index.js
export function vehicle(id, colors)  // 'learner' | 'taxi' | 'ambulance' | 'policeVan' | 'policeCar' | 'motorbike' |
                                     // 'helicopter' | 'garbageTruck' | 'deliveryVan' | 'fireTruck' | 'iceCreamVan' | 'muscleCar' | 'sportsCar'
// → { root, wheels: [{ w, spin, front }], parts: { … named animatable groups … }, lights: { blue: [], red: [], head: [] }, dims: { w, l, h } }

// items/index.js
export const items = { cone, box, handTruck, extinguisher, stretcher, bin, trashBag, balloon, balloonBunch,
                       hotDog, iceCream, hoop, barrier, chainHook, poster, firePit /* flames prop for set dressing */ };
// each item(opts) → { root, parts, dispose() }
```

### 4.7 Missions and HUD (WP-A)

**The registry** (`missions/index.js`, exists). Metadata lives here, not on the class:

```js
export const ADVENTURES = [
  { id: 'm1', kind: 'mission', n: 1, title: 'Driving Lessons', icon: '🚗', color: '#35b85a',
    hero: 'Learner {name}',      // the hero's title on the card; {name} → the player's name
    start: 'drivingSchool',      // PLACES id: where the adventure starts (pointer target, later the beacon)
    requires: [],                // ids that must be done first
    blurb: 'Learn to go, stop and steer. Red means STOP!',
    cls: M1 },                   // default export of ./m1-driving/index.js: the Mission subclass, or null = "coming soon"
  …                              // m2 … m8, sq-carwash, sq-hotdog, sq-icecream, sq-balloons, sq-heli, sq-garbage
];
export const byId;
```

Making an adventure playable = replacing **only** its folder's `index.js` so it default-exports its Mission subclass.
The registry never changes.

The ids, titles and heroes used in every doc are the ones in this list. The hero's **costume** (models.md) is not in
the registry: the mission sets it in `begin()` with `game.player.setCostume(id)`.

**The Mission class** (`src/missions/mission.js`, exists). Adventures import it with
`import { Mission } from '../mission.js';` — **never from `../core.js`**: that would loop
(index.js → adventure folder → core.js → index.js) and `class X extends Mission` would crash at load.
The manager calls `_tick(dt)` / `_dispose()`. WP-A adds the helpers marked *(WP-A)*:

```js
export class Mission {
  static checkpoints = ['start'];   // where a retry can restart; start(id) with no checkpoint uses checkpoints[0]
  static decorate(game) {}  // called once at load (by the manager) for every adventure that has a class, to place
                            // things that are always in the world (Frank's hut, the Scoops van, the stinky bins)

  constructor(game, meta)   // meta = this adventure's ADVENTURES entry → this.game, this.meta, this.t (seconds running)
  begin(checkpoint, data)   // set up the world for that checkpoint
  update(dt)                // every frame while running
  cleanup()                 // remove anything own() does not cover

  own(obj)                  // tracked: obj.update(dt) is called each frame, obj.dispose() (or removal from its parent) on stop
  win({ stars, coins, sticker, time })   // → missions.complete(meta.id, …): saves progress, adds coins, stops
  // (WP-A) helpers
  say(who, text)            // who = { name, color, pitch, face } → dialogue bubble + voice
  objective(text)           // the line under the minimap ("Drive to the hospital")
  marker(opts)              // ui.markers.add, removed on stop
  timer(secs, label, onEnd) // countdown on the HUD; returns { left, add(s), stop() }
  checkpoint(name, data)    // remember where to restart; data is passed back to begin()
  fail(reason, hint)        // fail card → retry from the last checkpoint / quit / easier
  get assist()              // game.assist
}
```

**The manager** (`missions/core.js`, `game.missions`). Exists today:

```js
export class MissionManager {
  list;  active;  preview;            // ADVENTURES, the running Mission, the coming-soon pointer
  get(id); progress(id); isDone(id); isUnlocked(meta); isReady(meta); lockReason(meta); heroName(meta)
  card(meta)                          // what the select screen shows: { meta, locked, reason, ready, done, stars, hero }
  start(id, checkpoint)               // → 'started' | 'preview' (no cls yet) | 'locked'; default checkpoint = cls.checkpoints[0]
  stop()                              // leave the adventure, back to free play (this is "quit")
  complete(id, { stars, coins })      // save.progress[id] = { done, stars (best) }, save.coins += coins, persist, stop
  update(dt)                          // the active mission and the coming-soon pointer
}
// also done: decorate() for every adventure with a class, once at load.
// (WP-A) adds: retry() from the last checkpoint, fail handling, sticker/time/best in complete(), beacons in the world.
```

```js
// ui.js additions
ui.say(who, text, { secs })            // portrait + text, queued
ui.objective(text | null)
ui.timer(secs | null, label, { warnAt = 10 })
ui.meter(id, { icon, label, value /*0..1*/, color } | null)  // e.g. patient heart, rattle, stink, water tank
ui.counter(id, { icon, value, max } | null)                 // e.g. "🚕 2/3", "🦹 1/4"
ui.toast(text, color)                  // "+5 🪙", "Red light!"
ui.choose(title, options)              // → Promise<index>; big buttons, keys 1–4 or click
ui.speedo(on, limit)                   // dial in km/h with a limit mark
ui.trafficLight(state | null, dist)    // big light icon for the light ahead
ui.coins(n)
ui.markers.add({
  pos,                  // {x, y, z} (live object ok)
  icon, color, label,
  primary,              // the screen-edge pointer (only one primary at a time; today's setWaypoint)
  minimap = true,
  world = 'beacon',     // 'beacon' (light pillar) | 'ring' (ground circle, radius) | 'arrow' (bobbing arrow) | 'none'
  radius,
  cone,                 // { yaw, len, half, color } → filled triangle on the minimap
  route,                // [{x,z}, …] → dotted line on minimap and big map
  blink,
}) → { set(opts), remove() }
ui.bigMap(open)
ui.missionCard(meta)   → Promise<'start' | 'later'>       // the beacon's card in the world; the select screen stays as it is
ui.failCard(reason, hint, { offerEasier }) → Promise<'retry' | 'quit' | 'easier'>
ui.resultsCard({ title, stars, coins, time, sticker }) → Promise
```

Already in `ui.js`: `showSelect(cards, coins)`, `selectInput(dt, moveX, moveY, pressed)`, `setWaypoint(w)`,
`showBanner(...)`, `setPrompt`, `setHint`, and the callbacks `main.js` sets (`onPlay`, `onPick`, `onFreePlay`,
`onAdventures`, `onSelectBack`, `onLocked`). Keep them working.

---

## 5. Work packages

### WP-0 Scaffold (Phase 0)

Already done (§0): the registry with all 14 entries **and one stub folder per adventure** (so Phase 2 never edits
`index.js`), `mission.js`, the manager with `decorate()` at load, `PLACES`, the select screen, the `game` context
with `missions.update` in the loop, `?unlock=all`. Still to do (steps keep their numbers; 4 is done):

1. Create every file in §3 that does not exist, exporting the §4 interfaces as stubs that keep today's game working.
2. Move `PlayerCar` behaviour behind `Vehicle` + `Garage` with **no change in feel** (the existing `car` check must
   still pass). Simplest: `Vehicle` wraps today's integration code; WP-B replaces it. `game.car` stays as an alias of
   `garage.playerCar`.
3. Add the stub services to the `game` context (§4.1); call `garage.update` and `rules.update` in the loop.
4. ~~One folder per adventure~~ — **done**: `src/missions/<folder>/index.js` exists for all 14, each
   `export default null;`, imported by `index.js` as `cls`. A Phase 2 worker replaces only their own folder's
   `index.js` with `export default class … extends Mission` (importing `Mission` from `../mission.js`).
5. `tools/checks/run.cjs`: run every `tools/checks/*.js` when no name is given (keeps `select`).
6. The other debug URL parameters (§2): `mission`, `cp`, `coins`, `seed`, `assist`.

**Done when:** the game plays as before, `node tools/checks/run.cjs` passes, `__game.missions.list.length === 14`,
and every entry still opens its coming-soon preview.

### WP-A Missions, HUD and map

- `decorate()` at load is done (the manager calls it in its constructor). If WP-B/C/D services it needs are created
  after the manager, move that call to after they exist.
- Two ways in: the **select screen** (exists: PLAY! and *Pause → 🗺️ Choose an adventure*) and, new, **beacons in the world**:
  free roam → beacon prompt (`Press F: Driving Lessons`) → mission card → `missions.start(id)`. Both go through
  `start()`. Then: intro → running → win (results card) or fail (fail card → retry from checkpoint / quit / easier).
- **Beacons**: a light pillar + star at each unlocked adventure's `start` place in its registry `color`
  (grey padlock = locked; "coming soon" ones show a sign instead of a prompt). Minimap icons for the same.
- **Unlocks**: already driven by `requires` in the registry (`m1` first; then `m2`, `m3`, `m4`, `m7`, `m8`; `m5`
  after `m4`; `m6` after `m5`; side quests open). Don't duplicate the rule.
- **Select screen = the Adventure Book**: add stickers and best times to the cards it already draws (stars, locks,
  coins and the coming-soon pointer exist).
- **Coins and stickers**: `save.coins` exists (new games start with 20). Missions pay 10–30, side quests cost 0–5.
  Add `save.stickers` and `best` to `complete()`.
- **Pause menu**: "Restart checkpoint" and "Quit adventure" while one is running. `H` asks before quitting.
- **HUD** widgets from §4.7, styled like the current HUD (chunky, rounded, high contrast, emoji icons).
- **Minimap**: draw all markers (icons, rings, triangles for `cone`, dotted `route`), landmark icons from `PLACES`.
  Today's minimap is 132×296 px; make it 1.3× bigger while a mission is running.
- **Big map** (`Tab`): full island, all places with names, markers, routes, the player. Pauses nothing.
- **Dialogue**: speaker portrait (emoji + colour), text, voice through `audio.speak(text, pitch)`; skip with Action.
- **Generic world markers** in `missions/markers.js`: light pillars, ground rings, bobbing arrows, road chevrons along a
  polyline (GPS arrows), all cheap (shared geometry, additive materials, no shadows).
- Checks: `tools/checks/framework.js` — start a stub mission, checkpoint, fail, retry, win, results, unlock, save.

### WP-B Vehicles, physics, player, camera, input, audio

**Physics on top of Spidey's driving.** **Superseded by the car in `src/car.js`** (cars no longer hop; `allowHop` is gone): top 100 km/h (27.8 m/s), turbo 34, Space is the handbrake, too much gas in a fast turn drifts. The plan was: keep today's longitudinal numbers (accelerate 18 m/s², top 24, turbo 28 → 34,
brake 40, reverse to −10, coast damping 0.8) and add:

| Feature | How |
| --- | --- |
| Momentum & grip | Velocity is a vector, not tied to the nose. Split into forward and sideways parts; sideways decays by `exp(−grip·dt)` (grip 8). Handbrake (`X`) drops grip to 2.5 → slides. Over 80 % of top speed with full steer, grip ×0.7 (gentle drift). |
| Steering inertia | Yaw rate eases to today's target (`2.6/(1+|s|/26)·clamp(|s|/5,0,1)`) at `steerResp/√mass` per second. Heavy vehicles turn slower. |
| Weight transfer | Spring–damper (k 60, c 9) for pitch (nose dips on braking, lifts on throttle), roll (lean out of turns) and heave. Replaces today's fixed lean. |
| Kerbs | Driving onto the 0.2 m pavement at speed gives a heave kick, a *thunk*, −5 % speed and a `kerb` event. |
| Walls | Reflect the normal part of velocity (restitution 0.25), keep 90 % of the sliding part, small yaw kick. Above 6 m/s: `bonk` event, BONK! pop, screen shake (as today). |
| Vehicle ↔ vehicle | Impulse by mass (profiles). Traffic cars count as mass 1.2 and get `props.knock`ed. `hit` event with impact speed. |
| Skids | Sideways speed > 3 m/s or handbrake above 8 m/s: tyre marks (pooled 200 quads that fade), screech sound, `skid` event. |
| Air | Gravity 30, hop 10.5 (as today) when `allowHop`. Landing hard (vy < −7) → `land` event, dust. |
| Motorbike | Leans into turns (roll = yawRate·speed·0.04, max 0.6 rad), wheelie on turbo from standstill (cosmetic). |
| Dirt | `dirt` rises +0.01 per 100 m, ×4 on grass/pavement; shown as darker paint + mud spots (model material tint). |

`profiles.js` (numbers are starting points; tune in play):

| id | mass | top / turbo | accel | steerResp | grip | collision half-size (w × l) | notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `car` | 1.0 | 24 / 34 | 18 | 10 | 8 | 1.0 × 2.3 | hero car, unchanged feel |
| `learner` | 1.0 | 24 / — | 18 | 10 | 8 | 1.0 × 2.2 | no turbo, no hop in lessons |
| `taxi` | 1.0 | 25 / 35 | 19 | 11 | 9 | 1.0 × 2.3 | nimble |
| `ambulance` | 2.2 | 22 / 28 | 13 | 6 | 8 | 1.2 × 2.7 | tall, rolls more |
| `policeVan` | 2.5 | 21 / 27 | 12 | 6 | 8 | 1.25 × 2.8 | |
| `policeCar` | 1.1 | 26 / 36 | 20 | 11 | 9 | 1.0 × 2.3 | |
| `motorbike` | 0.4 | 26 / 36 | 22 | 14 | 7 | 0.4 × 1.1 | leans |
| `garbageTruck` | 4.0 | 17 / 22 | 9 | 4.5 | 9 | 1.3 × 3.2 | |
| `deliveryVan` | 2.0 | 22 / 28 | 13 | 7 | 8 | 1.2 × 2.7 | |
| `fireTruck` | 3.5 | 21 / 27 | 11 | 5 | 9 | 1.3 × 3.0 | |
| `iceCreamVan` | 2.0 | 18 / 22 | 11 | 7 | 8 | 1.2 × 2.6 | AI only (M6) |
| `sportsCar` | 1.0 | 28 / 36 | 22 | 12 | 8 | 1.0 × 2.3 | AI only (M6) |

**Player** (`player.js`): `setCostume(id)` (uses `npc/costumes.dress`), `carry(item, { speedMul, noJump, mode: 'hands'|'push' })`,
`drop()`, `carrying`, buff multipliers `speedMul`/`jumpMul`/`gravMul` (balloons float the hero), `lockMove` for short
cut-scenes, `enterVehicle(v)` / `exitVehicle()` for any vehicle (seat position from the model; a vehicle may
provide its own controls/camera, e.g. the helicopter).

**Camera** (`camera.js`): per-vehicle profile `{ dist, height, fov }` (bigger vehicles sit further back),
`cam.cutscene(from, lookAt, secs)` and `cam.aim(mode)` for over-the-shoulder aiming (fire hose, hook throw).

**Audio** (`audio.js`, all synthesized like today): `siren(on, kind)` ('police' | 'ambulance' | 'fire', loop),
`screech()`, `kerb()`, `buzzer()`, `ding()`, `cash()`, `spray(on)`, `crackle(on)`, `rotor(on, rpm)`, `jingle(on)`,
`flies(on)`, `burp()`, `hydraulic()`, `chain()`, `bang()`, `beep()` (reversing), `alarm(on)`.

**Garage**: the `C` key enters the nearest enterable vehicle in reach (any vehicle, not just the hero car); the prompt
names it ("🔑 Press C to drive the taxi!"). The key bar shows vehicle-specific keys (siren only for emergency vehicles).

Checks: `tools/checks/physics.js` — top speed unchanged, slide with handbrake, kerb event, wall bounce without tunnelling,
heavier van turns slower, push a traffic car, enter/exit a spawned van, siren key.

### WP-C City landmarks and places

- `places.js` with every entry from `city-map.md` (positions computed from the grid helpers, not typed in).
- Landmark buildings in `src/city/landmarks/<name>.js`, placed by `world.js` on their blocks. A landmark block must
  **consume the same random numbers** as the procedural block it replaces (run `_block` in a "dry" mode that skips
  geometry and colliders), so the rest of the city stays identical.
- Buildings: Driving School, Car Wash, Hospital, Police Station, Brick Rock Prison, Safehouse Garage, Rocket Diner,
  Fire Station, Brick Box Warehouse, City Depot, Pip's House (descriptions in `city-map.md` and `models.md`).
- Openable parts with colliders that come and go: prison gate, police barrier, fire station doors (with a red button),
  safehouse garage door, depot gate, warehouse roller door (with a crank), Pip's garden gate, the driving-school yard
  gate. API: `landmarks.<name>.<part>.open()/close()/isOpen`, animated over ~1 s.
- Fire slots (M8): named points on the Rocket Diner (2 upstairs windows, roof rocket) and the Warehouse (5 windows on
  3 floors + one rescue window) — `landmarks.<name>.fireSlots = [{ id, pos, normal, links: [ids] }]`.
- Animated parts exposed for side quests: car-wash brushes, fans, foam nozzles and entry light.
- `street.js`: keep driveways and gates clear of furniture, export `hydrants`.
- Minimap colour + icon for each landmark block (data only; WP-A draws it).
- Checks: `tools/checks/landmarks.js` — every place has a reachable `stop` on a road, no collider blocks a gate when open,
  the rest of the city is unchanged (compare a hash of non-landmark colliders with today's).

### WP-D Figures, vehicle models, items

- Vehicle models (one file each) following the model sheets in `models.md`. Same build style as `car.js`:
  primitives from `models.js`, outline, faces +Z, wheels on y = 0, named parts for animation.
- `buildCitizen` accessories: caps, police hat, helmets (fire, bike), long hair, glasses, vests with hi-vis stripes,
  aprons, a mascot costume. `dress(figure, costumeId)`.
- `NPC` class with the actions in §4.6 (procedural animation like `player.js`).
- Items for every mission/side quest (list in `models.md`).
- Instancing where there are many (cones, bins, bags, balloons).
- Checks: `tools/checks/models.js` — every model builds, has wheels/parts it promises, triangle budget
  (vehicles < 6k tris, figures < 2k, items < 1k), screenshot sheet with `SHOTS=…`.

### WP-E Roads, rules and AI

- `roads.js` graph over all intersections minus the park (avenues 4–5 between streets 5 and 10, streets 6–9 between
  avenues 3 and 6). A* with turn cost. `polyline` produces lane-centred points with rounded corners.
- `rules.js` (used by M1, M2, M3, M4, M6):
  - **Red light**: the watched vehicle's front enters an intersection box from outside while the light for its heading
    (north–south → avenue light, east–west → street light) is red and speed > 2 m/s. Yellow is allowed.
  - **Siren pass**: with the siren on, crossing a red is fine at ≤ `sirenPass` m/s, else `sirenTooFast`.
  - **Pavement**: wheels on pavement/park (not crossings) for > 0.5 s.
  - **Crash**: any `bonk` or `hit` with impact > 4 m/s.
  - **Speed zones**: rectangles with a limit.
  - `ahead()` for the HUD traffic-light widget (nearest light within 60 m in the direction of travel).
- `ai.js` drivers steering real `Vehicle`s along polylines (pure-pursuit steering, speed from curvature), stopping
  at red lights when `obeyLights`, slowing behind other vehicles, pulling over for sirens when `yieldToSiren`.
  Modes: `route`, `patrol` (loop), `chase` (re-path to the target every second, cut corners), `flee` (pick
  intersections away from the target), `park` (pull to the kerb and stop).
- `Vision` cones with line of sight.
- Traffic changes in `props.js` (§4.4).
- Checks: `tools/checks/rules.js` (red-light detection, yellow ok, siren pass, pavement, zones) and `tools/checks/ai.js`
  (an AI van drives `ROUTES.m4Transport` end to end, stops at reds, never inside a building; chase closes the gap;
  traffic yields to a siren).

---

## 6. How a mission plugs in (example)

The registry entry for `m2` already says title, hero, start place and `requires`, and its `cls` is the default
export of `src/missions/m2-taxi/index.js` (today `null`). The worker only replaces that file (and adds others in the folder):

```js
// src/missions/m2-taxi/index.js
import { Mission } from '../mission.js';   // never '../core.js' (import loop)
const DOT = { name: 'Dot', color: '#ffc91f', pitch: 1.3, face: '📻' };
export default class TaxiDash extends Mission {
  static checkpoints = ['start', 'fare2', 'fare3'];
  begin(cp, data) {
    const g = this.game;   // this.meta is the registry entry: this.meta.title === 'Taxi Dash'
    this.taxi = this.own(g.garage.spawn('taxi', 'taxi', g.places.PLACES.taxiRank.stop));
    g.player.setCostume('cabbie');
    this.say(DOT, 'Hop in the taxi! Passengers are waiting!');
    this.objective('Get in the taxi');
  }
  update(dt) { /* stages … */ }
  // finished: this.win({ stars: 3, coins: 25, sticker: 'taxiBadge' })
}
```

## 7. Testing pattern

```js
// tools/checks/m2.js
module.exports = async (page, assert, shot) => {
  const r = await page.evaluate(() => {
    const G = window.__game, g = G.g;
    g.save.progress = { m1: { done: true, stars: 1 } };   // or load the page with ?unlock=all
    const how = G.missions.start('m2', 'start');          // 'started' once the class exists
    G.setMode('play'); G.step(30);
    // teleport the taxi next to the pickup, stop, step until the passenger boards …
    return { stage: g.missions.active.stage };
  });
  assert(r.stage === 'deliver', 'passenger boards when the taxi stops at the pickup');
};
```

Every mission check covers: the happy path to the win, each fail condition, each checkpoint retry, and cleanup
(no leftover vehicles/NPCs/markers after quitting).
