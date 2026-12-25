# Side quest — Sky Tour (fly the helicopter)

| | |
| --- | --- |
| id / folder | `sq-heli` · `src/missions/sq-heli/` + `src/vehicles/heli.js` · check `tools/checks/sq-heli.js` |
| Hero | the player in a pilot's helmet (costume `pilot` while flying) |
| Vehicle | `helicopter` model (reference `police-station-helicopter-garbage-truck.png`) with **its own flight physics** written by this worker in `src/vehicles/heli.js`, implementing the `Vehicle` interface so the garage can enter/exit it |
| Starts at | `helipad` beacon (police station yard) |
| Cost / reward | free · sticker **Wings** · after the tour the helicopter stays enterable for free flight |
| Uses | garage (custom vehicle), camera (profile + free look), input (`up`/`down`), world (collisions, `rayDist`), props (blimp, hot-air balloons, Ferris wheel positions), items.hoop, ui (markers, counter), npc (Captain Kite) |

## Flight model (`heli.js`, kid-friendly)

| Control | Keyboard | Gamepad | Effect |
| --- | --- | --- | --- |
| Forward / back | W / S | left stick up/down | tilt nose down/up → accelerate forward/back (max 30 m/s forward, 10 back) |
| Turn | A / D | left stick left/right | yaw rate up to 1.4 rad/s, the body banks into the turn |
| Up | Space | A | climb up to 10 m/s |
| Down | Shift | B | sink up to 8 m/s |
| Look | mouse / Q E | right stick | camera only |
| Get out | C | Back | only when landed |

- **Auto-hover**: with no input the helicopter levels and holds height (no drift). No stalls, no crashes.
- Height limits: 0 – 220 m. Below 25 m above ground: rotor wash dust rings (fx.dust) and trees sway.
- **Collisions**: sphere r 3.5 against `world.collideSphere` — touching a building gives a soft bounce, *BONK!*, no damage.
  The rotor never clips (camera pushes in like today's chase cam).
- Rotor: spins up over 2 s when you get in (`rotor(on, rpm)` sound rising), spins down when you land and get out.
- Shadow blob on the ground under it (like the car) so kids can judge height.
- **Landing**: touching ground/helipad/rooftop with vertical speed < 3 m/s and level → `landed` (skids settle).
  Faster → bounce up 2 m (*boing*), no damage.
- Camera profile: 18 m behind, 6 m above, FOV 70; the camera tilts with climb/sink.

## The tour

> **Captain Kite (radio, pitch 1.0):** "Ready for take-off? Fly through all the hoops and land back on the H!
> Space goes up, Shift goes down, W flies forward."

Eight glowing hoops (15 m ring, Easy 20 m), one at a time, the next one shown with a primary marker and a minimap
icon; passing through (crossing the ring plane inside the radius) → *DING* + confetti burst.

| # | Hoop | Where (x, y, z) | Notes |
| --- | --- | --- | --- |
| 1 | Warm-up | above the helipad, 25 m | teaches Up |
| 2 | Tower | beside the Big Tower at 150 m (40, 150, 168) | a big climb |
| 3 | Duck pond | low over the pond, 12 m (0, 12, −322) | the duck quacks |
| 4 | Prison tower | over a watchtower (−360, 30, −865) | searchlight sweeps past |
| 5 | Red bridge | between the north bridge towers (~588, 60, −378) | over the water |
| 6 | Blimp | hangs under the moving blimp (follows `props.blimp`) | a moving target! |
| 7 | Hot-air balloon | under the balloon at (−250, 120, 150) − 18 m | bobs with the balloon |
| 8 | Ferris wheel | in front of the wheel's hub (0, 37, 950) | the wheel lights flash |
| 🏁 | Landing | the helipad H | land softly within 6 m of the centre |

Timer shown only as a best-time record (no fail): on the results card, and on Sky Tour's select card (⏱️ next to the
stars, and "Best time" in the line under the cards).

## Win / fail

Win: all hoops + soft landing on the helipad. No fail. After winning, Captain Kite: *"You've got your wings!"*
and the helicopter can be flown any time from the helipad (enterable like a car). Sky Tour is the flying lesson: the
Big Break-Out (`m10`) and Air Ambulance (`m11`) need it.

## Build list

- `src/vehicles/heli.js` — `HeliVehicle` implementing `Vehicle` (pos, yaw, vel, speed, controls → flight, events,
  seat/exitSpot/inReach, place, dispose). Registers its camera profile.
- `src/missions/sq-heli/index.js` — the tour, hoops, landing check, unlock flag `save.heliUnlocked`.

## Acceptance checks

1. Entering the helicopter on the pad switches to flight controls; Space climbs, Shift sinks, release hovers (height
   drift < 0.5 m over 5 s).
2. Flying into a building bounces back without passing through it.
3. Each hoop counts only when flown through inside the ring.
4. The blimp hoop moves with the blimp.
5. Hard landing bounces; soft landing on the H wins; free flight unlocked afterwards (saved).
6. Getting out in the air is not allowed; on the ground the player stands beside the skids.
