# Brick City Adventures

An open-world toy-city adventure for kids. Walk around a big island city, hop in your car and drive anywhere.

This is the base for the game: the city, the player, the car, traffic, people, day and night, menus and the minimap. Missions, cut-scenes, car chases and side quests get built on top of it.

The city, engine and tooling started as a copy of the `spidey` project ("Web Hero: Silly City") with its web-swinging hero, villains, friends and headquarters taken out.

## Play

Double-click **`Play.bat`** (or open `index.html` in Edge/Chrome). No install, no internet needed.
Press **F11** or use *Pause → Full screen* for the best view.

## Controls

| Action | Keyboard / mouse | Gamepad |
| --- | --- | --- |
| Walk | W A S D or arrow keys | Left stick |
| Run | Hold Shift | Hold B / LT |
| Look around | Mouse (or Q / E) | Right stick |
| Jump | Space | A |
| Climb onto low things | Walk into them | |
| Get in / out of your car | C (when you are next to it) | Back or D-pad up |
| Back to the start | H | |
| Pause / options | P or Esc | Start |
| Menus | Mouse, or arrow keys and Space | Left stick or D-pad, then A |
| Mute | M | |

Click / F / Enter (X / RT on a gamepad) is read as an *action* button but does nothing yet: it is free for missions to use.

### Driving

Your car is parked by the kerb right in front of the start building, where you begin.
W / S drive and brake, A / D steer, Shift is turbo, Space is the handbrake, B honks.
Top speed is 100 km/h (122 with turbo). Too much gas in a fast turn makes the car drift; ease off and it grips again.
Pressing **H** takes you back to the start and puts the car back in its parking spot.

## The city

- An island grid of 9 × 21 blocks with avenues running north–south and streets east–west, a big park in the middle, two bridges to the east, a pier with a Ferris wheel to the south, and a tall tower downtown.
- The start building is the one just south of the park (the gold block on the minimap).
- Traffic follows the traffic lights, people walk the pavements, and the sky goes through day, sunset and night (*Pause → Sky* to fix it).
- Graphics quality adapts automatically to the machine (*Pause → Graphics* to force Low / Medium / High).
- Your name and outfit colours are saved. *Pause → Start a new game* resets them.

## Adventures (planned)

The missions and side quests are specified in [`adventures/`](adventures/README.md): eight missions (driving lessons,
taxi, ambulance, prisoner transport, the biker escape, the jailbreak, deliveries, fire rescue) and six side quests,
with a shared foundation split into work packages that can be built in parallel.

## Maths puzzles

The start menu asks the player's age (4–10). Maths questions then appear at the Brick Quiz kiosk on the start plaza,
when paying for a hot dog or an ice cream, and on Mission 7's number-locked doors. They start at the right level for
that age and move on one small skill at a time: counting, adding and taking away, missing numbers, times tables,
sharing (division) and telling the time. See [adventures/side-quests/brick-quiz.md](adventures/side-quests/brick-quiz.md).
The age can be changed under *Pause → 🎂 Age*.

## Changing the game

Source is in `src/`. After editing, rebuild the bundle:

```
npm install
npm run build
```

`npm run play` serves the folder at http://localhost:5173.

| File | What it does |
| --- | --- |
| `src/main.js` | Game flow: save, quality, tutorial hints, menus, main loop |
| `src/world.js` | City layout, buildings and collision |
| `src/props.js`, `src/street.js` | Trees, lamps, traffic, people, park, bridges, pier, street furniture |
| `src/player.js`, `src/models.js` | The player's controller, animation and figure |
| `src/car.js` | The player's car |
| `src/camera.js`, `src/input.js` | Chase camera; keyboard, mouse and gamepad |
| `src/ui.js`, `style.css` | HUD, menus, minimap and an objective pointer (`ui.setWaypoint`) |
| `src/sky.js`, `src/fx.js`, `src/audio.js`, `src/textures.js` | Sky and lighting, particles, synthesized sound, procedural textures |

`node tools/checks/run.cjs` plays the game in a headless browser and checks the moves, the car and the street furniture.
It needs Playwright once: `npm i --no-save playwright && npx playwright install chromium`.
