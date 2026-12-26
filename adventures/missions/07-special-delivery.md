# Mission 7 — Special Delivery (the Brick Box van)

| | |
| --- | --- |
| id / folder | `m7` · `src/missions/m7-delivery/` · check `tools/checks/m7.js` |
| Hero | **Courier {name}** — costume `courier` |
| Vehicle | `deliveryVan` model (reference `delivery-van.webp`), `deliveryVan` profile; the **side gate** lifts up, worked by a big red **gate lever** at the front right corner; a red **hand truck** ("wheelbarrow") rides on the back |
| Starts at | `warehouse` beacon (Brick Box Warehouse, block (1,8)) |
| Requires | `m1` |
| Length | 10–14 minutes (tutorial + 5 deliveries) |
| Uses | garage, landmarks (warehouse roller door, fire-station door, Pip's garden gate), places (`ROUTES.m7Deliveries`, shop stops), items (box, handTruck), player (`carry` push mode), npc (shopkeepers), ui (clipboard, timer, choose) |

## Story

> **Boss Bea (warehouse, pitch 1.0):** "Welcome to Brick Box Delivery, {name}! Five shops are waiting for their
> boxes. Lift the gate, load the hand truck, and push the boxes right to the door. Careful — tall stacks wobble!"

## The gates and the hand truck (core mechanics)

### 1. The van's side gate

- The whole right-side panel of the van hinges at the roof and **lifts up like a wing** (`parts.sideGate`, 0° → 110°).
- Only when the van is stopped (< 0.5 m/s). Walk to the **big red lever** at the van's front right corner
  (`parts.gateLever`) and **press Action**: the lever swings up, a hydraulic hiss, and the gate swings up, revealing the
  shelves and the colourful brick mosaic underneath. Press Action at the lever again to close it (the lever goes back
  down). In the driving seat, holding Action 0.8 s while stopped works the gate too.
- At the shelves Action only ever works the shelves (a box on or off), however long it is held, so a child can never
  shut the gate on the boxes by mistake. The shelves stop a step short of the lever, so the two never mix.
- **Driving with the gate open** is the classic mistake: a warning chime and *"Close the gate!"* when the van starts
  moving; above 3 m/s every sharp turn (yaw rate > 0.6 rad/s), kerb bump or crash throws **one box** off the shelf.
  It tumbles onto the road and lies there with a ❗ marker until picked up (on foot: Action → carry it in your arms,
  then Action at the shelf).

### 2. The hand truck (wheelbarrow)

- Take it from the back of the van: Action at the rear (`parts.handTruckMount`). The hero now **pushes** it
  (`player.carry(handTruck, { mode: 'push', speedMul: 0.66, noJump: true })`). Action at the rear again puts it back.
- Load boxes: with the gate open, face a shelf slot and press Action — the box slides onto the hand truck's plate.
  Up to **3 boxes** stacked (the big box counts as 3).
- **Picture matching**: every box has a picture of what the shop ordered (see *Orders and shelves* below).
  The HUD clipboard shows the picture(s) this shop ordered. A wrong box → the shopkeeper: *"That's not mine — I ordered
  the race car!"*, and the box must go back on the shelf.
- **Wobble**: the stack leans when you speed up, stop or turn quickly. Model it as a spring:
  `θ'' = −14·θ − 4·θ' + 0.06·(forward accel) + 0.05·(turn rate × speed)`. If `|θ|` exceeds the limit for the stack
  height (1 box 0.9 rad, 2 boxes 0.6, 3 boxes 0.45) the top box falls off and rolls (`BONK`), and must be picked up and
  put back (Action). Bumping into a wall faster than 4 m/s adds a kick to `θ'`. A wobble meter arcs over the stack.
- Heavy big box: `speedMul 0.5`.

### 3. Doors and gates at the shops

Each address has something to open before the boxes can go in — this is the "lifting gates" part for the kid:

| Place | Gate | How |
| --- | --- | --- |
| Warehouse | roller door (`landmarks.warehouse.rollerDoor`) | hold Action 1.5 s at the crank → door rolls up |
| Toy shop | roller shutter (mission prop) | hold Action 1.5 s → shutter rattles up |
| Building site | barrier arm in the fence (mission prop) | press Action at the button → the arm lifts |
| Car wash shop | none (open door) — the attendant waves you in | — |
| Pip's house | garden gate (`landmarks.pipsHouse.gate`) | press Action → it swings open |
| Fire station | big door (`landmarks.fireStation.doors[1]`) | press the red button → door rolls up |

Gates close again by themselves 20 s after you leave.

### 4. Hand-over

Push the hand truck into the shop's green **drop ring** and press Action: the shopkeeper takes the boxes and signs on
your tablet (press Action → a squiggly signature), *"Thank you!"*, coins.

## Stages

| # | Stage | What happens | Checkpoint |
| --- | --- | --- | --- |
| 0 | `tutorial` | At the warehouse: open the roller door; take the hand truck; push the last box (the toy shop's toy) from the pallet inside to the van; lift the side gate at its lever; put the box on the shelf; return the hand truck; close the gate at the lever. Boss Bea talks through every step. **Skipped once the mission is done** (`save.progress.m7.done`): Bea says one welcome-back line and the run starts in the loaded van at delivery 1. | `start` |
| 1 | `toyShop` | **Tiny Bricks Toy Shop** — 1 toy (classic: race car). Shutter to lift. | `d1` |
| 2 | `buildingSite` | **Building site** — 2 building things (classic: excavator ×2). Barrier arm. The path to the site hut crosses sand (hand truck slower). | `d2` |
| 3 | `carWash` | **Bubbles Car Wash shop** — 2 cleaning things (classic: sponge ×2). The attendant and mascot cheer. | `d3` |
| 4 | `pip` | **Pip's House** — 3 presents (classic: spaceship, teddy, party) for Pip's birthday — the tall-stack wobble test up a garden path with a little step. Pip jumps for joy. | `d4` |
| 5 | `fireStation` | **Fire Station 1** — the **big box** (classic: fire truck). Open the big door. Then pick up an empty crate to bring back. | `d5` |
| 6 | `return` | Drive back to the warehouse dock and park in the bay. | — |

For each delivery stage the flow is the same: drive → park in the yellow **delivery bay** at the kerb (bonus ✓ if
fully inside and stopped) → get out → lift the side gate at its lever → hand truck → pick the right boxes → open the
shop's gate → push to the drop ring → sign → put the hand truck back → close the side gate at the lever → next address
appears.

### Orders and shelves

Each run picks new orders and new shelf places from a seeded generator (mulberry32), so a child who plays again finds
different boxes. Each shop orders from its own things, all different within one order:

| Shop | Picks from |
| --- | --- |
| Toy shop (1) | race car, robot, ball, train, dinosaur, puzzle |
| Building site (2) | excavator, bricks, hammer, spanner, toolbox |
| Car wash shop (2) | sponge, soap, shampoo, broom |
| Pip's house (3) | spaceship, teddy, party, present, balloon, unicorn, crown |
| Fire station (big box) | fire truck, fire extinguisher, helmet, siren |

- The eight small boxes ride two to a shelf column, the one for the earlier stop on top, so at every stop a hand reaches
  the wanted boxes without moving another. The toy shop's box is always on top: in the tutorial its slot is the one
  left free.
- The seed: the class's `static seed` (tests), then `?seed=n`, then **7007 under `?test`**, which plays the classic
  run (the orders in brackets in *Stages*, the shelves as they always were), else random.
- A retry, and a fresh start at a checkpoint (pause menu, select screen), keep the run's orders: the seed is saved in
  `save.progress.m7.seed`. Starting from the beginning picks a new one.

## Win

The van parked at the warehouse dock after delivery 5. Boss Bea: *"Every box delivered! You're our best courier!"*
— confetti made of little bricks.

## Fail and retry

The mission is mostly gentle; the one fail is the shop closing.

| Fail | Text | Hint | Restart |
| --- | --- | --- | --- |
| Delivery timer ran out | "Oh no, the shop closed!" | "Close the van gate before you drive — then you won't drop boxes!" | that delivery's checkpoint (van in the previous bay, gate shut, boxes back on the shelves) |

Timer per delivery (from the moment the address appears): `60 + roadDistance / 8` s (× `assist`), shown as
*"Shop closes in 2:10"*. Dropped boxes and wrong pictures cost time, not the mission.

## Score

| Stars | When |
| --- | --- |
| ⭐⭐⭐ | no box fell off (wobble or open gate), every picture right the first time |
| ⭐⭐ | ≤ 2 dropped boxes |
| ⭐ | finished |

Coins: 20 + 5 per star (+1 per perfect parking). Sticker: **Brick Box Courier**.

## Tuning

| Knob | Easy | Normal |
| --- | --- | --- |
| Wobble limits (1/2/3 boxes) | 1.0 / 0.7 / 0.55 rad | 0.9 / 0.6 / 0.45 rad |
| Hand-truck speed | ×0.7 | ×0.66 |
| Timer | `75 + d/7` | `60 + d/8` |
| Boxes thrown by an open gate | every 2nd sharp turn | every sharp turn |

## Voice lines

- Bea: "Welcome back, {name}! The van is all loaded. Follow the orange arrows to the toy shop!" (once finished) ·
  "Press Action at the big red lever to lift the gate!" · "Take the hand truck from the back." · "Match the picture on the clipboard!" · "Slow and steady — don't let the boxes wobble!" · "Close the gate before you drive!"
- Shopkeepers: "My race car is here!" (the toy's name) · "Just what we need! Brilliant!" · "Bubbles for everyone!" · "Happy birthday to ME!" (Pip) · "Woo-hoo, a new fire truck!" (the big box's name)
- Courier tips on mistakes: "Oops, a box fell! Pick it up with Action."

## Build list

- `src/missions/m7-delivery/index.js` — stages, timers, hand-over, signature.
- `src/missions/m7-delivery/gate.js` — side-gate control, box-loss rule while driving.
- `src/missions/m7-delivery/handtruck.js` — push mode, stacking, wobble spring, falling boxes, pickup.
- `src/missions/m7-delivery/shops.js` — toy-shop shutter, building-site fence/barrier/excavator, drop rings, shopkeepers.
- `tools/checks/m7.js`.

## Acceptance checks

1. Tutorial: the roller door opens on hold; the side gate opens on its lever, only while stopped; Action held 2 s
   anywhere at the shelves never works the gate; the box ends on a shelf.
2. Driving at 5 m/s with the gate open and turning sharply drops one box on the road with a marker; picking it up works.
3. Wobble: a scripted sharp turn with 3 boxes drops the top box; a slow walk with 3 boxes does not.
4. A wrong picture is refused; the right one is accepted and signed.
5. Each shop's gate opens and its collider no longer blocks the path.
6. Timer expiry → fail card; retry restores the van, gate and shelves.
7. All deliveries + return → win; quit → van, hand truck, boxes, shop props removed, landmark gates closed.
8. Two seeds give different orders and shelves; every order is from its own shop; no wanted box is under one for a
   later stop; a retry and a fresh start at the checkpoint keep the orders; `?test` plays the classic run.
9. A whole run on a random seed goes through; once the mission is done, starting again skips the tutorial with one
   welcome-back line.
