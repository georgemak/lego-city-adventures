# Mission 4 — Prisoner Transport

| | |
| --- | --- |
| id / folder | `m4` · `src/missions/m4-transport/` · check `tools/checks/m4.js` |
| Hero | **Officer {name}** — costume `police` |
| Vehicle | `policeVan` model (reference `police-prisoner-van.webp`), `policeVan` profile, siren on **R** |
| Starts at | `policeStation` beacon (inside the yard) |
| Requires | `m1` · unlocks `m5` and `m12` |
| Length | 6–8 minutes |
| Uses | garage, landmarks (police barrier, prison gate), places (`ROUTES.m4Transport`), roads.polyline (GPS), rules (siren pass), npc (Rusty, Chief, guards, Raven cameo), items (poster, cuffs), ui (rattle meter) |

## Story

> **Chief Marlow (pitch 0.8):** "Officer {name}! We caught **Rusty Rivers** — the sneakiest brick-thief in town.
> Take Rusty to **Brick Rock Prison** in the prisoner van. Drive carefully… Rusty is *very* good at escaping."

Rusty (orange jumpsuit) grumbles and jokes the whole way. Halfway, a mysterious rider on a dark-red motorbike
overtakes the van and waves — a hint of Mission 5.

## Setup

- The hero stands in the station yard next to Chief Marlow; a WANTED poster of Rusty on the wall.
- Rusty sits in the jail cell (`policeStation` cell door).
- The van is parked in the yard at the van spawn, facing the barrier gate.
- The barrier gate opens when the van comes within 8 m (`landmarks.policeStation.barrier.open()`).

## Stages

| # | Stage | Objective text | Done when | Checkpoint |
| --- | --- | --- | --- | --- |
| 1 | `brief` | Talk to the Chief | Action next to the Chief | `start` |
| 2 | `cell` | Get Rusty from the cell | Action at the cell door: door swings, cuffs click, Rusty follows you (`npc.follow(player, 1.5)`) | |
| 3 | `load` | Put Rusty in the van | Action at the van's back door with Rusty within 3 m: Rusty climbs in, door slams | |
| 4 | `drive` | Drive Rusty to Brick Rock Prison | van stops inside the yellow ring in front of the prison gate (`prison.stop`) | `drive` (+ `halfway` when passing `N(6,5)`) |
| 5 | `handover` | — | the gate slides open, guards wave the van in; drive into the yard ring; Rusty is walked inside by two guards; gate closes | |

### The drive (stage 4)

- GPS: the route `ROUTES.m4Transport` (station → `N(3,15)` → `N(3,12)` → `N(6,12)` → `N(6,5)` → `N(1,5)` → `N(1,1)` → prison)
  is drawn as a dotted line on the minimap and as glowing chevrons on the road for the next 60 m. The kid may take
  another way; the line re-routes (`roads.path`) if they leave it by more than one block.
- Siren rule from Mission 3 applies (`rules.watch(van, { redLights: true, sirenPass: 12 })`).
  The Chief says at the start: *"This is not an emergency, but you may use the siren to get through traffic."*
- Without siren, a red light costs **one rattle** (see below) and the Chief radios *"Officer! Red lights!"*.

### Rattle meter — Rusty wants out 🔓

Rusty is waiting for a bumpy ride to break the back door. `ui.meter('rattle')`, three bolts:

| Event | Rattle |
| --- | --- |
| crash (`bonk` or `hit` > 6 m/s) | +1 |
| kerb taken faster than 12 m/s (cars no longer hop) | +1 |
| `redLight` without siren, or `sirenTooFast` | +1 |
| 30 s without any of the above | −1 (Rusty gets bored) |

Rusty comments at each step: *"Ooh, bumpy!"* (1), *"The door is wobbling…"* (2).
At **3**: BANG — the back door bursts open, Rusty jumps out and runs.

### Escape chase (only if the rattle hits 3)

- Rusty runs along the pavements (`npc.flee(player, 7)` — slower than the hero's run of 14 m/s, faster than walking 9 m/s)
  for up to 45 s, heading for the nearest alley between buildings. Her marker blinks orange.
- The van stops by itself (`van.locked = false`). The hero gets out (C) and runs after her (Shift).
- Touch Rusty (within 1.5 m) and press **Action** → cuffs, *"Aw, man!"*. She follows you back to the van.
  Load her again (Action at the back door). The door is patched with silver tape (cosmetic part), rattle resets to 0.
- If Rusty gets more than 120 m from the hero, or 45 s pass → fail.
- Checkpoint is **not** moved by the chase; a fail restarts from `drive`/`halfway`.

### Raven cameo

When the van passes `N(6,8)` (park east side), a dark-red motorbike (AI, `motorbike` model, rider `raven`) comes up
from behind, overtakes, the rider waves at Rusty, then turns off at the next street and is removed after 10 s.
Rusty: *"See you soon, Raven!"* — the Chief over the radio: *"Who was that?!"* (pure story; no gameplay).

## Win

Rusty is walked into the prison by the guards; the gate closes; the Chief: *"Great job, Officer! Brick City is safe… for now."*

## Fail and retry

| Fail | Text | Hint | Restart |
| --- | --- | --- | --- |
| Rusty escaped (120 m or 45 s) | "Rusty got away!" | "Drive smoothly — bumps break the door. If Rusty runs, get out and chase her with Shift!" | `drive` or `halfway` (van stopped on the route, Rusty inside, rattle 0) |
| Van left behind (hero > 150 m away and not chasing) | "Don't leave the van!" | — | same checkpoint |

## Score

| Stars | When |
| --- | --- |
| ⭐⭐⭐ | Rusty never escaped and rattle never reached 2 |
| ⭐⭐ | Rusty never escaped |
| ⭐ | finished |

Coins: 15 + 5 per star. Sticker: **Police Badge**.

## Tuning

| Knob | Easy | Normal |
| --- | --- | --- |
| Rattle to break the door | 4 | 3 |
| Crash speed that counts | 8 m/s | 6 m/s |
| Rusty run speed | 6 m/s | 7 m/s |
| Escape time | 60 s | 45 s |

## Voice lines

- Chief: "Rusty is in the cell. Go get her!" · "Follow the blue line to the prison." · "Officer! Red lights!"
- Rusty (pitch 1.2): "You'll never keep me locked up!" · "Ooh, bumpy!" · "Is it far? I'm bored." · "Aw, man!" · "See you soon, Raven!"
- Guards: "Open the gate!" · "Welcome back, Rusty."

## Build list

- `src/missions/m4-transport/index.js` — stages, rattle, escape chase, hand-over.
- `van.js` (the drivable van), `cast.js` (Rusty, Chief, guards, Raven and the walking `Actor`), `rules.js` (bumps, siren rule,
  traffic making way), `gps.js` (route line, re-routing, chevrons), `hud.js`, `raven-cameo.js` — all in the same folder.
- `src/vehicles/models/police-van.js` and `motorbike.js` — the models (Mission 5 uses both).
- `src/city/landmarks/police-station.js`, `prison.js` and `parts.js` (gates with colliders, clearing a driveway) — always in
  the world; `game.landmarks.policeStation.{barrier, cell}` and `game.landmarks.prison.gate` have `open()/close()/snap()`.
- `tools/checks/m4.js`.

The route constant lives in `places.js` (`ROUTES.m4Transport`) because Mission 5 drives the same route with an AI van.

## Acceptance checks

1. Brief → cell → Rusty follows → load → door closed, stage `drive`, route drawn.
2. Barrier opens when the van approaches and closes behind it.
3. Three scripted crashes → door bursts, Rusty flees; catching her with Action reloads her and resets the rattle.
4. Let Rusty run 120 m away → fail card; retry puts the van on the route with Rusty inside.
5. Drive (teleport along the route) to the prison ring → gate opens → handover → win; `m5` unlocked.
6. Quit → Rusty, van, Raven cameo, markers removed; barrier and prison gate closed.
