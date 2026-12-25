# Mission 10 — The Big Break-Out (the helicopter chase)

| | |
| --- | --- |
| id / folder | `m10` · `src/missions/m10-breakout/` · check `tools/checks/m10.js` |
| Hero | **Pilot {name}** — flies the police helicopter; **Chief Marlow** on the radio |
| Vehicle | the police helicopter from Sky Tour (`src/vehicles/heli.js`, the one parked on the police helipad: `policeHeli()` in `sq-heli/index.js`) |
| Starts at | `helipad` (the police yard, (−182, 438)) |
| Requires | `m6` (Jailbreak Patrol) and `sq-heli` (Sky Tour, the flying lesson) |
| Length | 6–10 minutes (five fugitives, one after another) |
| Uses | `SideQuest` from `sq-kit` (HUD meters, speech, waypoint, map drawing, celebrate), the `Actor` figures of Mission 4 (`m4-transport/cast.js`) and the villain looks of Mission 6 (`m6-jailbreak/looks.js`), the police car model of Mission 6, `groundRing`/`emojiSprite` from `sq-kit/bits.js` |

## Story

> **Chief Marlow (radio, pitch 0.8):** "Pilot {name}! Five prisoners broke out of Prison Island! Hop in the
> helicopter, quick!"

Five prisoners got out at once. Rusty, Burt, Flo and Max are back from the earlier missions; **Sly Sid** is new
(striped jumpsuit, orange beanie, dark glasses). The kid flies the police helicopter over the city, follows the
Chief's radio calls to each search area, and pins each fugitive down with the **searchlight** until the police on the
ground arrive. Sid is the last one: he is stuck on a rooftop, so the kid lands next to him and flies him back.

## The searchlight

- A soft yellow beam from the lamp under the nose, slanting **45° forward and down**, to a bright spot with a yellow
  edge on whatever it hits first (road, roof, grass or sea). The slant puts the spot in front of the helicopter, where
  the chase camera can see it; while hunting, the camera also tilts down a little (to pitch 0.45, unless the player
  is mouse-looking).
- The spot grows with height: radius `clamp(3.5 + 0.12 × height, 4, 12)` m.
- **Too high**: above 80 m (or when the beam reaches nothing within 125 m) the beam is faint and pins nobody down;
  the objective says *"Too high for the searchlight: fly lower (Shift)!"*.
- A fugitive is **in the light** when their feet are inside the spot (+0.8 m) and within 5 m of its height.

## The fugitives

| # | Who | Where (the Chief's call) | How they move (Easy / Normal) | The arrest |
| --- | --- | --- | --- | --- |
| 1 | Rusty Rivers | running off the Prison Island causeway, then round the blocks by it | on foot, 4.5 / 5.5 m/s | a police car glides in, Rusty puts her hands up |
| 2 | Big Burt | a stolen orange speedboat circling the sea east of the island (centre (600, −560), r 70) | 9 / 11 m/s, splashing | a police **boat** with POLICE on the side and flashing lights |
| 3 | Sticky Flo | round and round the duck pond in the park | on foot, 4.5 / 5.5 m/s | a police car on the park path |
| 4 | Muddy Max | his grey car round the blocks south of the start building (right-hand lane, avenues 3–6 × streets 12–15) | 10 / 12 m/s | the car stops, Max climbs out with his hands up, a police car arrives |
| 5 | Sly Sid | walking round the edge of a roof near the police station (the nearest big roof, 16–60 m up) | 2.4 m/s | no car can reach him: **land in the green ring** on his roof, he walks over and climbs in (cuffed), fly him back to the helipad |

When the light first finds them they **panic**: a speech bubble ("Eek! A helicopter!") and they speed up ×1.3 (Sid
×1.8). The backup glides in from 22 m to 4.5 m away over 1.6 s, from a clear direction on the same level, with its
lights flashing.

## Stages

| # | Stage | Objective text | Done when |
| --- | --- | --- | --- |
| 1 | `board` | 🚁 Hop in the police helicopter (C) | the player is flying the helicopter; the clock starts (after the warm-up, if there is one) |
| 1a | `warmup` | ⬆️ Warm-up: hold Space to go up · ↪️ Turn with A or D to face the hoop · ⬆️ Hold W to fly through the hoop | only while Sky Tour is not done: one of Sky Tour's hoops hangs 16 m up, 42 m ahead and to the right of the pad; the Chief says each control as it is needed; flying through starts the hunt |
| 2 | `hunt` | 🔍 Find {who} {hint} — shine the light on them · 🔦 Keep the light on {who}! · ⬇️ Too high… | the **lock** meter fills |
| 3 | `gotcha` | — | "GOTCHA!" pops, the backup arrives and the fugitive puts their hands up; after 3.4 s the next call (back to `hunt`) |
| 4 | `pickup` | 🛬 Land on the roof inside the green ring, next to Sid | landed within 12 m of Sid and within 4 m of his roof's height |
| 5 | `climb` | 🕶️ Sid is climbing in… | Sid walks to the helicopter's near side and sits in the back, cuffed (or after 6 s) |
| 6 | `home` | 🅷 Fly Sid back to the police helipad and land on the H | landed within 8 m of the helipad |
| – | `failed` | ⏰ Out of time! Press F to try again | Normal only: the fail card; F starts the mission again |

The **search area**: a red circle on the minimap (radius 70 m Easy, 90 m Normal) round a random point near the
fugitive's position, with a 🔍 waypoint. The radio gives a fresh "last seen" every 8 s. On Easy a ❗ floats over the
fugitive when the helicopter is within 150 m.

The **lock** fills in 2 s of light (3 s on Normal) and drains at 0.35 per second out of the light.

## Win, fail and scoring

- **Win**: Sid landed at the helipad. "SKY COP!" celebration, the **Sky Cop** sticker the first time, 25 coins.
- **Stars** by the time from take-off: under 6:00 ⭐⭐⭐, under 9:00 ⭐⭐, otherwise ⭐.
- **Easy** (default): nothing fails. **Normal** (`?m10=normal`): a 10-minute limit for all five, a slower lock, a
  bigger search circle, no ❗ hint.
- One checkpoint (`start`). The police helicopter goes back to being enterable only if Sky Tour unlocked it.

## Files

| File | What |
| --- | --- |
| `src/missions/m10-breakout/index.js` | the mission (stages, search areas, lock, pickup, win/fail) |
| `src/missions/m10-breakout/searchlight.js` | the beam, spot and edge, `lit(point)` |
| `src/missions/m10-breakout/fugitives.js` | the five fugitives, Sid's look, the speedboat and police boat, the backup |
| `tools/checks/m10.js` | board, the warm-up hoop (and none after Sky Tour), too high, the five arrests (car, boat, car, car, roof landing), the flight home, the fail retry |
