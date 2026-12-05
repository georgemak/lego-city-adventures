# Maths puzzles and the Brick Quiz

Maths questions are part of the game wherever it pauses naturally, plus a quiz kiosk for practice. They are sized to
the player: the start menu asks "How old are you?" (4–10), and a learner model then moves the player through a
curriculum one small skill at a time. Nothing ever fails because of maths.

| | |
| --- | --- |
| Code | `src/quiz/questions.js` (curriculum), `src/quiz/quiz.js` (learner model and question card), `src/missions/sq-quiz/` (kiosk side quest) |
| Check | `tools/checks/quiz.js` |
| Save | `save.age`, `save.quiz = { v: 2, m: { skillId: mastery }, asked, right, best }` |
| Change the age | start menu (asked before PLAY!), or *Pause → 🎂 Age* (starts the curriculum again from that age) |

## Where questions appear

| Place | Question | Reward |
| --- | --- | --- |
| **Brick Quiz kiosk** (side quest, on the start plaza) | 10 questions from the curriculum | a coin per answer right first time, stars, the *Maths Star* sticker |
| Frank's Hot Dog, Scoops Ice Cream | before paying: count the coins, or, once taking away is learnt, how many coins are left (8 − 3) | right first time: a coin back |
| Mission 7: the toy-shop shutter and the warehouse roller door | a number lock after cranking the door | the door opens either way |

Any mission can ask one line: `game.quiz.ask({ title }, ({ right, firstTry }) => …)`.

## The card

- The question is read aloud and drawn: bricks for counting, adding and taking away; groups of studs for times
  tables; a pile of studs shared out between friends for division; a clock face for telling the time; coins in shops.
- Answer with big buttons (number keys 1–4, A / D and F, or a click): 3 choices for the youngest skills, 4 later.
  Big answers (times tables to 10, dividing to 100) use a number pad (digits, Backspace, Enter).
- A miss gives a hint: the bricks are counted out loud one by one (groups in steps for ×, shared rows for ÷, the hands
  coloured and labelled on the clock) and the player tries again. A second miss shows the answer; F goes on.
- While the card is open the hero stands still and the game ignores those keys.

## The curriculum (22 skills, in order)

| Age | Skills |
| --- | --- |
| 4 | counting to 5, adding to 5 |
| 5 | counting to 10, adding to 10, taking away from 5 |
| 6 | taking away from 10, o'clock, adding single digits |
| 7 | taking away from teens, half past, missing numbers, times 2, 5 and 10, adding to 20 |
| 8 | taking away from 20, quarter past and to, sharing by 2, 5 and 10, times 3 and 4, missing numbers to 20 |
| 9 | time to 5 minutes, sharing by 3 and 4, times tables to 10 |
| 10 | dividing to 100 |

Questions never go below zero, single-digit skills keep both numbers under 10, and times answers stay within 100.

## How it improves gradually (the learner model)

- Every skill has a **mastery** score from 0 to 1. A skill is **learnt** at 0.8.
- The **age** marks the skills most children that age already know as learnt (0.85), so a 7-year-old starts at
  "taking away from teens" and a 9-year-old at "time to 5 minutes".
- The **frontier** is the first skill in the list that is not learnt. Each question is:
  - usually the frontier skill (practice);
  - about 1 in 5 a **review** of one of the last five learnt skills, the weakest most often;
  - about 1 in 8 a **peek** at the next skill, once the frontier is half learnt.
- After each answer: right first time adds 20% of the way to full marks, right after the hint 5%, a miss takes away
  a quarter. From scratch a skill takes about **8 right answers** to learn.
- When the frontier moves on, a **NEW SKILL!** banner shows the next skill.
- **Two misses in a row** on the frontier step back to the skill before it for a question.
- A learnt skill that is missed in review drops below 0.8, so it becomes the frontier again until it is solid
  (three right answers bring it back).
- The card shows the skill's name and its mastery as five stars.

## Tests

Under `?test` (all `tools/checks`), `game.quiz.auto` answers every question at once and right, so other checks run as
before. `tools/checks/quiz.js` turns it off to test the card, the curriculum and the learner model.
