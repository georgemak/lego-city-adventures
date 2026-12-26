# Level audit and proposals (December 2026)

All eighteen adventures in `src/missions/index.js` are built and playable. None is a stub. The weak spots are not
missing levels in the list. They are:

- bugs shared by almost every level, which undo the "never punish twice" rule;
- a story that contradicts itself between Missions 4, 5, 6 and 10;
- whole kinds of play the city is set up for but never uses: the sea, building, on-foot missions, racing and an
  ending.

This page says what was checked, what to fix once for every level, what to change in each level, and which new
levels to add. Effort tags:

- **S:** a small change in one or two files.
- **M:** a new mechanic built mostly from parts the game already has.
- **L:** a new vehicle or system, or a whole new level.

## How this was checked

- **The full check suite.** Every check in `tools/checks/` was run, not only the default list: 425 passed and 4
  failed. The 4 failures are all in Taxi Dash. They are caused by the check, not the game: it drops the taxi
  behind an AI car queued at the light, so the taxi rams it. With traffic collisions off, all 17 Taxi Dash checks
  pass.
- **The default list skips levels.** The default list in `tools/checks/run.cjs:9` leaves out m2, m3 and every
  side quest, so nobody would notice if they broke.
- **Real-input probes.** The checks teleport between steps and answer the maths cards automatically, so they test
  logic, not pacing. Separate headless probes drove the levels with real key presses, to measure lengths and
  confirm the bugs marked *measured* below.
- **What is not verified.** Nothing was played by a child. Lengths are estimates from route distances, speeds and
  scripted waits.

## 1. Fix once, for every level

These problems sit in shared code or repeat across many levels. Fixing them first makes every level better at
once. They are ranked by harm to a 7-year-old.

1. **Traffic shoves the player's car through red lights (S).** The AI gap check only looks at other AI cars
   (`src/props.js:248-253`). An AI car stopping for a red aims for 13 m before the crossing, which is inside a
   player car stopped correctly at the line.
   - *Measured:* a learner who stopped perfectly at a held red was rear-ended and pushed into the crossing.
     Driving Lessons then failed them with "That light was RED!".
   - A slow learner gets pushed along the street at 4 m/s (`src/props.js:438-439`).
   - The same path should hit the taxi and the ambulance (not probed).
   - Fix: add the player's vehicle to the gap check, and don't count a hit from behind as the player's crash.
2. **A retry keeps the score of the failed attempt (S).** Score counters reset only at the first checkpoint, so one
   fail caps the stars for the rest of the run:
   - Driving Lessons: warnings (`m1-driving/index.js:61,76`).
   - Prisoner Transport: escapes (`m4-transport/index.js:62`).
   - Special Delivery: dropped boxes (`m7-delivery/index.js:93`).

   In Driving Lessons a "too many bumps" fail leaves 1 star as the best possible result, while a red-light fail
   costs nothing. Fix: snapshot the score at each checkpoint and restore it on retry.
3. **Each voice line cuts off the one before (S).** `audio.speak` cancels whatever is playing
   (`src/audio.js:142`). Lines that are lost this way:
   - Air Ambulance's only controls line (`m11-medevac/index.js:91`, replaced at `:119`).
   - The car wash's "first wash is free" (`sq-carwash/index.js:70` vs `:77`).
   - The quiz's praise.

   Fix: queue speech, and let a line marked urgent jump the queue.
4. **Side-quest-based levels never show how you did (S).** Sky Tour, The Big Break-Out, Air Ambulance and all the
   side quests call `win()` in the same frame as the celebration. `cleanup()` then clears the HUD
   (`sq-kit/hud.js:147-151`), so:
   - the closing line vanishes;
   - stars are never shown;
   - Garbage Day's 25 coins are paid silently.

   Fix: one shared results card (stars, what each star needs, coins), shown before `win()`.
5. **Clocks keep running during pauses and maths cards (S).**
   - Sky Tour times itself with `performance.now()` (`sq-heli/index.js:101,163`), so pausing costs stars.
   - The Special Delivery shop clock (*measured* −10 s) and the tour clock run while a maths card is open
     (`m7-delivery/index.js:612`, `m9-tour/index.js:168`).
6. **Quitting leaves the maths card open (S).** `MissionManager.stop()` (`src/missions/core.js:58-61`) never
   closes `game.quiz`. *Measured:* a hot-dog pay card left open after quitting took 3 coins and served nothing.
7. **Quitting is too easy, and quitting loses everything (S/M).**
   - H quits Missions 1–8 instantly with no question. The spec says H asks first.
   - In the helicopter, H teleports the hero for one frame and the kit puts them straight back in.
   - The pause menu has no "Restart checkpoint" or "Quit adventure".
   - Checkpoints live only in memory, so a 12–16 minute mission is lost on quit.

   Fix: confirm H, add both pause buttons, and save the last checkpoint in `save.progress`.
8. **The helicopter can be stranded (S).** You can get out on any roof. The hero can only climb about 2 m, and
   nothing brings the helicopter back. *Measured:* stepping off the hospital roof soft-locks Air Ambulance, and a
   helicopter left on a roof soft-locks the next Sky Tour.

   Fix: put the helicopter on its pad at each start. Allow C only on a pad or landing ring, and have the helicopter
   fly itself to a hero who is far below it.
9. **Difficulty ignores the player (M).**
   - `game.assist` is read by eight levels but never set, so Helper mode never turns on.
   - Easy/Normal tables exist in Missions 4–8, but most are reachable only by URL (`?m5=normal`, `?level=normal`).
   - The player's age is used only for maths.

   Fix: age 4–5 gets a no-fail setting, age 6–7 Easy, age 8+ Normal. Switch to Easy after two fails at one
   checkpoint, as Missions 6 and 7 already do locally.
10. **Each mission has its own HUD layout (M).** The shared HUD from the foundation plan was never built, so most
    missions carry their own. They overlap at 1280×720:
    - the villain strip covers the objective in Jailbreak Patrol;
    - the countdown covers the objective in The Great Escape;
    - title banners cover the speech box in Ambulance Rescue and Special Delivery.

    The bottom control strip never changes. It shows "Shift turbo" in Driving Lessons and on the tour bus, where
    there is no turbo, and never shows R for the siren.
11. **Rewards go nowhere (M).**
    - Sixteen levels add stickers to `save.stickers`, but nothing displays them. Driving Lessons and Taxi Dash
      give none.
    - Coins can only be spent on four snacks and the car wash, 16 coins in all, which is less than one mission
      pays.
    - No level explains its stars before the end.

## 2. Level by level

| # | Level | Length (estimated) | Biggest problem | Best moment |
| --- | --- | --- | --- | --- |
| 1 | Driving Lessons | 4–5 min | Traffic rear-ends you at a red; one knocked slalom cone loses a star | The held light turning red as you arrive, "PERFECT STOP!" |
| 2 | Taxi Dash | 5–6 min | Normal fares are silent drives with only penalties; pickups at "the blue door" that doesn't exist | The RUSH fare reveal |
| 3 | Ambulance Rescue | 10–13 min (was 13–16 with five calls) | Still the same drive back to the bay at every call; the hospital handover is watch-only | The last call, at night, with the breathing rhythm |
| 4 | Prisoner Transport | 4.5–6 min | The siren makes smooth driving pointless; Rusty runs slower than you walk | The van door bursting open |
| 5 | The Great Escape | 3.5–5 min | Stealth can be skipped by riding straight; the hook doesn't work on a stopped van | Rusty's leap onto the pillion |
| 6 | Jailbreak Patrol | 4–5 min | Two minutes of patrol that teaches only "press R" | Rolling up beside Flo with the siren |
| 7 | Special Delivery | 15–18 min | The same 12 steps five times; one key both picks boxes and shuts the gate | Wobbling presents up Pip's garden path |
| 8 | Fire Rescue | 8–11 min | The tutorial fire grows while you park and can fail call 1 | Call 5 at night with fireworks |
| 9 | City Tour North and South (was one City Sights Tour) | about 6–7 min each, two 3.0 km loops (was 5.2 km, about 12 min) | The timetable makes you wait silently at three stops | The first stop's ticket bubbles |
| 10 | The Big Break-Out | 6–9 min | No flying instructions, and a silent 1.4 km first flight | Landing on the roof to pick up Sid |
| 11 | Air Ambulance | 8–12 min | Comfort never drops, so everyone gets 3 stars | The winch rescue over the boat |
| sq | Sky Tour | 6–10 min | Teaches only "up"; never required before the flying missions | The climb to the tower hoop |
| sq | Car wash, hot dog, ice cream | 1–2 min each | Only startable from the menu; the reward does nothing elsewhere | The seagull stealing the ice cream |
| sq | Balloons for Pip | about 3 min | Balloons pile up on the table on every replay | Floaty jumps while carrying |
| sq | Garbage Day | 8–12 min | The bin sits just out of reach unless you hug the kerb | The stink-o-meter going down |
| sq | Brick Quiz | 1–2 min | Ten questions is long for ages 4–5 | Questions that follow what the child knows |

### Mission 1, Driving Lessons

The clearest level in the game: every step is spoken and marked. Besides shared fixes 1 and 2, three changes:

- **(S) Score only the final attempt,** and make a red-light fail cost the third star instead of nothing.
- **(M) Rebuild the slalom as specified:** five gates 12 m apart swinging ±2 m, not three gates 8 m apart
  (`m1-driving/course.js:81`). A missed gate should rewind the car 8 m by itself.
- **(M) Add one zebra crossing to the city lap.** A child steps out as you approach, and stopping earns "Kind
  stop!". The lap is six lights of following an arrow, and this is the one thing a real lesson has that it lacks.

### Mission 2, Taxi Dash

Random fares give it the best replay value of the early levels, but the two normal fares are dead time: the
passenger never speaks and all feedback is a penalty.

- **(M) Give each passenger one wish worth a tip,** shown on the HUD: "Stay under 40!", "Drive past the Big
  Tower!", "Honk three times!".
- **(S) Make pickups findable.** Spawn a coloured taxi-stop sign with the passenger's emoji, and name the nearest
  landmark instead of a door colour. No ordinary building has a door model (`m2-taxi/stops.js:38-54`).
- **(M) Show a stunt card in RUSH** so the third star is earned on purpose, not found by accident.
- **(S) Fix the check:** clear traffic in the red-light steps, and add m2, m3 and the side quests to the default run.

### Mission 3, Ambulance Rescue

The best variety of any driving mission: five kinds of care, then night. It is too long, though: about 6.5 km of
driving, plus 18–30 s of watching the stretcher and the handover at every call.

- **(M) Save progress** so the select card offers "Continue from call 3", or cut to four calls.
- **(S) Swap calls 1 and 3.** The hot-dog call is the shortest drive (345 m) and makes the better tutorial.
- **(M) Give the hero something to do during each wait,** such as handing over a teddy for extra heart.
- **(S) Block traffic around every scene,** not only call 4, so the stopped ambulance isn't pushed.

### Mission 4, Prisoner Transport

Taking the siren (R) is always the best choice. With it, the measured run was the fastest with zero bolts lost, so
"drive smoothly" becomes "press R".

- **(M) Replace invisible kerb speeds with things the child can see,** each of which rattles a bolt only if you
  rush:
  - speed bumps by the park;
  - a roadworks STOP/GO flagger;
  - ducks crossing at the pond.
- **(M) Make the chase real.** Rusty runs at 6 m/s while the hero walks at 9 (`src/player.js:7`), so the
  60-second clock never matters. Raise her to 10–11 m/s, and give her one trick: hide in a bin and wait for F to
  search.

### Mission 5, The Great Escape

The hook, PULL, BANG and leap is the best-feeling sequence in the police story. The sneaking that follows is mostly
decoration: the first 400 m after the rescue has no police, and riding straight to the garage at 14 m/s won 3
stars in the probe.

- **(S) Let the hook work on a stopped van.** The fail hint already tells the child to catch it at a red light,
  but the code demands speed over 4 m/s (`m5-escape/index.js:236` vs `:246`).
- **(S) Draw the hook zone** on the road behind the van.
- **(M) Add a parked lookout car** whose cone sweeps the garage approach on a timer, and make chasers drop off only
  when you hide (car wash, park, alley), not when you simply outrun them.

### Mission 6, Jailbreak Patrol

The chase is the strongest content in the police story.

- **(M) Turn the patrol into practice:** one speeding car to siren-tag and one runaway trolley to bump. Then offer
  "Skip to the alarm" on replays.
- **(S) Keep the screen pointer on the villain you are already chasing.** *Measured:* it jumps to a newly released
  villain mid-chase.
- **(S) Fix the HUD overlap and the fail lines.**
  - "Oops! Oh no, Rusty got away" is said for anyone.
  - "From your last catch" is said even when nobody has been caught yet.
  - On the difficulty card, only key 2 picks Normal; mouse and gamepad always pick Easy.

### Mission 7, Special Delivery

It teaches well, but it is the longest level and repeats about twelve steps at each of five stops. The orders and
shelves never change, and the tutorial replays every time.

- **(S) Pause the shop clock during the maths lock,** restore the box count on retry, and pick the fail hint by
  cause.
- **(M) Split the one overloaded key.** A tap works the shelves and a hold over 0.8 s shuts the gate
  (`m7-delivery/index.js:539-559`), so a child holding F slightly too long closes the gate on the boxes. Move the
  gate to a big lever at the van's front corner.
- **(S) Bea speaks each step once per stop,** and repeats it after 8 s of doing nothing.
- **(M) Random orders and shelves each run,** and skip the tutorial once the mission is done.

### Mission 8, Fire Rescue

Each call teaches a new tool and there is no dead time: the best-paced long mission.

- **(S) Call 1 must not be losable.** Fires grow while the truck is still within 150 m and the stage is `drive`
  (`m8-fire/index.js:237-242`). That leaves a child about 18 s from parking to spraying, and a retry restarts
  288 m away at the station.
- **(S) Make the rescue star reachable.** The rescue timer starts when the person first calls out, but the
  objective points to them only after every fire is out (`m8-fire/index.js:375,431-433`). Show "🙋 Rescue first!"
  as soon as they call.
- **(S) Show controls as they are taught.** Hose mode lists seven keys at once.

### Mission 9, City Sights Tour

The timetable is broken by its own numbers.

- **(S) Fix the timetable.** It plans 35 s per stop, while boarding takes 3.5 s. A bus driving at the planned speed
  arrives 7–9 tour-minutes early at three stops, outside the ±4 window, then waits about 45 s each time with
  nothing said. Plan 8 s per stop, and count up to 6 minutes early as on time.
- **(M) Split the 5.2 km tour into North and South loops** of about 6 minutes each.
- **(S) Use a random seed each run** (keep 9009 for `?test`). Today every tour has the same tourists and the same
  maths.
- **(S) Base the Diner time question on what the child knows.** It is always a five-minute question (11:55), which
  the curriculum reaches only around age 9.
- **(M) Make photos active:** F snaps the sight, and the photos fill an album on the results card. Today they are
  taken by themselves.

### Mission 10, The Big Break-Out

It matches its spec closely, but it assumes the child can already fly. Nothing requires Sky Tour first
(`src/missions/index.js:47`), and the Chief never explains the controls.

- **(S) Add a 30-second warm-up hoop over the pad** when Sky Tour isn't done.
- **(M) Reorder to Max, Flo, Rusty, Burt, then Sid,** so the first catch comes in about a minute, and add radio
  chatter on long legs.
- **(M) Change Sid's roof and the search areas each play.** Today the seed and the roof are fixed, so every replay
  is the same.

### Mission 11, Air Ambulance

Four round trips of fly out, land, watch, fly back, land on the H. Comfort is the level's skill, but in eleven
probe descents it never dropped, so nearly everyone gets 3 stars.

- **(M) Make comfort react to flying:** losses for speeding and sharp turns with a patient aboard, and a par time
  per call that counts toward stars but never fails.
- **(M) Break the loop.** On call 3's way back, divert to a second patient on a bridge tower, and hand call 4 over
  at the island instead of flying home.
- **(S) Add a landing camera** that tilts down near the ground. *Measured:* the helicopter body hides the boat
  while winching and hides the landing ring.

### Sky Tour

This should be the flying lesson, and it isn't one.

- **(M) Rebuild the hoops so each teaches one skill,** with a voice line: up, forward, turn left, down low over the
  pond, then the tower, the bridge deck, the blimp and the Ferris wheel. Drop the "sea corner" hoop and the bare
  1.27 km leg after it.
- **(S) Make Sky Tour required** for Missions 10 and 11.
- **(S) Show the best time and stars,** which are saved but never displayed.

### Side quests

The six small quests are charming but only start from the menu. Walking up to Frank's hut does nothing in free
play.

- **(S) Start every side quest in the world** with an F prompt at its counter or lane. This alone gives free play
  something to do.
- Bugs to fix (all S):
  - The car wash always gives 3 stars, because re-entering a missed station resets its speed record
    (`sq-carwash/index.js:126` vs `:182`).
  - Balloons pile up on Pip's table on every replay (`sq-balloons/index.js:153-157`).
  - A third hot dog charges coins and gives nothing.
  - The hot dog and the ice cream overwrite each other's jump buff.
  - The ice cream has no free fallback for a child with no coins.
- **(S) Size orders by age:** three balloons for ages 4–5, a harder order for 8+. Brick Quiz should ask five
  questions for ages 4–5.
- **(S) Garbage Day:** add a ghost parking outline so a child knows how close to stop to a bin.

## 3. Story and order

**The police story contradicts itself.**

- Mission 4 ends with Rusty locked in Brick Rock. Mission 5 then re-runs the same van trip.
- Mission 5 ends with Rusty and Raven free in the garage. Mission 6 has both of them break *out of* the prison.
- Mission 6 locks everyone in the station's cell. Mission 10 says they broke out of Prison Island, a second prison
  the story never sends anyone to (`m10-breakout/index.js:48`).
- Raven is missing from Mission 10.
- Burt and Flo appear in Mission 6 with no introduction.
- The child learns *how* Rusty escapes but never *why*. The stolen bricks are mentioned but never shown.

The smallest repair is a few lines of dialogue (S):

- Mission 5's call says the van is driving Rusty *back* to Brick Rock, which explains the second van trip. (This
  first said "They're moving me to Prison Island!", but Mission 5's van visibly drives to Brick Rock.)
- Mission 5 ends with Burt and Flo cheering in the garage.
- Mission 6's ending has the Chief say "Brick Rock is too easy to break out of. Off to Prison Island!".

The proper repair is the new chapter "The Brick Trail" below, between Missions 5 and 6.

**The unlock order is flat.** Finishing Mission 1 opens six missions at once, so Fire Rescue (the most complex
controls) is offered next to Taxi Dash. Sky Tour, the only flying lesson, gates nothing. The Great Escape, where
you play the villain, is a hard gate on Missions 6 and 10, so a family that wants to skip it can't.

Proposed order, as chapters on the select screen:

| Chapter | Adventures | Unlock rule |
| --- | --- | --- |
| 1. Learn | Driving Lessons, Sky Tour | open |
| 2. City jobs | Taxi Dash, Special Delivery, Ambulance Rescue, Fire Rescue, City Sights Tour, *Build It!* | after Driving Lessons, shown in that order as a suggestion |
| 3. The brick thieves | Prisoner Transport → The Great Escape (optional) → *The Brick Trail* → Jailbreak Patrol → *Harbour Patrol* | *The Brick Trail* needs Prisoner Transport, so the villain chapter can be skipped |
| 4. Sky | Air Ambulance, The Big Break-Out | need Sky Tour plus Ambulance Rescue or Jailbreak Patrol |
| 5. Finale | *Brick City Day* | after The Big Break-Out and any three city jobs |

The manager's `requires` list only means "all of these" (`src/missions/core.js:25`), so rules like "Ambulance
Rescue or Jailbreak Patrol" need a small change there.

## 4. Missing levels

What the player does today:

- drive to a marker
- stop on a spot
- obey lights and use the siren
- chase and tag
- sneak past vision cones
- hook and pull
- push and balance a hand truck
- aim and spray
- carry passengers
- fly, hover, land, winch and shine a searchlight
- choose from a menu
- answer maths questions

What the city is set up for and never uses:

- the sea that surrounds the island, with Prison Island's jetty and boat models already built for Mission 10
  (`m10-breakout/fugitives.js:71`);
- the building site's crane, excavator and half-built house (`m7-delivery/shops.js:3`);
- the pier and the Ferris wheel;
- any mission played on foot;
- racing;
- an ending.

The proposals below are ranked by how much they add for the effort. Each reuses parts that already exist.

### The Brick Trail (M), the detective chapter, on foot

*Detective {name}, from the Police Station, needs Prisoner Transport.* It repairs the story and gives the game its
first on-foot mission. There is no clock and no way to fail, which makes it the first level a 4-year-old can finish
alone.

1. The Chief: "Rusty got away from the van! Find out where she went." Drive to the torn-off van door lying on
   avenue 6 (Mission 5's door prop).
2. On foot, find three glowing clue spots: a tyre mark, a red tie, a dropped brick bag. Each adds a picture to a
   clue board on the HUD, so nothing has to be read.
3. Ask three witnesses: the diner cook, Frank, a child at the car wash. Each answers with a picture bubble: a red
   motorbike, two riders, an arrow pointing south.
4. Follow a trail of dropped orange bricks along the pavement to Rusty's Secret Garage, counting them as you go
   (the maths card asks how many).
5. The raid: backup arrives and the roll-up door opens. Rusty and Raven give up, and the stolen brick pile is
   there to see.
6. They go back to Brick Rock, where Burt and Flo are in the next cell. That sets up the jailbreak.

New parts are small: clue spots, picture-bubble talk, brick pickups. The brick pickups become the base for the
gold bricks collectibles below.

### Build It! (L), the building level

*Builder {name}, at the building site, needs Special Delivery.* A game about a brick city where the player never
puts one brick on another is missing its main verb. This level adds it.

1. **Dig.** In the excavator, hold F to scoop sand and let go over the dump truck. Three scoops.
2. **Haul.** Drive the dump truck to the empty lawn in the park and tip it.
3. **Stack.** Run the tower crane. It is the helicopter winch from Air Ambulance turned into a crane hook: move
   it, lower it, steady it. Lift big bricks from the pallets onto a glowing outline. The plan card is a picture
   ("red, red, blue"). For ages 4–6 it is about colours and patterns; for 7–10 the maths card asks "how many more
   bricks to finish the wall?".
4. **It stays.** What you built is saved in the city: a playground the first time, then a statue, then a little
   bridge. Each replay builds the next plan.

The hard parts are the excavator arm and the crane control. The hook can reuse Air Ambulance's winch rules.

### Brick City Day (L), the finale

*Needs The Big Break-Out and any three city jobs.* Raven, the one villain still free after Mission 10, steals the
Golden Brick from the top of the Big Tower during the parade and escapes on the blimp's tow rope. Each phase is
1.5–2 minutes and uses something the child has already learnt:

1. Drive the tour bus in the parade at walking pace behind the band (Mission 9's slow zones).
2. The alarm: fly the helicopter and keep the searchlight on Raven's bike (Mission 10).
3. Raven starts a smoke fire at the diner to slow you down: one quick spray (Mission 8, call 1).
4. Chase her to the pier in the police car (Mission 6's bump and siren tag).
5. Tag her on foot at the end of the pier under the Ferris wheel. This is Mission 4's chase after it is fixed to
   be a real chase.
6. The ceremony: Ivy, Dot, Dr. Patch, Chief Marlow, Boss Bea, Gigi, Kite and Dr. Ada are all there. The sticker
   book opens on every sticker the child has earned. Rusty, sorry now, helps build a playground from the returned
   bricks, which links to Build It!.

Build this after the shared HUD (section 1, item 10). Otherwise one level needs five different HUDs.

### Harbour Patrol (L), the first level on the water

*Officer {name}, at the Prison Island jetty, needs Jailbreak Patrol.* The new part is a drivable police boat. The
model already exists in Mission 10. Its handling is the car's on a flat water plane, with wider turns and some
drift; land blocks it where the ground is above `WATER_Y`.

1. Leave the jetty through five buoys. This teaches throttle and wide turns.
2. A swimmer on a lilo drifts away from the pier. Pull alongside slowly and press F to throw the ring.
3. Bella's sailing boat has lost its wind. Hook a rope on (Mission 5's hook) and tow it home slowly; going too
   fast snaps the rope, and you just hook it again.
4. Big Burt circles Prison Island in a speedboat. Bump him three times, steering round the shark's fin.

### Smaller additions

- **Brick City Grand Prix (M, side quest).** Three AI racers on Mission 6's route driver
  (`m6-jailbreak/route.js`), with its catch-up setting.
  - Checkpoint rings and three cups of growing length.
  - Best times saved.
  - This uses the car's turbo and drift, which no level asks for.
- **Funfair on the pier (M, side quest).**
  - Hook-a-duck and ring toss on foot.
  - Bumper cars in a fenced square, using the car physics.
  - A Ferris wheel ride with a gold brick in the top cabin.
  - Rides cost coins, which gives coins a use.
- **Sea Rescue (S, side quest).** Air Ambulance's winch, used for swimmers at random spots in the sea, three in a
  row.
- **Water Bucket (M, side quest).** A bucket on the winch cable: scoop over the sea, then drop on rooftop fires
  with Mission 8's fire code.

## 5. Free play: what makes the levels matter

These are not levels, but without them the levels' rewards go nowhere:

- **Start adventures in the world (S).** Every adventure gets an F prompt at its start place, and each start place
  a minimap icon.
- **A sticker book (S),** in the pause menu, showing `save.stickers`. Add the ones Driving Lessons and Taxi Dash
  should give but don't.
- **A coin pill on the main HUD (S),** and **a shop (M)** in the empty "BUBBLES SHOP" building
  (`sq-carwash/building.js:113-117`).
  - It sells car paint, hats and horn sounds for 10–50 coins.
  - The figure code already has six hat types (`sq-kit/bits.js:64-69`).
- **Gold bricks (M).** About 30 hidden on roofs, awnings, under the bridges and on Prison Island.
  - Some can only be reached with the ice cream's bouncy jumps, the hot dog's speed or the helicopter.
  - That gives the snack buffs their first use outside their own quests.

## 6. Order of work

1. **Section 1, items 1–8, and the check fixes.** All are S, and each fixes several levels at once.
2. **The S fixes in section 2, the story dialogue lines, and age-based difficulty (section 1, item 9).**
3. **The Brick Trail.** It is cheap, it repairs the story, and it serves the youngest players.
4. **The shared HUD and results card (section 1, items 4 and 10), then the sticker book, the shop and in-world
   starts.**
5. **The M changes in section 2,** starting with the three longest levels: Missions 3, 7 and 9.
6. **Build It!, then Grand Prix, then Harbour Patrol, then Brick City Day last.**
