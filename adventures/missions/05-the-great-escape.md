# Mission 5 — The Great Escape (Raven's ride)

| | |
| --- | --- |
| id / folder | `m5` · `src/missions/m5-escape/` · check `tools/checks/m5.js` |
| Hero | **Raven** — a special hero, costume `raven` (the player's name is not used; Raven is a character) |
| Vehicle | `motorbike` model (reference `police-prisoner-van.webp`), `motorbike` profile; chain + hook on **Action** |
| Starts at | `diner` beacon (Rocket Diner, block (7,11)) |
| Requires | `m4` · unlocks nothing: it can be skipped (Jailbreak Patrol needs The Brick Trail, `m12`) |
| Length | 6–9 minutes |
| Uses | garage, ai (`AIDriver` route / patrol / chase, `Vision`), places (`ROUTES.m4Transport`, `m5Patrol*`, `safehouse`), landmarks (safehouse door), ui (markers with **cones** and routes, meters), items (chainHook, barrier) |

## Story

> **Rusty (on a walkie-talkie, pitch 1.2):** "Psst… Raven! It's me, Rusty! They're driving me back to Brick Rock
> Prison in the police van. Get me out before we reach the prison — then take me to the secret garage on the other side of town. And
> watch out for the police cars!"

The kid switches sides for one adventure: Raven rides a dark-red motorbike with a chain and hook. It's a cheeky
cartoon caper (nobody gets hurt), and Mission 12 (The Brick Trail) shows how the police track her down again.

## Setup

- Raven and the bike wait at the diner kerb (`diner.stop`). The hero becomes Raven (`player.setCostume('raven')`),
  restored when the mission ends.
- The **police van** (AI) leaves the police station at mission start and drives `ROUTES.m4Transport`:
  `AIDriver({ mode: 'route', obeyLights: true, speed: 14, turnSpeed: 6 })`, siren **off**. A police officer drives;
  Rusty is inside. It stops at red lights — that is Raven's chance to catch up.
- The van's position is a blue van icon on the minimap and its whole route is a dotted blue line, so the kid can ride
  ahead and wait at a corner.
- The **"too late" line** is `prisonApproach` = `N(1,3)`; it is drawn as a red bar on the route.

## Part 1 — Free Rusty

| # | Stage | Objective text | Done when | Checkpoint |
| --- | --- | --- | --- | --- |
| 1 | `call` | — (Rusty's call, the van route appears) | dialogue ends | `start` |
| 2 | `catch` | Catch up with the police van! | bike within 9 m **behind** the van (inside a 60° wedge off its back) | |
| 3 | `hook` | Throw the hook — press Action! | Action while 3–9 m behind, within ±1.8 m of the van's centre line, speed > 4 m/s → the hook flies (0.4 s arc) and grabs the back door; a chain links bike and door | |
| 4 | `yank` | PULL! Press S to brake hard! | **S** pressed within 4 s of hooking, while the chain is attached → the door rips off with a BANG and bounces down the road | |
| 5 | `jump` | — | the van stops, Rusty leaps out and lands on the bike's pillion seat (cut-scene, 2 s, camera swings round) | `rescued` |

Details:

- The chain is drawn as a sagging line of links between the bike's `hook` part and the van's `rearDoor`.
  If the bike falls more than 14 m behind, or the van turns a corner while hooked, the chain snaps (*clink!*) and the
  kid can try again (`catch` stage). No limit on tries.
- After the first hook the officer notices: the van speeds up to 17 m/s and gently swerves left/right (±1 m) for 6 s,
  then calms down.
- The door is a physics prop after it rips off (spins, bounces, comes to rest); it is removed at cleanup.
- If the van reaches `prisonApproach` before Rusty is free → **fail**.

## Part 2 — Ride to the secret garage

As soon as Rusty is on the bike: alarm sound, the officer jumps out of the van shouting *"Hey! Come back!"*, and the
police start looking. Grace period: **8 s** before any police car can spot Raven (*"Go go go!"*).

### Police patrols and their cones 🔺

- Police cars (`policeCar` model, AI `patrol` mode, `obeyLights: true`, 11 m/s) drive the loops
  `ROUTES.m5PatrolA`–`C` (Easy: 3 cars) or `A`–`E` (Normal: 5 cars). These loops sit between the escape point and the
  safehouse in the south-east.
- One extra car leaves the police station when the alarm starts and patrols `m5PatrolB`.
- Each police car has a `Vision` cone (Easy: 40 m long, 28° half-angle; Normal: 50 m, 32°). The cone is drawn:
  - on the **minimap and big map** as a filled triangle in front of the car (`ui.markers.add({ cone })`),
    **yellow** while patrolling, **orange** while suspicious, **red** while chasing;
  - in the world as a faint, flat triangle of light on the road in front of the car (additive, no shadows), so the kid
    can see it without looking at the map.
- Line of sight matters: buildings block the view (`world.rayDist`).

### Getting spotted

| State | Trigger | What happens |
| --- | --- | --- |
| Patrol | — | cone yellow, car follows its loop |
| Suspicious | Raven inside the cone with line of sight | a **"?"** over the car, spot meter fills over 1.2 s (Easy 1.6 s); leaving the cone drains it at 0.5/s |
| Chase | spot meter full | **"!"**, siren on, cone red, `AIDriver.setMode('chase', { target: bike, speed: 21 })`, ignores lights |
| Lost you | Raven out of sight of every chasing car for 6 s and > 60 m away, **or** the chase has lasted 25 s | *"Where did they go?"*, the car returns to its loop |

Caught = a chasing police car bumps the bike **twice** within 5 s (Normal: once). On a bump the bike wobbles,
loses speed, and Rusty yells *"Faster, Raven!"*.

### Hiding

Shadows help: inside the park, and in the alleys (2 m gaps between buildings) the spot meter fills half as fast.
Riding through the car wash tunnel (block (5,10)) hides you completely for as long as you are inside.

### Arriving

The safehouse garage door (`landmarks.safehouse.door`) opens only when no car is chasing. Ride into the ring inside
the garage → the door rolls down → win.

## Win

Inside the safehouse: Rusty jumps off and does a happy dance, *"Thanks, Raven! Now let's lie low…"*, and Big Burt
and Sticky Flo cheer from inside the garage (heard, not seen): *"Woo-hoo! Rusty's back!"* · *"Hooray! Now look at
all our bricks!"*
Results card. The last line teases Mission 12: the police radio crackles *"All units, the police van is empty! We need a detective…"*

## Fail and retry

| Fail | Text | Hint | Restart |
| --- | --- | --- | --- |
| Van reached `prisonApproach` with Rusty inside | "Too late! Rusty is back in prison." | "The van stops at red lights — catch up then! Ride behind it and press Action." | `start` |
| Caught by the police | "Caught!" | "Keep away from the triangles on the map — that's where the police are looking." | `rescued` (Rusty on the bike at the van, 8 s grace) |

## Score

| Stars | When |
| --- | --- |
| ⭐⭐⭐ | never spotted (no police reached Chase) |
| ⭐⭐ | spotted at most twice |
| ⭐ | finished |

Coins: 20 + 5 per star. Sticker: **Raven's Helmet**.

## Tuning

| Knob | Easy | Normal |
| --- | --- | --- |
| Van speed / after hook | 13 / 16 m/s | 14 / 17 m/s |
| Hook window | 3–10 m, ±2.2 m | 3–9 m, ±1.8 m |
| Patrol cars | 3 (+1 from station) | 5 (+1) |
| Cone length / half-angle | 40 m / 28° | 50 m / 32° |
| Spot time | 1.6 s | 1.2 s |
| Chase speed / give up | 19 m/s / 20 s | 21 m/s / 25 s |
| Bumps to catch | 2 | 1 |

## Voice lines

- Rusty: "Psst, Raven!" · "Ride behind the van and throw the hook!" · "Now BRAKE! Pull the door off!" · "Woo-hoo! Go go go!" · "Police! Turn left!" · "Phew, we lost them."
- Police: "Hey! Come back!" · "What was that?" · "There they are!" · "Where did they go?"

## Build list

- `src/missions/m5-escape/index.js` — the two parts, fail/win.
- `src/missions/m5-escape/hook.js` — hook throw, chain drawing, yank, door physics.
- `src/missions/m5-escape/police.js` — patrol setup, spot meters, chase states, cone markers, world-space cones.
- `tools/checks/m5.js`.

## Acceptance checks

1. Start `m5`: hero is Raven on the bike; the AI van leaves the station and follows `ROUTES.m4Transport`, stopping at reds.
2. Placing the bike 6 m behind the van at speed and pressing Action hooks the door; S within 4 s rips it off; Rusty boards.
3. Falling 15 m behind snaps the chain and returns to `catch`.
4. The van reaching `N(1,3)` with Rusty → fail with "Too late!".
5. A patrol car's `Vision.sees` the bike only inside the cone and not through a building; spot meter → chase.
6. Two bumps from a chasing car → fail; retry starts at `rescued` with 8 s grace.
7. The safehouse door stays shut during a chase and opens when not chased; entering wins.
8. Cone markers on the minimap follow each police car's heading and change colour with the state.
9. Quit → costume restored, all police cars, van, door prop, cones removed.
