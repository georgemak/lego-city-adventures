// Brick City Hospital on block (6,12) (adventures/city-map.md): white walls with a turquoise band, a big H and star
// sign on the roof, a helipad, and a canopy over the ER entrance on the west side, where the ambulance bay is at the
// kerb of avenue 6. Always in the world, built once at load (Mission 3's decorate).
import * as THREE from 'three';
import { reserveBlock, ax, bx, bz } from '../../world.js';
import { makeCanvas, canvasTex, textTexture } from '../../textures.js';

reserveBlock(6, 12); // the block's usual buildings make way (same random numbers, so the rest of the city is unchanged)

const X0 = bx(6), Z0 = bz(12), Y = 0.2; // block corner (136, 136), pavement height
const TEAL = 0x069d9f;
export const HOSPITAL = {
  bay: { x: ax(6) + 8.4, z: Z0 + 32, yaw: Math.PI }, // the ambulance bay: avenue 6's northbound kerb
  door: { x: X0 + 12.6, z: Z0 + 32 },                // the ER doors, in the west wall
  nurses: [{ x: X0 + 2.6, z: Z0 + 27 }, { x: X0 + 2.6, z: Z0 + 37 }], // where the nurses wait, under the canopy
  front: { x: X0 + 5, z: Z0 + 32 },
};

// a six-armed medical star; used on the hospital and the ambulance
export function starTexture(color = '#069d9f', bg = null) {
  const [c, g] = makeCanvas(256, 256);
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, 256, 256); }
  g.translate(128, 128);
  const arms = (w, len) => { for (let i = 0; i < 3; i++) { g.save(); g.rotate((i * Math.PI) / 3); g.fillRect(-w / 2, -len / 2, w, len); g.restore(); } };
  g.fillStyle = color; arms(66, 236);
  g.fillStyle = '#ffffff'; arms(44, 214);
  g.fillStyle = color; arms(34, 204);
  return canvasTex(c, { repeat: false });
}

export function buildHospital(scene, world) {
  const g = new THREE.Group(); g.name = 'hospital'; scene.add(g);
  const add = (geo, mat, x, y, z, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; g.add(m); return m; };
  const white = new THREE.MeshLambertMaterial({ color: 0xf6f8fb }), teal = new THREE.MeshLambertMaterial({ color: TEAL });
  const grey = new THREE.MeshLambertMaterial({ color: 0xb8c0ca }), glass = new THREE.MeshLambertMaterial({ color: 0x9fd8f5 });

  // ---- the two parts of the building: a long low one and a taller one behind
  const wall = (cols, rows) => {
    const [c, x] = makeCanvas(512, 256);
    x.fillStyle = '#f6f8fb'; x.fillRect(0, 0, 512, 256);
    const cw = 512 / cols, rh = 256 / rows;
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      x.fillStyle = '#1d1530'; x.fillRect(k * cw + cw * 0.2 - 2, r * rh + rh * 0.24 - 2, cw * 0.6 + 4, rh * 0.5 + 4);
      x.fillStyle = (k * 7 + r * 3) % 5 ? '#9fd8f5' : '#d8f0ff'; x.fillRect(k * cw + cw * 0.2, r * rh + rh * 0.24, cw * 0.6, rh * 0.5);
      x.fillStyle = 'rgba(255,255,255,0.5)'; x.fillRect(k * cw + cw * 0.25, r * rh + rh * 0.28, cw * 0.08, rh * 0.42);
    }
    return new THREE.MeshLambertMaterial({ map: canvasTex(c, { repeat: false }) });
  };
  const building = (x0, z0, x1, z1, h, cols, rows) => {
    const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, side = wall(cols, rows);
    add(new THREE.BoxGeometry(w, h, d), [side, side, white, white, side, side], cx, Y + h / 2, cz);
    add(new THREE.BoxGeometry(w + 0.5, 0.9, d + 0.5), teal, cx, Y + 4.4, cz);           // the band
    add(new THREE.BoxGeometry(w + 0.8, 0.7, d + 0.8), grey, cx, Y + h + 0.35, cz);       // the roof edge
    world.addCollider(x0, 0, z0, x1, Y + h + 0.7, z1, true);
  };
  building(X0 + 13, Z0 + 6, X0 + 58, Z0 + 58, 14, 8, 3);
  building(X0 + 30, Z0 + 14, X0 + 56, Z0 + 50, 27, 6, 6);

  // ---- roof sign facing the avenue, and the helipad
  const board = add(new THREE.PlaneGeometry(13, 4), new THREE.MeshBasicMaterial({ map: textTexture('HOSPITAL', { w: 832, h: 256, color: '#ffffff', stroke: '#0b5f63', bg: '#069d9f', size: 170, italic: false }) }), X0 + 12.7, Y + 11.4, Z0 + 32, false);
  board.rotation.y = -Math.PI / 2;
  const hMat = new THREE.MeshBasicMaterial({ map: textTexture('H', { w: 256, h: 256, color: '#e8352c', stroke: '#ffffff', bg: '#ffffff', size: 230, italic: false }) });
  for (const [dz, mat] of [[-9.5, hMat], [9.5, new THREE.MeshBasicMaterial({ map: starTexture('#069d9f', '#ffffff') })]]) {
    const s = add(new THREE.PlaneGeometry(4, 4), mat, X0 + 12.7, Y + 11.4, Z0 + 32 + dz, false); s.rotation.y = -Math.PI / 2;
  }
  const pad = add(new THREE.CircleGeometry(7, 36).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x4b525e }), X0 + 43, Y + 27.75, Z0 + 32, false);
  pad.renderOrder = 1;
  const padH = add(new THREE.PlaneGeometry(6, 6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: textTexture('H', { w: 256, h: 256, color: '#ffffff', stroke: '#4b525e', size: 220, italic: false }), transparent: true }), X0 + 43, Y + 27.8, Z0 + 32, false);
  padH.renderOrder = 2;

  // ---- the ER entrance: glass doors, red EMERGENCY sign, and a canopy over the pavement
  const doorX = X0 + 12.9;
  add(new THREE.BoxGeometry(0.3, 4, 8.4), teal, doorX, Y + 2, Z0 + 32);
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.36, 3.4, 3.7), glass, doorX - 0.02, Y + 1.7, Z0 + 32 + s * 1.95);
  const er = add(new THREE.PlaneGeometry(8, 1.4), new THREE.MeshBasicMaterial({ map: textTexture('EMERGENCY', { w: 512, h: 90, color: '#ffffff', stroke: '#8f1a14', bg: '#e8352c', size: 74, italic: false }) }), X0 + 2.3, Y + 6.3, Z0 + 32, false);
  er.rotation.y = -Math.PI / 2;
  add(new THREE.BoxGeometry(11, 0.5, 18), white, X0 + 7.6, Y + 5.2, Z0 + 32);
  add(new THREE.BoxGeometry(11.1, 0.3, 18.1), teal, X0 + 7.6, Y + 5.6, Z0 + 32);
  for (const dz of [-8, 8]) { add(new THREE.CylinderGeometry(0.28, 0.28, 5, 12), grey, X0 + 3, Y + 2.5, Z0 + 32 + dz); world.addCollider(X0 + 2.7, 0, Z0 + 32 + dz - 0.3, X0 + 3.3, 5, Z0 + 32 + dz + 0.3); }
  // the bay painted on the road, against the kerb
  const [c, x] = makeCanvas(256, 512);
  x.clearRect(0, 0, 256, 512); x.strokeStyle = '#ffffff'; x.lineWidth = 12; x.strokeRect(10, 10, 236, 492);
  x.save(); x.translate(128, 256); x.rotate(Math.PI); x.fillStyle = '#ffffff'; x.font = '900 60px "Arial Black", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('AMBU-', 0, -34); x.fillText('LANCE', 0, 34); x.restore();
  const bayMat = new THREE.MeshBasicMaterial({ map: canvasTex(c, { repeat: false }), transparent: true, depthWrite: false });
  const paint = add(new THREE.PlaneGeometry(3.4, 8.2).rotateX(-Math.PI / 2), bayMat, HOSPITAL.bay.x - 0.2, 0.03, HOSPITAL.bay.z, false);
  paint.renderOrder = 1;
  return { group: g };
}
