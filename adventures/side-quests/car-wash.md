# Side quest — Bubbles Car Wash

| | |
| --- | --- |
| id / folder | `sq-carwash` · `src/missions/sq-carwash/` · check `tools/checks/sq-carwash.js` |
| Hero | the player as they are (any vehicle they arrive in) |
| Starts at | `carWash` beacon (queue spot on the north entry, block (5,10)) — only starts when the player arrives **driving** |
| Cost / reward | 5 🪙 · sticker **Sparkly Clean**, a shiny car for 2 minutes |
| Repeatable | yes (sticker once) |
| Uses | landmarks.carWash (`brushes`, `fans`, `foamNozzles`, `entryLight`), vehicle `dirt`, garage, npc (attendant, mascot), fx |
| Reference | `reference/car-wash.webp` |

## Why

Every vehicle slowly gets dirty (WP-B: `vehicle.dirt` rises with distance, faster on grass and pavement, shown as
darker paint and mud spots). Taxi passengers tip more in a clean taxi (Mission 2). And driving through spinning
brushes is just fun.

## Flow

| # | Stage | Objective | Done when |
| --- | --- | --- | --- |
| 1 | `pay` | Stop at the pay booth | vehicle stopped next to the booth (92, −24); a coin flies from the window, `cash()` sound, −5 🪙 (if the player has fewer than 5, the attendant says *"First wash is free today!"* once) |
| 2 | `wait` | Wait for the green light | a customer car (`sportsCar`, red convertible, AI) is still inside; the little entry light is **red**; it turns green when that car leaves (6–10 s). Driving in on red: buzzer, *"Wait for green, please!"*, the brushes stay off until you back out (ties in with Driving Lessons) |
| 3 | `wash` | Drive slowly through the wash (under 10 km/h) | the vehicle passes all four stations in order |
| 4 | `shine` | — | out the exit on street 11: sparkle burst, `dirt = 0`, a glossy material boost and twinkles on the paint for 120 s; the attendant gives a thumbs up and the mascot dances |

### The four stations (along the tunnel, z −12 … 14)

| Station | What you see/hear | Pass if |
| --- | --- | --- |
| 🫧 Soap | foam nozzles spray, white foam blobs stick to the car | speed ≤ 2.8 m/s while inside the 5 m zone |
| 🌀 Brushes | the big orange/red brushes spin and lean in, the car rocks a little | speed ≤ 2.8 m/s |
| 💦 Rinse | water arcs from both sides, foam disappears | speed ≤ 2.8 m/s |
| 🌬️ Dry | the orange roof fans spin up with a whoosh, drops fly off | speed ≤ 2.8 m/s |

A speedo with a green zone is shown in the tunnel. Too fast through a station → that station's icon goes grey with a
buzzer and *"Too fast — you missed a spot!"*. At the exit, a missed station leaves a muddy stripe on the car and the
attendant says *"Back up and try that bit again!"* — reversing into the station zone and passing it slowly fixes it.

## On-foot extras

- High-five the mascot (Action) → it does a spin and bubbles pop round it.
- Talk to the attendant (Action) → a tip about the city (rotating list).

## Win / fail

Win: exit with all four stations passed. No fail — leaving the car wash area mid-wash simply cancels it (no coins taken
if the wash had not started).

## Build list

- `src/missions/sq-carwash/index.js` — booth, light, AI customer, stations, shine.
- `src/missions/sq-carwash/effects.js` — foam blobs, water arcs, drops, sparkle; drive the landmark's animated parts.

## Acceptance checks

1. Arriving on foot does not start it; arriving driving and stopping at the booth does.
2. The entry light is red until the AI car leaves; entering on red stops the brushes.
3. Driving through at 2 m/s passes all stations and sets `dirt` to 0; at 6 m/s the brushes station is missed.
4. Shine lasts ~120 s and then fades; dirt starts rising again.
5. Coins: −5, never below 0; sticker added once.
