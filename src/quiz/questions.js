// The maths curriculum: small skills in the order children usually learn them, from counting bricks to times tables,
// sharing and telling the time. Each skill makes its own questions. Which one is asked, and when the next one opens,
// is decided by the learner model in quiz.js.
//
// A question: { skill, kind, a, b, answer, text, speech, choices?, clock?, coins? }
//   kind: 'count' | 'add' | 'sub' | 'missing' | 'mul' | 'div' | 'time'
//   answer: a number, or for 'time' the words ("half past 3"); clock: { h, m } for the clock face.

const int = (r, a, b) => a + Math.floor(r() * (b - a + 1)); // a … b inclusive
const pick = (r, list) => list[Math.floor(r() * list.length)];

export const count = (n) => ({ kind: 'count', a: n, b: 0, answer: n, text: 'How many bricks?', speech: 'How many bricks can you see?' });
export const plus = (a, b) => ({ kind: 'add', a, b, answer: a + b, text: `${a} + ${b} = ?`, speech: `What is ${a} plus ${b}?` });
export const minus = (a, b) => ({ kind: 'sub', a, b, answer: a - b, text: `${a} − ${b} = ?`, speech: `What is ${a} take away ${b}?` });
export const times = (a, b) => ({ kind: 'mul', a, b, answer: a * b, text: `${a} × ${b} = ?`, speech: `What is ${a} times ${b}? That is ${a} groups of ${b}.` });
// share a·b bricks between a friends: b each
export const share = (a, b) => ({ kind: 'div', a: a * b, b: a, answer: b, text: `${a * b} ÷ ${a} = ?`, speech: `Share ${a * b} bricks between ${a} friends. How many does each friend get?` });
const missingAdd = (a, c) => ({ kind: 'missing', a, b: c, answer: c - a, text: `${a} + ? = ${c}`, speech: `${a} plus what makes ${c}?` });

const addTo = (r, max, min = 2) => { const s = int(r, min, max), a = int(r, 1, s - 1); return plus(a, s - a); };
const subFrom = (r, max, min = 2) => { const a = int(r, min, max); return minus(a, int(r, 1, a)); };
const missing = (r, max) => { const c = int(r, 3, max); return missingAdd(int(r, 1, c - 1), c); };

// ---------- telling the time ----------
const H = (h) => ((h - 1 + 12) % 12) + 1;
export function timeWords(h, m) {
  if (m === 0) return `${h} o'clock`;
  if (m === 30) return `half past ${h}`;
  if (m === 15) return `quarter past ${h}`;
  if (m === 45) return `quarter to ${H(h + 1)}`;
  return m < 30 ? `${m} past ${h}` : `${60 - m} to ${H(h + 1)}`;
}
function clock(r, mode) {
  const h = int(r, 1, 12);
  const m = mode === 'hour' ? 0 : mode === 'half' ? pick(r, [30, 30, 0]) : mode === 'quarter' ? pick(r, [15, 45, 15, 45, 30]) : pick(r, [5, 10, 20, 25, 35, 40, 50, 55]);
  const answer = timeWords(h, m), near = new Set([answer]);
  // wrong answers of the same kind: the hour next to it, the hands swapped, the other half of the hour
  const alt = mode === 'hour' ? [[H(h + 1), 0], [H(h - 1), 0], [H(h + 6), 0]]
    : mode === 'half' ? [[H(h + 1), m], [h, (m + 30) % 60], [H(h - 1), m], [H(h + 1), (m + 30) % 60]]
      : mode === 'quarter' ? [[H(h + 1), m], [h, (m + 30) % 60], [h, 30], [H(h - 1), m]]
        : [[h, (m + 5) % 60], [H(h + 1), m], [H(Math.round(m / 5) || 12), (h % 12) * 5], [h, (m + 30) % 60]];
  for (const [hh, mm] of alt) if (near.size < 4) near.add(timeWords(hh, mm));
  return { kind: 'time', a: h, b: m, answer, clock: { h, m }, text: 'What time is it?', speech: 'What time does the clock show?', choices: [...near] };
}

// ---------- the skills, in learning order ----------
// age: when most children meet it (sets where a player starts); pad: answers typed on a number pad (big numbers)
export const SKILLS = [
  { id: 'count5', name: 'Counting to 5', icon: '🔢', age: 4, gen: (r) => count(int(r, 1, 5)) },
  { id: 'add5', name: 'Adding to 5', icon: '➕', age: 4, gen: (r) => addTo(r, 5) },
  { id: 'count10', name: 'Counting to 10', icon: '🔢', age: 5, gen: (r) => count(int(r, 6, 10)) },
  { id: 'add10', name: 'Adding to 10', icon: '➕', age: 5, gen: (r) => addTo(r, 10, 4) },
  { id: 'sub5', name: 'Taking away from 5', icon: '➖', age: 5, gen: (r) => subFrom(r, 5) },
  { id: 'sub10', name: 'Taking away from 10', icon: '➖', age: 6, gen: (r) => subFrom(r, 10, 5) },
  { id: 'oclock', name: "O'clock", icon: '🕒', age: 6, gen: (r) => clock(r, 'hour') },
  { id: 'add18', name: 'Adding single digits', icon: '➕', age: 6, gen: (r) => plus(int(r, 2, 9), int(r, 2, 9)) },
  { id: 'sub18', name: 'Taking away from teens', icon: '➖', age: 7, gen: (r) => { const a = int(r, 10, 18); return minus(a, int(r, a - 9, 9)); } },
  { id: 'half', name: 'Half past', icon: '🕧', age: 7, gen: (r) => clock(r, 'half') },
  { id: 'miss10', name: 'Missing numbers', icon: '❓', age: 7, gen: (r) => missing(r, 10) },
  { id: 'mul2510', name: 'Times 2, 5 and 10', icon: '✖️', age: 7, gen: (r) => times(int(r, 1, 6), pick(r, [2, 5, 10])) },
  { id: 'add20', name: 'Adding to 20', icon: '➕', age: 7, gen: (r) => addTo(r, 20, 11) },
  { id: 'sub20', name: 'Taking away from 20', icon: '➖', age: 8, gen: (r) => subFrom(r, 20, 11) },
  { id: 'quarter', name: 'Quarter past and to', icon: '🕒', age: 8, gen: (r) => clock(r, 'quarter') },
  { id: 'div2510', name: 'Sharing by 2, 5 and 10', icon: '➗', age: 8, gen: (r) => share(pick(r, [2, 5, 10]), int(r, 1, 6)) },
  { id: 'mul34', name: 'Times 3 and 4', icon: '✖️', age: 8, gen: (r) => times(int(r, 2, 6), pick(r, [3, 4])) },
  { id: 'miss20', name: 'Missing numbers to 20', icon: '❓', age: 8, gen: (r) => missing(r, 20) },
  { id: 'five', name: 'Time to 5 minutes', icon: '⏰', age: 9, gen: (r) => clock(r, 'five') },
  { id: 'div34', name: 'Sharing by 3 and 4', icon: '➗', age: 9, gen: (r) => share(pick(r, [3, 4]), int(r, 2, 8)) },
  { id: 'mul10', name: 'Times tables to 10', icon: '✖️', age: 9, gen: (r) => times(int(r, 2, 10), int(r, 2, 10)), pad: true },
  { id: 'div10', name: 'Dividing to 100', icon: '➗', age: 10, gen: (r) => share(int(r, 2, 10), int(r, 2, 10)), pad: true },
];
export const byId = Object.fromEntries(SKILLS.map((s, i) => [s.id, { ...s, index: i }]));

export function make(skillId, r = Math.random) {
  const s = byId[skillId] || SKILLS[0];
  return { ...s.gen(r), skill: s.id };
}

// A shopping question: count the coins to pay, or, once taking away is learnt, how many are left.
export function shop(price, have, item, knows) {
  const sub = have >= price && ((have <= 10 && knows('sub10')) || (have <= 18 && knows('sub18')) || (have <= 20 && knows('sub20')));
  if (!sub) return { ...count(price), skill: 'count5', text: `How many coins for the ${item}?`, speech: `The ${item} costs ${price} coins. Count the coins!`, coins: true };
  return { ...minus(have, price), skill: have <= 10 ? 'sub10' : 'sub18', text: `${have} − ${price} = ?`, speech: `You have ${have} coins. The ${item} costs ${price}. How many coins are left?`, coins: true };
}

// The answer and some near misses, shuffled, all different and never below zero.
export function choices(q, n, r = Math.random) {
  let list;
  if (q.choices) list = q.choices.slice(0, n);
  else {
    const set = new Set([q.answer]);
    const near = q.kind === 'mul' ? [q.answer + q.b, q.answer - q.b, q.a + q.b, q.answer + 1, q.answer - 1]
      : q.kind === 'div' ? [q.answer + 1, q.answer - 1, q.a - q.b, q.answer + 2, q.b]
        : [q.answer + 1, q.answer - 1, q.answer + 2, q.answer - 2, q.kind === 'add' ? Math.abs(q.a - q.b) : q.a + q.b, q.answer + 3];
    for (const v of near) { if (set.size >= n) break; if (v >= 0 && v !== q.answer) set.add(v); }
    for (let v = 0; set.size < n; v++) set.add(v);
    list = [...set];
  }
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  return list;
}

// What to say once the answer is known
export function explain(q) {
  switch (q.kind) {
    case 'count': return `There are ${q.answer}!`;
    case 'add': return `${q.a} plus ${q.b} makes ${q.answer}!`;
    case 'sub': return `${q.a} take away ${q.b} leaves ${q.answer}!`;
    case 'missing': return `${q.a} plus ${q.answer} makes ${q.b}!`;
    case 'mul': return `${q.a} groups of ${q.b} make ${q.answer}!`;
    case 'div': return `${q.a} shared between ${q.b} is ${q.answer} each!`;
    default: return `It's ${q.answer}!`;
  }
}
