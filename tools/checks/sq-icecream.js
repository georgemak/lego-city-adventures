// Side quest Scoops Ice Cream: cone + three flavours + sprinkles, a scoop melts off (the seagull takes it),
// lick the rest, bouncy jumps after.   node tools/checks/run.cjs sq-icecream
module.exports = async (page, assert, shot) => {
  const r = await page.evaluate(() => {
    const G = window.__game, press = (k) => { G.input.pressed.add(k); G.step(1); G.step(2); };
    const jump = () => { G.player.teleport({ x: 0, y: 0.5, z: 27 }); G.player.pos.set(0, 0.2, 27); G.step(30); G.input.pressed.add('Space'); G.step(1); let n = 0; for (let i = 0; i < 300 && G.player.state !== 'ground'; i++) { G.step(1); n++; } return n; };
    const plain = jump();
    G.save.coins = 20; G.missions.start('sq-icecream'); G.step(3);
    const m = G.missions.active;
    const card = () => !!document.querySelector('#sqhud .results.on'), finish = () => { const shown = card(); G.step(50); G.input.pressed.add('KeyF'); G.step(2); return shown && !G.missions.active; }; // the results card, then F
    G.player.teleport({ x: -30.6, y: 0.3, z: 894 }); G.step(30);
    const prompt = G.ui.promptText;
    press('KeyF'); press('Digit1'); press('Digit1'); press('Digit2'); press('Digit3');
    const flavours = m.flavours.join();
    press('Digit1'); G.step(80);
    const eat = m.stage, held = !!(m.cone && m.cone.parent === G.player.model.handR), coins = G.save.coins;
    G.step(60 * 31); const dropped = m.dropped;               // too slow: the top scoop goes splat
    for (let i = 0; i < 12; i++) press('KeyF');               // lick the other two
    G.step(40);
    const bouncy = jump();
    const out = { prompt, flavours, eat, held, coins, dropped, done: finish(), progress: G.save.progress['sq-icecream'], plain, bouncy };
    // no coins: one free little ice cream with one scoop, then only the price
    G.save.coins = 0; G.missions.start('sq-icecream'); G.step(3); const m2 = G.missions.active;
    G.player.teleport({ x: -30.6, y: 0.3, z: 894 }); G.step(30); const offer = G.ui.promptText;
    press('KeyF'); press('Digit1'); press('Digit2'); const stage = m2.stage, scoops = m2.flavours.length;
    press('Digit2'); G.step(80); const eat2 = m2.stage;
    for (let i = 0; i < 4; i++) press('KeyF'); G.step(40);
    out.free = { offer, stage, scoops, eat: eat2, coins: G.save.coins, done: finish() };
    G.step(70); out.free.after = G.ui.promptText; G.input.pressed.add('KeyF'); G.step(2); out.free.again = !!G.missions.active;
    return out;
  });
  assert(r.prompt.includes('ice cream'), 'the hatch offers an ice cream: ' + r.prompt);
  assert(r.flavours === 'strawberry,chocolate,mint', 'three scoops picked with the number keys (' + r.flavours + ')');
  assert(r.eat === 'eat' && r.held && r.coins === 17, 'paid 3 and holding the cone');
  assert(r.dropped === 1, 'waiting 31 s melts one scoop off');
  assert(r.done && r.progress && r.progress.done && r.progress.stars === 2, 'licking the rest finishes it (2 stars with a dropped scoop)');
  assert(r.bouncy > r.plain * 1.15, 'bouncy jumps last longer (' + r.plain + ' → ' + r.bouncy + ' frames)');
  assert(r.free.offer.includes('F') && r.free.stage === 'sprinkles' && r.free.scoops === 1 && r.free.eat === 'eat' && r.free.coins === 0 && r.free.done, 'no coins: a free little ice cream with one scoop (' + r.free.offer + ')');
  assert(r.free.after.includes('3') && !r.free.again, 'only once: then the hatch just says the price (' + r.free.after + ')');
  await shot('sq_icecream.png');
};
