// Maths questions anywhere in the game: game.quiz.ask(options, done). A big card shows the question drawn as bricks,
// coins or a clock face, reads it out loud and takes the answer from big buttons (number keys, A / D and F, a click)
// or, for big numbers, a number pad. A wrong answer gets a counting hint and another try; a second miss shows the
// answer and moves on. Nothing ever fails because of maths.
//
//   game.quiz.ask({ title: 'Number lock' }, ({ right, firstTry }) => door.open());
//   game.quiz.ask({ shop: { price: 3, have: coins, item: 'hot dog' } }, (r) => …);
//
// How it learns (gradual mastery): every skill in questions.js has a mastery score from 0 to 1. A skill counts as
// learnt at 0.8. The player's age marks the skills most children of that age already know as learnt, so a 7-year-old
// starts at "taking away from teens". Each question mostly practises the first skill not yet learnt (the frontier);
// some are review of the last few learnt skills (weakest first), and once the frontier is half learnt a few are a
// peek at the next skill. Right first time adds 20% of the way to full marks, right after a hint 5%, a miss takes away
// a quarter. Two misses in a row on the frontier step back to the skill before it, and a learnt skill that is missed
// in review drops back below 0.8, so it becomes the frontier again until it is solid.
//
// In tests (?test in the address) quiz.auto answers every question at once, so other checks are not held up.
import { SKILLS, byId, make, shop, choices, explain } from './questions.js';

export const LEARNT = 0.8;
const PRAISE = ['Yes!', 'Brilliant!', 'Super!', 'Well done!', 'Fantastic!', 'You got it!'];
const COLORS = { a: '#e8352c', b: '#2c7be8', one: '#ffc91f', total: '#8a4be8', left: '#35b85a', group: '#ff7a1a' };
const KEYS = ['Digit0', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9'];
const NUMPAD = KEYS.map((k) => k.replace('Digit', 'Numpad'));
const SWALLOW = [...KEYS, ...NUMPAD, 'Enter', 'NumpadEnter', 'KeyF', 'Space', 'Backspace', 'KeyC', 'KeyH', 'KeyB'];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export class Quiz {
  constructor(game) {
    this.game = game; this.active = null; this.rnd = Math.random; this.recent = [];
    this.auto = /[?&]test\b/.test(location.search);
    this._style(); this._build();
  }

  // ---------- the learner ----------
  get save() { return this.game.save; }
  get age() { return this.save.age || null; }
  get stats() {
    const s = this.save;
    if (!s.quiz || s.quiz.v !== 2) s.quiz = this._fresh(s.age);
    return s.quiz;
  }
  _fresh(age) {
    const m = {}, a = age || 7;
    for (const k of SKILLS) m[k.id] = k.age < a ? 0.85 : 0; // what most children this age already know
    const q = { v: 2, m, asked: 0, right: 0, best: 0 };
    q.best = this._frontierIn(q);
    return q;
  }
  setAge(age) { this.save.age = age; this.save.quiz = this._fresh(age); this.recent = []; this.game.persist(); }
  mastery(id) { return this.stats.m[id] || 0; }
  knows(id) { return this.mastery(id) >= LEARNT; }
  _frontierIn(q) { const i = SKILLS.findIndex((k) => (q.m[k.id] || 0) < LEARNT); return i < 0 ? SKILLS.length - 1 : i; }
  get frontier() { return this._frontierIn(this.stats); }
  get skill() { return SKILLS[this.frontier]; } // what the player is learning now
  // which skill the next question practises
  pickSkill() {
    const f = this.frontier, r = this.rnd(), m = this.stats.m, last = this.recent.slice(-2);
    if (f > 0 && last.length === 2 && last.every((x) => x.id === SKILLS[f].id && !x.right)) return SKILLS[f - 1].id; // two misses: a step back
    if (f > 0 && r < 0.22) { // review the last few learnt skills, the weakest most often
      const pool = SKILLS.slice(Math.max(0, f - 5), f);
      let total = 0; const w = pool.map((k) => (total += 1.1 - Math.min(1, m[k.id] || 0)));
      const x = this.rnd() * total; return pool[w.findIndex((v) => v >= x)].id;
    }
    if (r > 0.88 && (m[SKILLS[f].id] || 0) >= 0.5 && f + 1 < SKILLS.length) return SKILLS[f + 1].id; // a peek ahead
    return SKILLS[f].id;
  }
  question(o = {}) {
    if (o.shop) return shop(o.shop.price, o.shop.have, o.shop.item || 'treat', (id) => this.knows(id));
    return make(o.skill || this.pickSkill(), this.rnd);
  }
  _learn(q, right, firstTry) {
    const s = this.stats, id = q.skill, before = this.frontier;
    if (!s.m[id] && s.m[id] !== 0) s.m[id] = 0;
    const v = s.m[id];
    s.m[id] = firstTry ? v + 0.2 * (1 - v) : right ? v + 0.05 * (1 - v) : v * 0.75;
    s.asked++; if (right) s.right++;
    this.recent.push({ id, right: firstTry }); if (this.recent.length > 6) this.recent.shift();
    const now = this.frontier;
    if (now > before && now > s.best) { // a brand-new skill opens
      s.best = now; const k = SKILLS[now];
      this.game.ui.showBanner('NEW SKILL!', `${k.icon} ${k.name}`, 3, '#35b85a');
      this.game.audio.fanfare && this.game.audio.fanfare();
    }
    this.game.persist();
  }

  // ---------- asking ----------
  ask(o = {}, done = () => {}) {
    const q = o.q || this.question(o);
    if (this.auto) { done({ right: true, firstTry: true, q, auto: true }); return; }
    if (this.active) this._close();
    const k = byId[q.skill] || SKILLS[0];
    const pad = q.kind !== 'time' && (k.pad || q.answer > 20);
    const a = (this.active = { q, done, pad, list: pad ? null : choices(q, k.age <= 5 && q.kind !== 'time' ? 3 : 4, this.rnd), hi: 0, typed: '', tries: 0, phase: 'ask', t: 0, held: 1, count: 0, countT: 0, fresh: true });
    const el = this.el;
    el.querySelector('.qtitle').textContent = o.title || '🧮 Brick Quiz';
    const m = this.mastery(q.skill), stars = Math.round(m * 5);
    el.querySelector('.qskill').innerHTML = q.coins ? '🪙 Counting coins' : `${k.icon} ${esc(k.name)} <span class="qstars">${'★'.repeat(stars)}${'☆'.repeat(5 - stars)}</span>`;
    el.querySelector('.qtext').textContent = q.text;
    el.querySelector('.qtext').classList.toggle('small', q.kind === 'time');
    el.querySelector('.qbricks').innerHTML = this._picture(q, false);
    el.querySelector('.qmsg').textContent = '';
    const ans = el.querySelector('.qans'); ans.innerHTML = '';
    if (pad) {
      ans.innerHTML = `<div class="qtyped">?</div><div class="qpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, 'OK'].map((x) => `<button data-k="${x}">${x}</button>`).join('')}</div>`;
      ans.querySelectorAll('.qpad button').forEach((b) => { b.onclick = () => this._padKey(b.dataset.k); });
      el.querySelector('.qhelp').innerHTML = 'Type the answer, then <b>Enter</b> or <b>F</b>';
    } else {
      a.list.forEach((v, i) => {
        const b = document.createElement('button'); b.className = 'qopt' + (q.kind === 'time' ? ' words' : ''); b.innerHTML = `<small>${i + 1}</small>${esc(v)}`;
        b.onclick = () => this._pick(i); ans.appendChild(b);
      });
      el.querySelector('.qhelp').innerHTML = `Press <b>1</b>–<b>${a.list.length}</b> — or <b>A</b> / <b>D</b> and <b>F</b>`;
      this._hi();
    }
    el.classList.add('on');
    this.game.audio.hello(1);
    this.game.audio.speak(q.speech, 1.15, 0.92);
  }

  // ---------- each frame, while a card is open: true means the card took the keys ----------
  update(dt, input) {
    const a = this.active; if (!a) return false;
    a.t += dt;
    if (a.phase === 'hint') this._countStep(dt);
    if (a.phase === 'right') { if (a.t > 1.5) this._finish(true); return true; }
    if (a.phase === 'reveal') { if (a.t > 0.6 && (input.actionPressed || input.pressed.has('Enter') || input.jumpPressed)) this._finish(false); return true; }
    if (a.fresh) { a.fresh = false; return true; } // the key that opened the card does not answer it
    const p = input.pressed;
    if (a.pad) {
      for (let d = 0; d <= 9; d++) if (p.has(KEYS[d]) || p.has(NUMPAD[d])) this._padKey(String(d));
      if (p.has('Backspace')) this._padKey('⌫');
      const x = input.moveX; // gamepad / A–D: count the typed number up and down
      if (Math.abs(x) > 0.5) { if (a.held <= 0) { a.typed = String(Math.max(0, Math.min(999, (+a.typed || 0) + (x > 0 ? 1 : -1)))); this._typed(); a.held = 0.2; } else a.held -= dt; } else a.held = 0;
      if ((input.actionPressed || p.has('Enter') || p.has('NumpadEnter') || input.jumpPressed) && a.typed !== '') this._padKey('OK');
    } else {
      for (let i = 0; i < a.list.length; i++) if (p.has(KEYS[i + 1]) || p.has(NUMPAD[i + 1])) { this._pick(i); return true; }
      const x = input.moveX;
      if (Math.abs(x) > 0.5) { if (a.held <= 0) { a.hi = (a.hi + (x > 0 ? 1 : -1) + a.list.length) % a.list.length; this._hi(); a.held = 1; } } else a.held = 0;
      if (input.actionPressed || p.has('Enter') || input.jumpPressed) this._pick(a.hi);
    }
    return true;
  }

  // the rest of the game sees no keys while a card is open (the camera can still look round)
  swallow(input) {
    input.moveX = input.moveY = 0; input.jump = input.jumpPressed = false; input.action = input.actionPressed = false;
    input.sprint = input.handbrake = false; input.hornPressed = input.vehiclePressed = false; input.homePressed = false;
    for (const k of SWALLOW) input.pressed.delete(k);
  }

  // ---------- answering ----------
  _pick(i) {
    const a = this.active; if (!a || a.phase === 'right' || a.phase === 'reveal') return;
    const btn = this.el.querySelectorAll('.qopt')[i];
    if (!btn || btn.classList.contains('no')) return;
    a.hi = i; this._hi();
    if (a.list[i] === a.q.answer) { btn.classList.add('yes'); this._right(); } else { btn.classList.add('no'); this._wrong(); }
  }
  _padKey(k) {
    const a = this.active; if (!a || a.phase === 'right' || a.phase === 'reveal') return;
    if (k === '⌫') a.typed = a.typed.slice(0, -1);
    else if (k === 'OK') { if (a.typed === '') return; if (+a.typed === a.q.answer) this._right(); else { this._wrong(); a.typed = ''; } }
    else if (a.typed.length < 3) a.typed = (a.typed === '0' ? '' : a.typed) + k;
    this._typed();
  }
  _typed() { const t = this.el.querySelector('.qtyped'); if (t) t.textContent = this.active.typed === '' ? '?' : this.active.typed; }
  _hi() { const a = this.active; this.el.querySelectorAll('.qopt').forEach((b, i) => b.classList.toggle('hi', i === a.hi)); }
  _answerText() { const q = this.active.q; return q.kind === 'time' ? `It's ${q.answer}` : q.text.replace('?', String(q.answer)); }

  _right() {
    const a = this.active, g = this.game;
    a.phase = 'right'; a.t = 0;
    this.el.querySelector('.qtext').textContent = this._answerText();
    this.el.querySelector('.qbricks').innerHTML = this._picture(a.q, true);
    const word = PRAISE[(Math.random() * PRAISE.length) | 0];
    this._msg(`✔ ${word}`, 'good');
    g.audio.coin(6); g.audio.speak(`${word} ${explain(a.q)}`, 1.2, 1, true);
    const card = this.el.querySelector('.qcard'); card.classList.remove('shake'); void card.offsetWidth; card.classList.add('pop');
  }
  _wrong() {
    const a = this.active, g = this.game, q = a.q;
    a.tries++;
    const card = this.el.querySelector('.qcard'); card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
    g.audio.tone(220, 0.18, { to: 160, type: 'triangle', vol: 0.12 });
    if (a.tries === 1) { // a hint, then try again
      a.phase = 'hint'; a.count = 0; a.countT = 0.5;
      this.el.querySelector('.qbricks').innerHTML = this._picture(q, false, true);
      const say = q.kind === 'time' ? 'Not quite! The short hand shows the hour. The long hand shows the minutes.'
        : q.kind === 'mul' ? "Not quite! Let's count the groups together." : q.kind === 'div' ? "Not quite! Let's share them out together."
          : "Not quite! Let's count the bricks together.";
      this._msg(say.replace("Let's", 'Let’s'), 'hint');
      g.audio.speak(say, 1.1, 0.95, true);
      return;
    }
    a.phase = 'reveal'; a.t = 0; // show the answer and go on
    this.el.querySelector('.qtext').textContent = this._answerText();
    this.el.querySelector('.qbricks').innerHTML = this._picture(q, true);
    this.el.querySelectorAll('.qopt').forEach((b, i) => b.classList.toggle('yes', a.list[i] === q.answer));
    this._msg(`It’s ${q.answer}! Press F to go on`, 'hint');
    g.audio.speak(`It's ${q.answer}. ${q.kind === 'time' ? '' : explain(q)} You will get the next one!`, 1.1, 0.95, true);
  }
  // light up the counting pieces one at a time, with their running numbers
  _countStep(dt) {
    const a = this.active;
    if ((a.countT -= dt) > 0) return;
    const list = this.el.querySelectorAll('.qbricks .count');
    if (a.count >= list.length) { a.phase = 'ask'; return; }
    const b = list[a.count++]; b.classList.add('lit'); b.dataset.n = b.dataset.step ? a.count * +b.dataset.step : a.count;
    if (!b.classList.contains('qrow')) b.textContent = b.dataset.n;
    this.game.audio.tone(520 + a.count * 30, 0.08, { type: 'triangle', vol: 0.08 });
    a.countT = list.length > 12 ? 0.25 : 0.42;
  }
  _msg(text, kind) { const m = this.el.querySelector('.qmsg'); m.textContent = text; m.className = 'qmsg ' + kind; }

  _finish(right) {
    const a = this.active; if (!a) return;
    const firstTry = right && a.tries === 0;
    this._learn(a.q, right, firstTry);
    this._close();
    a.done({ right, firstTry, q: a.q });
  }
  _close() { this.el.classList.remove('on'); this.el.querySelector('.qcard').classList.remove('pop', 'shake'); this.active = null; }

  // ---------- drawing ----------
  _picture(q, reveal, hint = false) {
    if (q.kind === 'time') return this._clock(q.clock.h, q.clock.m, hint);
    const coin = q.coins;
    const one = (color, cls = '') => (coin ? `<span class="qcoin ${cls}"></span>` : `<span class="qb ${cls}" style="--c:${color}"></span>`);
    const many = (n, color, cls = '') => { let h = ''; for (let i = 0; i < n; i++) h += one(color, cls) + ((i + 1) % 5 === 0 && i + 1 < n ? '<i class="gap"></i>' : ''); return `<span class="grp">${h}</span>`; };
    const sym = (s) => `<b class="qsym">${s}</b>`;
    const c = hint ? 'count' : '';
    const studs = (n, cls = '', color = COLORS.group) => { let h = ''; for (let i = 0; i < n; i++) h += `<i class="qs" style="--c:${color}"></i>`; return `<span class="qrow ${cls}">${h}</span>`; };
    switch (q.kind) {
      case 'count': return many(q.a, COLORS.one, c);
      case 'add': return many(q.a, COLORS.a, c) + sym('+') + many(q.b, COLORS.b, c);
      case 'sub': {
        let h = ''; for (let i = 0; i < q.a; i++) h += one(COLORS.left, i >= q.a - q.b ? 'gone' : c) + ((i + 1) % 5 === 0 && i + 1 < q.a ? '<i class="gap"></i>' : '');
        return `<span class="grp">${h}</span>`;
      }
      case 'missing': return many(q.a, COLORS.a) + sym('+') + (reveal || hint ? many(q.b - q.a, COLORS.b, hint ? 'count ghost' : '') : sym('❓')) + sym('=') + many(q.b, COLORS.total);
      case 'mul': { // a groups (rows) of b studs; the hint counts in steps of b
        let h = ''; for (let i = 0; i < q.a; i++) h += `<span class="qline">${studs(q.b, hint ? 'count' : '').replace('class="qrow count"', `class="qrow count" data-step="${q.b}"`)}</span>`;
        return `<span class="qgroups">${h}</span>`;
      }
      case 'div': { // a studs; shared into b rows, one per friend, when the hint or answer shows
        if (!reveal && !hint) { let h = ''; for (let i = 0; i < q.a; i++) h += `<i class="qs" style="--c:${COLORS.group}"></i>`; return `<span class="qpile">${h}</span>`; }
        let h = ''; for (let i = 0; i < q.b; i++) h += `<span class="qline"><span class="qfriend">🙂</span>${studs(q.answer, hint ? 'count' : '', COLORS.b).replace('class="qrow count"', `class="qrow count" data-step="${q.answer}"`)}</span>`;
        return `<span class="qgroups">${h}</span>`;
      }
    }
    return '';
  }
  // an analogue clock face: short hour hand, long minute hand; the hint colours them and labels them
  _clock(h, m, hint) {
    const hA = ((h % 12) + m / 60) * 30, mA = m * 6, nums = [];
    for (let i = 1; i <= 12; i++) { const a = (i * 30 - 90) * Math.PI / 180; nums.push(`<text x="${75 + Math.cos(a) * 53}" y="${75 + Math.sin(a) * 53 + 6}" text-anchor="middle">${i}</text>`); }
    let ticks = ''; for (let i = 0; i < 60; i++) { const a = (i * 6 - 90) * Math.PI / 180, r0 = i % 5 ? 64 : 61; ticks += `<line x1="${75 + Math.cos(a) * r0}" y1="${75 + Math.sin(a) * r0}" x2="${75 + Math.cos(a) * 67}" y2="${75 + Math.sin(a) * 67}"/>`; }
    const hc = hint ? '#e8352c' : '#1d1530', mc = hint ? '#2c7be8' : '#1d1530';
    return `<span class="qclockwrap"><svg class="qclock" viewBox="0 0 150 150" width="170" height="170">
      <circle cx="75" cy="75" r="71" fill="#fffdf4" stroke="#1d1530" stroke-width="6"/><g stroke="#1d1530" stroke-width="2">${ticks}</g><g class="nums">${nums.join('')}</g>
      <line x1="75" y1="75" x2="75" y2="38" stroke="${hc}" stroke-width="8" stroke-linecap="round" transform="rotate(${hA} 75 75)"/>
      <line x1="75" y1="75" x2="75" y2="16" stroke="${mc}" stroke-width="5" stroke-linecap="round" transform="rotate(${mA} 75 75)"/>
      <circle cx="75" cy="75" r="6" fill="#ffc91f" stroke="#1d1530" stroke-width="2"/></svg>
      ${hint ? '<span class="qlegend"><b style="color:#e8352c">short hand: hour</b><b style="color:#2c7be8">long hand: minutes</b></span>' : ''}</span>`;
  }

  _build() {
    const el = (this.el = document.createElement('div'));
    el.id = 'quiz';
    el.innerHTML = '<div class="qcard"><div class="qtitle"></div><div class="qskill"></div><div class="qbricks"></div><div class="qtext"></div><div class="qans"></div><div class="qmsg"></div><div class="qhelp"></div></div>';
    const ui = document.getElementById('ui'), menu = document.getElementById('menu');
    if (menu && menu.parentNode === ui) ui.insertBefore(el, menu); else (ui || document.body).appendChild(el); // under the menus, over the HUD
  }
  _style() {
    if (document.getElementById('quizCss')) return;
    const s = document.createElement('style'); s.id = 'quizCss';
    s.textContent = `
#quiz { position: absolute; inset: 0; display: none; align-items: center; justify-content: center; pointer-events: none; }
#quiz.on { display: flex; }
#quiz .qcard { pointer-events: auto; width: min(660px, 92vw); max-height: 96vh; overflow: auto; padding: 14px 22px 12px; border-radius: 26px; background: #fffdf4; color: #1d1530; border: 5px solid #1d1530; box-shadow: 0 9px 0 #1d1530; text-align: center; }
#quiz .qcard.pop { animation: qpop .45s cubic-bezier(.2,1.6,.4,1); }
#quiz .qcard.shake { animation: qshake .35s; }
@keyframes qpop { 0% { transform: scale(.9); } 100% { transform: scale(1); } }
@keyframes qshake { 25% { transform: translateX(-10px); } 75% { transform: translateX(10px); } }
#quiz .qtitle { font: italic 900 28px Impact, "Arial Black", sans-serif; color: #2c9be8; -webkit-text-stroke: 1.5px #1d1530; paint-order: stroke fill; letter-spacing: .03em; }
#quiz .qskill { font: 900 15px "Comic Sans MS", sans-serif; color: #5d5672; } #quiz .qstars { color: #e0a800; letter-spacing: 1px; }
#quiz .qbricks { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px; min-height: 64px; margin: 8px 0 4px; }
#quiz .grp { display: inline-flex; flex-wrap: wrap; justify-content: center; gap: 5px; max-width: 330px; }
#quiz .gap { width: 8px; }
#quiz .qb { position: relative; width: 34px; height: 26px; margin-top: 7px; border-radius: 4px; background: var(--c); border: 2px solid #1d1530; box-shadow: inset 0 -5px rgba(0,0,0,.22); font: 900 15px/26px "Comic Sans MS", sans-serif; color: #fff; }
#quiz .qb::before, #quiz .qb::after { content: ''; position: absolute; top: -8px; width: 10px; height: 6px; border-radius: 3px 3px 0 0; background: var(--c); border: 2px solid #1d1530; border-bottom: 0; }
#quiz .qb::before { left: 4px; } #quiz .qb::after { right: 4px; }
#quiz .qb.gone { opacity: .25; } #quiz .qb.gone::after { content: '✕'; color: #1d1530; top: -2px; right: 8px; width: auto; height: auto; border: 0; background: none; font: 900 22px sans-serif; }
#quiz .qb.ghost { background: transparent; } #quiz .qb.ghost::before, #quiz .qb.ghost::after { background: transparent; }
#quiz .qb.lit, #quiz .qcoin.lit { transform: translateY(-5px); box-shadow: 0 0 0 4px #ffe14d; }
#quiz .qb.ghost.lit { background: var(--c); }
#quiz .qcoin { width: 30px; height: 30px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #fff3a0, #ffc91f 55%, #c98a00); border: 2px solid #1d1530; font: 900 14px/30px "Comic Sans MS", sans-serif; }
#quiz .qcoin.gone { opacity: .25; }
#quiz .qsym { font: 900 34px "Comic Sans MS", sans-serif; margin: 0 4px; }
#quiz .qgroups { display: flex; flex-direction: column; gap: 4px; align-items: flex-start; }
#quiz .qline { display: flex; align-items: center; gap: 6px; }
#quiz .qfriend { font-size: 18px; }
#quiz .qrow { position: relative; display: inline-flex; gap: 3px; padding: 3px 5px; border-radius: 8px; background: #fff; border: 2px solid #1d1530; }
#quiz .qrow.lit { box-shadow: 0 0 0 4px #ffe14d; }
#quiz .qrow.lit::after { content: attr(data-n); position: absolute; right: -40px; top: -1px; font: 900 18px "Comic Sans MS", sans-serif; color: #e8352c; }
#quiz .qpile { display: inline-flex; flex-wrap: wrap; gap: 3px; max-width: 220px; padding: 6px; border-radius: 10px; background: #fff; border: 2px solid #1d1530; }
#quiz .qs { width: 14px; height: 14px; border-radius: 50%; background: var(--c); border: 2px solid #1d1530; box-shadow: inset -2px -2px rgba(0,0,0,.2); }
#quiz .qclockwrap { display: inline-flex; align-items: center; gap: 12px; }
#quiz .qclock .nums text { font: 900 15px "Comic Sans MS", sans-serif; fill: #1d1530; }
#quiz .qlegend { display: flex; flex-direction: column; gap: 6px; font-size: 16px; text-align: left; }
#quiz .qtext { font: 900 54px/1.1 "Comic Sans MS", "Arial Black", sans-serif; margin: 2px 0 8px; }
#quiz .qtext.small { font-size: 34px; }
#quiz .qans { display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; }
#quiz .qopt { position: relative; min-width: 96px; padding: 6px 10px; font: 900 46px "Comic Sans MS", sans-serif; color: #1d1530; background: #fff; border: 4px solid #1d1530; border-radius: 20px; box-shadow: 0 6px 0 #1d1530; cursor: pointer; }
#quiz .qopt.words { min-width: 0; padding: 10px 14px 8px; font-size: 22px; }
#quiz .qopt small { position: absolute; left: 7px; top: 3px; font-size: 14px; color: #7a7490; }
#quiz .qopt.hi { background: #fff3b0; transform: translateY(-3px); }
#quiz .qopt.no { opacity: .35; background: #ffd6d0; }
#quiz .qopt.yes { background: #8fe39f; }
#quiz .qtyped { min-width: 120px; padding: 2px 16px; font: 900 52px "Comic Sans MS", sans-serif; background: #fff; border: 4px solid #1d1530; border-radius: 18px; }
#quiz .qpad { display: grid; grid-template-columns: repeat(3, 56px); gap: 6px; }
#quiz .qpad button { height: 44px; font: 900 24px "Comic Sans MS", sans-serif; color: #1d1530; background: #fff8dc; border: 3px solid #1d1530; border-radius: 12px; cursor: pointer; }
#quiz .qmsg { min-height: 30px; margin-top: 8px; font: 900 20px "Comic Sans MS", sans-serif; }
#quiz .qmsg.good { color: #1f9d48; } #quiz .qmsg.hint { color: #e8352c; }
#quiz .qhelp { font-size: 14px; color: #5d5672; } #quiz .qhelp b { color: #e8352c; }
#menu .ages { display: flex; gap: 6px; }
#menu .ages button { width: 40px; height: 40px; font: 900 20px "Comic Sans MS", sans-serif; color: #1d1530; background: #fff; border: 3px solid #1d1530; border-radius: 12px; cursor: pointer; }
#menu .ages button.on { background: #ffe14d; transform: scale(1.15); }
#menu .ages.need { animation: qshake .35s 2; } #menu .agehint { min-height: 20px; color: #e8352c; font-weight: 900; }`;
    document.head.appendChild(s);
  }
}
