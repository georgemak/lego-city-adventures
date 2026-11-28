# Side quest — Frank's Hot Dog

| | |
| --- | --- |
| id / folder | `sq-hotdog` · `src/missions/sq-hotdog/` · check `tools/checks/sq-hotdog.js` |
| Hero | the player on foot |
| Starts at | `hotDog` beacon (Frank's Hot Dog Hut on the park's south pavement, a short walk from the start building) |
| Cost / reward | 3 🪙 · **Power Pup** buff (45 s) · sticker **Top Dog** |
| Repeatable | yes |
| Uses | npc (Frank), items.hotDog, player (`carry`, `speedMul`, `jumpMul`), ui (`choose`, toast, meter), audio (`burp`) |

## The hut

Owned by this side quest (`src/missions/sq-hotdog/hut.js`): a little red-and-white striped hut with a serving hatch,
a **giant hot dog on the roof** (bun + sausage + mustard zig-zag), a menu board with pictures, two stools.
Frank (`frank` costume) stands behind the counter flipping sausages; steam puffs from the grill.
The hut is always there (it is placed by the side quest's `static decorate(game)` hook at load time, not only while
the quest runs; WP-A calls `decorate` for every registered entry once).

## Flow

| # | Stage | What happens |
| --- | --- | --- |
| 1 | `order` | Walk to the counter, Action. Frank: *"One hot dog coming up! What do you want on it?"* |
| 2 | `toppings` | `ui.choose` with big picture buttons (keys 1–4 or click): **Ketchup**, **Mustard**, **Onions**, **Pickles**, then **Done**. Up to 3 toppings; each pick adds it to the hot dog shown in a close-up panel with a squirt sound. |
| 3 | `orderOfTheDay` | The menu board shows today's special (random 2 toppings, e.g. 🍅 + 🧅). If the kid's hot dog matches it exactly: *"The special! You get a coin back!"* (+1 🪙). A tiny matching game. |
| 4 | `eat` | The hero holds the hot dog (`player.carry(hotDog, { mode: 'hands' })`). Press Action 3 times: chomp, chomp, chomp (bites disappear from the model, crumbs particles). *"YUM!"* |
| 5 | `buff` | **Power Pup** for 45 s: run speed ×1.25, jump ×1.2 (`player.speedMul`, `player.jumpMul`), little yellow sparkles at the feet, a 🌭 timer meter. When it ends: a big funny burp. |

## Fun extras

- Eating a second hot dog within 60 s refreshes the buff; a **third** one: the hero's tummy rumbles and Frank says
  *"Maybe that's enough, champ!"* (no buff, just a laugh). Ties in with ambulance call 3.
- Honking a car horn next to the hut makes Frank wave.

## Win / fail

Win: hot dog eaten (sticker the first time). No fail. Not enough coins: Frank gives a free *mini* hot dog once per day
(in-game, i.e. once per session) with a 20 s buff.

## Build list

- `src/missions/sq-hotdog/index.js` (flow), `hut.js` (hut + Frank + grill steam).

## Acceptance checks

1. Action at the counter opens the topping chooser; keys 1–4 pick toppings; the model shows them.
2. Matching the special refunds 1 🪙.
3. Three Actions eat it; the buff raises run speed and jump for 45 s then resets exactly.
4. The hut is present without starting the quest; no collider blocks the park path.
