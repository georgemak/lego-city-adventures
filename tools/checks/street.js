// Pavement furniture and extra trees exist, stay off the start building's plaza, and the traffic lights follow the traffic.
module.exports = async (page, assert) => {
  const r = await page.evaluate(() => {
    const g = window.__game, s = g.props.street, old = g.props.streetTrees;
    let near = 0; for (const t of s.trees) for (const o of old) if (o.s > 0.1 && Math.hypot(t.x - o.x, t.z - o.z) < 2) near++;
    const hq = s.trees.filter((t) => Math.abs(t.x) < 32 && Math.abs(t.z) < 32).length;
    const inside = s.trees.filter((t) => g.world.pointInside(t.x, 2, t.z)).length;
    const lit = (ph) => { s.update(ph); return Object.fromEntries(Object.entries(s.lampMats).map(([k, m]) => [k, m.color.r + m.color.g + m.color.b > 0.5])); };
    return { where: s.trees.filter((t) => g.world.pointInside(t.x, 2, t.z)).slice(0, 3).map((t) => [Math.round(t.x), Math.round(t.z)]), count: s.count, old: old.length, near, hq, inside, meshes: s.meshes.length, a: lit(3), y: lit(7.5), b: lit(10), y2: lit(15.5) };
  });
  const c = r.count;
  assert(c.tree > 800, c.tree + ' new street trees next to the ' + r.old + ' that were there');
  assert(c.bench > 100 && c.bin > 100 && c.hydrant > 100 && c.mailbox > 50 && c.news > 100 && c.planter > 100 && c.shelter > 20 && c.cart > 10, 'benches, bins, hydrants, mailboxes, news boxes, planters, bus shelters and food carts are placed');
  assert(r.near === 0 && r.inside === 0, 'no new tree overlaps an old one or stands inside a building (' + r.near + ' overlap, ' + r.inside + ' inside ' + JSON.stringify(r.where) + ')');
  assert(r.hq === 0, 'the start building plaza is left clear');
  assert(r.meshes <= 7, 'all the furniture is baked into ' + r.meshes + ' meshes');
  assert(c.signal === 696, 'traffic lights at every block');
  assert(r.a.aG && !r.a.aR && r.a.sR && !r.a.sG, 'avenues green, streets red in the first half of the cycle');
  assert(r.y.aY && !r.y.aG && r.y.sR, 'yellow for the avenues before they stop');
  assert(r.b.sG && r.b.aR && !r.b.aG, 'streets green, avenues red in the second half');
  assert(r.y2.sY && r.y2.aR, 'yellow for the streets before they stop');
};
