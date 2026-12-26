// Maths quizzes: the age question on the start menu, where each age starts in the curriculum, questions that fit
// every skill (adding to telling the time, times tables and sharing), the card (number keys, a clock face, the number
// pad, a hint after a miss, the answer after two), gradual mastery (new skills open, missed ones come back), the Brick
// Quiz kiosk, and the money question at Frank's Hot Dog Hut.   node tools/checks/run.cjs quiz
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);

  // ---- start menu: PLAY! waits for an age
  let r = await ev(() => {
    const G = window.__game, s = G.g.save;
    s.age = null; G.setMode('menu'); G.step(1);
    document.getElementById('playBtn').click(); G.step(1);
    const blocked = G.mode === 'menu', hint = document.getElementById('ageHint').textContent;
    document.querySelector('#ages button[data-age="7"]').click(); G.step(1);
    document.getElementById('playBtn').click(); G.step(2);
    return { blocked, hint, mode: G.mode, age: s.age, skill: G.quiz.skill.id };
  });
  assert(r.blocked && /age/i.test(r.hint), 'PLAY! asks for an age first: ' + r.hint);
  assert(r.mode === 'select' && r.age === 7 && r.skill === 'sub18', 'a 7-year-old starts at taking away from teens (' + r.skill + ')');

  // ---- where each age starts, and questions that fit every skill
  r = await ev(() => {
    const G = window.__game, Q = G.quiz, out = { ages: {}, bad: [], kinds: {} };
    for (const a of [4, 5, 6, 7, 8, 9, 10]) { Q.setAge(a); out.ages[a] = Q.skill.id; }
    const ids = ['count5', 'add5', 'count10', 'add10', 'sub5', 'sub10', 'oclock', 'add18', 'sub18', 'half', 'miss10', 'mul2510', 'add20', 'sub20', 'quarter', 'div2510', 'mul34', 'miss20', 'five', 'div34', 'mul10', 'div10'];
    for (const id of ids) for (let i = 0; i < 300; i++) {
      const q = Q.question({ skill: id }); out.kinds[q.kind] = 1;
      const n = q.answer;
      let ok = q.skill === id;
      if (q.kind === 'time') ok = ok && typeof n === 'string' && q.choices.includes(n) && new Set(q.choices).size === q.choices.length && q.clock.m % 5 === 0
        && (id !== 'oclock' || q.clock.m === 0) && (id !== 'half' || q.clock.m % 30 === 0) && (id !== 'quarter' || q.clock.m % 15 === 0);
      else ok = ok && Number.isInteger(n) && n >= 0 && n <= 100
        && (q.kind !== 'add' || q.a + q.b === n) && (q.kind !== 'sub' || q.a - q.b === n) && (q.kind !== 'mul' || q.a * q.b === n)
        && (q.kind !== 'div' || q.b * n === q.a) && (q.kind !== 'missing' || q.a + n === q.b)
        && (id !== 'count5' || n <= 5) && (id !== 'add5' || n <= 5) && (id !== 'add10' || n <= 10) && (id !== 'sub10' || q.a <= 10)
        && (id !== 'add18' || (q.a <= 9 && q.b <= 9)) && (id !== 'sub18' || (q.b <= 9 && n <= 9)) && (id !== 'mul2510' || [2, 5, 10].includes(q.b))
        && (id !== 'add20' || n <= 20) && (id !== 'sub20' || q.a <= 20) && (id !== 'mul10' || (q.a <= 10 && q.b <= 10));
      if (!ok) out.bad.push(id + ': ' + q.text + ' = ' + n);
    }
    out.shop = [6, 7].map((a) => { Q.setAge(a); const q = Q.question({ shop: { price: 3, have: 8, item: 'hot dog' } }); return q.kind + ':' + q.answer; });
    Q.setAge(7);
    return out;
  });
  assert(JSON.stringify(r.ages) === '{"4":"count5","5":"count10","6":"sub10","7":"sub18","8":"sub20","9":"five","10":"div10"}', 'each age starts at its own skill: ' + JSON.stringify(r.ages));
  assert(r.bad.length === 0, '6600 questions over 22 skills all fit their skill (' + r.bad.slice(0, 3).join('; ') + ')');
  assert(['count', 'add', 'sub', 'missing', 'mul', 'div', 'time'].every((k) => r.kinds[k]), 'counting, adding, taking away, missing numbers, times, sharing and the clock are all asked');
  assert(r.shop[0] === 'count:3' && r.shop[1] === 'sub:5', 'shop questions: count the coins until taking away is learnt, then coins left (' + r.shop + ')');

  // ---- the card: right first time, a hint after a miss, the answer after two; the clock; the number pad
  r = await ev(() => {
    const G = window.__game, Q = G.quiz, out = {};
    G.setMode('play'); G.step(2); Q.auto = false; Q.setAge(7);
    const press = (k) => { G.input.pressed.add(k); G.step(1); };
    const run = (o, pick) => {
      let res = null; Q.ask(o, (x) => { res = x; }); G.step(2);
      const a = Q.active, shown = document.getElementById('quiz').classList.contains('on'), right = a.list ? a.list.indexOf(a.q.answer) : -1;
      const moved = G.player.pos.clone(); G.input.keys.add('KeyW'); G.step(10); G.input.keys.clear();
      const still = G.player.pos.distanceTo(moved) < 0.05;
      const extra = pick(a, right, press) || {}; for (let i = 0; i < 160 && !res; i++) G.step(1);
      return { res, shown, still, ...extra };
    };
    out.right = run({ skill: 'add18' }, (a, i, press) => press('Digit' + (i + 1)));
    out.hint = run({ skill: 'add18' }, (a, i, press) => { press('Digit' + (((i + 1) % a.list.length) + 1)); const phase = Q.active.phase; G.step(80); const lit = document.querySelectorAll('#quiz .lit').length; press('Digit' + (i + 1)); return { phase, lit }; });
    out.reveal = run({ skill: 'add18' }, (a, i, press) => { const w = [0, 1, 2, 3].filter((k) => k !== i); press('Digit' + (w[0] + 1)); G.step(5); press('Digit' + (w[1] + 1)); G.step(50); const phase = Q.active.phase; press('KeyF'); return { phase }; });
    out.clock = run({ skill: 'half' }, (a, i, press) => { const svg = !!document.querySelector('#quiz svg.qclock'), words = a.list.every((v) => typeof v === 'string'); press('Digit' + (i + 1)); return { svg, words, n: a.list.length }; });
    out.pad = run({ skill: 'mul10' }, (a, i, press) => { const pad = a.pad && !!document.querySelector('#quiz .qpad'); for (const d of String(a.q.answer)) press('Digit' + d); press('Enter'); return { pad }; });
    out.closed = !document.getElementById('quiz').classList.contains('on');
    return out;
  });
  assert(r.right.shown && r.right.still, 'the card opens and the hero stands still while it is up');
  assert(r.right.res.right && r.right.res.firstTry, 'a number key on the right answer: right first time');
  assert(r.hint.phase === 'hint' && r.hint.lit > 0 && r.hint.res.right && !r.hint.res.firstTry, 'a miss counts the bricks (' + r.hint.lit + ' lit), then the right answer still counts');
  assert(r.reveal.phase === 'reveal' && !r.reveal.res.right, 'two misses show the answer and F goes on');
  assert(r.clock.svg && r.clock.words && r.clock.n === 4 && r.clock.res.right, 'telling the time: a clock face and four times in words');
  assert(r.pad.pad && r.pad.res.right && r.closed, 'times tables to 10 use the number pad');
  await shot('quiz_card.png');

  // ---- gradual mastery: eight right answers learn a skill and open the next; a missed review brings it back
  r = await ev(() => {
    const G = window.__game, Q = G.quiz, out = {};
    Q.rnd = () => 0.5; Q.setAge(6); // starts at taking away from 10, nothing of it learnt yet
    const answer = (id, good) => {
      Q.ask({ skill: id }, () => {}); G.step(2); const a = Q.active, i = a.list.indexOf(a.q.answer);
      if (good) Q._pick(i); else { const w = [0, 1, 2, 3].filter((k) => k !== i && k < a.list.length); Q._pick(w[0]); Q._pick(w[1]); Q._finish(false); }
      for (let k = 0; k < 120 && Q.active; k++) G.step(1);
    };
    out.start = Q.skill.id;
    const steps = []; for (let k = 0; k < 8; k++) { answer('sub10', true); steps.push(Q.skill.id); }
    out.after7 = steps[6]; out.after8 = steps[7]; out.mastery = +Q.mastery('sub10').toFixed(2);
    answer('sub10', false); out.back = Q.skill.id;
    answer('sub10', true); answer('sub10', true); answer('sub10', true); out.again = Q.skill.id;
    answer('oclock', false); answer('oclock', false); out.stepBack = Q.pickSkill();
    Q.rnd = Math.random; Q.setAge(7); Q.auto = true;
    return out;
  });
  assert(r.start === 'sub10' && r.after7 === 'sub10' && r.after8 === 'oclock', 'eight right answers learn "taking away from 10" and open "o\'clock" (' + r.after7 + ' → ' + r.after8 + ', mastery ' + r.mastery + ')');
  assert(r.back === 'sub10' && r.again === 'oclock', 'missing a learnt skill brings it back for practice until it is solid again');
  assert(r.stepBack === 'sub10', 'two misses in a row on a new skill step back to the one before it (' + r.stepBack + ')');

  // ---- the kiosk: ten questions, a coin for each right first time (answered by the test helper)
  r = await ev(() => {
    const G = window.__game, g = G.g, s = g.save; s.coins = 20;
    const how = G.missions.start('sq-quiz'); G.setMode('play'); G.step(3);
    G.player.teleport({ x: 14, y: 0.5, z: 28.2 }); G.player.pos.set(14, 0.2, 28.2); G.step(20);
    G.input.pressed.add('KeyF'); G.step(1);
    const card = () => !!document.querySelector('#sqhud .results.on'), finish = () => { const shown = card(); G.step(50); G.input.pressed.add('KeyF'); G.step(2); return shown && !G.missions.active; }; // the results card, then F
    for (let i = 0; i < 600 && !card(); i++) G.step(1);
    return { how, done: finish(), prog: s.progress['sq-quiz'], coins: s.coins, sticker: (s.stickers || []).includes('mathsStar') };
  });
  assert(r.how === 'started' && r.done && r.prog && r.prog.stars === 3, 'Brick Quiz: ten questions answered, three stars');
  assert(r.coins === 30 && r.sticker, 'ten coins and the Maths Star sticker (' + r.coins + ' coins)');

  // ---- the kiosk for a 4-year-old: five questions, still three stars when all are right
  r = await ev(() => {
    const G = window.__game, s = G.g.save; s.coins = 20; G.quiz.setAge(4);
    G.missions.start('sq-quiz'); G.step(3); const m = G.missions.active;
    G.player.teleport({ x: 14, y: 0.5, z: 28.2 }); G.player.pos.set(14, 0.2, 28.2); G.step(20); const prompt = G.ui.promptText;
    G.input.pressed.add('KeyF'); G.step(1);
    for (let i = 0; i < 600 && !m._result; i++) G.step(1);
    const out = { prompt, rounds: m.rounds, asked: m.n, stars: m._result && m._result.stars, coins: s.coins };
    G.step(50); G.input.pressed.add('KeyF'); G.step(2); G.quiz.setAge(7);
    return out;
  });
  assert(r.rounds === 5 && r.asked === 5 && r.prompt.includes('5 questions'), 'age 4: Brick Quiz asks five questions (' + r.asked + ')');
  assert(r.stars === 3 && r.coins === 25, 'five right first time: three stars and five coins (' + r.coins + ' coins)');

  // ---- the money question at Frank's, answered on the card
  r = await ev(() => {
    const G = window.__game, g = G.g, s = g.save, Q = G.quiz; s.coins = 8; Q.setAge(7); Q.auto = false;
    G.missions.start('sq-hotdog'); G.setMode('play'); G.step(3);
    G.player.teleport({ x: 20, y: 0.3, z: -57 }); G.step(30);
    const press = (k) => { G.input.pressed.add(k); G.step(1); G.step(2); };
    press('KeyF'); press('Digit5'); G.step(3);
    const a = Q.active, q = a && a.q;
    if (a) press('Digit' + (a.list.indexOf(q.answer) + 1));
    for (let i = 0; i < 200 && G.missions.active && G.missions.active.stage !== 'eat'; i++) G.step(1);
    const stage = G.missions.active && G.missions.active.stage, coins = s.coins;
    Q.auto = true; G.missions.stop(); G.step(2);
    return { asked: !!q, text: q && q.text, stage, coins };
  });
  assert(r.asked && r.text === '8 − 3 = ?', 'ordering a hot dog asks how many coins are left: ' + r.text);
  assert(r.stage === 'eat' && r.coins === 6, 'answered right: paid 3, got 1 back, the hot dog is served (' + r.coins + ' coins)');
};
