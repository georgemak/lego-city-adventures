# Mission 2 — Taxi Dash

| | |
| --- | --- |
| id / folder | `m2` · `src/missions/m2-taxi/` · check `tools/checks/m2.js` |
| Hero | **Cabbie {name}** — costume `cabbie` |
| Vehicle | `taxi` model (reference `taxi.webp`), `taxi` profile |
| Starts at | `taxiRank` beacon (kerb of block (5,11), across from the car wash) |
| Requires | `m1` |
| Length | 6–9 minutes (3 fares) |
| Uses | garage, places (`randomStop`, `STOPS`), roads (`path`, `length`, `polyline`), rules, props (traffic positions for near misses), npc (passengers), ui (timer, markers with route, toast, coins) |

## Story

> **Dot (taxi radio, pitch 1.3):** "Taxi 7, come in! Brick City is busy today. Pick up three passengers and get
> them where they need to go — before the clock runs out!"

Three fares. Two are **normal** passengers who want a safe, polite ride. One is a **RUSH** passenger who is so late
that the rules of the road are off for that ride — the taxi can drive like a maniac.

## Setup

- The taxi is parked at the rank, roof lamp green. The hero spawns next to it in the `cabbie` costume.
- Fares are chosen at random (`game.rnd`) but with rules so every game is fair:
  - pickup 300–700 m from the taxi by road, drop-off 400–900 m from the pickup by road;
  - no place twice in one game; never the taxi rank itself;
  - **exactly one RUSH fare**, randomly fare 2 or 3 (never the first, so the kid learns the normal rules first).
- Passenger pool (costume, line, preferred destinations):

| Passenger | Costume | Wants to go to | Says |
| --- | --- | --- | --- |
| Tina the tourist | `tourist` | pier, tower, duck pond | "Take me to see the sights!" |
| Mr. Briefcase | `business` | tower, police station, hospital | "Big meeting, please hurry!" (often RUSH) |
| Grandma Rose | `grandma` | duck pond, Rocket Diner | "Not too fast, dear!" (never RUSH) |
| Chef Pepe | `chef` | Rocket Diner, Frank's Hot Dog Hut | "My soup is boiling!" (often RUSH) |
| Max the musician | `musician` | pier, Pip's house | "My show starts soon!" |
| Kid with a football | `footballKid` | duck pond, start building | "To the park!" |
| Astronaut kid | `astronautKid` | Pip's house (party) | "I'm going to a space party!" |
| Nurse Nia | `nurse` | hospital | "My shift starts soon!" (often RUSH) |

## Stages (per fare, ×3)

| # | Stage | Objective text | Done when |
| --- | --- | --- | --- |
| 0 | `getIn` (first fare only) | Get in the taxi | player in the taxi |
| 1 | `toPickup` | Pick up {passenger} 🙋 | taxi stopped (< 1.5 m/s) inside the yellow pickup ring (radius 7 m) |
| 2 | `boarding` | — | passenger walks to the taxi's right door, door swings, passenger boards (≈2 s; honking **B** makes them hurry: 1 s); roof lamp turns red |
| 3 | `toDropoff` | Take {passenger} to {place} 🏁 | taxi stopped inside the green drop-off ring |
| 4 | `pay` | — | passenger hops out, pays: fare + tip − penalties, coins fly to the HUD counter |

Checkpoints `fare1`, `fare2`, `fare3` at the start of each `toPickup`.

### Show the locations on the map

- Pickup: yellow 🙋 marker (minimap icon + light pillar + world ring + primary screen pointer), the passenger stands
  there waving.
- The pickup is a taxi stop: a yellow TAXI sign with the passenger's emoji stands on the kerb, and Dot names it after
  the nearest landmark ("the taxi stop by the Toy Shop", "near" when it is more than 120 m away).
- Drop-off: green 🏁 marker; the **suggested route** (`roads.path` → `polyline`) is drawn as a dotted line on the
  minimap and big map, recalculated every 2 s from the taxi.
- The big map (`Tab`) shows both with labels and the remaining time.
- When the next fare is waiting, the pickup is shown before the current passenger is dropped off (greyed), so the kid
  can plan.

### Timers

Two timers per fare, shown big at the top of the screen (`ui.timer`), with a ticking sound in the last 10 s:

| Timer | Normal fare | RUSH fare |
| --- | --- | --- |
| Pickup | `20 + roadDistance / 11` s | `20 + roadDistance / 11` s |
| Delivery | `20 + roadDistance / 10` s | `8 + roadDistance / 15` s (tight — but no rules!) |

(× `game.assist` in Helper mode.) Time left when you arrive becomes the **tip**.

## Normal fares: drive nicely

`rules.watch(taxi, { redLights, pavement, crashes })` while a normal passenger is on board. Each broken rule:
toast + a passenger line + a penalty on this fare. Normal fares **never fail** for breaking rules — they just pay less.

| Event | Penalty | Passenger says |
| --- | --- | --- |
| `redLight` | −3 🪙, −3 s | "Hey! That light was red!" |
| `pavement` | −1 🪙 per second | "We're on the sidewalk!" |
| `crash` | −2 🪙 | "Ouch! Careful!" |
| hop (cars no longer hop: Space is the handbrake) | — | "Wheee… no, wait, don't do that!" |

## RUSH fare: drive like a maniac

When the RUSH passenger boards: siren-style banner **"🔥 RUSH! RULES OFF! 🔥"**, fast music tempo, the passenger
shouts "GO GO GO!". `rules.unwatch()` — nothing is penalised. Instead there are **stunt bonuses** shown as pops:

| Stunt | How it is detected | Bonus |
| --- | --- | --- |
| Near miss | passing within 2.5 m of a traffic car (`props.cars` positions) at > 15 m/s, without touching | +2 🪙 "CLOSE ONE!" |
| Big air | kerb launch with > 0.8 s in the air (no longer possible: cars do not hop) | +3 🪙 "BIG AIR!" |
| Drift | `skid` events for > 1.5 s in a row (handbrake) | +2 🪙 "DRIFT!" |
| Shortcut | driving through the park lawn | +1 🪙 "SHORTCUT!" |
| Red-light dash | crossing a red light (normally bad) | +1 🪙 "WHOOSH!" |

Crashes only cost time (the passenger screams "AAAH!" and laughs). People on pavements jump aside (the car never hits
them: when the taxi comes within 4 m, the pedestrian hops out of the way, `fx.pop('EEK!')`).

## Win

All three passengers delivered. Results show each fare (fare, tip, penalties, stunts) and the total.

## Fail and retry

| Fail | Text | Hint | Restart |
| --- | --- | --- | --- |
| Pickup timer ran out | "{passenger} took the bus!" | "Follow the yellow arrow. The yellow ring is where you stop." | same fare checkpoint, **new** passenger and places |
| Delivery timer ran out | "{passenger} got out and walked!" | "Use turbo (Shift) on long straight roads!" | same fare checkpoint, same passenger again |

## Score

Fare money: 10 🪙 base + tip (1 🪙 per 4 s left) − penalties (never below 3).

| Stars | When |
| --- | --- |
| ⭐⭐⭐ | all fares delivered with no penalties on the normal fares and ≥ 5 🪙 stunts on the RUSH fare |
| ⭐⭐ | total penalties ≤ 5 🪙 |
| ⭐ | finished |

Sticker: **Taxi Badge**. A clean taxi (SQ car wash, `dirt < 0.2`) adds +2 🪙 tip per fare.

## Tuning

| Knob | Easy | Normal |
| --- | --- | --- |
| Pickup ring radius | 8 m | 6 m |
| Timer multiplier | 1.25 | 1.0 |
| Max fare distance | 700 m | 900 m |
| Near-miss distance | 3 m | 2.5 m |

## Voice lines

- Dot: "Passenger waiting! Follow the yellow arrow." · "Stop in the yellow circle." · "Honk the horn — press B!"
- Dot (RUSH): "This one's in a BIG hurry. No rules this time — go wild!"
- Passengers: per the pool table, plus "Thank you, driver!" and "Keep the change!"

## Build list

- `src/missions/m2-taxi/index.js` — fares, timers, payment.
- `src/missions/m2-taxi/passengers.js` — the pool and line picker.
- `src/missions/m2-taxi/stunts.js` — near miss / air / drift / shortcut detection.
- Taxi rank post and bench (small props in this folder).
- `tools/checks/m2.js`.

## Acceptance checks

1. With `?seed=1` the three fares are the same every run; exactly one is RUSH and it is fare 2 or 3.
2. Stopping in the pickup ring boards the passenger; the roof lamp turns red; drop-off marker and route appear.
3. Red light on a normal fare → −3 🪙 toast; no fail.
4. RUSH fare: rules events produce no penalty; a scripted near miss gives "CLOSE ONE!".
5. Let the pickup timer run out → fail card; retry gives a new passenger.
6. Deliver all three → win, coins added to `save.coins`, `m2` done.
7. Quit → taxi, passengers, markers removed; the hero's own car still at its parking spot.
