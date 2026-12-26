// Mission 1, Driving Lessons: the yard lessons, the city lap with its six lights, failing on a red light and
// retrying, three warnings, the licence and progress, quitting cleanly, and the car physics the lesson relies on.
const path = require('path');

// the lap round the block, as (x, z, speed) points for the autopilot: out of the gate, right turns at every corner
const LAP = [[-64, 31, 4], [-72, 37.4, 6], [-114, 37.4, 8], [-121.4, 30, 6], [-121.4, -30, 8], [-116, -37.4, 6], [-20, -37.4, 8], [34, -37.4, 8],
  [37.4, -30, 6], [37.4, 30, 8], [34, 37.4, 6], [-56, 37.4, 8], [-64, 31, 4], [-64, 20, 5], [-64, 5.5, 3]];
const SLALOM = [[-67, -1], [-67, 1], [-61, 6], [-61, 8], [-67, 13], [-67, 16.5]];

module.exports = async (page, assert, shot) => {
  await page.addScriptTag({ path: path.join(__dirname, 'lib', 'autopilot.js') });
  const ev = (f, a) => page.evaluate(f, a);
  await ev(() => { const G = window.__game; window.__dyn = G.props.dynamic.bind(G.props); G.props.dynamic = () => null; }); // the robot ignores traffic

  // ---- the school is in the city before any lesson
  let r = await ev(() => { const G = window.__game; return { school: !!(G.g.landmarks && G.g.landmarks.drivingSchool), fence: !!G.world.pointInside(-84, 0.8, -28), yardFree: !G.world.pointInside(-64, 1, 0) }; });
  assert(r.school && r.fence && r.yardFree, 'the driving school stands on block (3,10): fence solid, yard open');

  // ---- yard
  r = await ev(() => {
    const G = window.__game, A = window.__autopilot(G), m = () => G.missions.active;
    const how = G.missions.start('m1'); G.setMode('play'); G.step(5); A.watch();
    const start = { how, stage: m().stage, turbo: G.car.allowTurbo, paint: G.car.paintA };
    G.player.teleport({ x: -64.5, y: 0.5, z: -19 }); G.player.pos.set(-64.5, 0.5, -19); G.step(20);
    A.press('KeyF'); G.step(5); const afterTalk = m().stage; A.press('KeyC'); G.step(10);
    const seated = m().ivy.car === G.car;
    A.go(-64, -11.5, 5, 0.8); A.stop(70);
    A.reverseTo(-19);
    window.__A = A;
    return { start, afterTalk, seated, stage: m().stage, log: A.log };
  });
  assert(r.start.how === 'started' && r.start.stage === 'meet', 'Mission 1 starts at Ivy');
  assert(!r.start.turbo && r.start.paint === '#f6f6f2', 'learner car: no turbo, white paint');
  assert(r.afterTalk === 'getIn' && r.seated, 'talking to Ivy, then C: Ivy rides in the passenger seat');
  assert(r.stage === 'slalom', 'go-and-stop and reverse boxes done: ' + r.log.join(' > '));
  await shot('m1_yard.png');

  r = await ev((pts) => {
    const G = window.__game, A = window.__A, m = () => G.missions.active, L = G.g.landmarks.drivingSchool.light;
    for (const [x, z] of pts) A.go(x, z, 5, 1.3);
    const atLight = { stage: m().stage, light: L.state };
    // drive over the line on red: put back
    G.car.place(-64, 10, 0); // in the lane, 12 m before the line, light still red: floor it
    const K = G.input.keys; K.clear(); K.add('KeyW');
    let putBack = 99;
    for (let i = 0, z = G.car.pos.z; i < 90; i++) { G.step(1); if (G.car.pos.z < z - 5) { putBack = +G.car.pos.z.toFixed(1); break; } z = G.car.pos.z; }
    K.clear(); G.step(2);
    A.stop(10); A.go(-64, 19, 4, 1.0); A.stop(30); G.step(240);
    return { atLight, putBack, green: L.state, stage: m().stage };
  }, SLALOM);
  assert(r.atLight.stage === 'yardLight' && r.atLight.light === 'R', 'three gates, then the yard light is red');
  assert(r.putBack < 10, 'driving over the line on red puts the car back (z=' + r.putBack + ')');
  assert(r.green === 'G', 'waiting 3 s at the red light turns it green');

  // ---- city lap
  r = await ev((lap) => {
    const G = window.__game, A = window.__A, m = () => G.missions.active;
    let ok = true; for (const [x, z, v] of lap) if (!A.go(x, z, v)) { ok = false; break; }
    A.stop(80);
    const a = m();
    return { ok, stage: a && a.stage, cityWarn: a && a.cityWarn, perfect: a && a.perfect, log: A.log.join(' > ') };
  }, LAP);
  assert(r.ok && r.stage === 'licence', 'the lap obeying all six lights ends with the licence: ' + r.log);
  assert(r.perfect >= 2, 'the two held lights each give a perfect stop (' + r.perfect + ')');
  await shot('m1_licence.png');
  r = await ev(() => {
    const G = window.__game, A = window.__A; G.step(80); A.press('KeyF'); G.step(5);
    return { active: !!G.missions.active, p: G.save.progress.m1, coins: G.save.coins, m2: G.missions.isUnlocked(G.missions.get('m2')), hud: !!document.getElementById('m1hud'), turbo: G.car.allowTurbo };
  });
  assert(!r.active && r.p && r.p.done && r.p.stars >= 2, 'win saves Mission 1 as done with stars ' + JSON.stringify(r.p));
  assert(r.coins >= 40 && r.m2, 'coins paid (' + r.coins + ') and Taxi Dash unlocked');
  assert(!r.hud && r.turbo, 'the lesson HUD is gone and turbo is back');

  // ---- red light in the city: fail, retry from that light
  r = await ev(() => {
    const G = window.__game, A = window.__autopilot(G), m = () => G.missions.active;
    G.missions.start('m1', 'city1'); G.step(5); A.lights = false; // the checkpoint starts with this light red
    A.go(-114, 37.4, 20) && A.go(-121.4, 30, 20);
    const failed = m().stage, card = document.querySelector('#m1hud .card').textContent;
    A.release(); G.step(60); A.press('KeyF'); G.step(5);
    return { failed, card: card.includes('RED'), stage: m().stage, target: m().target, car: G.car.pos.toArray().map((v) => Math.round(v)), frozen: G.car.frozen, ranRed: m().ranRed };
  });
  assert(r.failed === 'failed' && r.card, 'running a red light in the city fails the lesson');
  assert(r.stage === 'city' && r.target === 0 && r.car[0] === -60 && !r.frozen, 'F retries 60 m before that light ' + JSON.stringify(r.car));
  assert(r.ranRed, 'the retry remembers the red light');

  // ---- three warnings: fail
  r = await ev(() => {
    const G = window.__game, A = window.__autopilot(G), m = () => G.missions.active;
    // parked on the pavement of block (3,11) for most of a second, then back on the road
    const warn = () => { G.car.place(-90, 53.8, Math.PI / 2); G.step(50); G.car.place(-90, 46.6, Math.PI / 2); G.step(70); };
    warn(); const one = m().cityWarn; warn(); warn();
    return { one, stage: m().stage, card: document.querySelector('#m1hud .card').textContent.includes('Too many') };
  });
  assert(r.one === 1 && r.stage === 'failed' && r.card, 'pavement warnings count up and the third one fails');

  // ---- the red light earlier in this lesson costs the third star, even with no warnings and two perfect stops
  r = await ev(() => {
    const a = window.__game.missions.active, star = (red) => { a.totalWarn = 0; a.perfect = 2; a.ranRed = red; a._licence(); return a.stars; };
    return { red: star(true), clean: star(false) };
  });
  assert(r.red === 2 && r.clean === 3, 'a red light costs the third star (' + r.red + ' stars, ' + r.clean + ' without it)');

  // ---- H asks first, a second H quits cleanly
  r = await ev(() => {
    const G = window.__game; G.input.pressed.add('KeyH'); G.step(1); G.step(10); const asked = !!G.missions.active;
    G.input.pressed.add('KeyH'); G.step(1); G.step(10);
    return { asked, active: !!G.missions.active, car: G.car.pos.toArray(), paint: G.car.mA.color.getHexString(), seat: G.car.seatX, ivy: G.scene.getObjectByName('m1course'), hud: !!document.getElementById('m1hud') };
  });
  assert(r.asked, 'one H only asks: the lesson goes on');
  assert(!r.active && r.car[0] === -4 && r.car[2] === 33.6 && r.seat === 0 && !r.ivy && !r.hud, 'H ends the lesson: car home, course and HUD gone');

  // ---- physics the lesson shows off
  r = await ev(() => {
    const G = window.__game, K = G.input.keys, c = G.car, p = G.player;
    K.clear(); c.place(-100, 37.4, -Math.PI / 2); if (p.state !== 'drive') p.enterCar(c);
    K.add('KeyW'); G.step(90); const v = c.speed;
    K.add('KeyD'); K.add('KeyX'); let slip = 0; for (let i = 0; i < 40; i++) { G.step(1); slip = Math.max(slip, Math.abs(c.slip)); } K.clear();
    c.place(-160, 37.4, -Math.PI / 2); K.add('KeyW'); G.step(90); K.clear(); K.add('KeyS'); let dip = 0; for (let i = 0; i < 20; i++) { G.step(1); dip = Math.max(dip, c.pitch); } K.clear(); G.step(60);
    c.place(-160, 40, Math.PI); K.add('KeyW'); let kerb = false; for (let i = 0; i < 90 && !kerb; i++) { G.step(1); kerb = c.events.some((e) => e.type === 'kerb'); } K.clear(); G.step(30);
    return { v: +v.toFixed(1), slip: +slip.toFixed(1), dip: +dip.toFixed(3), kerb };
  });
  assert(r.v > 17, 'the car gets up to speed (' + r.v + ' m/s)');
  assert(r.slip > 3, 'the handbrake makes the car slide (' + r.slip + ' m/s sideways)');
  assert(r.dip > 0.02, 'the nose dips when braking (' + r.dip + ' rad)');
  assert(r.kerb, 'driving onto the pavement bumps over the kerb');
  await ev(() => { const G = window.__game; G.props.dynamic = window.__dyn; G.input.keys.clear(); });
};
