# Mission 9 — City Sights Tour (the double-decker bus)

Two adventures on the menu, one mission class: **City Tour North** (`m9`, card **9N**) and **City Tour South**
(`m9s`, card **9S**, a subclass that only sets `static loop = 'south'`). Each is a loop of three stops from Tower
Square and back.

| | |
| --- | --- |
| id / folder | `m9` (North) and `m9s` (South) · `src/missions/m9-tour/` · check `tools/checks/m9.js` |
| Hero | **Driver {name}** — costume: bus driver (cream shirt, red waistcoat, red cap with a yellow band); **Gigi the tour guide** rides on the top deck |
| Vehicle | `tourBus` model (new, see below), a heavy and long PlayerCar-based vehicle like the prisoner van (`src/missions/m4-transport/van.js`) |
| Starts at | `tourSquare` beacon (Tower Square, the kerb of street 12 in front of the Big Tower) |
| Requires | `m1` (both loops) |
| Length | about 6 minutes each (3 stops and home, about 3.0 km, a checkpoint at every stop) |
| Uses | PlayerCar, the traffic rules of Taxi Dash (`m2-taxi/rules.js`), tourist figures like the taxi passengers (`m2-taxi/passengers.js`), lane routes and chevrons (`m4-transport/gps.js`), `game.quiz` for counting and clock questions, the city's landmarks as sights |

## Story

> **Gigi (tour guide, on the top deck, pitch 1.25):** "Welcome aboard the Brick City Sights Tour! I'm Gigi, and
> {name} is our driver. Driver, please stop at every tour stop so our visitors can hop on and hop off!"

North goes to the giant duck, Prison Island and the Red Bridge; South to the Blue Bridge, the Ferris wheel and the
Rocket Diner.

The tour is **hop-on hop-off**: at each stop some tourists climb off to visit a sight and new ones climb on. The kid's
job is to drive smoothly, stop in the bays, open and close the doors, keep to the timetable, and slow down at the
sights and press F to snap a photo for the tour's album.

## The tour bus

| | |
| --- | --- |
| Look | Bright red `#d63a26` open-top double-decker with a cream-yellow `#f2c12e` band, **BRICK CITY TOURS** in yellow along both sides, a destination sign "CITY TOUR 🗺️" over the windscreen, a yellow railing with studs round the open top deck, 12 blue seats on top (6 rows of 2) and 8 below behind windows, the staircase showing at the back, two folding doors on the right (front and middle), big mirrors on stalks, black wheels on two axles. No logos. |
| Size | 2.6 × 10.5 × 4.3 m (top of the railing); front axle 1.8 m behind the nose, rear axle 6.5 m behind the front axle |
| `parts` | `doorFront`, `doorMid` (fold open), `body` (kneels 0.15 m at stops), `seatsTop[12]`, `seatsLow[8]` (where tourist figures sit), `sign` |
| Driving | top speed 19 m/s on Easy, 17 m/s (60 km/h) on Normal, no turbo, softer pedals and slower steering. The car physics' power drift is off (`PlayerCar.drift = 0`: a bus never slides). 4 extra collision spheres along its length so the nose and tail don't poke into walls or traffic. |
| Turning | it needs room. Orange chevrons flow along the right-hand lane to the next stop, so a kid can follow the line; the route also shows on the minimap. |
| Camera | further back and higher (17 m, at least 5.5 m up). **V** switches to the top-deck view for sightseeing and back. |
| Doors | **F** when stopped in a bay: the bus kneels and the doors fold open with a hiss. With the doors open the bus will not move (a beep and "Close the doors first!"). **F** again closes them. |

## The route and the stops

Two loops, each starting and ending at Tower Square, every stop on the kerb of the lane the bus is in. Crossings are
`[avenue, street]` as in `city-map.md`; they are in `LOOPS` in `stops.js` (`ROUTES.m9Tour` in `places.js` is the old
single loop). Lengths are along the lane line, times at the planned 11 m/s with 8 s per stop.

| Loop | Stops | Crossings, leg by leg | Legs | Length | Timetable |
| --- | --- | --- | --- | --- | --- |
| North (`m9`) | 1, 2, 3, 4 | `[5,12] [5,10]` · `[3,10] [3,5] [8,5] [8,1]` · `[9,1]` · home `[9,11] [4,11] [4,12]` | 257, 1337, 414, 989 m | 3.0 km | 10:05, 10:30, 10:35, back 10:50 |
| South (`m9s`) | 1, 5, 6, 7 | `[9,12]` · `[9,21]` · `[4,21] [4,13] [7,13]` · home `[7,11] [4,11] [4,12]` | 680, 768, 1115, 439 m | 3.0 km | 10:15, 10:25, 10:45, back 10:50 |

Both plan 50 tour minutes, 5 minutes of driving and stops. The longest stretch with no sight in reach is 272 m on
North (avenue 8 up to the island) and 584 m on South (avenue 4 from the pier to street 13).

| # | Stop (`places.js` id) | Bay: kerb x, z, facing | The sight | Who gets off here |
| --- | --- | --- | --- | --- |
| 1 | Tower Square (`tourSquare`) | street 12, (0, 133.9), east | the Big Tower | everyone, at the end |
| 2 | Park Gate (`tourPark`) | street 10, (8, −49.9), west (room to straighten after the turn) | the park, Frank's Hot Dog Hut, the giant duck | 🌭 |
| 3 | Prison Island Lookout (`tourIsland`) | street 1, (350, −790.1), east | Prison Island across the causeway, its shark and boats | 🏝️ |
| 4 | Red Bridge (`tourRedBridge`) | avenue 9, (370.1, −400), south | the north suspension bridge | 🌉 |
| 5 | Blue Bridge (`tourBlueBridge`) | avenue 9, (370.1, 440), south | the south suspension bridge | ⛵ |
| 6 | Pier & Ferris Wheel (`tourPier`) | street 21, (40, 874.1), west | the pier, the Ferris wheel, the Scoops van | 🎡 |
| 7 | Rocket Diner (`tourDiner`) | avenue 7, (217.9, 84), north | the diner with the rocket on the roof | 🚀 |

The bus's middle stands 7.9 m from the road's centre line in a bay. Each stop of the loop being played gets (built by
this mission, in its folder):
- a yellow painted **bay** on the road (14 × 3.4 m, "BUS" in the middle);
- a **TOUR STOP** pole at the front of the bay, with the sight's icon;
- a **shelter** with a queue spot for waiting tourists;
- a zebra crossing at the Pier stop, where tourists cross to the pier.

**Sights on the way** (`SIGHTS` in `stops.js`), each with a trigger radius for photos and a fun fact from Gigi. Each
loop has the ones its roads pass:
- North (9): the car wash, the start building, the giant duck in the pond, Pip's house, Prison Island, the red bridge,
  the City Depot, the Rocket Diner and, on the last leg home, the Big Tower;
- South (10): the hospital, the Rocket Diner, the blue bridge, Rusty's old garage, the Ferris wheel, the Scoops van,
  the toy shop, the car wash, the start building and, on the last leg home, the Big Tower.

## Stages

| # | Stage | Objective text | Done when | Checkpoint |
| --- | --- | --- | --- | --- |
| 1 | `meet` | Walk to Gigi at the tour stop | F next to Gigi at Tower Square; she climbs onto the top deck | `start` |
| 2 | `getIn` | Get in the driver's seat (C), then press F to open the doors | the doors are open at stop 1 | |
| 3 | `serve` | — / Tourists are hopping on… / All aboard! Press F to close the doors | tourists for this stop climb off, waiting ones climb on (6 at stop 1), the departure time has come, F closes the doors. At stop 1 this starts the tour clock at 10:00. | `stop1` … `stop4` as the bus leaves the loop's 1st … 4th stop |
| 4 | `maths` | — | after leaving the loop's 2nd and 4th stops: the quiz card (see below) | |
| 5 | `drive` | Drive to {stop} · by {time} | the bus is stopped in the next bay and F pressed (see *Stopping*) | |
| 6 | `results` | 🎉 Tour complete! | back in bay 1, everyone climbs off: tour report card, stars, coins; F finishes | |
| – | `failed` | — | the fail card; F retries from the last checkpoint | |

### Stopping

- The bay counts when the bus is inside it (bay fit in *Tuning*), stopped (< 0.3 m/s) and lined up with the kerb.
  The prompt says *"Press F to open the doors"*.
- **Perfect stop**: the front bumper within 1.5 m of the tour-stop pole → "PERFECT STOP!" and a happiness bonus.
- Driving past a stop where someone wanted to get off (more than 40 m past the bay) → *"That was our stop!"*. Those
  tourists get off at the next stop instead, a bit grumpy.

## Tourists: hop on, hop off

- Brick figures from a pool of 8 looks: the taxi tourist (leafy shirt, sunglasses, suitcase), a family with a kid on
  shoulders, grandparents, a photographer with a huge camera, a backpacker, a school pair with a flag, a lady with a
  sun hat. Each has a **ticket** showing the icon of the stop they want on this loop (🌭 🏝️ 🌉 or ⛵ 🎡 🚀).
- **Getting on:** waiting tourists walk to the front door one by one, show their ticket (a bubble with the icon
  appears over them), pay **2 coins** (a coin pops over the bus) and take a seat. The top deck fills first. Seated
  figures are visible: heads and waving arms on the top deck, faces behind the lower windows.
- **Getting off:** tourists whose ticket matches the stop climb off through the middle door, walk to the shelter,
  then wander towards the sight and fade out after a while.
- Counts per stop (seeded): 6 board at stop 1; then 1–4 off and 2–4 on at each stop, never more than 20 aboard;
  everyone gets off at the end.
- **Board panel** (HUD, top left): `🧍 6/20 aboard · 🌭 2 · 🏝️ 3 · 🌉 1`, so the kid sees who is going where.

### A maths moment at the stops (game.quiz)

After leaving two stops of each loop (North: Park Gate and Red Bridge; South: Blue Bridge and Rocket Diner), Gigi asks
a counting question on the quiz card. It is built from the real numbers at that stop and fitted to what the player has learnt:
- taking away: *"There were 9 tourists on the bus. 3 got off. How many were left?"* (`sub10`/`sub18`/`sub20` by size),
  or adding when nobody got off: *"6 tourists were on the bus and 2 got on. How many now?"*;
- times, at the Blue Bridge once `mul2510` is learnt: *"4 tourists got on and each paid 2 coins. How many coins?"*;
- telling the time, at the Rocket Diner once the player has reached `oclock`: *"When are we back?"* with the return
  time on the clock face, if the player can read that time yet (o'clock, half past, quarter or five-minute skill);
  otherwise *"When did we start?"* with 10 o'clock. South is back at 10:50 ("10 to 11"), a five-minute time, so
  only children on the five-minute skill (about age 9) get *"When are we back?"*.

Build each question with the helpers in `src/quiz/questions.js` (`plus`, `minus`, `times`, `timeWords`) and set its
`skill` to the matching skill id, so it counts towards that skill's mastery. A right answer adds happiness; a wrong one
never costs anything.

## Sightseeing

- Photos are taken with **F**. Within a sight's radius, with tourists aboard, at the photo speed or slower (35 km/h
  Easy, 30 km/h Normal), the prompt says *"📸 Press F for a photo of the Giant Duck!"*. The first time on a tour Gigi
  says it too: *"Look, the giant duck! Press F to take a photo!"*.
- F then snaps it: a white camera flash over the screen, a shutter click, the top-deck tourists' camera flashes
  (`fx.sparkle`), *"📸 Say cheese!"* over the bus, and Gigi tells the fun fact. +5 happiness, once per sight. The
  photo goes into the album.
- F is the doors when the bus is stopped inside the bay: then no photo, even with a sight in reach, and the prompt
  is the door prompt. While the doors are open F only closes them. Anywhere else F near a sight is the camera and
  never opens the doors.
- F with no sight in reach, or too fast, snaps nothing.
- Leaving a sight while too fast: *"Too fast for photos!"*, and the sight is missed. Leaving it slowly without F
  misses nothing: the sight can still be snapped if the bus comes back.
- Near a sight the dashboard shows 📷 and its name, turning into *"slow down to 30!"* (35 on Easy) when too fast.
- **The photo album** on the tour report: a little photo (icon and name) for each sight snapped, in the order taken,
  an empty frame for each of the loop's other sights, and *"📸 Photo album: 6 of 9 sights"*. The album is kept in
  the checkpoints.

## Timetable and telling the time

- A tour clock on the HUD (a small clock face plus words, e.g. "quarter past 10"). It starts at **10:00** and runs
  **1 tour minute every 6 seconds**.
- The **timetable card** (Tab, or shown at each stop) lists each stop with a clock face and the time in words. Each
  departure time is worked out from the road distance at 11 m/s plus 8 s at each stop, rounded up to 5 minutes.
- Arriving on time (up to 6 tour minutes early, or a few minutes late) gives a bonus. Late costs a little happiness
  per late minute (at most −10). Early means waiting: the doors stay open and Gigi says *"We are early! We leave at
  half past 10. Watch the clock!"* while the minute hand moves. This is practice reading the clock without any
  pressure.

## Happiness (the tour rating)

A meter from 0 to 100, starting at 70, shown as a row of smiley faces.

| Event | Change |
| --- | --- |
| A sight photographed (F, at the photo speed or slower) | +5 |
| Perfect stop / on time | +3 / +5 |
| A maths moment right | +3 |
| Crash or bump into anything | −8 |
| Taking a corner too fast (sideways push over 6 m/s²): top-deck hats fly off | −4 |
| Hard braking (over 12 m/s²): *"My ice cream!"* | −3 |
| Red light, driving on the pavement | −10, −2 |
| Driving past a stop where someone wanted off | −10 |

## Win

The bus is back at Tower Square with everyone dropped at their stops. The doors open, everyone climbs off and waves,
Gigi says *"Thank you for touring Brick City!"*, and confetti flies from the top deck. The tour report shows the
perfect stops, the stops on time, the photo album, the stars and the coins.

## Fail and retry

| Fail | Easy | Normal | Restart |
| --- | --- | --- | --- |
| Happiness reaches 0: *"The tourists want to walk!"* | never (happiness stops at 20) | yes | the last stop's checkpoint (bus in that bay, doors closed, the same tourists aboard, clock at the departure time) |
| The bus left behind (the hero walks more than 120 m away) | yes | yes | the last checkpoint |

## Score

| Stars | When |
| --- | --- |
| ⭐⭐⭐ | happiness ≥ 85 at the end |
| ⭐⭐ | happiness ≥ 60 |
| ⭐ | finished |

Coins: 2 per tourist boarding (about 40 over the tour) plus a tip of happiness ÷ 10. Sticker: **Tour Guide Star** 🗺️.

## Tuning

| Knob | Easy | Normal |
| --- | --- | --- |
| Bus top speed | 19 m/s | 17 m/s |
| Bay fit | inside 16 × 5 m, ±20° | inside 14 × 4 m, ±15° |
| Photo speed | 35 km/h | 30 km/h |
| On-time window | ±4 tour minutes | ±2 |
| Happiness floor | 20 | 0 |

Easy is the default; add `?m9=normal` to the URL for Normal.

## Voice lines

- Gigi: "Next stop: the Park Gate, for hot dogs and the giant duck!" · "Slow down, everyone wants a photo!" ·
  "On your left, the Big Tower: as tall as 150 giraffes standing on each other!" · "That's Prison Island. Don't worry,
  the shark is friendly… mostly!" · "Hold on to your hats!" · "Perfect stop, driver!" · "All aboard! Close the doors!"
- Tourists: "Is this the bridge stop?" · "Oooh, a giant duck!" · "Say cheese!" · "That was our stop!" · "Thank you, driver!"

## Build list

- `src/missions/m9-tour/index.js`: stages, serving stops, happiness, sights and photos, timetable, maths moments, checkpoints, results, the camera.
- `src/missions/m9-tour/bus.js`: TourBus (PlayerCar subclass: speeds, end spheres, kneeling, doors, door interlock, seats).
- `src/car.js`: a `drift` knob on PlayerCar (1 = the car's power drift, 0 = none).
- `src/vehicles/models/tour-bus.js`: the model (owned by this mission; other adventures may reuse it).
- `src/missions/m9-tour/stops.js`: the stops, legs of the route, sights and fun facts; bays, poles, shelters, the zebra crossing, queue spots.
- `src/missions/m9-tour/tourists.js`: the pool of looks, ticket bubbles, walking, seating; Gigi with her microphone.
- `src/missions/m9-tour/hud.js`: the board panel, happiness smileys, the tour clock, the timetable card, the route on the minimap.
- `src/city/places.js`: the 7 tour stops and `ROUTES.m9Tour`.
- `src/missions/index.js`: two registry entries, `m9` (n: '9N', 🚌, "City Tour North") and `m9s` (n: '9S', 🚌,
  "City Tour South", the class `CityTourSouth`), both hero "Driver {name}", start `tourSquare`, requires `['m1']`.
  North keeps the id `m9`, so saves from the single tour keep their stars there.
- `tools/checks/m9.js`, added to `run.cjs`'s default list.

## Acceptance checks

1. Mission 9 is listed and starts at Tower Square after Mission 1; Gigi is on the top deck.
2. Doors open only when stopped in a bay; with them open, W does not move the bus; F closes them.
3. Stop 1: six tourists board with tickets and coins; the board panel counts them; the top deck fills first.
4. Scripted drive round each loop (teleport per leg): at each stop exactly the ticketed tourists get off and 2–4 get
   on; never more than 20 aboard; on time at every stop at the planned speed; maths only after the loop's own stops.
5. At 25 km/h by a sight the prompt asks for F and nothing is snapped by itself; F snaps it (flash, album, +5). F
   far from a sight or at 50 km/h snaps nothing, and at 50 km/h the sight is missed. F in a bay opens the doors and
   never snaps; F stopped just short of a bay snaps and never opens the doors. The report's album counts the loop's
   sights.
6. A fast corner sends hats flying (−4); a red light costs 10; a perfect stop and an on-time arrival add happiness.
7. Driving 50 m past the Prison Island Lookout with 🏝️ tourists aboard: "That was our stop!", and they get off at the
   Red Bridge.
8. The timetable times are multiples of 5 minutes and in order; arriving early waits until the departure time.
9. The maths moment uses the real counts (quiz auto mode in tests answers it).
10. Happiness 0 on Normal fails and the retry restores the last stop exactly; Easy never fails.
11. Back at Tower Square: everyone off, results, coins, sticker; quitting removes the bus, tourists, stops and HUD.
12. Both loops are on the menu after Mission 1, each with its own stops and checkpoints; an old save at `stop5` starts
    North from the beginning.
