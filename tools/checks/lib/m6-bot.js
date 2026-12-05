// Browser-side helper for tools/checks/m6.js: a bot that drives Mission 6's police car like a careful child would, to
// prove the chase can be won on Easy. Loaded with page.addScriptTag; window.__m6bot(game, opts) → { frame, off, log }.
// It holds no keys: it sets the analog stick (input.moveX / moveY, as a gamepad would) after the input is read, never
// faster than `cap` (70% of the car's top speed), never with turbo or the handbrake.
// Who to chase: of the villains on the street, the one with the least slack, i.e. the least time left on their way to
// the bridge at the place the police car can meet them first (their route is timed; the car's time is the city-grid
// distance at an average 15 m/s). It keeps that villain until caught. Driving: the mission's own GPS (a second Guide) to the meeting place,
// pure pursuit along it, braking for bends, steering round traffic; close up, straight at them. Vehicles get rammed
// (a bump); Flo gets a slow roll up with the siren on.
window.__m6bot =function (G, opts = {}) {
  const g = G.g, I = G.input, mission = () => g.missions.active;
  const cap = opts.cap || 0.7 * (100 / 3.6), ACC = 9; // m/s, m/s² of braking it plans with (the car brakes at 22)
  const B = { on: true, x: 0, y: 0, target: null, log: [], backT: 0 };
  const orig = I.update;
  I.update = function () {
    orig.call(this);
    if (B.on) { this.moveX = B.x; this.moveY = B.y; this.sprint = false; this.handbrake = false; this.jump = false; }
  };
  B.off = () => { B.on = false; I.update = orig; if (B.gps) B.gps.dispose(); };
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

  // the GPS line has little jogs where it is re-planned in a crossing: drop points closer than `gap` to the last kept one
  function simplify(pts, gap) {
    const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const q = pts[i], l = out[out.length - 1];
      if (i === pts.length - 1 || Math.hypot(q.x - l.x, q.z - l.z) >= gap) out.push(q);
    }
    return out;
  }

  // nearest point on the polyline, then `ahead` metres further along it
  function along(pts, x, z, ahead) {
    let best = Infinity, bi = 0, bt = 0;
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dz = b.z - a.z, l2 = dx * dx + dz * dz || 1e-6;
      const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / l2)), px = a.x + dx * t, pz = a.z + dz * t;
      const d = Math.hypot(x - px, z - pz);
      if (d < best) { best = d; bi = i; bt = t; }
    }
    // walk ahead; note the bends on the way (distance to each and how sharp)
    let i = bi, t = bt, left = ahead, look = null, d = 0;
    const bends = [];
    for (; i + 1 < pts.length; i++, t = 0) {
      const a = pts[i], b = pts[i + 1], l = Math.hypot(b.x - a.x, b.z - a.z), rest = l * (1 - t);
      if (!look && rest >= left) { const u = t + left / l; look = { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u }; }
      if (!look) left -= rest;
      d += rest;
      const c = pts[i + 2];
      if (c && d < 70) {
        const turn = Math.abs(wrap(Math.atan2(c.x - b.x, c.z - b.z) - Math.atan2(b.x - a.x, b.z - a.z)));
        if (turn > 0.3) bends.push({ d, turn });
      }
      if (look && d > 70) break;
    }
    if (!look) look = pts[pts.length - 1];
    return { look, bends, off: best };
  }

  // the time a villain needs from route position s to the bridge (at their own speed now)
  const left = (v, s) => (v.foot ? (v.route.length - s) / v.cruise : v.route.timeLeft(s, v.cruise)) / Math.max(0.3, v.mult || 1);
  // the first place on a villain's way that the police car reaches no later than they do; slack = their time left there
  function meet(M, v, p) {
    const wait = (v.state === 'waiting' ? Math.max(0, v.def.release - M.clock) : 0) + Math.max(0, v.holdT || 0);
    const s0 = v.state === 'waiting' ? 0 : v.s, t0 = left(v, s0), L = v.route.length, at = {};
    for (let s = s0; ; s = Math.min(L, s + 20)) {
      v.route.at(s, at);
      if (at.x > -378 && at.x < -294 && at.z > -882 && at.z < -801 && s < L) continue; // still inside the prison walls
      const tv = wait + t0 - left(v, s), tb = (Math.abs(at.x - p.x) + Math.abs(at.z - p.z)) / 15 + 3;
      if (tb <= tv || s >= L) return { slack: s >= L && tb > tv ? -1 : left(v, s), x: at.x, z: at.z, s };
    }
  }
  B.goal = { x: 0, z: 0 }; B.planT = 0;

  B.frame = function () {
    const M = mission();
    if (!M || M.stage !== 'chase' || !M.driving) { B.x = 0; B.y = 0; return; }
    const car = M.car, p = car.pos, s = car.speed;
    if (!B.gps) B.gps = new M.guide.constructor(g.scene);
    // the target: the least slack, kept until caught; where to meet them, planned again every second
    if (B.target && !B.target.free) B.target = null;
    if ((B.planT -= 1 / 60) <= 0 || !B.target) {
      B.planT = 1;
      // the villains on the street; only when none are out yet, the next to come
      let pool = B.target && B.target.out ? [B.target] : M.vs.filter((x) => x.out), best = null;
      if (!pool.length) pool = M.vs.filter((x) => x.free);
      for (const x of pool) {
        const m = meet(M, x, p);
        if (!best || m.slack < best.slack) best = { v: x, ...m };
      }
      if (best) {
        if (B.target !== best.v) B.log.push(best.v.id + '@' + M.clock.toFixed(1));
        B.target = best.v; B.goal.x = best.x; B.goal.z = best.z;
      }
    }
    const v = B.target;
    if (!v) { B.x = 0; B.y = -0.3; return; }
    const d = v.out ? Math.hypot(v.pos.x - p.x, v.pos.z - p.z) : Infinity, goal = B.goal;
    if (B.gps.target !== goal) B.gps.set(goal);
    B.gps.update(1 / 60, p.x, p.z, false);
    let aim, want;
    if (d < 32) {
      // close: straight at them, leading a little (vehicles) or rolling up slowly (Flo)
      const lead = v.foot ? 0 : Math.min(1.2, d / Math.max(4, s)), fx = Math.sin(v.yaw), fz = Math.cos(v.yaw);
      aim = { x: v.pos.x + fx * v.v * lead, z: v.pos.z + fz * v.v * lead };
      // Flo: catch up, then roll alongside her under the 8 m/s she gives up to
      want = v.foot ? (d > 20 ? 12 : d > 4 ? 7 : 4.5) : cap;
      // coming the other way: brake into the bump so a near miss is not a long U-turn
      const head = Math.abs(wrap(car.yaw - v.yaw));
      if (!v.foot && head > 2.2 && d < 18) want = Math.min(want, 8);
    } else {
      const pts = B.gps.points.length > 1 ? simplify(B.gps.points, 5) : [{ x: p.x, z: p.z }, goal];
      const a = along(pts, p.x, p.z, 6 + Math.abs(s) * 0.45);
      aim = a.look; want = cap;
      // there first: wait for them (they come to us)
      if (Math.hypot(goal.x - p.x, goal.z - p.z) < 10) want = 0;
      for (const b of a.bends) want = Math.min(want, Math.sqrt(Math.max(7, 15 - 5 * b.turn) ** 2 + 2 * ACC * Math.max(0, b.d - 4)));
    }
    // a traffic car in the way (one pulled over for the siren, one waiting at a crossing): steer past it
    const fx = Math.sin(car.yaw), fz = Math.cos(car.yaw), rx = -fz, rz = fx;
    let dodge = 0;
    for (const c of g.props.cars) {
      const dx = c.x - p.x, dz = c.z - p.z, ahead = dx * fx + dz * fz, side = dx * rx + dz * rz;
      if (ahead > 0 && ahead < 6 + Math.max(0, s) * 0.8 && Math.abs(side) < 2.6) {
        const push = (2.6 - Math.abs(side)) * (side >= 0 ? -1 : 1);
        if (Math.abs(push) > Math.abs(dodge)) dodge = push;
      }
    }
    if (dodge && d >= 12) { const k = 1.6; aim = { x: aim.x + rx * dodge * k, z: aim.z + rz * dodge * k }; want = Math.min(want, 11); }
    const err = wrap(Math.atan2(aim.x - p.x, aim.z - p.z) - car.yaw);
    // stuck (bouncing off something, or wedged): back off for a second, steering the other way
    if (B.backT > 0) { B.backT -= 1 / 60; B.y = -1; B.x = err > 0 ? 1 : -1; return; }
    const hist = (B.hist = B.hist || []);
    hist.push([p.x, p.z]); if (hist.length > 120) hist.shift();
    if (hist.length === 120 && want > 6 && Math.hypot(p.x - hist[0][0], p.z - hist[0][1]) < 4) { B.backT = 1; hist.length = 0; B.unstuck = (B.unstuck || 0) + 1; }
    // a sharp turn at speed: slow down for it
    if (Math.abs(err) > 0.6) want = Math.min(want, 9);
    B.dbg = { want: +want.toFixed(1), err: +err.toFixed(2), s: +s.toFixed(1), d: Math.round(d), dodge: +dodge.toFixed(1) };
    B.x = Math.max(-1, Math.min(1, -err * 2.4));
    // never over the cap: ease off just below it
    B.y = Math.max(-1, Math.min(1, (Math.min(want, cap - 0.2) - s) * 0.6));
  };
  return B;
};
