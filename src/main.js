// Brick City Adventures - entry point and game flow
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Input } from './input.js';
import { AudioSys } from './audio.js';
import { World } from './world.js';
import { Sky } from './sky.js';
import { FX } from './fx.js';
import { Player } from './player.js';
import { ChaseCam } from './camera.js';
import { Props } from './props.js';
import { PlayerCar } from './car.js';
import { UI } from './ui.js';
import { MissionManager } from './missions/core.js';
import { Quiz } from './quiz/quiz.js';

// ---------- save ----------
const SAVE_KEY = location.search.includes('test') ? 'brickcity.test' : 'brickcity.v1';
const DEFAULTS = { name: '', shirt: '#e8352c', pants: '#2c7be8', music: true, voice: true, quality: 'Auto', time: 'Day & Night', tut: 0, progress: {}, coins: 20, age: null };
let save = { ...DEFAULTS };
try { Object.assign(save, JSON.parse(localStorage.getItem(SAVE_KEY) || '{}')); } catch (e) { /* fresh start */ }
let dirty = false;
const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* ignore */ } dirty = false; };

// ---------- engine ----------
const canvas = document.getElementById('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, 1, 0.3, 3200);
const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

const input = new Input(canvas);
const audio = new AudioSys();
audio.musicOn = save.music; audio.voiceOn = save.voice;
const world = new World(scene, aniso);
const props = new Props(scene, world, aniso);
const sky = new Sky(scene);
const fx = new FX(scene);
const player = new Player(scene, world, fx, audio, save.shirt, save.pants);
player.props = props;
const cam = new ChaseCam(camera, world);
const car = new PlayerCar(scene, world, props, fx, audio, save.shirt, save.pants);
player.car = car;
props.vehicles = () => [car, player.car]; // traffic queues behind these (a mission puts its own vehicle in player.car)
const ui = new UI(save);
// everything adventures need, in one place (adventures/foundation.md §4.1 lists what gets added later)
const game = { scene, camera, renderer, world, props, sky, fx, input, audio, player, cam, car, ui, get save() { return save; }, persist: () => persist(), get time() { return time; } }; // time: seconds of play, stopped while paused
const missions = (game.missions = new MissionManager(game));
const quiz = (game.quiz = new Quiz(game)); // maths questions: game.quiz.ask(options, done)

// ---------- quality ----------
const QUALITY = {
  Low: { scale: 0.62, shadow: 0, bloom: false, px: 0.95e6 },
  Medium: { scale: 0.85, shadow: 1024, bloom: false, px: 1.7e6 },
  High: { scale: 1, shadow: 2048, bloom: true, px: 2.4e6 },
};
let qName = 'Medium', composer = null, bloomPass = null;
let fpsAcc = 0, fpsN = 0, fpsSkip = 2, goodWindows = 0, triedHigh = false, autoLock = false;
function resize() {
  const w = window.innerWidth, h = window.innerHeight, q = QUALITY[qName];
  const s = Math.min(q.scale, Math.sqrt(q.px / (w * h)));
  renderer.setPixelRatio(s); renderer.setSize(w, h, false);
  if (composer) { composer.setPixelRatio(s); composer.setSize(w, h); }
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
function applyQuality(name) {
  qName = name; const q = QUALITY[name];
  sky.setShadows(q.shadow); props.setShadows(q.shadow > 0);
  if (q.bloom && !composer) {
    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.3, 0.55, 0.92);
    composer.addPass(bloomPass); composer.addPass(new OutputPass());
  }
  fpsAcc = 0; fpsN = 0; fpsSkip = 1.5;
  resize();
}
function autoQuality(rawDt) {
  if (fpsSkip > 0) { fpsSkip -= rawDt; return; }
  if (save.quality !== 'Auto' || mode !== 'play' || document.hidden || rawDt > 0.2) return;
  fpsAcc += rawDt; fpsN++;
  if (fpsAcc < 3) return;
  const fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0;
  if (fps < 27) { goodWindows = 0; if (qName === 'High') { autoLock = true; applyQuality('Medium'); } else if (qName === 'Medium') applyQuality('Low'); }
  else if (qName === 'High' && fps < 45) { autoLock = true; applyQuality('Medium'); }
  else if (fps > 56 && qName === 'Medium' && !triedHigh && !autoLock) { if (++goodWindows >= 3) { triedHigh = true; applyQuality('High'); } }
  else goodWindows = 0;
}
window.addEventListener('resize', resize);
applyQuality(save.quality === 'Auto' ? 'Medium' : save.quality);

// ---------- game state ----------
let mode = 'menu', time = 0, moved = 0, sprinted = 0, tutT = 0, leaveT = 0; // leaveT: H was pressed once in an adventure
let selectFrom = 'menu'; // the adventure select screen was opened from the start menu or from pause
const playerName = () => save.name || 'friend';
const NOINPUT = { moveX: 0, moveY: 0, lookX: 0, lookY: 0, mouseDX: 0, mouseDY: 0, jump: false, jumpPressed: false, sprint: false, hornPressed: false, vehiclePressed: false };
const WATER_NIGHT = new THREE.Color(0x0d245c);
const tmp = new THREE.Vector3();

const HINTS = [
  ['Use <b>W A S D</b> or the <b>arrow keys</b> to walk!', 'Use W, A, S, D, or the arrow keys to walk!'],
  ['Press <b>SPACE</b> to jump!', 'Press space to jump!'],
  ['Hold <b>SHIFT</b> to run!', 'Hold shift to run!'],
  ['Your car is parked by the kerb. Walk up to it and press <b>C</b> to drive!', 'Your car is parked by the kerb. Walk up to it and press C to drive!'],
];
let hintShown = -1;
function tutorial(dt) {
  if (save.tut >= HINTS.length) { ui.setHint(''); return; }
  if (hintShown !== save.tut) { hintShown = save.tut; ui.setHint(HINTS[save.tut][0]); audio.speak(HINTS[save.tut][1], 1.1, 1); tutT = 0; }
  tutT += dt;
  const done = [moved > 12, false, sprinted > 1.2 || tutT > 20, player.state === 'drive' || tutT > 40][save.tut];
  if (done) nextHint();
}
function nextHint() { save.tut++; dirty = true; if (save.tut >= HINTS.length) ui.setHint(''); }

// ---------- menus ----------
function optionLabels() { ui.setOptions({ music: save.music, voice: save.voice, quality: save.quality === 'Auto' ? `Auto (${qName})` : save.quality, time: save.time, age: save.age }); }
function lockPointer() { try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ } }
function setMode(m) {
  mode = m; ui.show(m); input.active = m === 'play';
  if (m === 'pause') { input.releasePointer(); audio.suspend(); optionLabels(); persist(); ui.setAdventure(missions.active && { restart: missions.active.checkpoint !== missions.active.constructor.checkpoints[0] }); }
  if (m === 'select') { input.releasePointer(); audio.init(); audio.resume(); ui.showSelect(missions.list.map((a) => missions.card(a)), save.coins); }
  if (m === 'play') { audio.init(); audio.resume(); clock.getDelta(); }
}
ui.onColors = () => { player.setColors(save.shirt, save.pants); car.setColors(save.shirt, save.pants); dirty = true; };
// PLAY! on the start menu leads to the adventure select screen
ui.onPlay = () => {
  if (!save.age) { ui.needAge(); audio.speak('How old are you? Tap your age!', 1.1, 1, true); return; }
  persist(); openSelect('menu');
};
ui.onAge = (a) => quiz.setAge(a);
function openSelect(from) { selectFrom = from; setMode('select'); }
function welcome() {
  ui.showBanner('BRICK CITY', `Welcome, ${playerName()}!`, 3.5);
  if (save.tut >= HINTS.length) audio.speak(`Welcome to Brick City, ${playerName()}!`, 1.2, 1);
}
ui.onAdventures = () => openSelect('pause');
ui.onSelectBack = () => setMode(selectFrom === 'pause' ? 'pause' : 'menu');
ui.onFreePlay = () => {
  missions.stop(); const fresh = selectFrom === 'menu';
  setMode('play'); lockPointer();
  if (fresh) welcome(); else ui.showBanner('FREE PLAY', 'Go anywhere you like!', 2.5, '#8fe39f');
};
ui.onPick = (id) => { if (missions.start(id, missions.savedCheckpoint(id)) === 'locked') return; setMode('play'); lockPointer(); };
// the pause menu during an adventure: back to the checkpoint, start it again, or leave it
ui.onAdventure = (what) => {
  const a = missions.active; if (!a) return;
  if (what === 'leave') leave(); else missions.start(a.meta.id, what === 'checkpoint' ? a.checkpoint : a.constructor.checkpoints[0]);
  ui.onResume();
};
ui.onLocked = (c) => audio.speak(c.reason, 1.1, 1, true);
ui.onResume = () => { setMode('play'); lockPointer(); };
ui.onReset = () => { save = { ...DEFAULTS, music: save.music, voice: save.voice, quality: save.quality, time: save.time }; persist(); location.reload(); };
ui.onOption = (id) => {
  if (id === 'optMusic') { save.music = !save.music; audio.setMusic(save.music); }
  else if (id === 'optVoice') { save.voice = !save.voice; audio.voiceOn = save.voice; }
  else if (id === 'optQuality') { const o = ['Auto', 'Low', 'Medium', 'High']; save.quality = o[(o.indexOf(save.quality) + 1) % o.length]; triedHigh = autoLock = false; applyQuality(save.quality === 'Auto' ? 'Medium' : save.quality); }
  else if (id === 'optFull') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); }
  else if (id === 'optHome') { goHome(); ui.onResume(); return; }
  else if (id === 'optAge') { const a = save.age || 6; quiz.setAge(a >= 10 ? 4 : a + 1); }
  else if (id === 'optTime') { const o = ['Day & Night', 'Always Day', 'Always Night']; save.time = o[(o.indexOf(save.time) + 1) % o.length]; }
  optionLabels(); persist();
};
input.onUnlock = () => { if (mode === 'play') setMode('pause'); };
window.addEventListener('blur', () => { if (mode === 'play') setMode('pause'); });
window.addEventListener('beforeunload', persist);
ui.show('menu');

// ---------- main loop ----------
const clock = new THREE.Clock();
// back to the start: on the pavement outside the start building, car back in its parking spot
function leave() { leaveT = 0; missions.stop(); goHome(); fx.pop('BACK TO START!', tmp.copy(world.spawn).setY(world.spawn.y + 2.5), '#7fd4ff', 3); audio.whoosh(); }
function goHome() { if (player.state === 'drive') player.exitCar(); if (!missions.active) player.car = car; player.teleport(world.spawn); player.yaw = 0; car.reset(); cam.yaw = Math.PI; cam.first = true; }
// the special key hops the player into the car when it is close, and back out again
function vehicleKey(pressed) {
  const driving = player.state === 'drive', near = !driving && (player.state === 'ground' || player.state === 'air') && car.inReach(player.pos);
  if (pressed && driving) { player.exitCar(); audio.door(); }
  else if (pressed && near) {
    player.enterCar(car); cam.yaw = car.yaw + Math.PI; cam.pitch = 0.3; cam.idle = 1; audio.door();
  }
  ui.setPrompt(player.state === 'drive' ? '' : near ? '🔑 Press <b>C</b> to drive!' : '');
  ui.setDriving(player.state === 'drive');
}

function update(dt) {
  time += dt;
  if (quiz.update(dt, input)) quiz.swallow(input); // a maths card is open: it takes the keys
  const px = player.pos.x, pz = player.pos.z;
  vehicleKey(input.vehiclePressed);
  car.update(dt, input);
  player.update(dt, input, cam);
  moved += Math.hypot(player.pos.x - px, player.pos.z - pz);
  if (input.sprint && player.state === 'ground' && player.speed > 11) sprinted += dt;
  for (const e of player.events) if (e === 'jump' && save.tut === 1) nextHint();
  player.events.length = 0;
  cam.update(dt, input, player, fx.shake);
  audio.engine(player.state === 'drive', car.speed, car.turbo);
  props.update(dt, time, sky.night);
  audio.wind(player.speed);
  missions.update(dt);
  tutorial(dt);
  ui.update(dt, time, camera, player, car);
  if (input.mutePressed) audio.setMuted(!audio.muted);
  leaveT -= dt;
  if (input.homePressed && missions.active && leaveT <= 0) { // in an adventure H asks first
    leaveT = 3; ui.showBanner('LEAVE THE ADVENTURE?', 'Press H again to go back to the start', 3, '#ff5a1f'); audio.speak('Press H again to leave the adventure.', 1.1, 1, true);
  } else if (input.homePressed) leave();
  if (input.pausePressed) setMode('pause');
  if (dirty && (time % 6) < dt) persist();
}

function tick(raw) {
  const dt = Math.min(raw, 1 / 24);
  input.update();
  const frozen = mode === 'pause' || (mode === 'select' && selectFrom === 'pause'); // the world waits behind these screens
  if (mode === 'play') { update(dt); autoQuality(raw); }
  else if (!frozen) { // start menu, and the select screen opened from it: the camera circles the hero
    time += dt; cam.yaw += dt * 0.22; cam.idle = 0; cam.pitch = 0.22;
    player.update(dt, NOINPUT, cam); player.events.length = 0;
    cam.update(dt, NOINPUT, player, 0);
    props.update(dt, time, sky.night);
  }
  if (mode === 'select') { ui.selectInput(dt, input.moveX, input.moveY, input.jumpPressed); if (input.pausePressed) ui.onSelectBack(); }
  else if (mode === 'pause' && input.pausePressed) ui.onResume();
  if (!frozen) {
    if (save.time === 'Always Day') sky.tod = 0.2; else if (save.time === 'Always Night') sky.tod = 0.75;
    sky.update(dt, player.pos, camera, time);
    for (const [m, k] of world.nightMats) m.emissiveIntensity = sky.night * k;
    player.setNight(sky.night);
    world.waterMat.color.set(0x2f8fd6).lerp(WATER_NIGHT, sky.night);
    world.waterMat.normalMap.offset.set(time * 0.004, time * 0.0025);
    fx.update(dt, camera, renderer.domElement.height);
  }
  if (QUALITY[qName].bloom && composer) { bloomPass.strength = 0.22 + sky.night * 0.5; composer.render(); }
  else renderer.render(scene, camera);
  input.endFrame();
}
function frame() {
  requestAnimationFrame(frame);
  if (window.__freeze) return;
  tick(clock.getDelta());
}
frame();

window.__game = { scene, camera, renderer, world, player, cam, sky, fx, input, audio, props, car, ui, save, missions, quiz, g: game, setMode, openSelect, applyQuality, goHome, get mode() { return mode; }, get quality() { return qName; }, step(n = 1, dt = 1 / 60) { for (let i = 0; i < n; i++) tick(dt); } };
