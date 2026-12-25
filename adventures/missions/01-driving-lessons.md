# Mission 1 — Driving Lessons

> **Status: built and playable.** What shipped, where it differs from the plan below:
>
> - **Code:** `src/missions/m1-driving/` — `index.js` (stages), `course.js` (yard props, stop line, turn-arrow sign,
>   30-zone signs, learner livery), `rules.js` (red lights, pavement, crashes, 30 zone; the seed of WP-E's
>   `TrafficRules`), `hud.js` (objective, Ivy's bubble, light widget, speedo, warnings, fail and licence cards;
>   seed of WP-A's HUD), `ivy.js` (hand-built instructor). Landmark: `src/city/landmarks/driving-school.js`
>   (`reserveBlock(3, 10)`, office, fenced yard, gate at x −70…−58 on the south fence, its own traffic light, all
>   coordinates in `SCHOOL`). Check: `tools/checks/m1.js` + `tools/checks/lib/autopilot.js` (a robot driver).
> - **Physics** for all driving landed in `src/car.js`: momentum with tyre grip, handbrake slide on **Space** (or X), steering
>   inertia, nose-dip / lean / bounce on springs, kerb bumps, wall bounce, and `car.events` (`bonk`, `hit`, `kerb`,
>   `land`, `skid`, `hop`). Speeds are unchanged. Also `car.allowTurbo`, `allowHop`, `frozen`, `seatX`, `place()`,
>   and paint vs mud (`setColors` / `setDirt`).
> - **Learner car** = the hero's own car in a white-and-red learner livery with L plates and a LEARNER roof sign
>   (no separate model yet). Turbo and hop are off during the lesson. Ivy rides in the passenger seat.
> - **Yard:** car starts at (−64, −23) facing south down the east lane; green box at z −11, blue box at z −21,
>   **3 cone gates** (pairs of cones, 5 m gaps, swinging ±3 m) at z −2, 6, 14, yard light stop line at z 22.5.
> - **Held lights:** lights 2 and 4 turn yellow when the car is `max(25, speed × 2.2 + 8)` m away and stay red until
>   the learner has stopped; after 3 s waiting they turn green.
> - **H** stops the lesson; **F** on the fail card retries from 60 m before the light the car was heading for.
> - Winning keeps the hero in the car where it parked; quitting sends the car back to its parking spot.

| | |
| --- | --- |
| id / folder | `m1` · `src/missions/m1-driving/` · check `tools/checks/m1.js` |
| Hero | **Learner {name}** — costume `learner` (the player's own colours + L cap) |
| Vehicle | `learner` model, `learner` profile (Spidey's speeds, physics from WP-B, **no turbo, no hop**) |
| Starts at | `drivingSchool` beacon (the yard gate, 90 m from the start spawn) |
| Requires | nothing (first mission) · unlocks `m2`, `m3`, `m4`, `m7`, `m8` |
| Length | 5–7 minutes |
| Uses | garage, rules (red lights, pavement, crashes, speed zone), roads.polyline, ui (speedo, trafficLight, markers, say), items.cone, npc (instructor) |

## Story

> **Instructor Ivy:** "Hello, {name}! Welcome to Brick City Driving School. Every hero needs a driving licence.
> Today you learn to go, stop, steer — and the most important rule of all: **red means STOP!**"

At the end Ivy hands over a shiny **Driving Licence** card with the player's name and photo (their figure), the
first sticker in the Adventure Book.

## Setup

- Instructor Ivy waits at the gate (`drivingSchool` door). The learner car is parked in the yard at (−70, −18, yaw 0).
- Yard props (owned by this mission): 5 slalom cones, a green **STOP box**, a blue **reverse box**, a white stop line and
  the yard's own mini traffic light (part of the landmark from WP-C; this mission drives its lamps).
- Ivy sits in the passenger seat (`board(vehicle, 'front')`) and talks through every step.
- `rules.watch(learner, { redLights: true, pavement: true, crashes: true, speedZones: [SCHOOL_ZONE] })` only from
  stage 5 on (the yard is private ground).
- HUD while driving: speedometer (`ui.speedo(true, limit)`), the traffic-light widget (`ui.trafficLight(rules.ahead())`),
  a **Warnings** counter (`⚠️ 0/3`).

## Stages

| # | Stage | Objective text | Done when | Checkpoint |
| --- | --- | --- | --- | --- |
| 1 | `meet` | Talk to Instructor Ivy | Action pressed next to Ivy | `start` |
| 2 | `getIn` | Get in the learner car | player in the learner car (C) | |
| 3 | `goStop` | Drive to the green box and stop | car inside the 5 × 7 m box at speed < 0.5 m/s for 1 s | |
| 4 | `reverse` | Back up into the blue box (hold **S**) | car inside the blue box, stopped, facing the same way (±30°) | |
| 5 | `slalom` | Steer round the cones | passed 5 gates (a gate = the gap on the marked side of each cone); knocked cones fly off (cone physics: impulse + spin, `BONK!` pop) and give a warning | `slalom` |
| 6 | `yardLight` | Stop at the red light! | the yard light turns red when the car is 25 m away; car stops before the white line; light turns green after 3 s; car crosses the line | |
| 7 | `city` | Follow the arrows round the block | drive `ROUTES.m1Lesson` (6 city traffic lights, all right turns, ~500 m) with GPS chevrons and a primary marker on the next turn | `city1` … `city6` (one per light passed) |
| 8 | `park` | Park in the yard | back through the gate, stop inside the **FINISH** bay | |
| 9 | `licence` | — | licence card animation, results | |

### Stage 6 — the yard light (the lesson)

Ivy: *"See the little traffic light? Red means STOP. Green means GO. Watch it!"*
The mission drives the yard light itself (not the city cycle): green → yellow (1 s) → red as the car approaches.
If the car crosses the line on red: buzzer, Ivy says *"Whoa! That light was red. Let's try that again!"* and the car is
put back 30 m before the line (no mission fail here — this is practice).

### Stage 7 — the city lap

Route (from `city-map.md`): out of the gate turning right onto street 11 (westbound) → right at `N(3,11)` onto avenue 3
(northbound) → right at `N(3,10)` onto street 10 (eastbound, along the park) → straight through `N(4,10)` →
right at `N(5,10)` onto avenue 5 (southbound) → right at `N(5,11)` onto street 11 (westbound, past the start building)
→ straight through `N(4,11)` → right into the yard gate.

- **School zone** on street 10 between avenues 3 and 5 (x −126 … 42): limit **30 km/h** (8.3 m/s). Signs at both
  ends, children playing in the park. Ivy: *"Kids are playing here. Slow down to 30!"*
- **Before each light** (at 60 m) the HUD widget shows the light. If it is red or yellow, Ivy says
  *"Red light ahead — get ready to stop."* At 25 m with a red light the stop line glows.
- **Stopped at a red light** → Ivy praises: *"Perfect stop!"* (+1 ⭐ progress).
- To make sure every learner meets at least two red lights, the mission may hold the city cycle
  (`props.holdPhase`) so the light for the learner's direction turns yellow → red when the car is 40 m away at lights
  2 and 4. Release the hold once the car has stopped for 3 s (then the cycle continues normally).
- Turbo and hop are disabled (`allowTurbo = allowHop = false`). Ivy: *"No turbo in driving school!"* if Shift is pressed.

## Physics the lesson shows off

WP-B's physics are global; this mission just makes them visible with Ivy's tips:

- **Braking distance:** the speedo needle and nose-dip show weight transfer. Tip at stage 3: *"Press S early — cars need room to stop!"*
- **Kerbs:** driving onto the pavement bumps the car (`kerb` event). Tip: *"Bumpy! Stay on the road."*
- **Grip:** turning hard at speed makes the car slide a little (`skid` event). Tip: *"Slow down before you turn!"*

## Rules and warnings

| Event (from `rules.events`) | In the yard (stages 3–6) | In the city (stage 7) |
| --- | --- | --- |
| `redLight` | stage 6: retry from 30 m back | **Mission failed** |
| `pavement` (> 0.5 s) | nothing | warning |
| `crash` (bonk / hit traffic) | knocked cone: warning | warning |
| `speeding` in the school zone (> 30 km/h for > 1 s) | — | warning |

3 warnings in the city → **Mission failed** (*"Too many bumps! Let's practise again."*).
A warning shows a ⚠️ toast and Ivy names the mistake.

## Win

Stage 8 done: the car stopped inside the FINISH bay. → Licence card (name, figure portrait, date), confetti,
`audio.fanfare()`, results.

## Fail and retry

| Fail | Reason text | Hint | Restart at |
| --- | --- | --- | --- |
| Red light in the city | "That light was RED!" | "Watch the light at the top of the screen. Red means stop before the white line." | the last `cityN` checkpoint (car placed 60 m before that light, stopped, light red) |
| 3 warnings | "Too many bumps!" | "Go slower and stay on the grey road." | last `cityN` checkpoint, warnings reset |

Leaving the learner car for more than 10 s in the city: Ivy calls you back; 30 s → mission quits (no fail screen).

## Score

| Stars | When |
| --- | --- |
| ⭐⭐⭐ | no warnings, no red light in the city (a retry does not wipe it) and at least 2 perfect stops |
| ⭐⭐ | ≤ 1 warning |
| ⭐ | finished |

Coins: 10 + 5 per star. Sticker: **Driving Licence**.

## Tuning

| Knob | Easy (default) | Normal |
| --- | --- | --- |
| Go/stop box size | 6 × 8 m | 5 × 7 m |
| Slalom cone spacing | 12 m | 9 m |
| School-zone limit grace | 35 km/h | 31 km/h |
| Red-light "front over the line" tolerance | 1.5 m | 0.5 m |
| Warnings allowed | 3 | 3 |

## Voice lines (Ivy, pitch 1.15)

- "Press W to go. Press S to stop."
- "Great stop, {name}!"
- "Hold S to go backwards. Look behind you!"
- "Steer with A and D. Round the cones!"
- "Red means STOP. Yellow means get ready. Green means GO!"
- "Wait for green… and… GO!"
- "Kids are playing here. Slow down to 30!"
- "You did it! Here is your driving licence!"

## Build list

- `src/missions/m1-driving/index.js` — the mission (stages as a small step machine).
- `src/missions/m1-driving/yard.js` — cones, boxes, stop line, yard-light driver, cone knock physics.
- `tools/checks/m1.js`.

## Acceptance checks (`tools/checks/m1.js`)

1. Start `m1`; player is next to Ivy; Action → stage `getIn`; C → stage `goStop`.
2. Teleport-and-drive the car into the green box and stop → `reverse`; reverse into the blue box → `slalom`.
3. Drive through the five gates (scripted steering) → `yardLight`; crossing on red puts the car back; waiting for green passes.
4. City: run a red light at `N(3,11)` on purpose → fail card with the red-light reason; retry puts the car 60 m before that light.
5. Drive the lap obeying the lights (holdPhase used at lights 2 and 4) → `park` → win, `save.progress.m1.done === true`,
   `m2` unlocked.
6. Three pavement warnings → fail with "Too many bumps!".
7. Quit mid-mission → no learner car, Ivy, cones or markers left; city light cycle running again.
