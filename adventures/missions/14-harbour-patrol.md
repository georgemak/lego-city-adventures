# Mission 14 — Harbour Patrol (the first level on the water)

| | |
| --- | --- |
| id / folder | `m14` · `src/missions/m14-harbour/` · check `tools/checks/m14.js` |
| Hero | **Officer {name}** in the police uniform; **Chief Marlow** on the radio |
| Vehicle | the **police boat**: Mission 10's boat model (`boatModel` in `m10-breakout/fugitives.js`), now drivable (`m14-harbour/boat.js`) |
| Starts at | `prisonIsland` (the hero on the Prison Island jetty, the boat moored beside it) |
| Requires | `m6` (Jailbreak Patrol) |
| Length | 4½–7 minutes (measured: 2:47 for a robot flat out, 4:23 for a child-paced robot; see *Length*) |
| Uses | `SideQuest` from `sq-kit` (extra vehicle with its own keys, HUD meters, speech, waypoint, map drawing, celebrate, results card), Mission 5's `ChainHook` (the ring line and the tow rope), the `Actor` figures of Mission 4 and Big Burt's look from Mission 6, Mission 11's sailing boat (`sailboat` in `m11-medevac/scenes.js`), Prison Island's shark (`props.prisonIsland.shark`), `Beacon` from Mission 2 |

## Story

Jailbreak Patrol ended with the villains locked up and the Chief sending them to Prison Island. Big Burt never quite
got there: he hopped into a speedboat on the way, and now he zooms round and round off the island shouting
"Wheee!". Before the Chief gets to him, the harbour needs a police boat.

> **Chief Marlow (radio, pitch 0.8):** "Officer {name}, welcome to Harbour Patrol! Hop in the police boat."

1. **Out through the buoys.** Five pairs of red and green buoys lead out of the channel between the city and Prison
   Island and along the city's north shore. They teach throttle first, then the wide turns of a boat.
2. **The swimmer on the lilo.** *Lifeguard Lou:* "Help! A swimmer is drifting away on a lilo! Pull up beside her,
   nice and slowly." Stop beside Sunny and press F: the life ring flies on its line, she holds on and is pulled in,
   and she sits on the back of the boat. Take her back to the swimming pier.
3. **Bella's sailing boat.** *Bella (from the balloon cart, in her yellow sun hat):* "Yoo-hoo! My sailing boat has lost
   its wind! Can you tow me home?" Stop by her bow and press F to hook the rope on, then tow her to her mooring.
   Rushing strains the rope (*"Not so fast! The rope!"*) and it snaps: no harm done, go back and hook her again. At the
   mooring the wind comes back and her sail fills.
4. **Big Burt.** *Chief:* "Officer {name}! On his way to Prison Island, Big Burt hopped into a speedboat! Bump his boat
   three times!" Burt circles off the island's north shore. **Finn the friendly shark** swims round inside his
   circuit: steer round the fin (bump him and he dives, *"Oops! Sorry, Finn!"*). After the third bump Burt gives up
   (*"All right, all right, I give up! I only wanted one more boat ride!"*), the cuffs go on and the rope goes on his
   bow. Tow him back to the jetty, press C to hop out, and **Guard Gus** walks him to his cell (*Burt:* "Can I have
   another boat ride tomorrow?").

## The police boat

The car's handling on a flat sea (`src/car.js`'s model: the velocity split into along the nose and sideways, the
nose answering the steering with a lag, the slide damped), with these numbers:

| | Boat | Car |
| --- | --- | --- |
| Top speed | 16 m/s | 27.8 |
| Pull from rest | 8 m/s², falling off as `1 − 0.7 (s/top)²` | 15 |
| Brake / reverse | 9 m/s² / 5 m/s top | 22 / 10 |
| Turn at full lock | 1.5 rad/s ÷ (1 + speed/40), and only with way on (full from 4 m/s) | 2.6 ÷ (1 + speed/26), full from 5 |
| Nose answers (yaw damping) | 5 | 12 |
| Sideways grip (slide damping) | 3.5: the tail drifts out in a turn | 12, and the tyres hold up to 26 m/s² |
| Coasting | slows at 0.5/s off the throttle (1.2/s with nobody aboard) | — |
| On tow | top × 0.62, pull × 0.45, coasting + 0.8/s | — |

- **Floats** at `WATER_Y` (−2): the hull's root sits 0.05 m above it, with a gentle bob (two sines, ±0.08 m), the nose
  lifting with speed and a lean into the turns. White foam behind it, spray off the bow above 8 m/s.
- **Land stops it** wherever the ground is above the water: three collision circles along the keel are pushed out of
  the island (with its promenade), every `world.lands` box (Prison Island, the causeway) and the mission's swimming
  pier; `world.collideSphere` at 1.8 m above the water stops it at walls (the jetty, bridge piers). Floating things
  (buoys, the island's decor boats, the swimmer, Bella, Burt, Finn) are circles too. A bump bounces back softly (35 %
  of the speed into it), with "BUMP!" and a splash above 3 m/s.
- **Keys**: its own key bar, growing as each control is taught (**W** go → **A/D** steer at the first buoy → **S** slow
  down at the third → **F** throw the ring / hook the rope, only while there is something to throw at → **C** hop out,
  only at the jetty), then **H** leave and **P** pause.
- **Getting out**: only at the jetty (within 9 m of it); anywhere else C puts you straight back in, *"Stay in the boat!
  You can hop out at the jetty."*
- **Camera**: the chase camera follows it like the car. Its ray treats y < 0.3 as the ground, which on the water would
  pull the camera down to the boat; while the hero drives the boat the mission's own `world.rayDist` stops at the
  water instead (removed again when the mission ends).
- **Traffic**: `props.vehicles` in `main.js` makes road cars queue behind the player's vehicles within 13 m ahead in
  their lane. The lanes end 4 m inside the island's edge (|x| ≤ 384, |z| ≤ 888) and the boat's middle stays at least
  1.15 m off the shore (395+), so the boat can only be that close to a car at the very end of a lane, where the cars
  turn round anyway, and then it slows the car to about 7 m/s at most. `main.js` is unchanged; the check counts the
  frames a car would have queued behind the boat during a whole run: none.

## Places

All in `harbour.js` and in `city-map.md` (*On the water*). New: the **swimming pier** off the north promenade (deck
x 306..312, z −920..−898, top 0.5) with Lifeguard Lou, and **Bella's mooring** buoy at (326, −915).

| What | Where |
| --- | --- |
| Start / finish | the Prison Island jetty: the boat at (442, −811.5) facing west, the hero at (447.5, 0.5, −811.5) |
| Buoy gates (r 4.8 counts, buoys 6 m either side) | (422, −812) · (414, −850) · (414, −890) · (394, −926) · (354, −940) |
| The swimmer | starts 12–18 m from the drop at (309, −925), within ±0.8 rad of due north, drifting outwards at 0.4 m/s (stops 45 m out) |
| Bella | 85–115 m from her mooring, within ±0.55 rad of due north, facing any way |
| Burt | round (482, −882), r 36, at 8.5 m/s; Finn round the same middle at r 13, 0.35 rad/s |
| The way home | via (436, −846) off the island's north-west corner when the boat is out in the bay |

## Stages

| # | Stage | Objective text | Done when |
| --- | --- | --- | --- |
| 1 | `board` | 🚤 Hop in the police boat (C) | the hero drives the boat; *"Hold W to go! Drive through the buoys."* |
| 2 | `buoys` | 🛟 Drive between the buoys (n/5) | through all five (a pulsing yellow ring marks the next; DING!); A/D taught at the first, S at the third |
| 3 | `swimmer` | 🏊 Go to the swimmer on the lilo · 🐢 Slow down beside the swimmer · 🐢 A little closer, slowly… · 🛟 Press F to throw the ring! | F within 9 m and under 4 m/s: the ring flies to her. From further (up to 20 m) or faster it lands short, splashes and comes back: *"Missed! Get a bit closer, go slowly, and throw again."* |
| 4 | `reel` | 🛟 Pulling the swimmer in… | she is pulled to the boat's side (3.5 m/s) and sits on the back |
| 5 | `drop` | 🏖️ Take the swimmer back to the pier · 🐢 Stop by the end of the pier | within 7 m of the drop under 3 m/s: she hops onto the pier (+3 coins) |
| 6 | `thanks` | — | 3 s, then Bella calls |
| 7 | `bella` | ⛵ Go to Bella's sailing boat · 🐢 Slow down by Bella's boat · 🐢 Closer to the front of her boat… · 🪝 Press F to hook the rope on! | F within 9 m of her bow under 4 m/s hooks the rope (F too fast: *"Slow down first!"*) |
| 8 | `tow` | ⛵ Tow Bella home, slowly! · 🐢 Too fast! Let go of W! | her boat within 10 m of the mooring (+3 coins). The 🪢 Rope meter: the strain grows by 0.3 × (speed − 7 m/s) per second while the rope is tight and eases at 0.5 per second; at 1 the rope snaps, back to `bella` |
| 9 | `moor` | — | she glides in to her mooring, sail full; 2.2 s later the Chief calls in Burt |
| 10 | `burt` | 🚤 Bump Big Burt's speedboat! (n/3) | three bumps (the boat over 3 m/s, 2.5 m/s into him, 1.2 s apart). Each knocks him wide, makes him wobble and zoom off at +4 m/s for 2.5 s, then 12 % slower |
| 11 | `caught` | 🚔 Got him! · 🚤 Pull up next to Burt's boat | his engine stops, hands up, cuffs on after 1.5 s; within 12 m of his bow the rope goes on by itself |
| 12 | `home` | 🚔 Tow Burt back to the jetty · 🚪 Press C to hop out onto the jetty! | the hero hops out at the jetty |
| 13 | `handover` | 🚔 Well done! | Burt hops onto the jetty, cuffed, and follows Guard Gus; 3.5 s later the results card |

## Win, fail and scoring

- **Nothing fails.** A missed ring is thrown again, a snapped rope is hooked on again, Burt just keeps going round, and
  getting out is only possible at the jetty.
- **Win**: "HARBOUR HERO!" celebration, the **Harbour Hero** sticker the first time, 20 coins (plus 3 for the swimmer
  and 3 for Bella).
- **Stars**: ⭐ for finishing, and one more for each of these, up to ⭐⭐⭐ (so any two of the three give three stars):
  🛟 the buoys without a bump (into anything, over 3 m/s), ⛵ Bella towed home without a snap, 🚤 Burt caught within
  1:30 of the Chief's call. The card's note lists the three and says what the next star needs, e.g. *"Next ⭐: tow
  Bella home without snapping the rope"*.
- **Checkpoints**: `start` · `swimmer` (after the buoys) · `tow` (after the swimmer is dropped) · `burt` (after Bella is
  home). A retry from a later checkpoint starts in the boat near that step; the badges earned so far are kept for the
  session. The manager saves the checkpoint in `save.progress.m14.cp`.
- **Seed**: `mulberry32`, from `HarbourPatrol.seed` (the checks), else `?seed=n`, else 1414 under `?test`, else random.
  It places the swimmer (angle, distance, so the way she drifts), Bella (angle, distance, heading), and Burt's and
  Finn's starting angles and Burt's direction.
- **Leaving** (H twice, the pause menu, or the end): the boat, the harbour, the figures and both ropes are removed,
  Finn goes back to his own circle, the camera ray is the World's own again, the hero's own clothes come back, and a
  hero still on the water is put on the jetty.

## Length

Measured on the `?test` seed with the keys (no teleports), from the start to the results card:

| Run | Time |
| --- | --- |
| The check's robot, flat out, everything right first time (`tools/checks/m14.js`) | 2:47 |
| A child-paced robot: two-thirds of top speed, waits for each line to be spoken, one throw from too far, one snapped rope, follows the pointer to Burt | 4:23 (buoys 34 s, swimmer 36 s, Bella and the tow 98 s, Burt 37 s, home 33 s) |

Both robots know exactly where everything is and never overshoot; a 7-year-old who misses a buoy and comes round
again, or needs a few goes at stopping beside the swimmer, will take longer, so about 5–7 minutes. The drives between
the steps are short: 40 m to the swimmer, about 100 m to Bella, about 150 m to Burt and 80 m back to the jetty.

## Files

| File | What |
| --- | --- |
| `src/missions/m14-harbour/index.js` | the mission: stages, teaching, the ring and the rope, strain and snap, Burt's bumps, the tow home and hand-over, stars, checkpoints, seed, clean-up |
| `src/missions/m14-harbour/boat.js` | `PoliceBoat` (handling, land and walls, bumps, bob, wake, seat, exit at the jetty) and `offLand` / `landRects` |
| `src/missions/m14-harbour/harbour.js` | the places, the buoys and the swimming pier, the swimmer on her lilo, Bella's sailing boat, Burt's speedboat, the looks of the swimmer, Lifeguard Lou and Bella |
| `tools/checks/m14.js` | the boat (floats, W, steering and drift, the shore, the causeway, Prison Island, the jetty), a whole run with the keys (each control taught, a missed and a good throw, the drop, too fast and slow by Bella, a snap and a re-hook, the mooring, three bumps, the tow home, hop out), the results card, clean-up, no traffic queuing, a checkpoint retry, the seed, H |
