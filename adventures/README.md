# Brick City Adventures — the adventure specs

Fourteen missions and seven side quests for Brick City, written so that **several workers (subagents) can build them in
parallel**. Each document is a complete brief: story, setup, stages, mechanics, win and fail rules, scoring, tuning,
voice lines, the files to create, and the checks that prove it works.

| Read first | What it covers |
| --- | --- |
| [`foundation.md`](foundation.md) | Shared systems, interfaces, file ownership, the Phase 0/1 work packages |
| [`city-map.md`](city-map.md) | Coordinates, lanes, every place, stop and route on the island |
| [`models.md`](models.md) | What every vehicle, figure and item looks like (with the reference photos) |
| [`reference/`](reference/) | The toy photos the models are based on |

## The story

Brick City needs heroes. The kid starts as a learner driver and works through the city's jobs — taxi, ambulance,
police, delivery, fire — then can play one cheeky chapter as **Raven** the biker who sets Rusty free, tracks Rusty
down as a detective on **the brick trail**, and rounds up every villain in the big jailbreak. Later the kid takes to the air: a helicopter chase after five escaped
prisoners, and the hospital's air ambulance. In between there are side quests for fun: washing the car, a hot dog,
an ice cream, balloons for a party, a helicopter tour and cleaning up the stinky city.

## Adventures

| # | id | Adventure | Hero | Vehicle (photo) | Starts at | Needs | Doc |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `m1` | **Driving Lessons** — go, stop, steer, and *red means STOP* (running a red light fails) | Learner {name} | learner car | Driving School | — | [01](missions/01-driving-lessons.md) |
| 2 | `m2` | **Taxi Dash** — 3 random fares with pickup and delivery timers; one RUSH fare with the rules off | Cabbie {name} | taxi (`taxi.webp`) | Taxi rank | m1 | [02](missions/02-taxi-dash.md) |
| 3 | `m3` | **Ambulance Rescue** — 5 rescues, care routine, siren rule, patients to the hospital | Medic {name} | ambulance (`ambulance.webp`) | Hospital | m1 | [03](missions/03-ambulance-rescue.md) |
| 4 | `m4` | **Prisoner Transport** — take Rusty from the police station to the prison; bumps let her escape | Officer {name} | prisoner van (`police-prisoner-van.webp`) | Police station | m1 | [04](missions/04-prisoner-transport.md) |
| 5 | `m5` | **The Great Escape** — as Raven: hook the van's door, free Rusty, dodge police vision cones to the safehouse | Raven | motorbike with chain & hook (`police-prisoner-van.webp`) | Rocket Diner | m4 | [05](missions/05-the-great-escape.md) |
| 6 | `m6` | **Jailbreak Patrol** — catch 4–5 villains before they reach the bridges, timed for a 7-year-old | Officer {name} | police car (`police-station-…png`) | Police station | m12 | [06](missions/06-jailbreak-patrol.md) |
| 7 | `m7` | **Special Delivery** — lift the van's gate and the shop gates, push boxes on the hand truck, match pictures | Courier {name} | delivery van + hand truck (`delivery-van.webp`) | Warehouse | m1 | [07](missions/07-special-delivery.md) |
| 8 | `m8` | **Fire Rescue** — 5 fire calls: extinguisher, water cannon on the ladder, hydrant refills, window rescues | Firefighter {name} | fire truck (`fire-truck.webp`) | Fire station | m1 | [08](missions/08-fire-rescue.md) |
| 9 | `m9`, `m9s` | **City Tour North** and **City Tour South** — two loops of 3 tour stops in the open-top double-decker: tourists hop on and off with tickets, slow down and press F for photos for the album, keep to a timetable on a clock, counting questions at the stops | Driver {name} | double-decker tour bus (new model) | Tower Square | m1 | [09](missions/09-city-tour.md) |
| 10 | `m10` | **The Big Break-Out** — five prisoners escape: fly the police helicopter to each search area, pin them down with the searchlight until the police arrive, land on a roof to pick up the last one | Pilot {name} | police helicopter (`police-station-…png`) | Police helipad | m6 | [10](missions/10-big-break-out.md) |
| 11 | `m11` | **Air Ambulance** — four calls: land in the park, on the Red Bridge and on Prison Island's roof, winch a sailor off a boat; fly gently back to the hospital roof | Flight Medic {name} | air ambulance (new look of the helicopter, with a winch) | Hospital roof helipad | m3 | [11](missions/11-air-ambulance.md) |
| 12 | `m12` | **The Brick Trail** — on foot: three glowing clues by the torn-off van door, three witnesses who answer in picture bubbles, a trail of orange bricks to count, then the raid on Rusty's garage. No clock, no fail | Detective {name} | police car, then on foot | Police station | m4 | [12](missions/12-brick-trail.md) |
| 13 | `m13` | **Build It!** — dig three scoops of sand with the digger, drive the dump truck to the park and tip it, stack big bricks with the crane following a picture plan; what you build stays in the city (a playground, then a statue, then a little bridge) | Builder {name} | digger, dump truck, mobile crane (new models) | Building site | m7 | [13](missions/13-build-it.md) |
| 14 | `m14` | **Harbour Patrol** — the first level on the water: out through five buoys, a ring thrown to a swimmer drifting off on a lilo, Bella's becalmed sailing boat towed home on a rope that snaps if you rush, and Big Burt in a speedboat bumped three times and towed back to the jetty | Officer {name} | police boat (Mission 10's model, now drivable) | Prison Island jetty | m6 | [14](missions/14-harbour-patrol.md) |

| Side quest | id | What you do | Starts at | Doc |
| --- | --- | --- | --- | --- |
| Bubbles Car Wash | `sq-carwash` | pay, wait for green, drive slowly through soap, brushes, rinse and dryers | Car wash | [car-wash](side-quests/car-wash.md) |
| Frank's Hot Dog | `sq-hotdog` | pick toppings, match the special, eat → Power Pup speed buff | Park (south) | [hot-dog](side-quests/hot-dog.md) |
| Scoops Ice Cream | `sq-icecream` | build a 3-scoop cone, eat it before it melts → brain freeze + bouncy jumps | Pier entrance | [ice-cream](side-quests/ice-cream.md) |
| Balloons for Pip | `sq-balloons` | pick the right colours, carry them without popping, float on jumps | Duck pond | [balloons](side-quests/balloons.md) |
| Sky Tour | `sq-heli` | fly the police helicopter through 8 hoops, land on the H | Police helipad | [helicopter](side-quests/helicopter.md) |
| Brick Quiz | `sq-quiz` | ten maths questions at the kiosk on the start plaza, sized to the player's age and progress (adding to times tables and telling the time) | Start plaza | [brick-quiz](side-quests/brick-quiz.md) |
| Garbage Day | `sq-garbage` | Gus is sick: lift stinky bins with the garbage truck's arm, collect bags, dump at the depot | City Depot | [garbage-day](side-quests/garbage-day.md) |

Unlocks: `m1` first; then `m2`, `m3`, `m4`, `m7`, `m8`, `m9`, `m9s`; `m5` and `m12` after `m4`; `m6` after `m12` (so
The Great Escape can be skipped); `m10` and `m14` after `m6`; `m11` after `m3`; both helicopter missions also need Sky Tour (`sq-heli`), the flying lesson; `m13` after `m7`. Side quests are open from
the start.

## Building it with parallel workers

```
Phase 0   WP-0 Scaffold ──────────────────────────────┐   (1 worker, small)
                                                       ▼
Phase 1   WP-A Missions & HUD    WP-B Vehicles & physics    WP-C Landmarks & places
          WP-D Models & figures  WP-E Roads, rules & AI        (5 workers in parallel)
                                                       ▼
Phase 2   m1 m2 m3 m4 m5 m6 m7 m8   sq-carwash sq-hotdog sq-icecream sq-balloons sq-heli sq-garbage
                                                           (up to 14 workers in parallel)
                                                       ▼
Phase 3   WP-Z Integration & balance (1 worker: play-through, tuning, unlock flow, performance)
```

Merge each phase into `develop` before starting the next one. Inside a phase the work packages do not share files
(ownership table in `foundation.md` §3), so their branches merge cleanly.

| Work package | Phase | Read | Owns | Depends on |
| --- | --- | --- | --- | --- |
| WP-0 Scaffold | 0 | foundation §0–5 (WP-0) | stubs for every new file, `main.js`, `run.cjs`, one stub folder per adventure imported by `src/missions/index.js` | — |
| WP-A Missions & HUD | 1 | foundation WP-A, §4.7 | `src/missions/core.js`, `markers.js`, `ui.js`, `style.css`, `main.js`, `fx.js` | WP-0 |
| WP-B Vehicles & physics | 1 | foundation WP-B, §4.2–4.3 | `src/vehicles/{vehicle,profiles,garage,skids}.js`, `car.js`, `player.js`, `camera.js`, `input.js`, `audio.js` | WP-0 |
| WP-C Landmarks & places | 1 | foundation WP-C, city-map, models | `world.js`, `street.js`, `src/city/places.js`, `src/city/landmarks/*` | WP-0 |
| WP-D Models & figures | 1 | foundation WP-D, models | `src/vehicles/models/*`, `src/npc/*`, `src/items/*`, `models.js` | WP-0 |
| WP-E Roads, rules & AI | 1 | foundation WP-E, §4.4, city-map | `src/city/{roads,rules,ai}.js`, `props.js` | WP-0 |
| m1 … m8 | 2 | that mission's doc | `src/missions/<folder>/**` (its `index.js` default-exports the Mission class), `tools/checks/<id>.js` | Phase 1 |
| sq-* | 2 | that side quest's doc | `src/missions/sq-*/**`, `tools/checks/sq-*.js` (sq-heli also `src/vehicles/heli.js`) | Phase 1 |
| WP-Z Integration | 3 | everything | anything, carefully | Phase 2 |

Already built: the "Choose your adventure!" select screen (PLAY! and *Pause → 🗺️ Choose an adventure*), the
adventure registry `src/missions/index.js` with **one stub folder per adventure**, the `Mission` base class
(`src/missions/mission.js`), the mission manager and `src/city/places.js` — see `foundation.md` §0. Unfinished
adventures show as "coming soon" and point the player to where they will start. To build one, replace only its
folder's `index.js` with a default-exported Mission subclass (`import { Mission } from '../mission.js'`).

Phase 2 workers never edit shared modules, `src/missions/index.js` included. If something is missing they build a local helper and leave a
`// REQUEST(WP-x): …` comment; WP-Z lifts those into the shared modules.

### Prompt template for a worker

```
You are implementing <WORK PACKAGE> for Brick City Adventures (repo root: this folder).
Read adventures/README.md, adventures/foundation.md (sections 1–4 and your work package),
adventures/city-map.md, adventures/models.md, and <YOUR DOC> in full before writing code.
Look at the reference photos in adventures/reference/ that your doc names.
Only create or edit the files your doc and the ownership table give you. Do not edit any other file.
Adventures: replace only src/missions/<folder>/index.js (default-export your Mission subclass, importing Mission
from '../mission.js', never '../core.js') and add files inside your folder; never edit src/missions/index.js.
Match the existing code style in src/ (small classes, three.js primitives, comments that explain why).
Rebuild with `npm run build`, and make `node tools/checks/run.cjs <your checks>` pass, plus the existing checks.
Finish with a short report: what works, what you could not do, and any REQUEST notes you left.
```

### Ground rules (all workers)

- Kid first: big prompts, voice lines, gentle fails, instant retries, Helper mode after two fails.
- No LEGO® names or logos in the game — "Brick City" everywhere, our own sign texts.
- Keep Spidey's driving feel; the physics adds weight, grip and bounce on top.
- Everything a mission spawns is removed by `cleanup()`.
- Seeded randomness (`?seed=n`) so checks are repeatable.
- Performance: the Low preset must stay smooth; instance repeated things, pool particles, no new shadow casters for
  small props.
