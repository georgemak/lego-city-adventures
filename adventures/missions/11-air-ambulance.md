# Mission 11 — Air Ambulance (the hospital medevac)

| | |
| --- | --- |
| id / folder | `m11` · `src/missions/m11-medevac/` · check `tools/checks/m11.js` |
| Hero | **Flight Medic {name}** — flies the air ambulance; **Dr. Ada** the flight doctor rides along, **Nurse Noor** waits on the hospital roof, **Dispatch** on the radio |
| Vehicle | a second helicopter, the **air ambulance**: `new HeliVehicle(game, { look: 'medic' })` (same flying as the police one, see below) |
| Starts at | `hospitalHelipad` (the round pad with the H on the hospital's taller wing, (179, 168), 27.9 m up) |
| Requires | `m3` (Ambulance Rescue) and `sq-heli` (Sky Tour, the flying lesson) |
| Length | 8–12 minutes (four calls) |
| Uses | `SideQuest` from `sq-kit` (HUD, speech, `kit.addVehicle`/`removeVehicle`/`enter`, celebrate, coins, stickers), the `Actor` figures of Mission 4, the yellow `Beacon` of Taxi Dash, `game.quiz` for the maths moments |

## Story

> **Dr. Ada (pitch 1.15):** "Hello, {name}! I am Dr. Ada, the flight doctor. Hop in the air ambulance and we will
> help people all over town!"

The hospital's air ambulance goes where an ambulance can't get to quickly: the middle of the park, a boat at sea, a
bridge full of traffic and a prison on an island. The kid flies, Dr. Ada does the doctoring, and every patient gets a
**gentle** ride back to the hospital roof, where Nurse Noor takes them inside.

## The air ambulance

| | |
| --- | --- |
| Look | White cabin and tail boom, a teal `#069d9f` belly and fin, teal stripes, a teal **star of life** on both sides of the cabin, **AIR AMBULANCE** in teal along both sides of the tail boom. Same shape as the police helicopter (rounded cabin, bubble canopy, skids, two-blade rotor). |
| Winch | on the right-hand side over the door: a steel arm, a dark pulley, a thin cable and an orange **rescue basket** (1.0 × 1.5 m, railings, a sling). `model.winch.set(len)` lets the cable out (at least 0.5 m). |
| Flying | as the police helicopter: W/S forward and back, A/D turn, Space up, Shift down, C gets out only on the ground. The key bar adds **F winch**. |
| Landing camera | within 40 m of where to land or winch, and under 30 m above it, the chase camera tilts down (pitch 0.85) so the ring shows round the helicopter; over the boat it also looks 6 m lower, past the tail, at the boat, and the pointer is cleared once the basket goes down. Mouse-look still wins. |
| Bumps | a BONK (hitting a building) costs the patient 10 comfort, a hard landing 8 ("Bumpy landing!"), but only while a patient is aboard or riding the basket. |

## The calls

| # | Call | Where, level | How | Patient | Scene |
| --- | --- | --- | --- | --- | --- |
| 1 | 🌳 The park | the grass at (60, −150), y 0.24, ring 9 m | land | Lily (a kid, fell off the climbing frame) | a red and yellow climbing frame, her mum waving |
| 2 | ⛵ Sailing boat | at sea past the pier, (−120, 990) | **winch** | Captain Sal (hurt his arm) | a white sailing boat with a blue stripe, bobbing |
| 3 | 🌉 The Red Bridge | the north bridge's deck at x 500, y 14, ring 6 m | land between the cars (mind the cables) | Dev (a driver) | two bumped cars, traffic cones |
| 4 | 🏝️ Prison Island | the prison roof's helipad (490, −815.4), y 15.5, ring 5 m | land | Guard Gus (slipped on the stairs) | — |

Each call shows a card (🚨 CALL n OF 4), a yellow beacon and a green ring on the spot, a waypoint and an icon on the
minimap. Dispatch reads the call out.

## Stages

| # | Stage | Objective text | Done when |
| --- | --- | --- | --- |
| 1 | `board` | 🚁 Hop in the air ambulance (C) | the player is flying; Dr. Ada sits in the back; the first call comes in |
| 2 | `call` | {icon} Fly to {place} · 🛬 Land inside the ring (Shift to go down) | landed inside the ring, within 2 m of the scene's level |
| 2w | `call` (winch) | ⛵ Hover with the winch (on your right) over the boat · ⬇️ Lower! Under 25 m · 🪝 Press F to lower the basket | the pulley within 5 m of the boat, 6–26 m over the water, not landed, and F |
| 3 | `treat` | 🩺 Dr. Ada is going to the patient… / checking the patient… / 🚶 Walking back… | Ada walks over, checks them (2.4 s), walks back with the patient following; both climb in |
| 3w | `winchDown` → `winchWait` → `winchUp` | 🪝 The basket is going down… / The sailor climbs in… / Bringing the basket up… · ✋ Hold steady over the boat! | the basket goes down at 3.5 m/s to the deck, the sailor climbs in (1.2 s), it comes up; **the winch stops** whenever the pulley drifts more than 7 m off the boat |
| 4 | `toHospital` | 🏥 Fly to the hospital roof (the big H) · 🛬 Land gently on the H | landed within 6 m of the roof pad |
| 5 | `handover` | 🏥 Nurse Noor is taking the patient in… | the patient walks to Noor at the roof door, says thanks; the fee is paid |
| 6 | `handback` | 🚶 Dr. Ada is going back to the helicopter… | Ada is back aboard; the next call (or the maths moment first) |
| – | `maths` | — | after the 1st and 3rd patients: a question from `game.quiz` at the player's level (+2 coins if right) |
| – | `failed` | ⏰ Too slow! Press F to try again | Normal only; F retries this call |

## Comfort, win and scoring

- **Comfort** (❤️ meter while a patient is aboard) starts at 100. Bumps cost 10, hard landings 8.
- **Fee** per patient: `5 + round(comfort / 25)` coins (5–9).
- **Win**: all four patients handed over. "FLYING DOCTOR!" celebration, the **Flying Doctor** sticker the first
  time, 20 coins. Stars by the average comfort: 85+ ⭐⭐⭐, 60+ ⭐⭐, otherwise ⭐.
- **Easy** (default): nothing fails. **Normal** (`?m11=normal`): 3 minutes per call, from the call to the landing on
  the hospital roof.
- Checkpoints `start`, `call2`, `call3`, `call4`: a retry starts in the air ambulance on the roof, with the comfort
  scores so far kept.
- Afterwards the air ambulance is removed; if the hero is still up on the roof they are put down at the hospital's
  front door.

## Files

| File | What |
| --- | --- |
| `src/missions/m11-medevac/index.js` | the mission (stages, landing and winch rules, comfort, handover, maths, win/fail) |
| `src/missions/m11-medevac/scenes.js` | the four calls, the new looks (Dr. Ada, Nurse Noor, Lily and her mum, Captain Sal, Dev), the scene props (sailing boat, cars, cones, climbing frame) |
| `src/vehicles/heli.js` | the `medic` look and the winch (`buildHeliModel(look)`, `new HeliVehicle(game, { look })`) |
| `tools/checks/m11.js` | start on the roof, the landing camera (the ring and the boat on screen), the park (outside the ring does nothing), a bump, the handover and fee, the winch (only over the boat, pauses when drifting), the bridge and island landings, the maths moments, the win, a retry from call 3 |
