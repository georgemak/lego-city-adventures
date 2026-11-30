// Prison Island: reached along the causeway by car, nobody drives into the sea, the stairs lead up to the prison and
// the jetty can be walked on. Also the brick look: studs on the roofs and brick people.
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  let r = await ev(() => {
    const G = window.__game, K = G.input.keys, c = G.car, p = G.player, W = G.world, dyn = G.props.dynamic;
    G.props.dynamic = () => null; // no traffic in the way
    const drive = (x, z, yaw, n) => {
      K.clear(); c.place(x, z, yaw); if (p.state !== 'drive') p.enterCar(c); K.add('KeyW');
      let dry = true; for (let i = 0; i < n; i++) { G.step(1); if (W.groundHeight(c.pos.x, c.pos.z) < 0) dry = false; }
      K.clear(); return { x: +c.pos.x.toFixed(1), z: +c.pos.z.toFixed(1), dry, inside: !!W.pointInside(c.pos.x, c.pos.y + 1, c.pos.z) };
    };
    const out = { on: drive(-380, -794, -Math.PI / 2, 260), rail: drive(-420, -798, 0, 120), south: drive(-460, -775, 0, 160), jetty: drive(-460, -779, Math.PI / 2, 120), back: drive(-446, -802, Math.PI / 2, 240), shore: drive(-380, -300, -Math.PI / 2, 120) };
    G.props.dynamic = dyn; return out;
  });
  assert(r.on.x < -450 && r.on.dry && !r.on.inside, 'the car drives along the causeway onto the island ' + JSON.stringify(r.on));
  assert(r.rail.z < -791 && r.rail.dry, 'the causeway railing holds the car');
  assert(r.south.dry && r.south.z < -764 && r.jetty.dry && r.jetty.x < -452, 'the car cannot leave the island at its edges');
  assert(r.back.x > -394, 'and it drives back to the city');
  assert(r.shore.dry && r.shore.x > -394.1, 'the rest of the shore still keeps the car in');
  await shot('island_drive.png');
  r = await ev(() => {
    const G = window.__game, K = G.input.keys, p = G.player;
    if (p.state === 'drive') { p.exitCar(); G.step(30); } G.car.reset();
    const walk = (x, z, yaw, n) => {
      K.clear(); p.teleport({ x, y: 0.5, z }); p.pos.set(x, 0.5, z); G.step(20); K.add('KeyW');
      for (let i = 0; i < n; i++) { G.cam.yaw = yaw; G.cam.idle = 0; G.step(1); } K.clear(); G.step(5);
      return p.pos.toArray().map((v) => +v.toFixed(1));
    };
    return { stairs: walk(-458, -807.5, Math.PI / 2, 150), jetty: walk(-460, -779, -Math.PI / 2, 90) };
  });
  assert(Math.abs(r.stairs[1] - 5) < 0.2, 'the stairs lead up to the prison ' + JSON.stringify(r.stairs));
  assert(r.jetty[0] > -451 && r.jetty[1] > 0.4, 'the jetty can be walked on ' + JSON.stringify(r.jetty));
  await shot('island_jetty.png');
  r = await ev(() => {
    const P = window.__game.props;
    return { studs: P.roofStuds, peds: P.pedBody.geometry.attributes.color !== undefined };
  });
  assert(r.studs > 2000 && r.peds, r.studs + ' big studs on the roofs, and brick people');
};
