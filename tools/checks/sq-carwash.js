// Side quest Bubbles Car Wash: pay at the booth, the light stays red until the car ahead is out, hands off and the
// conveyor pulls you through soap, brushes, rinse and dryers; the car comes out clean and shiny.
//   node tools/checks/run.cjs sq-carwash
module.exports = async (page, assert, shot) => {
  const r = await page.evaluate(() => {
    const G = window.__game;
    G.save.coins = 20; G.save.carDirt = 0.8; G.missions.start('sq-carwash'); G.step(3);
    const m = G.missions.active;
    const card = () => !!document.querySelector('#sqhud .results.on'), finish = () => { const shown = card(); G.step(50); G.input.pressed.add('KeyF'); G.step(2); return shown && !G.missions.active; }; // the results card, then F
    G.player.teleport({ x: 84, y: 0.3, z: -40 }); G.car.pos.set(84, 0, -36); G.car.yaw = 0; G.car.speed = 0; G.step(2);
    G.input.pressed.add('KeyC'); G.step(2);
    G.input.keys.add('KeyW'); for (let i = 0; i < 300 && G.car.pos.z < -26; i++) G.step(1);
    G.input.keys.delete('KeyW'); G.input.keys.add('KeyS'); for (let i = 0; i < 120 && Math.abs(G.car.speed) > 0.2; i++) G.step(1);
    G.input.keys.delete('KeyS'); G.step(30);
    const paid = { stage: m.stage, coins: G.save.coins };
    G.step(60 * 8); const green = m.stage;
    for (let i = 0; i < 60 * 25 && m.st8.some((s) => s.state !== 'done'); i++) G.step(1);
    const stations = m.st8.map((s) => s.state).join();
    G.input.keys.add('KeyW'); for (let i = 0; i < 200 && !card(); i++) G.step(1); G.input.keys.delete('KeyW'); G.step(10);
    const out = { paid, green, stations, done: finish(), progress: G.save.progress['sq-carwash'], dirt: G.save.carDirt, shiny: G.car.mA.roughness < 0.2 };
    // again from free play: stop at the booth, F pays; rush the soap (missed), back up, redo it: 2 stars, not 3
    G.car.pos.set(84, 0, -24); G.car.yaw = 0; G.car.speed = 0; G.step(70); out.offer = G.ui.promptText;
    G.input.pressed.add('KeyF'); G.step(1); const m2 = G.missions.active; out.again = { id: m2 && m2.meta.id, stage: m2 && m2.stage, coins: G.save.coins };
    G.step(60 * 8);
    for (let i = 0; i < 600 && G.car.pos.z < -8; i++) G.step(1);
    G.car.pos.z += 3; G.step(1); for (let i = 0; i < 300 && G.car.pos.z < -2; i++) G.step(1);
    out.missed = m2.st8[0].state; G.car.pos.z = -16; G.step(1);
    for (let i = 0; i < 60 * 25 && m2.st8.some((s) => s.state !== 'done'); i++) G.step(1);
    G.input.keys.add('KeyW'); for (let i = 0; i < 200 && !card(); i++) G.step(1); G.input.keys.delete('KeyW'); G.step(10);
    out.stars2 = m2._result && m2._result.stars; finish();
    return out;
  });
  assert(r.paid.stage === 'wait' && r.paid.coins === 15, 'stopping at the booth pays 5 and waits for the light');
  assert(r.green === 'wash', 'the light turns green once the car ahead is out');
  assert(r.stations === 'done,done,done,done', 'hands off: the conveyor pulls the car through all four stations');
  assert(r.done && r.progress && r.progress.stars === 3, 'out the exit: the wash is done, 3 stars');
  assert(r.dirt < 0.05 && r.shiny, 'the car is clean and shiny');
  assert(r.offer.includes('wash') && r.again.id === 'sq-carwash' && r.again.stage === 'wait' && r.again.coins === 10, 'in free play the booth offers a wash, and F starts it and pays: ' + r.offer);
  assert(r.missed === 'missed' && r.stars2 === 2, 'a spot missed and then redone still gives 2 stars, not 3 (' + r.stars2 + ')');
  await shot('sq_carwash.png');
};
