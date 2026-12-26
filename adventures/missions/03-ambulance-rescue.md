# Mission 3 — Ambulance Rescue

| | |
| --- | --- |
| id / folder | `m3` · `src/missions/m3-ambulance/` · check `tools/checks/m3.js` |
| Hero | **Medic {name}** — costume `medic`; partner **Sam** (costume `partner`) rides along |
| Vehicle | `ambulance` model (reference `ambulance.webp`), `ambulance` profile, siren on **R** |
| Starts at | `hospital` beacon (the ambulance bay) |
| Requires | `m1` |
| Length | 10–13 minutes (4 rescues, about 5.4 km of driving) |
| Uses | garage, rules (siren pass), props (`yieldTo`, `density`), roads, npc (patients, nurses, Sam), items (stretcher, firstAidCase), ui (meters, markers, timer-less heart meter), sky (night for the last call) |

## Story

> **Dr. Patch (hospital radio, pitch 0.95):** "Medic {name}, Brick City needs you! When someone gets hurt, you
> drive the ambulance, help them feel better, and bring them here to the hospital. Ready? Siren ON!"

Four calls in a row, each a little harder. Nobody is badly hurt — scraped knees, a twisted ankle, a tummy ache —
but they all need the hero's help.

## The siren rule (taught in call 1)

- **R** turns the siren and flashing lights on/off. The ambulance starts every call with the siren **on**.
- With the siren on, traffic ahead pulls over to the kerb and crossing cars wait (`props.yieldTo(ambulance)` every frame).
- With the siren on you **may** drive through a red light — but only slowly (≤ 12 m/s / 43 km/h; the speedo shows a
  yellow mark). Faster than that: toast *"Slow down at red lights, even with the siren!"*, comfort −1.
- With a patient on board and the siren off at a red light: obey it like in Driving Lessons (no fail; Dr. Patch reminds
  you to use the siren).

## The care routine (every rescue)

1. **Drive** to the red ✚ marker (scene). Stop within 10 m.
2. **Get out** (C). Sam gets out too.
3. **Check** — walk to the patient, press **Action**: a stethoscope pops up, the patient says what hurts.
4. **Treat** — one action per call (below). Shown as a big button prompt with a progress ring.
5. **Stretcher** — Sam wheels the stretcher over automatically; the patient lies down; press **Action** at the
   ambulance's back doors to push it in. Doors shut.
   - **A present while you wait.** As soon as the treatment is done, a little present floats over each patient and
     sits on the action button: a teddy 🧸, a juice box 🧃 or a brave sticker 🦁 (a lion, so it is not mistaken for a
     score star). Sam says *"I'll get the stretcher! You can give them a teddy."* One press of **Action** near the
     patient gives it: **+10 heart**, a sparkle and a thank-you line, and the present shows by their name on the
     results card. It is optional and can't fail. It ends when the hero's own stretcher job starts (push it in, or
     grab the second stretcher in call 3). Sam keeps working the whole time, so the wait is no longer (measured: the
     present is open 6.9–7.6 s of a 7.4–9.3 s stretcher wait, about 21 s in call 3).
6. **Drive** to the hospital bay (green 🏥 ring). Stop. Nurses wheel the patient in. *"Thank you, Medic!"*

### Patient heart ❤️

Each patient has a **heart meter** (`ui.meter('heart')`) that slowly empties from the moment the call comes in:

- Budget `T = 40 + (roadDistance(bay → scene) + roadDistance(scene → bay)) / 9` seconds (× `assist`); call 1 gets 30 s more.
  (Tuned on a test drive: the first numbers left only 6 % on the long night call. Now a steady driver keeps 55–68 %,
  a slow child driving 7 m/s with a minute on foot still 15–47 %.) While the medic is on foot at the scene it drains at 35 %.
- Drains `100 / T` per second. Treating at the scene adds **+25**, a present **+10**. Arriving in the hospital bay
  freezes it.
- A crash (`bonk`/`hit` > 6 m/s) with the patient on board: −8.

### Comfort 😊

While a patient is on board, comfort starts at 3 smileys and drops by one for: a crash, a hard landing (hop / kerb jump),
`sirenTooFast`. Comfort never fails the mission — it only changes the stars.

## The four calls

| # | Call | Scene (2 candidate spots, seeded) | Patient | Treat (Action) | Twist |
| --- | --- | --- | --- | --- | --- |
| 1 | "Too many hot dogs!" | `hotDog` hut | Hot-dog contest champ, tummy ache | **Water** — press Action, he drinks and burps | Tutorial: siren, care routine; the shortest drive (≈ 350 m). Comic call. Frank the vendor apologises. Parking: the nearest kerb on street 10. |
| 2 | "Ladder tumble" | `warehouse` roller door or `toyShop` door | Window cleaner, twisted ankle | **Splint** — hold Action 2 s | A ladder and bucket lie on the pavement; the scene is on the far west side (longer drive). |
| 3 | "Bike bump" | street 6 near `N(8,6)` or street 4 near `N(7,4)` | **Two** cyclists (bikes lying on the road) | Bandage one, ice-pack (press) the other | Two stretchers: Sam takes one, you load the other. Traffic is cleared round the scene (`props.clearArea`). |
| 4 | "Dizzy on the big wheel" | `pier` entrance (0, 896) | Ferris-wheel rider who feels dizzy | **Calm** — press Action 3 times on the beat ("breathe in… and out…") | **Night**: the sky goes to night for this call, traffic ×1.4, the city lights glow. Longest drive (≈ 730 m each way). |

Checkpoints `start`, `call2`, `call3`, `call4` at each radio call (ambulance placed back in the hospital bay, siren on).
Night belongs to the last call (`night: true` on it).

There used to be a fifth call, "Skater down!" (a scraped knee at the skate spot). It was dropped to shorten the
mission: it repeated the "hold" bandage and was one of the longer drives. A save from then with checkpoint `call5`
is not a checkpoint any more, so picking the mission starts it afresh.

## Win

The last patient delivered. Dr. Patch and the nurses line up outside the hospital and cheer; fireworks over the hospital roof.

## Fail and retry

| Fail | Text | Hint | Restart |
| --- | --- | --- | --- |
| Heart meter empty | "The air ambulance had to help this time." (a helicopter flies over the scene) | "Turn on the siren with R — cars move out of your way!" | the same call (`callN`) |
| Ambulance left at the scene and the player walks > 120 m away | "Don't forget your ambulance!" | — | the same call |

## Score

| Stars | When |
| --- | --- |
| ⭐⭐⭐ | every patient arrived with ≥ 40 % heart and 3 smileys |
| ⭐⭐ | average heart ≥ 25 % |
| ⭐ | finished |

Coins: 20 + 5 per star. Sticker: **Lifesaver**.

## Tuning

| Knob | Easy | Normal |
| --- | --- | --- |
| Heart budget divisor (m/s) | 9 | 11 |
| Treat bonus | +30 | +25 |
| Present bonus | +10 | +10 |
| Siren red-light speed | 14 m/s | 12 m/s |
| Scene stop radius | 12 m | 10 m |

## Voice lines

- Dr. Patch: "Calling Medic {name}! Someone needs help at {place}!" · "Siren on — press R!" · "Bring them to the hospital — follow the green arrow!"
- Sam (pitch 1.05): "I'll get the stretcher! You can give them a teddy." · "Easy does it…" · "Smooth driving, partner!"
- Patients: "My elbow is scraped!" · "My ankle went *twisty*!" · "I ate eleven hot dogs…" · "Everything is spinning!"
- Patients, for a present: "A teddy! Hugs make tummies better." · "A sticker for being brave? Wow, thanks!" ·
  "Juice! Yum, I feel better." · "A brave sticker! I will put it on my helmet!" · "A teddy to hug! I feel all cosy now."
- Nurses: "We'll take it from here. Thank you, Medic!"

## Build list

- `src/missions/m3-ambulance/index.js` — calls, routine, heart/comfort.
- `src/missions/m3-ambulance/scenes.js` — each call's props (hot-dog table, ladder, bikes, pier stall) and patients.
- `src/missions/m3-ambulance/care.js` — check/treat/stretcher interactions (hold/press/beat prompts).
- `tools/checks/m3.js`.

## Acceptance checks

1. Start `m3`; ambulance in the bay with siren on; call 1 marker set; R toggles the siren and the lights flash.
2. With the siren on, a traffic car ahead in the same lane pulls over within 3 s.
3. Crossing a red light at 10 m/s with the siren → no event; at 20 m/s → `sirenTooFast`, comfort 2.
4. Care routine: Check → Treat → stretcher → loaded; heart +25 after treat.
   While Sam gets the stretcher the present floats over the patient and Action gives it (+10). Giving none never fails.
5. Let the heart reach 0 → fail card; retry restarts the same call with a full heart.
6. Call 3 needs both patients loaded before the doors shut.
7. Call 4, the last, sets night and restores the player's sky setting afterwards. No other call is at night.
8. All four delivered → win; quitting removes patients, stretchers, scene props.
9. An old save with checkpoint `call5` starts the mission afresh without an error.
