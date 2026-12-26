# Mission 13 — Build It! (the building level)

| | |
| --- | --- |
| id / folder | `m13` · `src/missions/m13-build/` · check `tools/checks/m13.js` |
| Hero | **Builder {name}**, with **Foreman Fred** (Mission 7's site boss) |
| Vehicles | a **digger** (tracked excavator), a **dump truck** and a **mobile crane** (new models in `src/vehicles/models/`) |
| Starts at | `buildingSite` (inside the gate, (246.6, 483.6)) |
| Requires | `m7` (Special Delivery) |
| Length | about 6 minutes for a scripted child-paced run with one spill, one drop and one wrong colour. Slower hands with the hook take longer. |
| Uses | `SideQuest` from `sq-kit` (HUD, speech, `kit.addVehicle`/`removeVehicle`/`enter`, the key bar per vehicle, celebrate, coins, stickers, the results card), `makeVehicle` for the truck, Mission 7's Fred and site barrier, `game.quiz` for the maths card |

## Story

> **Fred:** "Hello, Builder {name}! Let's build a playground in the park. First we need sand. Hop in the digger!"

A brick city where nobody ever puts one brick on another is missing its main verb. Fred needs sand for the park's
big lawn and something new built on it. The child digs, hauls and stacks, and **what they build stays in the city**:
a playground the first time, then a statue, then a little bridge. Each replay builds the next plan.

## The machines

| | |
| --- | --- |
| Digger | Tracks, a turret with a glass cab (the hero shows inside), a chunky two-part yellow arm and a toothed bucket. **Hold F**: the arm goes down into the sand and scoops. **Keep holding**: it lifts with the sand showing in the bucket. **A/D** turn the turret (slower while the arm is down). **Let go**: the bucket tips. Over the truck the sand goes in; over the pile it goes back; anywhere else it spills in a little heap that can be scooped again. Key bar: **F hold to dig, let go to drop · A/D turn · C get out · P pause**. |
| Dump truck | A yellow cab and an orange bed that fills in three steps (the sand heaps up on the third). Drives like the hero car (top speed 15, turbo 19). **F** in the ring tips the bed, and the sand pours out behind. Key bar: **W/S drive · A/D steer · F tip the sand · C get out · P pause**. |
| Mobile crane | A truck with outriggers, a turntable with a glass operator cab and a telescopic boom. It is Air Ambulance's winch turned into a crane: **W A S D** move the boom tip over the ground as seen from the camera (W away from you, A to the left). The hook hangs from it on a pendulum: it swings behind and settles. **F** grabs from a pallet or puts down on a spot. The hook goes down only once it is steady, like the winch. Key bar: **W A S D move the hook · F grab / put down · C get out · P pause**. |
| Cameras | In the digger and the crane the camera stands still where it sees everything: the digger, its pile and the truck from the west; the build, the pallets and the hook from the east. It blends in and out over 0.8 s. The tip is watched from the side. Driving uses the normal chase camera. |

The site's little parked excavator (Mission 7's prop) has the day off: it is hidden, and its collider removed, while
the mission runs. The site barrier stays up. Both come back afterwards.

## Stages

| # | Stage | Objective text | Done when |
| --- | --- | --- | --- |
| 1 | `board` | 🚜 Get in the digger | in the digger (C). Only the digger is offered: the truck stays locked until it is full. |
| 2 | `dig` | 🚜 Fill the truck with sand · n/3 | three scoops let go over the truck. Prompts teach one thing at a time: "Hold F to dig", then "Keep holding F · ⬅️ A turn to the truck", then "Let go of F!" over the truck. |
| 3 | `toTruck` | 🚚 Get in the dump truck | in the truck (checkpoint `haul`) |
| 4 | `haul` | 🚚 Drive the sand to the park · 🟡 Stop in the yellow ring | an arrow and a minimap icon lead to the ring (5 m) south-east of the plot. Inside the ring, in either direction, the prompt says "Press F to tip the sand!". |
| 5 | `tip` | 🚚 Tipping the sand… | the bed tips, the sand pours out into a heap, Fred spreads it with a whoosh into the plot's sand bed (checkpoint `stack`) |
| 6 | `toCrane` | 🏗️ Get in the crane | in the crane. The plan card is on screen. |
| 7 | `stack` | 🧱 Build it like the plan · n/N · ✋ Hold steady… | every slot filled in order, the next one glowing. Prompts teach one thing at a time: "W A S D move the hook", "🪝 Move the hook over a pallet", "🪝 Press F to grab a brick", "✨ Move the brick over the glowing spot", "🧱 Press F to put it down". |
| – | `maths` | — | ages 7–10, halfway through: "how many more bricks to finish?" (+2 coins if right) |
| 8 | `done` | — | the results card. F closes it, back to free play. |

### The hook (Air Ambulance's winch rules)

- **Move:** the boom tip moves at 4.2 m/s and eases in and out, over an area round the plot. The crane slews,
  raises and telescopes its boom to follow.
- **Lower:** F on a pallet or the spot pulls the tip there. The hook goes down only once it is **steady** (it swings
  less than 0.35 m and moves less than 0.9 m/s), then grabs or lets go, and comes back up.
- **Steady:** swinging is damped more while the hook is going to a spot, so waiting always works.
- **Kind aim:** the pallet and the spot count whichever is nearer, the hook or the boom tip. Grab within 1.9 m of a
  pallet. Within 2.2 m of the glowing spot a brick **snaps** exactly onto it with a squash, a sparkle and dust.
- A white ring on the ground under the hook, and a thin line down to it, show where it will land. They turn green
  over a good place.

## The plans (`plans.js`)

| Build | First time? | Bricks | Extras when finished |
| --- | --- | --- | --- |
| 🛝 Playground | 1st | 6 (3, 2, 1) | a slide, a flag in the first brick's colour, a swing set |
| 🗿 Statue | 2nd | 5 (2, 2, 1) | a face, a crown, arms in the third brick's colour, flowers |
| 🌉 Little bridge | 3rd | 6 (two piers of 2, a deck of 2) | a little stream, banks, three steps up each side, railings |

The 4th run builds the playground again, and so on. Colours are red, blue and yellow.

- **Ages 4–6** (`save.age` ≤ 6): the colours make a pattern (AB, AAB or ABC repeated). The last brick on the
  card is a white ❓ (also shown in the world over its slot): what comes next? No maths card.
- **Ages 7–10:** a random mix of at least two colours. Halfway through (after ⌊N/2⌋ bricks), the maths card asks how
  many more bricks finish it, at the child's level:
  - "missing to 10" if they know it;
  - otherwise a take-away (`minus`);
  - otherwise counting (`count`).
- Each pallet holds one brick of its colour more than the plan needs, so there is always a choice to make. The
  pallet colours are shuffled.

### The plan card

A picture, never words: the build's shape in its colours, as the crane camera sees it (left to right, bottom to top,
like reading). Under it is a strip of the bricks in the order they go on: placed ones get a ✓, the next one
bounces. Then the plan's icon and 🧱 placed/N.

## No hard fail

- Spilled sand stays where it fell, and the digger scoops it up again (spills are checked before the pile).
- Letting go over the pile puts the sand back, with no oops.
- **Drop** (F away from everything): the brick falls and **hops back** to its pallet along an arc.
- **Wrong colour** on the spot: it is not placed. Fred names the right colour (for ages 4–6: "Look at the pattern
  again!"), and the brick hops home.
- F over a pallet puts the brick back on its own pallet, with no oops.

## Win and scoring

- **Oopses:** a spill, a drop or a wrong colour.
- **Stars:** 0–3 oopses ⭐⭐⭐, 4–6 ⭐⭐, more ⭐.
- **Coins:** 20 for the win, +2 for a right maths answer.
- **Win:** the finished build replaces the outline: the bricks, its extras and colliders (you can climb it).
  - The celebration names it and teases the next plan ("next time: 🗿 a statue").
  - The **Master Builder** sticker is given the first time.
  - The results card shows the stars, the coins and a note: "🛝 Built with 2 oopses!", or "5 oopses · 3 or fewer for
    ⭐⭐⭐".
- **Checkpoints** `start`, `haul`, `stack`:
  - `haul` starts in the full truck at the site.
  - `stack` starts in the crane at the plot, with the sand down and the plan on screen.
  - A retry keeps the plan's colours and the oopses counted up to that checkpoint.

## It stays

`save.builds` is a list of colour lists, one per finished build, oldest first. Build *i* stands on plot *i* mod 3, on
the west half of the park's big lawn (city-map.md):

- the playground at (−24, −120);
- the statue at (−24, −142);
- the bridge at (−24, −164).

`BuildIt.decorate(game)` (called once at load) shows the newest build on each plot, with its colliders, in free
play. A replay hides the old build on its plot while it builds there again, and puts it back if the child leaves.

## Seeded

The plan's colours and the pallets' order use `mulberry32`: `BuildIt.seed`, else `?seed=…`, else 1313 under `?test`,
else random.

## Traffic

- The truck drives on the roads. For the length of the mission it is added to `props.vehicles` (the list AI traffic
  queues behind), driven or parked, and removed afterwards.
- The digger stands inside the site fence and the crane on the park lawn, so traffic never meets them.

## Files

| File | What |
| --- | --- |
| `src/missions/m13-build/index.js` | the mission: stages, digging rules, the haul and tip, the crane stacking (grab, snap, drop, wrong colour, hops home), the maths card, the win, checkpoints, cleanup |
| `src/missions/m13-build/machines.js` | the digger and the crane as kit vehicles (`Machine`, `Digger`, `Crane`: arm states, hook pendulum, keys) |
| `src/missions/m13-build/plans.js` | the three plans, plots, brick mesh, the finished builds and their extras, the city's builds (`decorateBuilds`), the picture plan card |
| `src/vehicles/models/excavator.js` | the digger model and its arm poses (`DIG`) |
| `src/vehicles/models/dump-truck.js` | the dump truck model (tipping bed, sand load) |
| `src/vehicles/models/mobile-crane.js` | the mobile crane model (turntable, telescopic boom, hook, cable) |
| `tools/checks/m13.js` | the start at the site, the digger keys and camera, scoop / spill / rescoop, three loads, the truck in traffic, the tip in the ring only, the crane keys and swing, the picture card, drop and wrong colour hop home, the snap, the maths card, the win and results card, cleanup, the build after a reload, the next plan, checkpoints, the ages 4–6 pattern, the seed |
