# Side quest — Balloons for Pip

| | |
| --- | --- |
| id / folder | `sq-balloons` · `src/missions/sq-balloons/` · check `tools/checks/sq-balloons.js` |
| Hero | the player (on foot, or driving with balloons tied to the roof) |
| Starts at | `balloons` beacon (Bella's Balloons cart on the pond's south shore) |
| Cost / reward | 5 🪙 · 10 🪙 back from Pip's parents · sticker **Party Star** · a **party hat** for the hero (cosmetic, kept) |
| Repeatable | yes (new colour list each time) |
| Uses | npc (Bella, Pip, party kids), items (balloon, balloonBunch, party), places (`balloons`, `pipsHouse`), player (`carry`, gravity tweak), garage (roof attachment), ui (invitation card, counter), fx (confetti) |

## Story

> **Bella (pitch 1.4):** "Pip is having a birthday party today! Pip's invitation says which balloons to bring.
> Pick the right colours and get them there without popping them!"

## Flow

| # | Stage | What happens |
| --- | --- | --- |
| 1 | `invite` | Action at Bella's cart: the **invitation card** pops up with the colours to bring, drawn as balloons with numbers — Easy: 2 🔴 red, 2 🔵 blue, 1 🟡 yellow (5 balloons); Normal adds 🟢 and 🟣 (7). Pay 5 🪙. |
| 2 | `pick` | The cart's big bunch floats above Bella. Look at a balloon and press Action to take it, or use `ui.choose` colour buttons (keys 1–4). Counter: `🔴 1/2 🔵 0/2 🟡 0/1`. Wrong colour: Bella: *"That one's green! We need red."* (the balloon goes back). Counting + colours practice. |
| 3 | `carry` | Take them to Pip's house (`pipsHouse`, ~420 m away, primary marker + route). |
| 4 | `party` | Walk into the party garden ring. The kids cheer, the balloons are tied to the party table, cake candles light, confetti, Pip: *"Best party EVER!"* +10 🪙, party hat. |

## Carrying balloons

- **On foot**: the bunch floats above the hero's hand on strings that sway (springy). Gravity for the hero is reduced
  to 60 % while holding 3+ balloons — jumps float down slowly (`player` gravity multiplier; WP-B exposes it with
  `jumpMul`/`gravMul`). Kids love floating off the kerb.
- **In a vehicle**: getting into any car ties the bunch to its roof (it bobs and leans in the wind; at turbo the
  strings stretch back).
- **Popping**: each collision pops **one** balloon with a loud *POP* and a little rubber puff:
  - on foot: hitting a wall while running, or a tree/lamp post brushing the bunch above 3 m;
  - in a vehicle: any `bonk` or `hit` event, or driving under the bridge-deck / low obstacles.
- Arriving with at least **3** balloons (Normal: 5) of any colours counts; otherwise Bella says *"Come back, I'll give
  you more!"* — the missing ones are free on the second try.

## Win / fail

Win: party reached with enough balloons. No fail; if all balloons pop the quest returns to stage 2 for free.

## Build list

- `src/missions/sq-balloons/index.js` (flow), `cart.js` (Bella's cart, the bunch with picking), `party.js`
  (party garden: table, cake, banner, kids), `strings.js` (rope physics for the bunch, roof attachment, popping).

## Acceptance checks

1. The invitation lists the colours; picking the wrong colour is refused; the right counts complete stage 2.
2. Holding 3+ balloons lowers gravity; dropping below 3 restores it.
3. A crash in the car pops exactly one balloon.
4. Arriving with ≥ 3 balloons wins and gives the party hat; with 2 it sends you back for free refills.
