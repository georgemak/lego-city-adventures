// Keyboard + mouse + gamepad input
export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.pressed = new Set();
    this.mouseDX = 0; this.mouseDY = 0;
    this.mouseLeft = false; this.mouseRight = false; this.clicked = false;
    this.locked = false;
    this.active = false; // true while playing
    this.onUnlock = null;
    this.moveX = 0; this.moveY = 0; this.lookX = 0; this.lookY = 0;
    this.jump = false; this.jumpPressed = false;
    this.action = false; this.actionPressed = false; // click / F / Enter: free for scenarios to use
    this.sprint = false; this.handbrake = false;
    this.hornPressed = false; this.pausePressed = false; this.mutePressed = false;
    this.vehiclePressed = false; // the special key: hop in or out of the car
    this._padPrev = [];
    this.usedPad = false;

    window.addEventListener('keydown', (e) => {
      if (e.target && e.target.tagName === 'INPUT') return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
      if (!this.keys.has(e.code)) this.pressed.add(e.code);
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => { this.keys.clear(); this.mouseLeft = false; this.mouseRight = false; });
    canvas.addEventListener('mousedown', (e) => {
      if (!this.active) return;
      if (e.button === 0) { this.mouseLeft = true; this.clicked = true; }
      if (e.button === 2) this.mouseRight = true;
      if (!this.locked && canvas.requestPointerLock) {
        try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (err) { /* ignore */ }
      }
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.mouseLeft = false;
      if (e.button === 2) this.mouseRight = false;
    });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mousemove', (e) => {
      if (!this.active) return;
      if (this.locked || this.mouseRight) { this.mouseDX += e.movementX || 0; this.mouseDY += e.movementY || 0; }
    });
    document.addEventListener('pointerlockchange', () => {
      const was = this.locked;
      this.locked = document.pointerLockElement === canvas;
      if (was && !this.locked && this.active && this.onUnlock) this.onUnlock();
    });
  }

  releasePointer() { if (document.pointerLockElement) document.exitPointerLock(); }

  update() {
    const k = this.keys, p = this.pressed;
    let mx = 0, my = 0;
    if (k.has('KeyA') || k.has('ArrowLeft')) mx -= 1;
    if (k.has('KeyD') || k.has('ArrowRight')) mx += 1;
    if (k.has('KeyW') || k.has('ArrowUp')) my += 1;
    if (k.has('KeyS') || k.has('ArrowDown')) my -= 1;
    let lx = 0, ly = 0;
    if (k.has('KeyQ')) lx -= 1;
    if (k.has('KeyE')) lx += 1;
    let jump = k.has('Space'), jumpPressed = p.has('Space');
    let action = this.mouseLeft || k.has('KeyF') || k.has('Enter');
    let actionPressed = this.clicked || p.has('KeyF') || p.has('Enter');
    let sprint = k.has('ShiftLeft') || k.has('ShiftRight');
    let hornPressed = p.has('KeyB');
    let pausePressed = p.has('Escape') || p.has('KeyP');
    const mutePressed = p.has('KeyM');
    let vehiclePressed = p.has('KeyC');
    let handbrake = jump || k.has('KeyX'); // in a car Space is the handbrake: slide it round corners
    this.homePressed = p.has('KeyH');

    // Gamepad (standard mapping)
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let pad = null;
    for (const g of pads) if (g && g.connected && g.mapping === 'standard') { pad = g; break; }
    if (pad) {
      const dz = (v) => (Math.abs(v) < 0.18 ? 0 : v);
      const ax = dz(pad.axes[0]), ay = dz(pad.axes[1]);
      if (ax || ay) { mx = ax; my = -ay; this.usedPad = true; }
      lx += dz(pad.axes[2]) * 1.6; ly += dz(pad.axes[3]) * 1.2;
      const b = (i) => !!(pad.buttons[i] && pad.buttons[i].pressed);
      const bp = (i) => b(i) && !this._padPrev[i];
      if (!this.active) { if (b(14)) mx = -1; if (b(15)) mx = 1; if (b(12)) my = 1; if (b(13)) my = -1; } // menus: the D-pad moves too
      if (b(0)) jump = true; if (bp(0)) jumpPressed = true;
      if (b(2) || b(7) || b(5)) action = true; if (bp(2) || bp(7) || bp(5)) actionPressed = true;
      if (b(1) || b(6)) sprint = true;
      if (bp(3)) hornPressed = true;
      if (bp(9)) pausePressed = true;
      if (bp(8) || bp(12)) vehiclePressed = true;
      if (b(0) || b(13)) handbrake = true;
      this._padPrev = pad.buttons.map((x) => x.pressed);
      if (b(0) || b(2)) this.usedPad = true;
    }
    const len = Math.hypot(mx, my);
    if (len > 1) { mx /= len; my /= len; }
    this.moveX = mx; this.moveY = my; this.lookX = lx; this.lookY = ly;
    this.jump = jump; this.jumpPressed = jumpPressed;
    this.action = action; this.actionPressed = actionPressed;
    this.sprint = sprint;
    this.hornPressed = hornPressed; this.pausePressed = pausePressed; this.mutePressed = mutePressed;
    this.vehiclePressed = vehiclePressed; this.handbrake = handbrake;
  }

  endFrame() {
    this.pressed.clear();
    this.mouseDX = 0; this.mouseDY = 0; this.clicked = false;
  }
}
