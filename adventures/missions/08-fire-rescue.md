# Mission 8 — Fire Rescue

| | |
| --- | --- |
| id / folder | `m8` · `src/missions/m8-fire/` · check `tools/checks/m8.js` |
| Hero | **Firefighter {name}** — costume `firefighter` |
| Vehicle | `fireTruck` model (reference `fire-truck.webp`), `fireTruck` profile, siren on **R**; turntable ladder with a **water cannon**; an **extinguisher** for on-foot work |
| Starts at | `fireStation` beacon (Fire Station 1, block (1,11)) |
| Requires | `m1` |
| Length | 12–16 minutes (5 calls) |
| Uses | garage, rules (siren pass), props (`yieldTo`, `clearArea`), places (`hydrants`, landmarks with fire slots), camera (`aim`), items (extinguisher, flame), npc (people to rescue, cat), ui (water-tank meter, danger meter), sky (night for call 5) |

## Story

> **Captain Blaze (station speaker, pitch 0.9):** "Fire Station 1, this is real! Firefighter {name}, jump in the
> fire truck. Lights, siren, GO! Put out the fires and keep everyone safe."

## Fire (the thing you fight)

A **fire** is a cluster of animated toy-flame sprites (transparent orange spikes, like the photo) + a smoke column
visible from far away + a flickering orange light (only the 2 nearest fires get a real light). Fires live at
**fire slots** — points on buildings (windows, roofs), cars, bins, trees, food stalls.

| Property | Value |
| --- | --- |
| `hp` | 0 … 100 (size of the flames scales with hp) |
| Growth | +3 hp/s while not being hit by water/foam (max 100) |
| Spread | a slot at 100 hp for 10 s lights its linked neighbour slots at 30 hp |
| Put out | hp ≤ 0 → *PSSSHH*, a white steam puff, the smoke turns white and fades, a soot mark stays for a while |
| Water hit | −25 hp/s while the stream passes within 2.5 m of the slot |
| Foam hit (extinguisher) | −20 hp/s within the foam cone |
| Fairness | fires do **not** grow or spread until the truck is within 150 m (they "wait" for you) |

The **danger meter** for a scene is the sum of all fire hp ÷ (100 × slots). If it stays at 100 % for 5 s → fail.

## Tools

### Water cannon on the ladder (truck)

- Park within 30 m of a fire and stop. Press **Action** → **hose mode**: the camera moves behind the turntable
  (`cam.aim('ladder')`), a crosshair appears.
- Aim with the **mouse** (or A/D turn the turntable, W/S raise/lower the ladder 0–70°). **Space / Shift** extend /
  retract the ladder (0–7 m extra, the firefighter rides the tip). **Hold click or Action** to spray.
- The water is a particle stream with gravity (speed 26 m/s from the nozzle, ~35 m range, arcs down), drawn as
  light-blue streaks + splash puffs where it lands (pooled particles; budget 300).
- **Aim assist** (Easy): the stream bends up to 8° towards the nearest burning slot in view.
- Press **C** (or Action again when not spraying) to leave hose mode.

### Water tank

- 100 units; spraying uses 5/s (20 s of water). Meter `💧` on the HUD.
- **Refill at a hydrant**: park with a hydrant within 8 m (hydrants glow blue when the tank is under 30 %), get out,
  press Action at the hydrant: a hose connects (line from hydrant to truck), +25/s, Action again or drive off to stop.

### Extinguisher (on foot)

- Get out of the truck and press Action at the side locker to take the yellow extinguisher.
- Hold Action to spray a white foam cone (6 m, ±20°). Never runs out. For small fires the cannon can't reach well
  (bins, inside the food stall, a car's engine).

### Ladder rescue

- A person (or a cat) waving at a window: extend the ladder so the **tip** is within 1.5 m of the window marker and
  hold Action 2 s → they climb into the basket; lower the ladder fully → they climb down, *"My hero!"*.

## The five calls

Every call: alarm bell at the station → *"Call {n}: {what} at {place}!"* → the big station door rolls up → drive with
the siren on (siren rule as in Mission 3: reds are OK at ≤ 12 m/s) → put out every fire at the scene → *"All clear!"* →
next call starts from where the truck is (no need to drive back), except call 1 which starts in the station.

| # | Call | Place | Fire slots | You learn | Twist |
| --- | --- | --- | --- | --- | --- |
| 1 | "Smoky bin" | park near Frank's Hot Dog Hut | 1 bin (60 hp) | the **extinguisher** on foot | Frank waves you over; nothing spreads |
| 2 | "Car on fire" | street 12 by the Big Tower (`N(4,12)` → `N(5,12)`) | 1 car engine (100 hp) + 1 nearby bin | **hose mode** from the truck | traffic is cleared round the car (`props.clearArea`) |
| 3 | "Kitchen fire" | **Rocket Diner** (block (7,11)) | 2 upstairs windows + the rocket sign on the roof | **ladder height** | the windows are linked: one spreads to the other if you wait |
| 4 | "Warehouse blaze" | **Brick Box Warehouse** (block (1,8)) | 5 windows on 3 floors, linked in a chain | **refill at a hydrant** (the tank is not enough), **ladder rescue** of a worker on the 3rd floor | biggest fire; Boss Bea worried outside |
| 5 | "Fireworks oopsie" | pier entrance / south promenade (0, 890) 3 food stalls (spawned by this mission, striped awnings) + 1 palm tree | everything together | **night**; when the last fire is out, real fireworks over the Ferris wheel |

Checkpoints `call1` … `call5` (truck placed 200 m from the scene, tank full, siren on).

## Win

Call 5 cleared → fireworks → back at the station Captain Blaze rings the bell three times: *"Best firefighter in
Brick City!"*

## Fail and retry

| Fail | Text | Hint | Restart |
| --- | --- | --- | --- |
| Danger meter at 100 % for 5 s | "The fire got too big!" | "Spray the biggest flames first. Fill up at a hydrant when the water runs low!" | the same call |
| Truck left behind (> 150 m and not at a hydrant/fire) | "Don't forget your fire truck!" | — | the same call |

## Score

| Stars | When |
| --- | --- |
| ⭐⭐⭐ | no fire ever spread, and the person and cat rescues done in under 20 s |
| ⭐⭐ | ≤ 2 spreads |
| ⭐ | finished |

Coins: 25 + 5 per star. Sticker: **Golden Helmet**.

## Tuning

| Knob | Easy | Normal |
| --- | --- | --- |
| Growth | +2 hp/s | +3 hp/s |
| Spread timer | 15 s | 10 s |
| Water hit | −30 hp/s | −25 hp/s |
| Aim assist | 8° | 3° |
| Tank | 120 | 100 |
| Danger fail time | 8 s | 5 s |

## Voice lines

- Captain Blaze: "Lights, siren, GO!" · "Press Action to use the water cannon." · "Aim at the bottom of the flames!" · "Water's low — find a blue hydrant!" · "Someone's at the window! Raise the ladder!"
- People: "Help! Up here!" · "My hero!" · "Thank you, firefighter!"
- Frank: "My bin is smoking! Too many hot-dog wrappers!"

## Build list

- `src/missions/m8-fire/index.js` — calls, alarms, win/fail.
- `src/missions/m8-fire/fire.js` — Fire slots: flames (instanced sprites), smoke, light pool, growth/spread, steam.
- `src/missions/m8-fire/hose.js` — hose mode, ladder control, water particles, hit tests, aim assist, tank, hydrant refill.
- `src/missions/m8-fire/extinguisher.js` — on-foot foam.
- `src/missions/m8-fire/rescue.js` — window rescues.
- `tools/checks/m8.js`.

## Acceptance checks

1. Call 1: extinguisher taken from the locker; foam puts out the bin (hp 60 → 0 within ~4 s).
2. Hose mode only when stopped within 30 m; the stream arcs with gravity; hitting a slot lowers its hp.
3. Tank drains while spraying; refilling at a hydrant raises it; driving away disconnects the hose.
4. Linked slots spread after the spread timer; fires do not grow before the truck is within 150 m.
5. Ladder tip near the window + hold Action rescues the worker.
6. Danger meter at 100 % → fail; retry restarts the call with a full tank.
7. Call 5 sets night and fires the fireworks; win; quit removes every fire, particle, hose and NPC.
8. Performance: 10 burning slots on screen keep the Low preset above 30 fps in the headless check (draw calls < +20).
