// Shot plan for "Como funciona o Rasengan" (remake, motor v2) — 30 fps, voice 70.96 s.
// Our characters: the apprentice (orange/navy, plain headband), the inventor (slate, short fair hair), the village
// leader (purple, long fair hair in a ponytail). Explanations happen on the LAB stage.
import { person, sparkle, xMark, stamp, txt, sweatDrop } from './cast.js';
import { xrayFull, sphere, shuriken, bijuu, shock, rewind, yearPage, spinPalm, sealHands, badgeN, puff, elements, armXray, windDome, duoHands, board } from './rz.js';
import { LOOKS } from './engine.js';
import { shotCam, blinkAt } from './camera.js';
import { TABLE, MEMO } from './world.js';

export const N = 2457;  // re-recorded narration (79.3 s) + ~2.6 s hold after COMENTA AÍ
// story frames below are authored on the first narration's timeline; state(f) maps the new time to it phrase by phrase
const KO = [0.0, 3.201, 4.918, 5.478, 6.7, 8.632, 10.355, 11.223, 12.378, 14.97, 16.271, 18.198, 19.918, 21.565, 23.313, 25.284, 26.594, 28.95, 30.165, 31.799, 33.24, 35.693, 36.966, 40.566, 41.2, 42.778, 44.826, 47.745, 49.019, 50.964, 52.927, 56.254, 59.569, 60.348, 62.112, 65.492, 66.674, 69.436, 70.284, 70.96, 100.96];
const KN = [0.0, 3.546, 5.813, 7.132, 7.819, 9.455, 11.07, 12.11, 12.94, 16.152, 18.588, 21.28, 22.709, 24.665, 26.748, 29.014, 30.81, 33.103, 34.43, 36.173, 36.983, 39.9, 41.447, 45.383, 46.239, 48.183, 50.156, 53.465, 55.329, 57.671, 58.999, 63.748, 66.977, 67.938, 70.191, 73.403, 75.044, 77.769, 78.749, 79.29, 109.29];
const toOld = (s) => { for (let i = 1; i < KN.length; i++) if (s <= KN[i]) { const u = (s - KN[i - 1]) / (KN[i] - KN[i - 1]); return KO[i - 1] + u * (KO[i] - KO[i - 1]); } return s - KN[KN.length - 1] + KO[KO.length - 1]; };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (f, a, b) => cl((f - a) / (b - a));
const back = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const pop = (f, a, d = 14) => back(prog(f, a, a + d));
const ease = (t) => t * t * (3 - 2 * t);

export const LIGHTS = {
  day: { ...LOOKS.day, shadowSize: 10 },
  golden: { ...LOOKS.golden, shadowSize: 10 },
  dusk: { ...LOOKS.golden, sky: '#a08ad0', sun: '#ff9a70', sunI: 1.5, el: 12, fog: '#c88a8a', horizon: '#f08a6a', shadowSize: 10 },
  dawn: { ...LOOKS.golden, sky: '#b8c8f0', sun: '#ffd8a0', sunI: 1.6, el: 14, fog: '#e8c8b0', horizon: '#ffd8a8', shadowSize: 10 },
  night: { ...LOOKS.night, shadowSize: 10 },
  lab: { sky: '#9ac8ff', ground: '#1a2a5a', hemi: 1.35, sun: '#e8f4ff', sunI: 1.1, az: 30, el: 60, fog: '#0a1634', bg: '#0a1634', fogNear: 20, fogFar: 60, shadowSize: 6 },
  office: { ...LOOKS.interiorWarm, sky: '#fff4e4', hemi: 1.25, sunI: 1.4, az: 30, el: 55, fog: '#e0d8d0', bg: '#e0d8d0', fogNear: 25, fogFar: 80, shadowSize: 7 },
};
const P = (id, k, x, y, z, o = {}, f = 0, extra = {}) => {
  const seed = id.length * 7 + id.charCodeAt(0);
  const dy = 0.005 * Math.sin(f * 0.11 + seed), roll = 0.01 * Math.sin(f * 0.07 + seed * 2);
  const spec = person(k, { blink: blinkAt(f, seed), ...o });
  return { id, k, x, y: y + dy, z, scale: extra.scale ?? 1, roll: (extra.roll ?? 0) + roll, blob: true, blobY: y, ...spec, ...extra, key: spec.key };
};
const C = (id, card, x, y, z, sc, extra = {}) => ({ id, x, y, z, scale: sc, blob: false, order: 4, ...card, ...extra });
const SPH = (f, o = {}) => { window.__sphT = f / 30; window.__sphO = o; };

const SHOTS = [
  { a: 0, b: 105, set: 'campo', light: 'dusk', tod: 'dusk' },     // 0 hook: the half sphere wobbles in the apprentice's hand
  { a: 106, b: 212, set: 'lab', light: 'lab' },                    // 1 when it was ready: the wind shuriken, PROIBIDO
  { a: 213, b: 283, set: 'campo', light: 'golden', tod: 'golden' }, // 2 back to the start: a clock rewinds over the field
  { a: 284, b: 388, set: 'campo', light: 'golden', tod: 'golden' }, // 3 the inventor, the fourth leader, the father
  { a: 389, b: 559, set: 'campo', light: 'night', tod: 'night' },  // 4 the tailed-beast bomb in the night sky
  { a: 560, b: 645, set: 'campo', light: 'dusk', tod: 'dusk' },    // 5 three years: the year pages, then the sphere
  { a: 646, b: 762, set: 'lab', light: 'lab' },                    // 6 spin the chakra in several directions
  { a: 763, b: 870, set: 'lab', light: 'lab' },                    // 7 compress it into a sphere
  { a: 871, b: 923, set: 'lab', light: 'lab' },                    // 8 no hand seals
  { a: 924, b: 1033, set: 'campo', light: 'day', tod: 'day' },      // 9 step 1: the water balloon bursts
  { a: 1034, b: 1085, set: 'campo', light: 'day', tod: 'day' },      // 10 step 2: the rubber ball tears
  { a: 1086, b: 1242, set: 'campo', light: 'dusk', tod: 'dusk' },   // 11 step 3: the force held inside an air balloon
  { a: 1243, b: 1348, set: 'campo', light: 'dusk', tod: 'dusk' },  // 12 he struggles, then the shadow clone pops in
  { a: 1349, b: 1454, set: 'campo', light: 'dusk', tod: 'dusk' },  // 13 one spins, the other holds the shape
  { a: 1455, b: 1603, set: 'lab', light: 'lab' },                  // 14 the inventor wanted more: the nature types orbit
  { a: 1604, b: 1729, set: 'campo', light: 'night', tod: 'night' }, // 15 the memorial: a half sphere
  { a: 1730, b: 1769, set: 'campo', light: 'dawn', tod: 'dawn' },  // 16 the son finished it
  { a: 1770, b: 1912, set: 'campo', light: 'dawn', tod: 'dawn' },  // 17 wind: the shuriken grows
  { a: 1913, b: 2038, set: 'lab', light: 'lab' },                  // 18 x-ray: it hurt his own arm, inside
  { a: 2039, b: 2104, set: 'office', light: 'office' },            // 19 the leader forbids it
  { a: 2105, b: 2163, set: 'campo', light: 'day', tod: 'day' },    // 20 he raises the shuriken and throws it
  { a: 2164, b: 2250, set: 'campo', light: 'day', tod: 'day' },    // 21 it flies to the horizon and explodes there
  { a: 2251, b: N - 1, set: 'lab', light: 'lab' },                 // 22 which nature would you add? COMENTA AÍ
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const MC = document.createElement('canvas').getContext('2d');
const HUD_K = 0.21, HUD_Y = 0.66, HUD_GAP = 0.2;
const FLASHES = [];
const KICKS = [[150, 0.5], [1840, 0.5], [1958, 0.6]];

export const state = (fNew) => {
  const [si, S0] = shotAt(fNew);
  const f = 30 * toOld(fNew / 30), S = { ...S0, a: 30 * toOld(S0.a / 30), b: 30 * toOld(S0.b / 30) };
  const st = { set: S.set, light: S.light, world: { tod: S.tod ?? 'day' }, actors: [], grade: {}, center: [0, 0, -0.5] };
  const A = st.actors, g = st.grade;
  let CAM = [{ f: S.a, pos: [0, 1.4, 3], look: [0, 1, -2], fov: 50 }];
  const HUD = [], FULL = []; const H = (s, slot, t0, col = '#ffd43b') => HUD.push({ s, slot, t0, col });
  switch (si) {
    case 0: { // the apprentice holds a half-formed, wobbling sphere
      const fl = prog(f, 54, 78), on = f < 78;
      SPH(f, { wob: 1, s: Math.round(20 * (0.25 + 0.75 * ease(prog(f, 0, 24)))) / 20, fail: Math.round(fl * 24) / 24 });
      A.push(P('apr', 'apr', 0, 0, -0.5, { expr: f > 60 ? 'shock' : 'pained', mode: 'stand', oneHand: true, ...(on ? { hold: 'sph', sph: f } : {}) }, f));
      if (f >= 18) H('INCOMPLETO?', 0, 18);
      CAM = [{ f: 0, pos: [0.3, 1.45, 2.4], look: [0.05, 1.7, -0.5], fov: 50, push: 0.002 }];
      st.dof = true; break;
    }
    case 1: { // the finished wind shuriken spins; PROIBIDO
      A.push(C('shu', shuriken(f / 30, 1), 0, 0.5, -0.5, 0.9, { lit: false, glow: 1.05, order: 4 }));
      if (f >= 150) A.push(C('st', stamp('PROIBIDO'), 0, 1.2, 0.2, 0.55 * pop(f, 150, 10), { lit: false, order: 7, roll: -0.12 }));
      CAM = [{ f: 96, pos: [0, 1.6, 3.2], look: [0, 1.6, -0.5], fov: 50, push: 0.003 }];
      st.center = [0, 0, 0]; break;
    }
    case 2: { // a clock rewinds over the training field
      A.push(C('rw', rewind(prog(f, 164, 258)), 0, 1.1, -0.9, 0.62 * pop(f, 166, 12), { lit: false, order: 5 }));
      CAM = [{ f: 164, pos: [0, 1.9, 1.3], look: [0, 1.9, -0.9], fov: 52, push: 0.002 }, { f: 185, dur: 70, pos: [0, 2.6, 4.0], look: [0, 1.8, -0.9], fov: 54, push: 0.002 }];
      g.sat = 0.85; break;
    }
    case 3: { // the inventor on the field
      A.push(P('min', 'min', 0, 0, -0.8, { expr: f > 330 ? 'grin' : 'smile', mode: 'stand' }, f));
      CAM = [{ f: 259, pos: [1.6, 1.3, 2.2], look: [0, 1.2, -0.8], fov: 50, push: 0.002 }, { f: 300, dur: 60, pos: [0.4, 1.45, 1.6], look: [0, 1.4, -0.8], fov: 48, push: 0.002 }];
      st.dof = f > 300; st.center = [0, 0, -0.8]; g.sat = 0.9; break;
    }
    case 4: { // the tailed-beast bomb grows in the night sky; the inventor watches
      const u = prog(f, 380, 470);
      A.push(C('bj', bijuu(f / 30, 0.4 + 0.6 * ease(u)), -4, 6, -60, 14, { lit: false, glow: 1.1, order: 2, fog: false }));
      if (f >= 470) A.push(C('sk', shock(prog(f, 470, 489), '#e8a0ff'), -4, 0.5, -40, 12, { lit: false, order: 2, fog: false }));
      A.push(P('min', 'min', 1.0, 0, 0.6, { expr: 'shock', mode: 'stand', look: -1 }, f));
      if (f >= 449) H('BIJUU DAMA', 0, 449);
      CAM = [{ f: 372, pos: [2.6, 0.9, 4.2], look: [-0.6, 2.8, -6], fov: 56, push: 0.0015 }];
      g.vig = 0.4; st.center = [1, 0, 0.6]; break;
    }
    case 5: { // three year pages flip; then the sphere forms in his hand
      const n = f < 507 ? 1 : f < 524 ? 2 : 3;
      A.push(C('yp', yearPage(n), -0.9, 1.0, -1.2, 0.42 * pop(f, 492, 10), { lit: true, order: 5 }));
      SPH(f, {}); const sp = f >= 536;
      A.push(P('min', 'min', 0.55, 0, -1.0, { expr: sp ? 'grin' : 'stern', mode: 'stand', ...(sp ? { oneHand: true, hold: 'sph', sph: f } : {}) }, f));
      if (f >= 515) H('3 ANOS', 0, 515);
      CAM = [{ f: 490, pos: [0.2, 1.5, 2.3], look: [-0.1, 1.55, -1.1], fov: 50, push: 0.002 }, { f: 530, dur: 20, pos: [0.6, 1.5, 2.3], look: [0.5, 1.75, -1.0], fov: 48, push: 0.0015 }];
      st.center = [0, 0, -1]; break;
    }
    case 6: case 7: { // the palm from above: three spins, then the compression
      const c = si === 7 ? ease(prog(f, 680, 745)) : 0;
      A.push(C('palm', spinPalm(f / 30, c), 0, -0.86, -0.3, 0.75, { lit: false, order: 4 }));
      CAM = si === 6 ? [{ f: 555, pos: [0, 1.4, 2.6], look: [0, 1.2, -0.3], fov: 52, push: 0.0025 }] : [{ f: 666, pos: [0.5, 1.35, 2.2], look: [0, 1.15, -0.3], fov: 50, push: 0.003 }];
      st.center = [0, 0, 0]; break;
    }
    case 8: { // no hand seals
      A.push(C('seal', sealHands(), 0, 0.6, -0.3, 0.7, { lit: false, order: 4 }));
      if (f >= 768) A.push(C('x', xMark(), 0, 0.82, -0.2, 1.3 * pop(f, 768, 9), { lit: false, order: 6 }));
      CAM = [{ f: 759, pos: [0, 1.3, 2.0], look: [0, 1.25, -0.3], fov: 50, push: 0.003 }];
      st.center = [0, 0, 0]; break;
    }
    case 9: case 10: case 11: { // the three steps, each held in the hand; a number badge floats beside
      const k = si - 8, hold = ['wb', 'rb', 'ab'][k - 1];
      window.__sphT = f / 30; window.__burst = si === 9 ? prog(f, 888, 905) : si === 10 ? prog(f, 938, 954) : 0; window.__leak = si === 11 ? 0.6 + 0.4 * Math.sin(f * 0.2) : 0;
      A.push(P('apr', 'apr', 0, 0, -0.6, { expr: window.__burst > 0 ? 'grin' : 'pained', mode: 'stand', oneHand: true, hold, b: Math.round(window.__burst * 16), t: f }, f));
      A.push(C('bn' + k, badgeN(k), -0.75, 1.75, -0.5, 0.3 * pop(f, S.a + 2, 10), { lit: false, order: 6 }));
      if (si === 9 && f >= 888 && f < 905) A.push(C('sp', sparkle(prog(f, 888, 905)), 0.35, 1.5, -0.3, 0.8, { lit: false, glow: true, order: 6 }));
      CAM = si === 9 ? [{ f: 798, pos: [0.9, 1.4, 1.5], look: [0.05, 1.3, -0.6], fov: 50, push: 0.002 }]
        : si === 10 ? [{ f: 906, pos: [-0.7, 1.35, 1.4], look: [0.05, 1.3, -0.6], fov: 50, push: 0.002 }]
        : [{ f: 955, pos: [0.15, 1.3, 1.2], look: [0.1, 1.3, -0.6], fov: 48, push: 0.0025 }];
      st.dof = true; st.center = [0, 0, -0.6]; break;
    }
    case 12: { // he struggles with a wobbling half sphere; smoke; the clone appears
      const ph = (f - 1109) % 34, on = f < 1176 && ph < 33;
      SPH(f, { wob: 1, s: Math.round(20 * (0.3 + 0.7 * ease(prog(ph, 0, 10)))) / 20, fail: Math.round(prog(ph, 21, 33) * 24) / 24 });
      A.push(P('apr', 'apr', -0.35, 0, -0.6, { expr: 'pained', mode: 'stand', oneHand: true, ...(on ? { hold: 'sph', sph: f } : {}) }, f));
      if (f >= 1120 && f < 1175) A.push(C('sw', sweatDrop(), -0.05, 1.95, -0.5, 0.25, { lit: false, order: 6 }));
      if (f >= 1176) A.push(C('pf', puff(prog(f, 1176, 1205)), 0.6, 0, -0.5, 0.9, { lit: false, order: 6 }));
      if (f >= 1186) A.push(P('cln', 'apr', 0.6, 0, -0.6, { expr: 'grin', mode: 'stand', wave: 0.6 }, f, { scale: pop(f, 1186, 10) }));
      CAM = [{ f: 1109, pos: [-0.3, 1.35, 1.4], look: [-0.3, 1.3, -0.6], fov: 50, push: 0.0015 }, { f: 1170, dur: 24, pos: [0.15, 1.45, 2.4], look: [0.15, 1.25, -0.6], fov: 52, push: 0.0015 }];
      st.center = [0, 0, -0.6]; break;
    }
    case 13: { // close-up: his palm spins the sphere from below, the clone's two hands cup it from the sides
      const sides = ease(prog(f, 1233, 1252)), steady = ease(prog(f, 1240, 1266));
      A.push(C('duo', duoHands(f / 30, steady, sides), 0, -0.5, -0.6, 0.62, { lit: false, order: 5 }));
      CAM = [{ f: 1206, pos: [0, 1.0, 1.6], look: [0, 1.0, -0.6], fov: 52, push: 0.0015 }];
      st.dof = true; st.center = [0, 0, -0.6]; break;
    }
    case 14: { // the inventor wanted more: the nature icons orbit the sphere and never merge
      const hit = f >= 1345 ? Math.floor((f - 1345) / 16) % 5 : -1;
      A.push(P('min', 'min', -0.75, 0, -0.3, { expr: f > 1345 ? 'stern' : 'smile', mode: 'stand', look: 1 }, f));
      A.push(C('el', elements(f / 30, hit), 0.3, 0.5, -1.0, 0.65, { lit: false, glow: 1.02, order: 4 }));
      CAM = [{ f: 1293, pos: [-0.2, 1.55, 3.4], look: [0, 1.3, -0.7], fov: 52, push: 0.002 }, { f: 1340, dur: 60, pos: [0.0, 1.5, 3.0], look: [0.0, 1.35, -0.8], fov: 54, push: 0.002 }];
      st.center = [0, 0, -0.6]; break;
    }
    case 15: { // the memorial at night: the plain sphere on the stone, the five natures grey around it (never merged)
      A.push(C('mem', elements(f / 30, -1, {}, true), MEMO.x, 0.75, MEMO.z + 0.2, 0.42, { lit: false, glow: 1.03, order: 5 }));
      CAM = [{ f: 1432, pos: [MEMO.x - 0.8, 1.1, MEMO.z + 3.4], look: [MEMO.x, 1.35, MEMO.z], fov: 50, push: 0.002 }, { f: 1460, dur: 60, pos: [MEMO.x - 0.2, 1.3, MEMO.z + 2.6], look: [MEMO.x, 1.45, MEMO.z], fov: 50, push: 0.0015 }];
      g.vig = 0.45; st.center = [MEMO.x, 0, MEMO.z]; break;
    }
    case 16: case 17: { // dawn: the son; the sphere, then the wind blades grow around it
      window.__sphT = f / 30; window.__shuG = si === 17 ? ease(prog(f, 1598, 1650)) : 0;
      const holdK = si === 16 ? (f >= 1556 ? 'sph' : null) : 'shu'; if (holdK === 'sph') SPH(f, {});
      A.push(P('apr', 'apr', 0, 0, -0.6, { expr: si === 17 ? 'grin' : 'stern', mode: 'stand', ...(holdK ? { oneHand: true, hold: holdK, sph: f } : {}) }, f));
      if (si === 16 && f >= 1556 && f < 1586) A.push(C('sp', sparkle(prog(f, 1556, 1586)), 0.35, 1.5, -0.4, 0.8, { lit: false, glow: true, order: 6 }));
      if (si === 17 && f >= 1650) H('RASENSHURIKEN', 0, 1650);
      CAM = si === 16 ? [{ f: 1529, pos: [0, 0.6, 2.6], look: [0, 1.4, -0.6], fov: 54, push: 0.002 }, { f: 1535, dur: 45, pos: [0.3, 1.4, 1.9], look: [0, 1.35, -0.6], fov: 50, push: 0.002 }]
        : [{ f: 1588, pos: [0.4, 1.4, 1.5], look: [0.1, 1.35, -0.6], fov: 50, push: 0.002 }, { f: 1640, dur: 40, pos: [0.2, 1.5, 2.5], look: [0.1, 1.72, -0.6], fov: 52, push: 0.0015 }];
      st.dof = si === 17; st.center = [0, 0, -0.6]; break;
    }
    case 18: { // the x-ray fills the screen; the red cracks spread inside the arm
      FULL.push({ card: xrayFull(ease(prog(f, 1702, 1795)), f / 30), zoom: 1 + 0.05 * prog(f, 1688, 1810) });
      CAM = [{ f: 1688, pos: [0, 1.4, 2.4], look: [0, 1.4, -0.4], fov: 50 }];
      break;
    }
    case 19: { // the leader points her stick at the chalkboard; PROIBIDO lands on it
      A.push(C('brd', board(), 0.62, 1.05, -3.56, 0.46, { flat: {}, lit: true, order: 3 }));
      A.push(P('hok', 'hok', -0.3, 0, -2.85, { expr: 'stern', mode: 'stand', prop: [0, 0.35], hold: 'stick' }, f));
      if (f >= 1840) A.push(C('st', stamp('PROIBIDO'), 0.6, 1.4, -3.45, 0.34 * pop(f, 1840, 9), { flat: {}, lit: false, order: 6, roll: -0.12 }));
      CAM = [{ f: 1811, pos: [0.25, 1.4, 0.9], look: [0.25, 1.3, -3.2], fov: 50, push: 0.001 }];
      st.center = [0, 0, -2.8]; break;
    }
    case 20: { // he raises the shuriken; at the throw it leaves the frame upwards
      window.__sphT = f / 30; window.__shuG = 1; const thrown = f >= 1915, u = prog(f, 1915, 1924);
      A.push(P('apr', 'apr', 0, 0, -0.6, thrown ? { expr: 'grin', mode: 'stand', prop: [0, 0.1] } : { expr: 'stern', mode: 'stand', oneHand: true, hold: 'shu', sph: f }, f));
      if (thrown) A.push(C('shu', shuriken(f / 30, 1), lerp(0.3, 1.2, u), lerp(1.4, 3.0, ease(u)), lerp(-0.4, -2.5, u), 0.3, { lit: false, glow: 1.05, order: 6 }));
      CAM = [{ f: 1863, pos: [0.3, 1.45, 1.9], look: [0.05, 1.5, -0.6], fov: 50, push: 0.002 }];
      st.center = [0, 0, -0.6]; break;
    }
    case 21: { // over the treetops: the shuriken dives to the open field in front of the hills and blows up there
      const u = prog(f, 1925, 1952), X = 0.5, Z = -30;
      if (u < 1) A.push(C('shu', shuriken(f / 30, 1), lerp(0.8, X, ease(u)), lerp(8.4, 0.6, u * u), lerp(4.0, Z, ease(u)), lerp(0.55, 2.4, u), { lit: false, glow: 1.05, order: 6, fog: false }));
      if (f >= 1950) { A.push(C('wd', windDome(prog(f, 1950, 1999) * 0.9), X, -0.3, Z, 11, { lit: false, glow: 1.05, order: 6, fog: false }));
        A.push(C('sk', shock(prog(f, 1952, 1990)), X, 0.1, Z + 2, 9, { lit: false, order: 6, fog: false })); }
      CAM = [{ f: 1925, pos: [0, 9.5, 9], look: [0.3, 3.2, -30], fov: 50, push: 0.001 }];
      g.flash = f >= 1950 && f < 1957 ? 0.25 * (1 - (f - 1950) / 7) : 0; st.center = [0, 0, -10]; break;
    }
    case 22: { // which nature would you add? the icons light up one by one
      const hit = Math.floor((f - 2000) / 14) % 5;
      A.push(C('el', elements(f / 30, f >= 2100 ? 9 : hit), 0, 0.3, -0.8, 0.85, { lit: false, glow: 1.02, order: 4 }));
      if (f >= 2108) H('COMENTA AÍ', 'c', 2108);
      CAM = [{ f: 2000, pos: [0, 1.5, 3.0], look: [0, 1.35, -0.8], fov: 52, push: 0.002 }, { f: 2030, dur: 120, pos: [0.3, 1.6, 3.8], look: [0, 1.4, -0.8], fov: 54, push: 0.0012 }];
      g.fade = prog(f, N - 14, N - 1); st.center = [0, 0, -0.6]; break;
    }
  }
  if (!st.cam) st.cam = shotCam(CAM, Math.max(f, CAM[0].f), KICKS.filter(([k0]) => k0 >= S.a && k0 <= S.b));
  st.cut = fNew === S0.a;
  if (window.CAMOVR) st.cam = { pos: window.CAMOVR.pos, look: window.CAMOVR.look, fov: window.CAMOVR.fov ?? 44, roll: 0 };
  const pos = st.cam.pos, look = st.cam.look;
  {
    const d = 1.0, th = Math.tan(st.cam.fov * Math.PI / 360);
    let fx = look[0] - pos[0], fy = look[1] - pos[1], fz = look[2] - pos[2]; const fl = Math.hypot(fx, fy, fz); fx /= fl; fy /= fl; fz /= fl;
    let rx = -fz, rz = fx; const rl = Math.hypot(rx, rz) || 1; rx /= rl; rz /= rl;
    const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
    FULL.forEach(({ card, zoom }, i) => { // screen-filling card at 1.5 m, centred on the view
      const D = 1.5, hh = 2 * D * th * zoom, sc = hh / (card.dh * 0.00225), yc = -hh / 2;
      A.push({ id: 'full' + i, x: pos[0] + fx * D + ux * yc, y: pos[1] + fy * D + uy * yc, z: pos[2] + fz * D + uz * yc, scale: sc, blob: false, fog: false, order: 7, face: true, lit: false, ...card });
    });
    if (!window.NOHUD) HUD.forEach(({ s, slot, t0, col }) => {
      const big = slot === 'c'; let fs = 220; MC.font = `${fs}px Anton`; while (MC.measureText(s).width > 1480 && fs > 120) { fs -= 8; MC.font = `${fs}px Anton`; }
      const card = txt(s, { col, w: 1700, size: fs, h: 352 }), sc = HUD_K * d * th * pop(f, t0, big ? 12 : 14) * (big ? 1.75 * (1 + 0.035 * Math.sin((f - t0) * 0.25)) : 1);
      const yc = (big ? 0.12 : HUD_Y - slot * HUD_GAP) * d * th - card.dh * 0.00225 * sc / 2;
      A.push({ id: 'hud' + slot + s, x: pos[0] + fx * d + ux * yc, y: pos[1] + fy * d + uy * yc, z: pos[2] + fz * d + uz * yc, scale: sc, blob: false, fog: false, order: 8, face: true, ...card });
    });
  }
  for (const fl of FLASHES) if (f >= fl && f < fl + 5) g.flash = Math.max(g.flash ?? 0, 0.3 * (1 - (f - fl) / 5));
  return st;
};
