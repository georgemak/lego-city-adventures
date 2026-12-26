// Plays the game in a headless browser and checks the player's moves, the car and the street furniture.
//   npm i --no-save playwright && npx playwright install chromium   (once)
//   node tools/checks/run.cjs            all scenarios
//   node tools/checks/run.cjs car        one scenario (moves | car | street | island | select | m1 …)
//   SHOTS=some/dir node tools/checks/run.cjs    also save screenshots there
const { chromium } = require('playwright');
const path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const names = process.argv.length > 2 ? process.argv.slice(2) : ['moves', 'car', 'street', 'island', 'select', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12', 'm13', 'm14', 'quiz',
  'sq-carwash', 'sq-hotdog', 'sq-icecream', 'sq-balloons', 'sq-heli', 'sq-garbage'];

(async () => {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
    fs.readFile(path.join(ROOT, p), (err, data) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); res.end(data); });
  }).listen(0, '127.0.0.1');
  await new Promise((r) => srv.on('listening', r));
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  let passed = 0, failed = 0;
  for (const name of names) {
    console.log(`\n== ${name}`);
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e.stack || e)));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(`http://127.0.0.1:${srv.address().port}/?test`); // ?test keeps the real save untouched
    await page.waitForFunction(() => window.__game);
    await page.evaluate(() => localStorage.removeItem('brickcity.test'));
    await page.reload(); await page.waitForFunction(() => window.__game);
    // freeze the real-time loop and step frames by hand; skip drawing except for screenshots
    await page.evaluate(() => {
      window.__freeze = true; const g = window.__game;
      g.save.quality = 'Low'; g.save.time = 'Always Day'; g.save.tut = 99; g.save.age = g.save.age || 7; g.applyQuality('Low'); g.setMode('play'); g.step(2);
      window.__render = g.renderer.render.bind(g.renderer); g.renderer.render = () => {};
    });
    const shot = async (file) => {
      if (!process.env.SHOTS) return;
      await page.evaluate(() => { const g = window.__game; g.renderer.render = window.__render; g.step(1, 0.0001); g.renderer.render = () => {}; });
      fs.mkdirSync(process.env.SHOTS, { recursive: true }); await page.screenshot({ path: path.join(process.env.SHOTS, file) });
    };
    const check = (ok, what) => { if (ok) { passed++; console.log('ok   ' + what); } else { failed++; console.log('FAIL ' + what); } };
    try { await require(path.join(__dirname, name + '.js'))(page, check, shot); } catch (e) { failed++; console.log('FAIL scenario crashed: ' + (e.stack || e)); }
    if (errors.length) { failed++; console.log('FAIL page errors:\n' + errors.join('\n')); }
    await page.close();
  }
  console.log(`\n${passed} passed, ${failed} failed`);
  await browser.close(); srv.close(); process.exit(failed ? 1 : 0);
})();
