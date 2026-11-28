# Side quest — Scoops Ice Cream

| | |
| --- | --- |
| id / folder | `sq-icecream` · `src/missions/sq-icecream/` · check `tools/checks/sq-icecream.js` |
| Hero | the player on foot |
| Starts at | `iceCream` beacon (the Scoops van parked by the pier entrance, south promenade) |
| Cost / reward | 3 🪙 · **Bouncy** buff (45 s) · sticker **Brain Freeze** |
| Repeatable | yes |
| Uses | garage (parked `iceCreamVan`, not enterable), npc (vendor `scoops`), items.iceCream, player (`carry`, `jumpMul`), ui (`choose`, meter), fx, audio (`jingle`) |

## The van

The `iceCreamVan` model (WP-D) is parked at the `iceCream` stop with its hatch open and awning out, jingle playing
quietly when the player is within 40 m. It is spawned by this side quest's `static decorate(game)` hook so it is always
there (Mission 6 borrows the same model for Big Burt's getaway — when M6 is running, the parked van is hidden and a
sign says *"Back soon — van borrowed!"*).

## Flow

| # | Stage | What happens |
| --- | --- | --- |
| 1 | `order` | Action at the hatch. Vendor: *"Hello! Cone or cup?"* → `ui.choose`: 🍦 Cone / 🥣 Cup |
| 2 | `scoops` | Pick **3 scoops** one at a time: 🍓 Strawberry (pink), 🍫 Chocolate (brown), 🌿 Mint (green), 🍦 Vanilla (cream). Each pick drops a scoop on the stack in the close-up (plop!). Then ✨ Sprinkles? Yes/No. |
| 3 | `eat` | The hero holds the ice cream. It's sunny, so it **melts**: a drip meter fills over 30 s (night: 50 s). Press Action to lick — 4 licks per scoop, the top scoop shrinks and disappears. Finish all scoops before the meter fills. |
| 4 | `freeze` | Last lick → **BRAIN FREEZE!**: a frosty blue vignette for 2 s, the hero shivers, `fx.pop('BRRR!')`. Then the **Bouncy** buff: jump ×1.4 for 45 s with a *boing* on every jump. |

If the drip meter fills first: the top scoop slides off — *SPLAT* — and a seagull swoops down and steals it
(a little flying bird model that lands, pecks and flies away). *"Oops! Want another one?"* No coins are lost for the
remaining scoops; the buff still comes if at least one scoop was eaten.

## Fun extras

- Rainbow combo (one scoop of each of 3 different flavours + sprinkles) → rainbow sparkles while the buff lasts.
- Eating ice cream while standing on the pier at night: the Ferris wheel lights blink in the scoop colours.

## Win / fail

Win: at least one scoop eaten (sticker the first time). No fail.

## Build list

- `src/missions/sq-icecream/index.js` (flow, melt, buff), `seagull.js`.

## Acceptance checks

1. The van is parked at the pier entrance with the jingle near it; not enterable.
2. Choosing cone + 3 flavours builds the right stack; licks remove scoops.
3. Letting the meter fill drops a scoop and the seagull takes it; the buff still applies with ≥ 1 scoop eaten.
4. The buff raises jump ×1.4 for 45 s and resets exactly.
5. While M6 is running the van is hidden and the sign shows.
