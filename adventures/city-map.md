# City map: places, stops and routes

All adventures share one island. **WP-C** turns this page into `src/city/places.js` (computing positions from the
grid helpers in `world.js`, never typing raw numbers twice) and builds the landmark buildings. Coordinates below are
what those helpers give, so workers can sanity-check.

## Grid cheat sheet

| Helper | Value | k / i / j = 0, 1, 2 … |
| --- | --- | --- |
| `ax(k)` avenue centre x (north–south roads) | `−378 + 84k` | −378, −294, −210, −126, −42, 42, 126, 210, 294, 378 |
| `sz(k)` street centre z (east–west roads) | `−882 + 84k` | −882, −798, −714, −630, −546, −462, −378, −294, −210, −126, −42, 42, 126, 210, 294, 378, 462, 546, 630, 714, 798, 882 |
| `bx(i)` block west edge (block is 64 m wide) | `−368 + 84i` | −368, −284, −200, −116, −32, 52, 136, 220, 304 |
| `bz(j)` block north edge | `−872 + 84j` | −872, −788, −704, −620, −536, −452, −368, −284, −200, −116, −32, 52, 136, 220, 304, 388, 472, 556, 640, 724, 808 |

Lanes (right-hand traffic):

| Road | Lane centre | Kerb parking | Facing (yaw) |
| --- | --- | --- | --- |
| Avenue k, southbound | `ax(k) − 4.6` (west half) | `ax(k) − 8.4` | `0` |
| Avenue k, northbound | `ax(k) + 4.6` (east half) | `ax(k) + 8.4` | `π` |
| Street k, eastbound | `sz(k) + 4.6` (south half) | `sz(k) + 8.4` | `π/2` |
| Street k, westbound | `sz(k) − 4.6` (north half) | `sz(k) − 8.4` | `−π/2` |

Rules of thumb: a block's **north face** is on street `j`, its **south face** on street `j+1`, its **west face** on
avenue `i`, its **east face** on avenue `i+1`. Turning right never crosses traffic.

Roads that do **not** exist (the park covers them): avenues 4 and 5 between streets 5 and 10, streets 6–9 between
avenues 3 and 6. The island ends at |x| = 388, |z| = 892 plus a 6 m promenade; vehicles cannot leave it.

## The island (north at the top)

```
               i:   0      1      2      3      4      5      6      7      8
 street 0   ─────────────────────────────────────────────────────────────────────
   j  0           PRISON   .      .      .      .      .      .      .      .
   j  1             .      .      .      .      .      .      .      .      .
   j  2             .      .      .      .      .      .      .      .      .
   j  3             .      .      .      .      .      .      .      .      .
   j  4             .      .      .      .      .      .      .     PIP'S   .
 street 5   ──────────────────────────────┬────────────────────┬─────────────────
   j  5             .      .      .     park   park   park     .      .      .
 street 6   ─────────────────────────────  │                    │  ─────────────── ══► NORTH BRIDGE
   j  6             .      .      .     park  (pond)  park     .      .      .
   j  7             .      .      .     park  balloon park     .      .      .
   j  8             .    WAREHS   .     park   park   park     .      .    DEPOT
   j  9             .      .      .     park  hotdog  park     .      .      .
 street 10  ──────────────────────────────┴────────────────────┴─────────────────
   j 10             .      .      .    DRIVING START  CARWASH  .      .      .
 street 11  ─────────────────────────────────────────── [taxi] ──────────────────
   j 11             .     FIRE    .      .      .      .      .    DINER    .
   j 12             .      .      .      .    TOWER    .    HOSPTL   .      .
   j 13             .      .      .      .      .    TOYSHOP  .      .      .
   j 14             .      .      .      .      .      .      .      .      .
   j 15             .      .    POLICE   .      .      .      .      .      .
 street 16  ─────────────────────────────────────────────────────────────────────── ══► SOUTH BRIDGE
   j 16             .      .      .      .      .      .      .   BUILDING  .
   j 17             .      .      .      .      .      .      .      .      .
   j 18             .      .      .      .      .      .      .      .      .
   j 19             .      .      .      .      .      .      .      .      .
   j 20             .      .      .      .      .      .      .      .   SAFEHSE
 street 21  ─────────────────────────────── [ice cream] ──────────────────────────
                                          ║ PIER + Ferris wheel ║
```

## Places

`src/city/places.js` already has every id below with `name`, `icon`, `block` and `pos` — the point the screen
pointer leads to: the `stop` for drive-up places, the gate or counter for the rest (the helipad points at the
police-station gate, the tower at its north pavement, the pier at its entrance). WP-C keeps those and adds the
other columns.

`stop` is where a vehicle parks (kerb lane, facing with traffic). `door` is the on-foot spot. "Builder" says who
makes the geometry: **C** = WP-C landmark, or the mission/side quest that owns small props.

| id | Name | Block / spot | stop (x, z, yaw) | door / on-foot | What it is | Builder |
| --- | --- | --- | --- | --- | --- | --- |
| `start` | Start building | (4,10) | hero car (−4, 33.6, −π/2) | spawn (0, 27) | exists today | — |
| `drivingSchool` | Brick City Driving School | (3,10) x −116..−52, z −32..32 | gate (−84, 32) onto street 11 | office door (−100, −10) | small office (NW corner) with a big red **L** sign, the rest a fenced practice yard (asphalt, painted bays, its own mini traffic light, cone storage). Gate 10 m wide in the south fence. Learner car parked in the yard at (−70, −18, yaw 0). | C |
| `carWash` | Bubbles Car Wash | (5,10) x 52..116, z −32..32 | queue (84, −26, 0) | shop (104, 0) | drive-through tunnel x 78..90, z −12..14, entry from street 10 (north), exit to street 11 (south). Pay booth (92, −24), mini traffic light at the entry (90, −15), vacuum bays and a little shop on the east side, mascot sign on the roof. | C (animated parts exposed) |
| `taxiRank` | Taxi rank | kerb of (5,11) on street 11 | (84, 50.4, π/2) | sign (84, 55) | yellow "TAXI" post + bench | M2 |
| `hospital` | Brick City Hospital | (6,12) x 136..200, z 136..200 | ambulance bay (134.4, 168, π) | ER door (138, 168) | white/teal, big **H** and star-of-life sign, canopy over the ambulance bay, rooftop helipad (decoration) | C |
| `policeStation` | Police Station | (2,15) x −200..−136, z 388..452 | outside (−134.4, 420, 0) | cell door (−168, 410) | building in the NW part (tower with antenna + satellite dish, glass front, jail cell with bars on the east wall), yard on the east half behind a **barrier gate** at (−136, 420) with a guard booth, ground-level **helipad** (−182, 438). Van spawn (−152, 430, π/2), police car spawn (−152, 404, π/2). | C |
| `prison` | Brick Rock Prison | (0,0) x −368..−304, z −872..−808 | gate (−336, −806.4, −π/2) | yard (−336, −830) | 6 m grey walls with orange tops, 4 watchtowers with searchlights, cell block in the north, gate 10 m wide in the south wall (slides open). | C |
| `prisonApproach` | Prison road | N(1,3) (−294, −630) | — | — | M5 "too late" line | — |
| `safehouse` | Rusty's Secret Garage | (8,20) x 304..368, z 808..872 | (336, 806.4, π/2) | inside (336, 824) | shabby garage with a roll-up door in the north face (opens only when no police is chasing) | C |
| `diner` | Rocket Diner | (7,11) x 220..284, z 52..116 | (218.4, 84, π) | door (222, 84) | 50s diner with a rocket on the roof; 2nd-floor windows used as fire slots in M8 | C |
| `fireStation` | Fire Station 1 | (1,11) x −284..−220, z 52..116 | (−201.6, 84, π) | door (−222, 108) | red brick, two big doors on the east face (z 72 and 96) that roll up, training tower, hydrant at (−218, 60). Truck spawn inside (−236, 72, π/2). | C |
| `warehouse` | Brick Box Warehouse | (1,8) x −284..−220, z −200..−136 | dock (−201.6, −168, π) | roller door (−222, −168) | yellow-and-blue warehouse with loading dock and a roller door; fire slots for M8 call 4 | C |
| `depot` | City Depot | (8,8) x 304..368, z −200..−136 | gate (302.4, −168, π) | Gus's window (360, −150) | recycling yard with a gate, a dump pit (344, −168), sorting bins, Gus's little office | C |
| `pipsHouse` | Pip's House | (7,4) x 220..284, z −536..−472 | (218.4, −504, π) | garden (226, −504) | colourful house with a front garden (party in SQ balloons, delivery in M7) | C |
| `toyShop` | Tiny Bricks Toy Shop | north face of (5,13) | (84, 218.4, π/2) | door (84, 222) | shop front with a roller shutter | M7 |
| `buildingSite` | Building site | north face of (7,16) | (252, 470.4, π/2) | gate (252, 476) | fence, sand pile, little excavator. M13 digs here: the digger at (248, 487.5), its sand pile at (247.2, 492.1), the dump truck at (251.8, 483.6) facing the gate, the hero at (246.6, 483.6) | M7, M13 |
| `hotDog` | Frank's Hot Dog Hut | park south pavement (20, −60) | — | counter (20, −57) | hut with a giant hot-dog on the roof | SQ hot dog |
| `iceCream` | Scoops ice-cream van | kerb of street 21 (−30, 890.4, π/2) | — | hatch (−30, 893) faces the promenade | parked van, open hatch, jingle | SQ ice cream (van model by D) |
| `balloons` | Bella's Balloons | south shore of the pond (0, −284) | — | cart (0, −284) | cart with a huge bunch of balloons | SQ balloons |
| `helipad` | Police helipad | in the police yard (−182, 438) | — | pad | painted H, helicopter parked | C (pad), SQ heli (helicopter) |
| `hospitalHelipad` | Hospital roof helipad | the hospital's taller wing, pad (179, 168), y 27.9 | — | roof door (169.5, 171) | the round H pad on the roof; the air ambulance parks here in M11 (Nurse Noor waits by the roof door) | C (pad), M11 (helicopter) |
| `northBridge` | North bridge gate | street 6 east end (384, −378) | — | — | escape point in M6 | M6 props |
| `southBridge` | South bridge gate | street 16 east end (384, 462) | — | — | escape point in M6 | M6 props |
| `tower` | The Big Tower | (4,12) centre (0, 168) | — | — | exists today | — |
| `pond` | Duck Pond | (0, −322) r 30 | — | — | exists today (big duck) | — |
| `pier` | Pier & Ferris wheel | entrance (0, 896) | — | — | exists today (on foot only; cars stay on the island) | — |
| `skatePark` | Skate spot | park west lawn (−80, −180) | — | — | ramps and rails (M3 call 1) | M3 |

### Build It! plots (M13)

Three plots on the west half of the park's big lawn (the treeless circle round (0, −142), y 0.24); build *i* stands
on plot *i* mod 3 and stays there (`save.builds`). Around each plot (x, z):

| Plot | Where | Builds |
| --- | --- | --- |
| 1 | (−24, −120) | 🛝 playground |
| 2 | (−24, −142) | 🗿 statue |
| 3 | (−24, −164) | 🌉 little bridge |
| the truck's ring | (x + 9, z + 10), r 5 | where the dump truck tips |
| the mobile crane | (x − 8, z − 4) | the hook reaches x − 4 … x + 4, z − 15 … z + 4.6 |
| three pallets | (x + 1.5, z − 7 / − 10.2 / − 13.4) | red, blue, yellow (shuffled) |
| the crane camera | (x + 12.5, 9.5, z − 2.6), looking west | |

### Helicopter spots (M10, M11)

| Spot | Where | Level (y) | Used by |
| --- | --- | --- | --- |
| Police helipad | (−182, 438) | 0.27 | M10 start and finish (land within 8 m) |
| Hospital roof pad | (179, 168), roof door (169.5, 171) | 27.9 | M11 start and every handover (land within 6 m) |
| Prison Island roof helipad | (490, −815.4) on the prison roof (island centre (486, −798)) | 15.5 | M11 call 4 (ring 5 m) |
| Red Bridge deck | x 500, z −378 (street 6), ±8.5 m wide, cables at ±9 | 14 | M11 call 3 (ring 6 m) |
| Park lawn | (60, −150), climbing frame at (52, −138) | 0.24 | M11 call 1 (ring 9 m) |
| Sailing boat | (−120, 990), past the pier | water −2 | M11 call 2 (winch) |
| M10 search areas | Rusty: the causeway blocks x 294–444, z −798…−714 · Burt: the sea at (600, −560) r 70 · Flo: the duck-pond loop x ±70, z −400…−210 · Max: avenues 3–6 × streets 12–15 · Sid: the nearest big roof (16–60 m up) to (−220, 250) | — | M10 |

### The Brick Trail spots (M12)

| Spot | Where | Used by |
| --- | --- | --- |
| Torn-off van door | (134.2, −186) on avenue 6's east kerb, across from the park; police car stop (134.4, −166) | M12 place 1 |
| Clues (one of three spots each, seeded) | tyre mark on the northbound lane (130.6, −176) / (129.4, −172) / (131.4, −180) · red tie on the east pavement (138, −194) / (138, −160) / (138.5, −150) · brick bag on the park's pavement (114, −186) / (114, −198) / (113.6, −170) | M12 |
| Witnesses | Frank at the hot dog hut's counter (20, −58.4) · Milo on the car wash's north pavement (64, −29.5) · police car stop (48, −50.4) on street 10 · the cook outside the Rocket Diner (223.5, 76), police car stop (201.6, 82) on avenue 7 | M12 places 2–3 |
| Brick trail | street 20's south pavement, z ≈ 809.6, x 228 → 330 (5–8 of x 228, 240, 252, 264, 276, 310, 320, 330), police car stop (236, 806.4) | M12 place 4 |
| Old Garage raid | the hero at the door (336, 809.6); Rusty (332, 825) and Raven (335.5, 825.5) inside, the motorbike at (342, 828), the brick pile (320–327, 839–846) | M12 |
| Brick Rock cells | two barred cells against the cell block, west of its door: x −356…−344, z −846.8…−842.6; the hero and the Chief in the yard (−341, −835.8) | M12 ending |

### On the water (M14)

The sea is at `WATER_Y` (−2). The police boat stops wherever the ground is above it: the island with its promenade
(|x| ≤ 394, |z| ≤ 898), Prison Island (x 452..510, z −832..−764), the causeway (x 388..458, z −805..−791) and the
swimming pier, and at walls in the water (the jetty, bridge piers).

| Spot | Where | Level (y) | Used by |
| --- | --- | --- | --- |
| Prison Island jetty | the red jetty on the island's west face, x 446..452, z −830..−808; the police boat moors at (442, −811.5) facing west, the hero steps on and off at (448, −811.5) | 0.5 | M14 start and finish (hop out within 9 m) |
| Guard Gus | on the jetty at (449.5, −823); walks Burt to (466, −814) on the island | 0.5 | M14 finish |
| Buoy course | five red-and-green buoy pairs 12 m apart: (422, −812), (414, −850), (414, −890), (394, −926), (354, −940) | water | M14 step 1 |
| Swimming pier | **new**, off the north promenade: deck x 306..312, z −920..−898, ladder and lifeguard flag at its sea end; Lifeguard Lou at (307.4, −917.6); the swimmer is dropped at (309, −925) | 0.5 | M14 step 2 |
| Bella's mooring | **new**, a yellow mooring buoy at (326, −915); her sailing boat ties up at (329.5, −915) | water | M14 step 3 |
| Burt's circuit | a circle round (482, −882), r 36, off Prison Island's north shore; Finn the shark swims round inside it at r 13 while M14 runs (otherwise his own circle round (428, −832), r 9) | water | M14 step 4 |
| The way home | from the bay the pointer goes round the island's north-west corner at (436, −846), then into the jetty | water | M14 finish |

`STOPS`: the named places above plus generated **house stops** — the middle of every block face that lies on a
drivable road and is not a landmark block (`{ id: 'h-5-13-n', name: 'Green door', x, z, yaw }`), each with a random
door colour for flavour. `randomStop()` picks from these by road distance.

`hydrants`: every hydrant `street.js` places (it already places > 100) plus one in front of each landmark.

## Routes (in `ROUTES`)

Lists of intersections `[avenue, street]`; WP-E's `roads.polyline` turns them into lane-centred paths.

| id | Route | Used by |
| --- | --- | --- |
| `m1Lesson` | yard gate → `[3,11] [3,10] [4,10] [5,10] [5,11] [4,11]` → yard gate (all right turns, 6 traffic lights, ~500 m) | M1 |
| `m4Transport` | station gate → `[3,15] [3,12] [6,12] [6,5] [1,5] [1,1]` → prison gate (~1.9 km) | M4 (GPS), M5 (AI van) |
| `m5PatrolA` | `[4,13] [7,13] [7,17] [4,17]` loop | M5 police |
| `m5PatrolB` | `[2,17] [5,17] [5,20] [2,20]` loop | M5 police |
| `m5PatrolC` | `[6,14] [9,14] [9,19] [6,19]` loop | M5 police |
| `m5PatrolD` | `[3,11] [6,11] [6,14] [3,14]` loop | M5 police (Normal) |
| `m5PatrolE` | `[7,18] [9,18] [9,21] [7,21]` loop | M5 police (Normal) |
| `m6Patrol` | station → `[3,12]` → `[6,10]` → `[4,5]` | M6 patrol checkpoints |
| `m6Rusty` | prison gate → `[1,1] [8,1] [8,6] [9,6]` → north bridge | M6 |
| `m6Burt` | prison gate → `[1,1] [3,1] [3,4] [9,4] [9,6]` → north bridge | M6 |
| `m6Raven` | prison gate → `[1,1] [1,16] [9,16]` → south bridge | M6 |
| `m6Max` | prison gate → `[1,1] [1,10] [9,10] [9,16]` → south bridge | M6 (Normal) |
| `LOOPS.north` (in `m9-tour/stops.js`) | Tower Square → `[5,12] [5,10] [3,10] [3,5] [8,5] [8,1] [9,1] [9,11] [4,11] [4,12]` → Tower Square (~3.0 km, 3 stops) | M9 North |
| `LOOPS.south` (in `m9-tour/stops.js`) | Tower Square → `[9,12] [9,21] [4,21] [4,13] [7,13] [7,11] [4,11] [4,12]` → Tower Square (~3.0 km, 3 stops) | M9 South |
| `m7Deliveries` | warehouse → toy shop → building site → car wash → Pip's house → fire station → warehouse | M7 |
