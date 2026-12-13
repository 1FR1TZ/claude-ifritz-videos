// Engine v2 look test (6 s): sunny street, a walk, a glide, a flight around the pair, an impact.
import { person, moneyBag } from './cast.js';
import { LOOKS } from './engine.js';
import { shotCam, isCut, blinkAt, walkCycle, gest } from './camera.js';

export const N = 180;
export const LIGHTS = { day: { ...LOOKS.day, shadowSize: 12 }, golden: { ...LOOKS.golden, shadowSize: 12 } };
const P = (id, k, x, y, z, o = {}, f = 0, extra = {}) => {
  const seed = id.length * 7 + id.charCodeAt(0);
  const spec = person(k, { blink: blinkAt(f, seed), ...o });
  return { id, x, y, z, scale: 1, blob: true, blobY: y, ...spec, ...extra, key: spec.key };
};
const CAM = [
  { f: 0, pos: [-2.2, 4.6, 9.5], look: [-1.2, 1.5, -1], fov: 44, push: 0.003 },
  { f: 42, dur: 30, pos: [-1.0, 1.65, 3.4], look: [-0.6, 1.45, 0], fov: 40, roll: 0.07, push: 0.0025 },
  { f: 98, dur: 36, via: [3.8, 2.3, 4.2], pos: [2.9, 1.7, 1.9], look: [-0.3, 1.4, -0.2], fov: 40, roll: -0.03, push: 0.002 },
];
const KICKS = [[150, 1.2]];
export const state = (f) => {
  const st = { set: 'rua', light: 'day', world: {}, actors: [], grade: {}, center: [0, 0, 0] };
  const A = st.actors;
  const wk = walkCycle(f, 0, 11), wx = Math.min(-0.4, -3.2 + f * 0.03), walking = wx < -0.4;
  A.push(P('an', 'animadora', wx, 0, 0, walking ? { mode: 'stroll', phase: wk.phase, expr: 'smile', look: 1 } : { expr: f > 152 ? 'shock' : 'talk' === 1 ? 'smile' : 'smile', look: 1, prop: [0, gest(f, 112, 10) * 0.9] }, f));
  A.push(P('pr', 'produtor', 1.3, 0, -0.5, { expr: f > 152 ? 'shock' : 'grin', look: -1 }, f));
  // background walkers far behind (the street is alive)
  A.push(P('w1', 'reader', 6 - f * 0.025, 0, -3.0, { mode: 'stroll', phase: walkCycle(f, 5, 12).phase, look: -1 }, f, { scale: 0.95 }));
  A.push(P('w2', 'kid', -8 + f * 0.02, 0, -2.9, { mode: 'stroll', phase: walkCycle(f, 0, 10).phase, look: 1 }, f, { scale: 0.9 }));
  if (f >= 140) { const d = Math.min(1, (f - 140) / 10); A.push({ id: 'bag', x: 0.45, y: 2.6 - 2.6 * d * d, z: -0.1, scale: 0.6, blob: d >= 1, ...moneyBag() }); }
  st.cam = shotCam(CAM, f, KICKS); st.cut = isCut(CAM, f);
  st.dof = f >= 60; st.center = [0, 0, 0];
  return st;
};
