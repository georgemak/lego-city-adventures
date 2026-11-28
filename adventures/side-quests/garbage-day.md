# Side quest — Garbage Day (Gus is sick!)

| | |
| --- | --- |
| id / folder | `sq-garbage` · `src/missions/sq-garbage/` · check `tools/checks/sq-garbage.js` |
| Hero | the player in Gus's orange overalls (costume `garbage`) |
| Vehicle | `garbageTruck` model — the dark-red truck with the green container from `reference/police-station-helicopter-garbage-truck.png` — `garbageTruck` profile; **bin-lifter arm** on Action |
| Starts at | `depot` beacon (City Depot, block (8,8)) |
| Cost / reward | free · 25 🪙 from Gus · sticker **Clean City** |
| Length | 8–12 minutes |
| Uses | garage, landmarks.depot (gate, dump pit), items (bin `stinky`, trashBag), player (`carry`), npc (Gus sick), ui (stink-o-meter, counter, markers), fx, audio (`flies`, `hydraulic`) |

## Story

> **Gus (sniffling in his pyjamas at the depot window, pitch 0.85):** "Aaa-CHOO! I'm sick, and nobody has
> collected the trash for days. Brick City smells HORRIBLE! Can you drive my garbage truck and clean up the town?"

## The stinky city

When the side quest is offered (and until it is done once), the city has:

- **10 overflowing bins** at kerbs around the island (seeded from a list of 16 spots on different blocks; at least
  3 in the north, 3 in the middle, 3 in the south), each with trash piled on the lid, a banana peel, buzzing flies and
  a wobbly **green stink cloud** above it (sprites, visible from 80 m, also shown as green cloud icons on the minimap
  once the quest starts).
- **6 trash bags** dropped in parks and squares (on the grass, by benches) — places the truck cannot reach well.
- Walking or driving through a stink cloud: the screen edges turn faintly green for a second and a pop says
  *"PEE-YOO!"*. Pedestrians nearby fan their noses (cosmetic, optional).
- A **Stink-o-meter** at the top of the HUD: 😖 → 😊, from 100 % (16 items) down to 0 %.

## Collecting

### Bins — with the truck's arm

1. Drive up so the bin is on the truck's **right side**, within 3.5 m of the arm, and stop (< 0.5 m/s). The bin glows
   and the prompt says *"Press Action to lift!"*.
2. Action → the grey arm swings out, the fork grabs the bin, lifts it over the green container and tips it
   (1.5 s, `hydraulic()` + a crash of trash), shakes it twice, puts it back down empty and clean.
3. The stink cloud pops into sparkles, the flies fly away, the Stink-o-meter drops.

If the bin is on the wrong side or too far: *"Get closer — the bin goes on the right!"* (a ghost outline of where the
truck should be appears on the road for Easy).

### Bags — on foot

1. Get out (C), walk to a bag, Action → carry it in both hands (`player.carry(trashBag, { mode: 'hands', speedMul: 0.8 })`).
2. Walk to the truck's back and press Action → throw it in with an arc (*whump*). Or press Action anywhere to throw
   it 6 m forward — if it lands in the container, *"SLAM DUNK!"* (+1 🪙).

### The container fills up

- The container holds **8 loads** (a bin = 1, a bag = 1). A counter `🗑️ 5/8` on the HUD.
- **Full**: *"The truck is full! Empty it at the depot."* → primary marker to the depot.
- Drive through the depot gate (opens automatically) to the **dump pit**, stop on the ring and press Action:
  the container tips up and the trash slides into the pit (dust, rumble). Counter back to 0.

## Win

All 10 bins and 6 bags collected **and** the last load dumped at the depot. Gus comes out of his office in his pyjamas,
sneezes once more and says *"It smells like flowers! Thank you!"* — the whole city gets a short sparkle wave and the
fresh-air music sting. +25 🪙, sticker. After this, bins stay clean for the rest of the game (the quest can be replayed
with a fresh stinky city from the adventure select screen).

## Fail

None. Leaving the truck for more than 60 s just shows a marker on the truck. Quitting keeps whatever was collected.

## Tuning

| Knob | Easy | Normal |
| --- | --- | --- |
| Bins / bags | 8 / 4 | 10 / 6 |
| Arm reach | 4.5 m | 3.5 m |
| Container | 10 loads | 8 loads |
| Ghost parking guide | on | off |

## Build list

- `src/missions/sq-garbage/index.js` — spots, stink state, collecting, dump, win.
- `src/missions/sq-garbage/arm.js` — bin-lifter animation driving `parts.binArm`/`binFork`, bin attach, tip, return.
- `src/missions/sq-garbage/stink.js` — stink clouds, flies (instanced), screen tint, Stink-o-meter.
- `tools/checks/sq-garbage.js`.

## Acceptance checks

1. Starting the quest spawns the stinky bins and bags at seeded spots; the meter reads 100 %.
2. A bin on the right within reach is lifted and emptied; on the left it is refused with the hint.
3. A carried bag thrown into the container counts; the container full message appears at 8.
4. Dumping at the depot resets the container.
5. Collecting everything and dumping wins; the stink props are all removed.
