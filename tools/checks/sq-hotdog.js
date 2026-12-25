// Side quest Frank's Hot Dog: order at the counter, pick toppings with the number keys, the special refunds a coin,
// three bites, then Power Pup runs faster for a while.   node tools/checks/run.cjs sq-hotdog
module.exports = async (page, assert, shot) => {
  const r = await page.evaluate(() => {
    const G = window.__game, press = (k) => { G.input.pressed.add(k); G.step(1); G.step(2); };
    const run = () => { G.player.teleport({ x: 0, y: 0.3, z: 20 }); G.player.pos.set(0, 0.2, 20); G.step(10); const x0 = G.player.pos.x; G.input.keys.add('KeyW'); G.input.keys.add('ShiftLeft'); for (let i = 0; i < 60; i++) { G.cam.yaw = -Math.PI / 2; G.cam.idle = 0; G.step(1); } G.input.keys.clear(); G.step(5); return G.player.pos.x - x0; };
    const plain = run();
    G.save.coins = 20;
    const card = () => !!document.querySelector('#sqhud .results.on'), finish = () => { const shown = card(); G.step(50); G.input.pressed.add('KeyF'); G.step(2); return shown && !G.missions.active; }; // the results card, then F
    G.missions.start('sq-quiz'); G.player.teleport({ x: 20, y: 0.3, z: -57 }); G.step(70); const busy = G.ui.promptText; G.missions.stop(); // another adventure runs: no offer
    G.step(70); const prompt = G.ui.promptText;                  // free play: just walk up to the counter
    press('KeyF'); const m = G.missions.active, started = m && m.meta.id, toppings = m && m.stage;
    for (const id of m.special) press('Digit' + (['ketchup', 'mustard', 'onions', 'pickles'].indexOf(id) + 1));
    const picked = m.toppings.slice().sort().join(), special = m.special.join();
    press('Digit5'); G.step(80); const eat = m.stage, inHand = !!(m.dog && m.dog.parent === G.player.model.handR);
    for (let i = 0; i < 3; i++) press('KeyF');
    const buffed = run();
    const out = { busy, started, prompt, toppings, picked, special, eat, inHand, done: finish(), progress: G.save.progress['sq-hotdog'], coins: G.save.coins, plain, buffed, sticker: (G.save.stickers || []).includes('topDog') };
    // two more within the minute: an ice cream's bigger jumps survive the hot dog's, and the third still gives Power Pup
    const kit = m.kit, order = () => { G.missions.start('sq-hotdog'); G.step(3); G.player.teleport({ x: 20, y: 0.3, z: -57 }); G.step(10); press('KeyF'); press('Digit5'); G.step(80); for (let i = 0; i < 3; i++) press('KeyF'); const said = document.querySelector('#sqhud .say .txt').textContent; finish(); return said; };
    kit.buff('jump', 1.4, 45, { icon: '🍦', label: 'Bouncy!' });
    order(); out.jump = kit.buffs.get('jump').mul;
    for (const b of kit.buffs.values()) b.t = 0.01; G.step(2);  // Power Pup runs out
    const c0 = G.save.coins; out.third = { said: order(), paid: c0 - G.save.coins, pup: kit.hasBuff('speed') };
    return out;
  });
  assert(r.busy === '', 'no offer at the counter while another adventure runs');
  assert(r.prompt.includes('order'), 'in free play the counter offers a hot dog: ' + r.prompt);
  assert(r.started === 'sq-hotdog' && r.toppings === 'toppings', 'F there starts the quest and opens the topping chooser');
  assert(r.picked === r.special, 'number keys pick toppings (' + r.picked + ')');
  assert(r.eat === 'eat' && r.inHand, 'Frank hands the hot dog over');
  assert(r.done && r.progress && r.progress.done && r.progress.stars === 3, 'three bites finish it, matching the special gives 3 stars');
  assert(r.coins === 18, 'paid 3, got 1 back for the special (' + r.coins + ')');
  assert(r.buffed > r.plain * 1.15, 'Power Pup runs faster (' + r.plain.toFixed(1) + ' → ' + r.buffed.toFixed(1) + ' m in 1 s)');
  assert(r.sticker, 'Top Dog sticker');
  assert(r.jump === 1.4, 'a hot dog after an ice cream keeps the bigger ice-cream jumps (' + r.jump + ')');
  assert(r.third.said.includes('Three hot dogs') && r.third.paid === 3 && r.third.pup, 'the third hot dog in a minute gets the joke and still gives Power Pup (' + r.third.said + ')');
  await shot('sq_hotdog.png');
};
