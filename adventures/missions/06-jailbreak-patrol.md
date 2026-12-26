# Mission 6 — Jailbreak Patrol

| | |
| --- | --- |
| id / folder | `m6` · `src/missions/m6-jailbreak/` · check `tools/checks/m6.js` |
| Hero | **Officer {name}** — costume `police` + lime hi-vis vest |
| Vehicle | `policeCar` model (reference `police-station-helicopter-garbage-truck.png`), `policeCar` profile, siren on **R** |
| Starts at | `policeStation` beacon |
| Requires | `m12` (The Brick Trail; The Great Escape can be skipped) |
| Length | 6–9 minutes |
| Target player | **a 7-year-old must be able to win on Easy** — the timing below is built and tested for that |
| Uses | garage, ai (`AIDriver` route mode for villains, `eta()`), npc (Flo on foot), places (`ROUTES.m6*`, bridges), rules (patrol stage), ui (counters, markers with ETA labels), props (`clearArea` at the bridge gates) |

## Story

> **Chief Marlow:** "Officer {name}, time for your patrol. Drive round the city and keep everyone safe."
> *(…three corners later…)* **ALARM!** *"Jailbreak at Brick Rock Prison! The villains are heading for the
> **bridges** to get out of town. Catch them all before they cross!"*

Rusty, Raven and their friends broke out together. Each one makes a run for the **North Bridge** (street 6) or the
**South Bridge** (street 16) on the east side of the island.

## Setup

- Police car in the station yard. Sergeant Sparky (radio voice, pitch 1.1) gives directions.
- The mission adds a **bridge gate** at the east end of street 6 and street 16: a guard booth, a red-and-white barrier
  (raised), a big BRIDGE sign, and traffic cleared round it (`props.clearArea`).
- Villain vehicles are spawned hidden inside the prison yard and appear when released.

## Part 1 — Patrol (teaches the controls, positions the player)

| # | Stage | Objective | Done when | Checkpoint |
| --- | --- | --- | --- | --- |
| 1 | `cp1` | Patrol: drive to the Tower corner | car inside the ring at `N(3,12)` | `start` |
| 2 | `cp2` | Patrol: the Car Wash corner — try your siren (R)! | ring at `N(6,10)`; the siren was switched on at least once | |
| 3 | `cp3` | Patrol: the Park North gate | ring at `N(4,5)` | `alarm` |
| 4 | `alarm` | — | alarm bells, camera flash to the prison (3 s cut-scene: villains climbing over the wall), back to the car | |

Rules are watched during the patrol (red light → Sparky: *"Officer, set a good example!"*, no penalty).
After the alarm the siren is switched on automatically and the rules are off for the police car (it is an emergency).

## Part 2 — Catch them all

### The villains (Easy = first four; Normal = all five)

| # | Villain | Costume | Getaway vehicle | Released after alarm | Route → bridge | Length | Speed Easy / Normal | ETA Easy / Normal |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | **Rusty Rivers** | `rusty` | stolen **garbage truck** (`garbageTruck`) — drops bouncing trash bags behind it | 5 s | `m6Rusty` → North | ≈ 1140 m | 8 / 9 m/s | 153 s / 138 s |
| 2 | **Big Burt** | `burt` | stolen **Scoops ice-cream van** (`iceCreamVan`) — its jingle plays loudly (you can *hear* where he is) | 20 s | `m6Burt` → North | ≈ 1140 m | 9 / 10 m/s | 155 s / 142 s |
| 3 | **Sticky Flo** | `flo` | **on foot**, with a sack of stolen bricks; pops out of a laundry cart at the park's north-west corner (−120, −458) and runs across the park, then along the pavement of street 6 | 45 s | park → street 6 → North | ≈ 520 m | 5 / 6 m/s | 148 s / 131 s |
| 4 | **Raven** | `raven` | **motorbike** — weaves between lanes when you are within 20 m | 35 s | `m6Raven` → South | ≈ 1980 m | 12 / 13 m/s | 204 s / 191 s |
| 5 | **Muddy Max** | `max` | grey **muscle car** (`muscleCar`) — Normal only | 60 s | `m6Max` → South | ≈ 1980 m | — / 13 m/s | — / 218 s |

Villains drive with `AIDriver({ mode: 'route', obeyLights: false, yieldToSiren: false, turnSpeed: 5 })`. They slow
down for corners and traffic (they never crash on purpose). Flo uses `npc.walkTo` along a fixed list of waypoints
(`run: true`).

### How to catch

| Villain is… | Catch by |
| --- | --- |
| in a vehicle | **bumping** it (any `hit` between the police car and the villain vehicle), **or** "siren tag": staying within 15 m behind it with the siren on for 4 s (a ring fills round the villain icon) |
| on foot (Flo) | police car within 5 m at < 8 m/s with the siren on → she gives up; **or** get out and touch her + Action |

On a catch: the villain vehicle spins out and stops in a puff of smoke, the villain hops out with hands up
(*"Okay, okay! You got me!"*), cuffs sparkle, `fx.pop('GOTCHA!')`, counter `🦹 2/4`. A small backup police car drives
up and takes them (cosmetic, then everything is removed after 6 s).

### Seeing them

- Every free villain is a **red face icon** on the minimap and big map with a **countdown label** to their bridge
  (`ai.eta()`), e.g. `Burt 1:12`. The one with the least time left blinks and gets the primary screen pointer.
- Their route ahead (next 300 m) is a dotted red line.
- Sparky calls out the most urgent: *"Raven is racing to the South Bridge!"*
- The bridge gates are big blue 🌉 markers.

### Making it fair for a 7-year-old

The numbers above are chosen so a child who drives at about **two-thirds of top speed** with the GPS can catch every
villain in this order with time to spare: Rusty (near `N(4,1)` at ≈ 40 s) → Burt (avenue 3 / street 4 at ≈ 65 s) →
Flo (in the park at ≈ 95 s) → Raven (on avenue 1, or head-on at the South Bridge on street 16, by ≈ 180 s).
On top of that, Easy adds three safety nets:

1. **Bridge guard save** — once per attempt, the first villain to reach a bridge finds the barrier coming down and
   waits there 15 s (*"The bridge guard closed the gate! Quick, catch them!"*).
2. **Rubber band** — a villain more than 500 m from the player drives at 80 % speed.
3. **Snapshots** — every catch is a checkpoint (see below), so a mistake never costs more than one villain.

A headless **feasibility bot** (in the check) proves it: an autopilot police car at 70 % of top speed, always going for
the villain with the least slack, must catch all four Easy villains with **≥ 15 s** to spare each, for 5 different
seeds, without using the bridge guard save.

## Win

All villains caught → `🦹 4/4 ALL CAUGHT!` → cut to the police station at sunset: the Chief pins a medal on the hero,
the villains wave sheepishly from the jail cell, fireworks over the station. The Chief: *"Brick Rock is too easy to
break out of. Off to Prison Island!"* (where Mission 10's break-out happens).

## Fail and retry

| Fail | Text | Hint | Restart |
| --- | --- | --- | --- |
| A villain crosses a bridge gate (after the save is used) | "Oh no, {villain} got away over the bridge!" | "Look at the timers on the map — catch the one with the smallest number first!" | the **last snapshot**: the state right after the last catch (or `alarm`), with a fresh bridge guard save |

**Snapshot** = police car position/yaw/speed, each uncaught villain's route progress and speed, Flo's position, the
alarm clock, which villains are caught. Restoring it puts everything back exactly; Helper mode then also slows villains
by 15 %.

## Score

| Stars | When |
| --- | --- |
| ⭐⭐⭐ | all caught without using the bridge guard save and without a retry |
| ⭐⭐ | all caught with ≤ 1 retry |
| ⭐ | finished |

Coins: 30 + 5 per star. Sticker: **Hero of Brick City** medal.

## Tuning

| Knob | Easy | Normal |
| --- | --- | --- |
| Villains | 4 | 5 |
| Villain speed | table above | table above |
| Bridge guard save | 1 per attempt | none |
| Rubber band | > 500 m → 80 % | off |
| Siren tag | 15 m for 4 s | 12 m for 5 s |
| Flo surrender distance | 6 m | 5 m |

## Voice lines

- Chief: "Time for your patrol, Officer!" · "JAILBREAK! Catch them all before they reach the bridges!" · "You did it! Hero of Brick City!"
- Sparky: "Rusty's in a garbage truck on the north road!" · "Can you hear that jingle? That's Big Burt!" · "Flo is running through the park!" · "Raven is racing to the South Bridge!" · "{n} to go!"
- Villains: "Can't catch me!" · "Okay, okay, you got me!" · "Aw, not again!"

## Build list

- `src/missions/m6-jailbreak/index.js` — patrol, alarm, villain release, catch logic, snapshots, win/fail.
- `src/missions/m6-jailbreak/villains.js` — villain table, AI setup, Flo's waypoints, trash-bag drops, Raven's weave.
- `src/missions/m6-jailbreak/bridges.js` — bridge gates, barrier save, escape detection.
- `tools/checks/m6.js` (+ the feasibility bot).

## Acceptance checks

1. Patrol rings in order; the alarm fires at `cp3`; siren auto-on.
2. Villains appear at their release times and follow their routes; ETA labels count down.
3. Bump catch and siren-tag catch both work; Flo surrenders to a slow siren car and to an on-foot tag.
4. First villain to reach a bridge on Easy is held 15 s; the second escape → fail card.
5. Retry restores the snapshot exactly (positions within 0.5 m, caught list identical).
6. Feasibility bot passes for seeds 1–5 on Easy with ≥ 15 s slack per villain.
7. Win shows the ceremony; quitting removes villains, backup cars, bridge gates and markers.
