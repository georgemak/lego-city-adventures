# Mission 12 — The Brick Trail (the detective chapter, on foot)

| | |
| --- | --- |
| id / folder | `m12` · `src/missions/m12-trail/` · check `tools/checks/m12.js` |
| Hero | **Detective {name}**: a tan coat, a brown cap and a big magnifying glass. **Chief Marlow** gives the case and talks on the radio; **Frank**, **Milo** (a kid at the car wash) and the **Rocket Diner's cook** are the witnesses |
| Vehicle | the police car (`PatrolCar` of Mission 6, added with `kit.addVehicle`), driven between the four places; the searching is on foot |
| Starts at | `policeStation`, on foot by the Chief, the police car parked in the yard |
| Requires | `m4` (Prisoner Transport) · unlocks `m6` (Jailbreak Patrol). The Great Escape (`m5`) is not needed |
| Length | about 6–7 minutes for a child (measured with a bot that walks, waits for every voice line and answers the maths card at once: 4 min 50 s driving at two-thirds of top speed, 6 min 25 s at half speed) |
| Uses | `SideQuest` from `sq-kit` (HUD, the picture card, `kit.addVehicle`/`removeVehicle`/`enter`, `win()` with the results card, celebrate, stickers), `Actor` (Mission 4), `Figure` and `emojiSprite` (kit bits), `Beacon` (Taxi Dash), the siren and `makeWay` (Mission 4), the van's door panel (`buildPoliceVan().parts.panel`, as Mission 5 tears it off), Rusty's Secret Garage and its roll-up door (Mission 5), `game.quiz` with a `count` question |

## Story

> **Chief Marlow (pitch 0.8):** "Detective {name}! Rusty got away from the police van on the way to Brick Rock!
> Someone pulled the van door right off. Drive to the door, and look for clues!"

The lines fit both ways through the police chapter: after Prisoner Transport Rusty sits in Brick Rock, and whether or
not the child then played The Great Escape, the Chief tells what happened: she got away while being moved. The case
finds her and Raven in the Old Garage with the stolen bricks, and they go back to Brick Rock, where Big Burt and
Sticky Flo are already in the next cell. That sets up Jailbreak Patrol.

No clock, no way to fail, nothing to read: every place has a glowing spot or a ❓, every find adds a picture to the clue
board, every step is said out loud. It is the first adventure a 4-year-old can finish alone.

## Places

The hero drives between the places and walks only at each one (walks measured with the bot, there and back to the car).

| # | Place | Car stops (within 30 m of) | On foot | Walk |
| --- | --- | --- | --- | --- |
| 0 | Police Station | — | the Chief (−160.5, 412) → the police car (−152, 404) | 10 m |
| 1 | 🚪 The van door, avenue 6 across from the park | (134.4, −166), northbound kerb | the door (134.2, −186) and three clues | 121 m |
| 2 | 🌭 Frank's Hot Dog Hut | (48, −50.4), street 10 westbound kerb | Frank at the counter (20, −58.4), Milo on the car wash's north pavement (64, −29.5) | 122 m |
| 3 | 🚀 The Rocket Diner | (201.6, 82), avenue 7 southbound kerb, across from the diner | the cook outside the door (223.5, 76) | 46 m |
| 4 | 🧱 The brick trail, street 20's south pavement | (236, 806.4), street 20 eastbound kerb | 5–8 bricks from x 228 to x 330, then the garage door (336, 809.6) | 117 m |

Drives: station → door 835 m, door → hut 245 m, hut → diner 325 m, diner → trail 745 m (2.15 km in all). The
witnesses are the ones the audit names: the hut and the car wash share one stop, and the diner is on the way south.

## Stages

| # | Stage | Objective text | Done when |
| --- | --- | --- | --- |
| 1 | `brief` | 🚓 Hop in the police car (C) | in the police car; the barrier lifts for it |
| 2 | `drive` | {icon} Drive to {place} (🚓 Get in the police car (C) when out of it) | within 30 m of the place's car stop; the screen arrow and a yellow beacon show it all the way |
| 3 | `search` | 🔍 Find the 3 glowing clues · ❓ Ask Frank, and the kid at the car wash · ❓ Ask the cook · 🧱 Follow the orange bricks, and count them! (🚪 Hop out of the car (C) to look around! while in the car) | every target of the place found, on foot |
| 4 | `maths` | — | the maths card: *How many bricks did you find?* (any answer goes on) |
| 5 | `raid` | — | the cut-scene: backup, the door, Rusty and Raven give up, the stolen bricks |
| 6 | `prison` | — | the cut-scene at Brick Rock, then the results card |

Stages 2–3 run four times: the door, the hut, the diner, the trail.

## Finding things

- **Clues** (place 1): a tyre mark (two dark skid marks on the northbound lane), a big red tie on the east pavement, a
  sack of bricks on the park's pavement. Each has a yellow glow (`Beacon`, ring 2.2 m). Walking within 2.4 m finds
  it: a sparkle, a word pop (*A RED TIE!*), the detective says the line, and the picture fills a slot on the board.
- **Witnesses** (places 2, 3): a ❓ bobs over each, with a blue glow. Walking within 3.6 m asks them: the ❓ becomes a
  **picture bubble** (a white speech bubble with a big emoji, drawn on top of everything, 8 s) and they say their line.
  The cook turns and points south.
- **Bricks** (place 4): orange 2 × 4 bricks, 1.4 × size, glowing a little, spinning and bobbing on the pavement. The
  next one also has an orange glow. Walking within 2.3 m picks it up: its number pops up and is said (*One! Two!…*).
- Only on foot: driving over a clue finds nothing, and the objective says to hop out.
- The arrow: on foot at a place, the screen arrow is off. After **20 s without a find** it points to the nearest thing
  left: that is a **hint**. Walking more than 80 m away from the place brings the arrow back to it.

## The clue board

The kit's picture card on the left, titled 🔍 CLUES, two rows of three slots (dashed "?" until found):

| Row | Slots |
| --- | --- |
| Clues | a tyre · a red tie · a sack with orange bricks (drawn on canvases) |
| Witnesses | 🏍️ a red motorbike (Frank) · 👥 two riders (Milo) · ⬇️ south (the cook) |

A slot pops in when it fills. The board stays up to the end.

## The raid and Brick Rock

- At the last brick the maths card asks how many bricks there were (`count(n)`, skill `count5` or `count10`).
- **Raid**: the hero stands at the garage door. A wide shot from the street: two police cars with flashing lights
  drive up, a siren, the roll-up door opens. Inside: Rusty and Raven (in his red tie) put their hands up, Raven's red
  motorbike is parked by the wall, then a close-up of the pile of stolen bricks (*STOLEN BRICKS!*).
- **Brick Rock**: a banner, then the yard: two barred cells against the cell block, west of its door, at x −356…−344,
  z −846.8…−842.6. Rusty and Raven sulk in one; Big Burt and Sticky Flo wave from the next. The hero and the Chief
  stand in the yard (−341, −835.8).
- Then the results card. The camera stays on the cells under it.

## Win and scoring

- No fail. The win is reached by everyone.
- Stars: ⭐ for solving the case, ⭐ for never needing the arrow (no hints), ⭐ for counting the bricks right first time.
- The note says what the next star needs, kindly: *Find everything before the arrow comes, for ⭐⭐⭐* · *Count the
  bricks right first time, for ⭐⭐⭐* · with both missing *…, or …, for ⭐⭐*.
- Coins: 15 + 5 per star. Sticker: **Detective Badge** (`detectiveBadge`) the first time. "CASE CLOSED!" celebration.
- Afterwards the hero is back at the start in their own clothes; the police car is gone.

## Checkpoints

`start`, `clues` (on foot by the car at the van door), `witnesses` (in the car at the door, the clue row filled),
`trail` (in the car at the diner, the board full), `raid` (at the garage door, the cut-scene starts). Hints and the
first-try count are kept through a retry in the same game. The saved checkpoint (`save.progress.m12.cp`) and the pause
menu's restart use them as every adventure does.

## Seeded

`static seed`, then `?seed=n`, then the fixed seed 1212 under `?test`, then random. The seed picks each clue's spot
(three spots each) and the trail: how many bricks (5–8; the first by the car stop and the last by the garage door
always stay) and a little jitter in where they lie.

## Tuning

| Knob | Value |
| --- | --- |
| Arrive at a place | 30 m from its car stop |
| Hint arrow after | 20 s on foot without a find |
| "Back to {place}" | more than 80 m from both the car stop and the nearest thing left |
| Find radius | clues 2.4 m, witnesses 3.6 m, bricks 2.3 m |
| Siren | R, as in Mission 6 (traffic makes way) |

## Voice lines

- Chief: "Detective {name}! Rusty got away from the police van on the way to Brick Rock!" · "Someone pulled the van door
  right off. Drive to the door, and look for clues!" · "Hop in the police car. Press C!"
- Chief (radio): "There is the van door! Hop out with C, and look for three glowing clues." · "Three clues! Now let's
  find someone who saw them. Drive to Frank's Hot Dog Hut by the park." · "Hop out and ask Frank, and the kid at the
  car wash. Did they see anything?" · "Good work! The cook at the Rocket Diner saw something too." · "Hop out and ask
  the cook!" · "South! Follow the arrow, and look out for orange bricks." · "Look! Orange bricks on the pavement! Hop
  out and follow them. Count them as you go!" · "Backup is here! Knock knock. Open up, it's the police!"
- Detective {name}: "A tyre mark! A motorbike stopped here in a big hurry." · "A red tie! Who wears a red tie like
  this?" · "A bag of bricks! These are stolen bricks!"
- Frank: "I saw a red motorbike! It went vroom, right past my hut!" · Milo: "There were two people on it! One was all
  orange, like a carrot!" · Cook: "They zoomed off that way. South! Down to the bottom of the town!"
- Maths card: "The bricks stop at this old garage! How many orange bricks did you find?"
- Rusty: "Okay, okay! You found us!" · Raven: "Aw, man. Caught by a detective!" · Chief: "And look: all the stolen
  bricks! Case closed!"
- Big Burt: "Psst! Rusty! Raven! We are in the cell next door!" · Sticky Flo: "Hello, neighbours! Did you bring any
  bricks?" · Rusty: "Aw, man! Next time I will hide better." · Chief: "Great detective work, {name}! The whole brick
  gang is in Brick Rock."

## Files

| File | What |
| --- | --- |
| `src/missions/m12-trail/index.js` | the mission: places and stages, finding on foot, the hint arrow, the clue board, the speech queue, the maths card, the raid and Brick Rock cut-scenes, stars, checkpoints, the seed, cleanup |
| `src/missions/m12-trail/props.js` | where everything is; the clue pictures for the board; the van door, the clues, the picture bubble, the orange brick, the backup cars, the parked motorbike, the two Brick Rock cells |
| `tools/checks/m12.js` | the unlock rule; the start, the police car and the barrier; the clues on foot only and the board; Frank's picture bubble, Milo, the cook pointing south; the trail on the pavement and the glow; the maths card; the raid and Brick Rock; the results card, the save, the sticker, Jailbreak Patrol opening; a clean finish; the hint arrow and its star; the checkpoints; the seed; a clean quit |

## Acceptance checks

- Locked until Prisoner Transport; finishing it opens Jailbreak Patrol, without The Great Escape.
- Driving over a clue finds nothing; walking onto it fills the board.
- Each witness shows a picture bubble and fills a slot.
- The trail's 5–8 bricks lie on the pavement (none on avenue 8's road), within 115 m of the garage; the next one glows.
- The maths card asks for the number of bricks; any answer goes on.
- The raid opens the garage door; Rusty and Raven put their hands up; Brick Rock shows Burt and Flo in the next cell.
- Stars: a hint or a wrong first count each cost one, and the note says so.
- Every checkpoint restarts where it says; the same seed gives the same case; quitting leaves nothing behind.
