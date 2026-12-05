// The start and pause menus work with just a controller (for a TV box with no mouse): Start pauses and resumes,
// the stick or D-pad moves between the buttons, A presses the one in focus. P on the keyboard pauses too.
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  // a fake standard-mapping gamepad: tap(i) presses and releases button i over two frames
  await ev(() => {
    const pad = window.__pad = { down: new Set(), axes: [0, 0, 0, 0] };
    navigator.getGamepads = () => [{ connected: true, mapping: 'standard', axes: pad.axes, buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: pad.down.has(i), value: pad.down.has(i) ? 1 : 0 })) }];
    window.__tap = (i) => { const g = window.__game; pad.down.add(i); g.step(1); pad.down.delete(i); g.step(1); };
    window.__focus = () => { const a = document.activeElement; return a.id || (a.dataset.age && 'age' + a.dataset.age) || (a.dataset.c && a.parentElement.id) || a.tagName; };
  });
  const A = 0, START = 9, UP = 12, DOWN = 13, LEFT = 14, RIGHT = 15;

  let r = await ev(() => {
    const g = window.__game; g.setMode('play'); g.step(1);
    g.input.pressed.add('KeyP'); g.step(1); const a = g.mode; g.step(5); const b = g.mode;
    g.input.pressed.add('KeyP'); g.step(1);
    return { a, b, c: g.mode };
  });
  assert(r.a === 'pause' && r.b === 'pause' && r.c === 'play', `P pauses and stays paused, P again resumes (${r.a}, ${r.b}, ${r.c})`);

  r = await ev((k) => {
    const g = window.__game, f = window.__focus, out = {};
    window.__tap(k.START); out.paused = g.mode; out.first = f();
    window.__tap(k.DOWN); out.down = f();
    window.__tap(k.A); out.opened = g.mode;
    window.__tap(k.START); out.back = g.mode;
    window.__tap(k.DOWN); window.__tap(k.DOWN); out.opt = f();
    window.__tap(k.RIGHT); out.right = f();
    for (let i = 0; i < 8; i++) window.__tap(k.UP);
    out.top = f(); window.__tap(k.A); out.resumed = g.mode;
    return out;
  }, { A, START, UP, DOWN, RIGHT });
  assert(r.paused === 'pause' && r.first === 'resumeBtn', `Start pauses with KEEP PLAYING in focus (${r.paused}, ${r.first})`);
  assert(r.down === 'advBtn' && r.opened === 'select' && r.back === 'pause', `D-pad down, A opens the adventures, Start comes back (${r.down}, ${r.opened}, ${r.back})`);
  assert(r.opt === 'optMusic' && r.right === 'optVoice', `the options grid is reachable: down to ${r.opt}, right to ${r.right}`);
  assert(r.top === 'resumeBtn' && r.resumed === 'play', `up goes back to KEEP PLAYING and A resumes (${r.top}, ${r.resumed})`);

  // the start menu: PLAY! in focus, up to the ages, pick one, down to the colours and back to PLAY!
  r = await ev((k) => {
    const g = window.__game, f = window.__focus, out = {};
    g.save.age = 0; g.setMode('menu'); g.step(1); out.first = f();
    window.__tap(k.A); out.need = g.mode; out.needFocus = f();
    window.__tap(k.RIGHT); window.__tap(k.RIGHT); window.__tap(k.A); out.age = g.save.age;
    window.__tap(k.UP); out.pants = f(); const before = g.save.pants; window.__tap(k.RIGHT); window.__tap(k.A); out.pantsChanged = g.save.pants !== before;
    window.__tap(k.UP); window.__tap(k.UP); out.name = f();
    for (let i = 0; i < 6; i++) window.__tap(k.DOWN);
    out.play = f();
    return out;
  }, { A, UP, DOWN, RIGHT });
  assert(r.first === 'playBtn', 'the start menu opens with PLAY! in focus: ' + r.first);
  assert(r.need === 'menu' && r.needFocus === 'age4', `PLAY! with no age stays and moves to the ages (${r.need}, ${r.needFocus})`);
  assert(r.age === 6, 'right twice and A picks age 6: ' + r.age);
  assert(r.pants === 'pants' && r.pantsChanged, `up reaches the pants colours and A picks one (${r.pants}, ${r.pantsChanged})`);
  assert(r.name === 'heroName' && r.play === 'playBtn', `up reaches the name box, down goes back to PLAY! (${r.name}, ${r.play})`);
  await shot('menu_pad.png');

  // every button of both menus can be reached with the D-pad from the one in focus at the start
  r = await ev((k) => {
    const g = window.__game, out = {};
    for (const m of ['menu', 'pause']) {
      g.setMode(m); g.step(1);
      const screen = document.getElementById(m), all = [...screen.querySelectorAll('button, input')];
      const seen = new Set([document.activeElement]), todo = [document.activeElement];
      while (todo.length) {
        const el = todo.pop();
        for (const d of [k.UP, k.DOWN, k.LEFT, k.RIGHT]) {
          el.focus(); window.__tap(d);
          const to = document.activeElement;
          if (g.mode === m && !seen.has(to)) { seen.add(to); todo.push(to); }
        }
      }
      out[m] = { all: all.length, missed: all.filter((b) => !seen.has(b)).map((b) => b.id || b.dataset.age || b.dataset.c) };
    }
    return out;
  }, { UP, DOWN, LEFT, RIGHT });
  for (const m of ['menu', 'pause']) assert(r[m].missed.length === 0, `all ${r[m].all} ${m} buttons are reachable with the D-pad (missed: ${r[m].missed.join() || 'none'})`);

  // the stick moves too, and the arrow keys get out of the name box
  r = await ev(() => {
    const g = window.__game, f = window.__focus, out = {};
    g.setMode('menu'); g.step(1);
    window.__pad.axes[1] = -1; g.step(1); window.__pad.axes[1] = 0; g.step(1); out.stick = f();
    document.getElementById('heroName').focus();
    document.getElementById('heroName').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true })); out.key = f();
    return out;
  });
  assert(r.stick && r.stick !== 'playBtn', 'the stick moves up from PLAY!: ' + r.stick);
  assert(r.key === 'shirt', 'arrow down leaves the name box for the shirt colours: ' + r.key);

  // a real Space on the focused PLAY! presses it once (not again on the adventure screen it opens)
  await ev(() => { const g = window.__game; g.setMode('menu'); g.step(1); });
  await page.keyboard.press('Space');
  r = await ev(() => { const g = window.__game; g.step(2); return { mode: g.mode, focus: document.activeElement.id }; });
  assert(r.mode === 'select' && r.focus === 'freeBtn', `Space on PLAY! opens the adventures once (${r.mode}, ${r.focus})`);
  await ev(() => { window.__tap(0); });
  r = await ev(() => window.__game.mode);
  assert(r === 'play', 'A on Free Play starts the city: ' + r);
};
