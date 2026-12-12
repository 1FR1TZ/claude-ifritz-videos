// Shot plan for "Os selos de mão de Naruto" — 30 fps, 2040 frames incl. ~2 s tail. Characters are our own ninjas.
import { person, O, bodyFront, txt, fxQ, fxPuffCard, fxBurstCard, sparkle, medal, SEALS, burstBg, padlock, fireball, waterDragon, orb, eyeGlow, handsCard, auraCard, fireBlast, waterDragon2, keyCap, sweatDrop } from './cast.js';
import { Pen } from './toonbase.js';

export const N = 2040;
const ss = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t * (t * (6 * t - 15) + 10));
const eo = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3);
const ei = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t);
const back = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const lv = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
const prog = (f, a, b) => cl((f - a) / (b - a));
const pop = (f, a, d = 10) => back(prog(f, a, a + d));

export const LIGHTS = {
  stage: { sky: '#8aa0ff', ground: '#1a1a40', hemi: 1.0, sun: '#ffffff', sunI: 1.5, az: 30, el: 55, fog: '#120e1c', fogNear: 30, fogFar: 80, shadowSize: 8 },
  dojo: { sky: '#fff0d8', ground: '#6a4a30', hemi: 1.05, sun: '#ffe8c0', sunI: 1.3, az: 25, el: 55, fog: '#e8d8b8', fogNear: 20, fogFar: 60, shadowSize: 7 },
  night: { sky: '#8a7ac8', ground: '#2a2030', hemi: 0.95, sun: '#ffd8b0', sunI: 1.2, az: 210, el: 40, fog: '#2a2448', fogNear: 25, fogFar: 120, shadowSize: 10 },
  dusk: { sky: '#ffc8a8', ground: '#2a3a6a', hemi: 1.0, sun: '#ffd0a0', sunI: 1.4, az: 200, el: 25, fog: '#c89a9a', fogNear: 30, fogFar: 140, shadowSize: 10 },
  studio: { sky: '#c8c8e8', ground: '#4a3a30', hemi: 0.8, sun: '#fff0d0', sunI: 1.0, az: 30, el: 60, fog: '#2a2f45', fogNear: 20, fogFar: 60, shadowSize: 6 },
};
const camKeys = (keys, f) => {
  if (f <= keys[0][0]) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (f < b[0]) { const t = (b[5] ?? ss)((f - a[0]) / (b[0] - a[0])); return [f, lv(a[1], b[1], t), lv(a[2], b[2], t), lerp(a[3], b[3], t), lerp(a[4] ?? 0, b[4] ?? 0, t)]; }
  }
  return keys[keys.length - 1];
};
const blinkAt = (f, seed) => ((f + seed * 37) % 97) < 3;
const P = (id, k, x, y, z, o = {}, f = 0, extra = {}) => {
  const seed = id.length * 7 + id.charCodeAt(0);
  const dy = 0.006 * Math.sin(f * 0.11 + seed), roll = 0.012 * Math.sin(f * 0.07 + seed * 2);
  const spec = person(k, { blink: blinkAt(f, seed) ? 1 : 0, ...o });
  return { id, k, o, x, y: y + dy, z, scale: extra.scale ?? 1, roll: (extra.roll ?? 0) + roll, blob: true, blobY: y, ...spec, ...extra, key: spec.key };
};
const HC = new Map(), scratch = new Pen(document.createElement('canvas').getContext('2d'));
const handOf = (k, o) => { const key = k + JSON.stringify(o); if (HC.has(key)) return HC.get(key); const out = {}; bodyFront(scratch, O[k], { mode: 'stand', seed: k.length * 5 + k.charCodeAt(1), ...o, out }); HC.set(key, out); return out; };
const cardPt = (a, cam, dx, dy, dz = 0.1) => { const yaw = Math.atan2(cam[0] - a.x, cam[2] - a.z), s = a.scale ?? 1; const rx = Math.cos(yaw), rz = -Math.sin(yaw), fx = Math.sin(yaw), fz = Math.cos(yaw); const X = (dx - 300) * 0.00225 * s, Y = (975 - dy) * 0.00225 * s; return [a.x + rx * X + fx * dz, a.y + Y, a.z + rz * X + fz * dz]; };
const hand = (a, cam) => { const o = { ...a.o }; delete o.blink; const h = handOf(a.k, o).hand; return cardPt(a, cam, h[0], h[1]); };
const T = (id, s, x, y, z, sc, o = {}) => ({ id, x, y, z, scale: sc, blob: false, fog: false, order: 5, ...txt(s, o) });
const C = (id, card, x, y, z, sc, extra = {}) => ({ id, x, y, z, scale: sc, blob: false, order: 4, ...card, ...extra });

const SHOTS = [
  { a: 0, b: 98, set: 'palco', light: 'stage' },     // 0 hook: do you know how the hand seals work?
  { a: 99, b: 161, set: 'dojo', light: 'dojo' },     // 1 come with me
  { a: 162, b: 298, set: 'palco', light: 'stage' },  // 2 twelve seals, zodiac animals
  { a: 299, b: 512, set: 'palco', light: 'stage' },  // 3 the twelve names, one by one
  { a: 513, b: 753, set: 'palco', light: 'stage' },  // 4 one seal does nothing; order; password
  { a: 754, b: 968, set: 'rua', light: 'night' },    // 5 great fireball sequence
  { a: 969, b: 1194, set: 'lago', light: 'dusk' },   // 6 44 seals; the copy ninja mirrors the enemy
  { a: 1195, b: 1285, set: 'lago', light: 'dusk' },  // 7 the veteran: one seal, the dragon rises
  { a: 1286, b: 1320, set: 'palco', light: 'stage' },// 8 how is that possible?
  { a: 1321, b: 1520, set: 'dojo', light: 'dojo' },  // 9 a seal is a guide; more training, fewer seals
  { a: 1521, b: 1675, set: 'estudio', light: 'studio' }, // 10 like learning to type
  { a: 1676, b: 1871, set: 'dojo', light: 'dojo' },  // 11 one hand; no seal at all (chakra orb)
  { a: 1872, b: N - 1, set: 'dojo', light: 'dojo' }, // 12 question + comment
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const MC = document.createElement('canvas').getContext('2d');
const HUD_K = 0.21, HUD_Y = 0.66, HUD_GAP = 0.2;
const FLASHES = [0, 99, 754, 922, 969, 1286, 1521];
const KICKS = [[922, 0.03], [1230, 0.03], [1286, 0.02]];
// word frames of the twelve names (shot 3) and the fireball sequence (shot 5)
const NAME_F = [299, 309, 320, 335, 350, 369, 390, 408, 428, 453, 472, 484];
const FIRE_SEQ = [5, 7, 8, 11, 6, 2], FIRE_F = [796, 812, 829, 846, 862, 880];
const lastIdx = (arr, f) => { let k = -1; for (let i = 0; i < arr.length; i++) if (f >= arr[i]) k = i; return k; };
// ring of the 12 medallions facing the camera, like a clock, centred at (cx, cy, cz)
const grid = (A, f, litFn, t0 = -99) => {
  for (let i = 0; i < 12; i++) {
    const c = i % 4, r = Math.floor(i / 4), L = litFn(i), s = 0.42 * pop(f, t0 + i * 3, 8) * (1 + 0.18 * (L > 0.9 ? 1 : 0));
    A.push({ id: 'gd' + i, x: -0.84 + c * 0.56, y: 1.86 - r * 0.58 - (s - 0.42) * 0.5 * 470 * 0.00225, z: 0, scale: s, blob: false, fog: false, order: 4, ...medal(i, L) });
  }
};
const ring = (A, f, cx, cy, cz, R, sc, litFn, t0 = -99, spin = 0) => {
  for (let i = 0; i < 12; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 6 + spin, s = sc * pop(f, t0 + i * 3, 8), L = litFn(i);
    A.push({ id: 'md' + i, x: cx + R * Math.cos(a), y: cy - R * Math.sin(a) - 0.5 * 470 * 0.00225 * s * (1 + 0.25 * L), z: cz, scale: s * (1 + 0.25 * L), blob: false, fog: false, order: 4, ...medal(i, L) });
  }
};

export const state = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: {}, actors: [], grade: { sat: 1.12, vig: 0.3, tint: '#000000', tintAmt: 0, flash: 0, fade: 0 }, cam: null, center: [0, 0, 0] };
  const w = st.world, A = st.actors, g = st.grade;
  let keys, after = null;
  const HUD = []; const H = (s, slot, t0, col = '#ffd43b') => HUD.push({ s, slot, t0, col });
  const sealK = (f0, step = 6) => Math.floor((f - f0) / step) % 4;
  switch (si) {
    case 0: { // burst backdrop, ninja weaving seals, ring spinning behind
      A.push(C('bst', burstBg(f / 40), 0, -0.6, -3.5, 2.6, { fog: false, order: 1 }));
      [[2, -0.5, 1.75, 18], [5, 0.5, 1.75, 40], [8, -0.5, 0.95, 62], [11, 0.5, 0.95, 80]].forEach(([m, x, y, t0]) => { if (f >= t0) A.push(C('hm' + m, medal(m, 1), x, y, -0.4, 0.2 * pop(f, t0, 8), { fog: false })); });
      A.push(P('nA', 'ninjaA', 0, 0, 0, { seal: sealK(0, 5), expr: 'stern', look: 0 }, f));
      keys = [[0, [0, 1.35, 2.4], [0, 1.35, 0], 44, 0], [98, [0, 1.5, 4.3], [0, 1.45, -0.4], 50, 0.01]];
      break;
    }
    case 1: { st.dof = true; // come with me
      A.push(P('nA', 'ninjaA', 0.15, 0, 0, { wave: 0.5 + 0.5 * Math.sin(f * 0.3), expr: 'grin', look: 0 }, f));
      keys = [[99, [1.2, 1.5, 3.6], [0.1, 1.2, 0], 48, 0], [161, [0.4, 1.4, 3.0], [0.1, 1.25, 0], 46, 0]];
      break;
    }
    case 2: { // twelve medallions appear around the ninja
      grid(A, f, () => 0, 166);
      H('12 SELOS', 0, 166);
      keys = [[162, [0, 1.5, 5.0], [0, 1.4, 0], 50, 0], [298, [0, 1.45, 4.6], [0, 1.4, 0], 50, 0]];
      break;
    }
    case 3: { // the names: each medallion lights up as it is said
      const k = lastIdx(NAME_F, f);
      grid(A, f, (i) => (i === k ? 1 : i < k ? 0.6 : 0));
      if (k >= 0) H(SEALS[k][1], 0, NAME_F[k]);
      keys = [[299, [0, 1.45, 4.6], [0, 1.4, 0], 50, 0], [512, [0, 1.45, 4.6], [0, 1.4, 0], 50, 0.01]];
      break;
    }
    case 4: { // one seal alone does nothing; the order matters; a password that shapes chakra
      w.backCol = '#1a1430';
      if (f < 568) { A.push(C('m1', medal(2, 0.3), 0, 1.15, -0.3, 0.45 * pop(f, 515))); if (f >= 535 && f < 555) A.push(C('pf', fxPuffCard(prog(f, 535, 555)), 0, 1.0, 0, 1.4)); H('SOZINHO? NADA', 0, 520); }
      else if (f < 614) { [5, 7, 2].forEach((m, i) => A.push(C('o' + i, medal(m, 1), -0.62 + i * 0.62, 1.1, -0.3, 0.3 * pop(f, 570 + i * 8)))); H('A ORDEM', 0, 570); }
      else {
        const open = eo(prog(f, 700, 712));
        A.push(C('lock', padlock(open), 0, 0.55, -0.4, 0.55 * pop(f, 616)));
        [5, 7, 8, 2].forEach((m, i) => { const t0 = 640 + i * 14, t = eo(prog(f, t0, t0 + 10)); if (f >= t0 && f < 700) A.push(C('k' + i, medal(m, 1), lerp(-1.0 + i * 0.66, 0, t), lerp(2.2, 1.2, t), lerp(0.2, -0.3, t), 0.26 * (1 - 0.7 * t))); });
        if (f >= 700) A.push(C('ch', orb(f / 30), 0, 1.62, -0.2, 0.38 * pop(f, 700), { fog: false }));
        if (f >= 700 && f < 716) A.push(C('sp', sparkle(prog(f, 700, 716)), 0.4, 1.5, 0, 0.5, { fog: false }));
        H('SENHA DO CHAKRA', 0, 618);
      }
      keys = [[513, [0, 1.4, 3.6], [0, 1.25, -0.3], 46, 0], [753, [0, 1.4, 3.3], [0, 1.25, -0.3], 46, 0]];
      break;
    }
    case 5: { st.dof = true; // great fireball: six seals, then fire from the mouth
      const k = lastIdx(FIRE_F, f), fire = f >= 922;
      A.push(P('nA', 'ninjaA', 0, 0, 0, { ...(fire ? { expr: 'stern' } : { seal: k < 0 ? 0 : k % 4, expr: f > 905 ? 'stern' : 'smile' }), look: 0 }, f));
      for (let i = 0; i <= k && !fire; i++) A.push(C('fs' + i, medal(FIRE_SEQ[i], i === k ? 1 : 0.6), (i - 2.5) * 0.22, 2.0, 0.3, 0.13 * pop(f, FIRE_F[i], 6), { fog: false }));
      if (fire) { const t = prog(f, 922, 968); w.fire = Math.min(1, prog(f, 922, 928)) * (0.85 + 0.15 * Math.sin(f * 1.7)); g.tint = '#ff6a1a'; g.tintAmt = 0.1 * w.fire;
        A.push(C('fb', fireBlast(t), 0.04, 1.58, 0.3, 0.3 + 0.3 * eo(prog(f, 922, 940)), { fog: false, order: 6, roll: -0.5 })); H('BOLA DE FOGO', 0, 922); }
      keys = [[754, [0, 1.6, 4.0], [0, 1.3, -1], 50, 0], [905, [0, 1.5, 3.2], [0, 1.35, -0.5], 48, 0], [922, [0, 1.35, 4.0], [0, 2.1, -1], 54, 0.02, eo], [968, [0, 1.3, 4.4], [0, 2.2, -1], 56, 0]];
      break;
    }
    case 6: { // 44 seals; the copy ninja mirrors the enemy at the same speed
      if (f < 1080) {
        const n = Math.min(44, Math.max(1, Math.round(44 * prog(f, 975, 1036))));
        A.push(T('cnt', String(n), 0, 1.0, 0.4, 0.55 * pop(f, 972), { col: '#ffffff', w: 900, size: 330 }));
        H('44 SELOS', 0, 972); if (f >= 1046) H("DRAGÃO D'ÁGUA", 1, 1046);
      } else {
        const sk = Math.floor((f - 1080) / 4) % 4;
        A.push(P('cp', 'ninjaB', -0.5, 0, 0.3, { seal: sk, expr: 'stern', look: 1 }, f), P('en', 'vet', 0.5, 0, 0.1, { seal: sk, expr: 'stern', look: -1 }, f));
        after = () => {};
        A.push(C('eye', eyeGlow(f / 20), -0.47, 1.66, 0.45, 0.16, { fog: false, order: 6 }));
        H('CÓPIA PERFEITA', 0, 1084);
      }
      keys = [[969, [0, 1.4, 3.4], [0, 1.2, -1], 48, 0], [1079, [0, 1.4, 3.1], [0, 1.2, -1], 48, 0], [1080, [0, 1.5, 4.9], [0, 1.25, 0], 50, 0], [1194, [0, 1.5, 4.6], [0, 1.25, 0.1], 50, 0]];
      break;
    }
    case 7: { // the veteran: one seal, and the water dragon rises
      A.push(P('vt', 'vet', -0.5, 0.27, 0.6, { ...(f >= 1225 ? { oneHand: true } : {}), expr: 'stern', look: 1 }, f));
      if (f >= 1228) A.push(C('wd', waterDragon2(eo(prog(f, 1228, 1268)) + 0.0004 * (f - 1268) * (f > 1268)), 0.62, -0.25, -3.6, 1.55, { fog: false, order: 2 }));
      if (f >= 1225 && f < 1241) A.push(C('sp', sparkle(prog(f, 1225, 1241)), 0.15, 1.45, 0.8, 0.35, { fog: false }));
      if (f >= 1250) H('44 → 1', 0, 1250);
      keys = [[1195, [0, 1.3, 3.6], [-0.2, 1.2, 0.4], 48, 0], [1226, [0, 1.25, 3.4], [-0.2, 1.3, 0.4], 48, 0], [1270, [0.1, 0.8, 5.4], [0.15, 2.5, -1.6], 60, -0.02, eo], [1285, [0.1, 0.8, 5.5], [0.15, 2.55, -1.6], 60, -0.02]];
      break;
    }
    case 8: { // how is that possible?
      w.backCol = '#4a0e14'; g.tint = '#5a0a10'; g.tintAmt = 0.18;
      A.push(C('bst', burstBg(f / 40, '#ff6a6a'), 0, -0.6, -3.5, 2.6, { fog: false, order: 1 }));
      A.push(P('nA', 'ninjaA', 0, 0, 0, { expr: 'nervous', look: 0 }, f));
      A.push(C('q', fxQ(), 0.42, 1.25, 0.2, 0.26 * pop(f, 1290), { fog: false }));
      H('COMO?', 0, 1288, '#ff5a4a');
      keys = [[1286, [0, 1.4, 3.2], [0, 1.3, 0], 46, 0], [1320, [0, 1.4, 2.8], [0, 1.35, 0], 44, 0.02]];
      break;
    }
    case 9: { st.dof = true; // a seal is a guide for chakra; the more you train, the fewer you need
      const n = f < 1432 ? 12 : Math.max(0, 12 - Math.floor(12 * prog(f, 1440, 1505)));
      const aura = f >= 1373 ? 0.6 + 0.5 * prog(f, 1432, 1515) : 0;
      if (aura > 0) A.push(C('au', auraCard(f / 24), 0, 0.45, -0.3, 0.85 * aura, { fog: false, order: 2 }));
      for (let i = 0; i < n; i++) { const a = i * Math.PI / 6 + f * 0.02; A.push(C('gm' + i, medal(i, 0.4), 0.82 * Math.cos(a), 1.2 + 0.35 * Math.sin(a * 2), -0.4 + 0.4 * Math.sin(a), 0.16, { fog: false })); }
      A.push(P('nA', 'ninjaA', 0, 0, 0, { seal: f < 1432 ? sealK(1321, 9) : 1, expr: f < 1432 ? 'neutral' : 'smile' }, f));
      if (f < 1373) H('NÃO É MÁGICA', 0, 1323); else if (f < 1432) H('GUIA DO CHAKRA', 0, 1375); else H('MENOS SELOS', 0, 1434);
      keys = [[1321, [0, 1.5, 4.0], [0, 1.25, 0], 48, 0], [1520, [0, 1.45, 3.4], [0, 1.25, 0], 46, 0]];
      break;
    }
    case 10: { // learning to type: pecking one key at a time, then flying with eyes closed
      const fly = f >= 1621;
      if (!fly) {
        const tap = Math.abs(Math.sin((f - 1521) * 0.32)), n = Math.floor((f - 1521) / 10);
        A.push(P('nA', 'ninjaA', 0, 0, -1.25, { type: 1, tap, expr: 'nervous', look: 0 }, f, { roll: 0.06 }));
        if (tap < 0.35) w.press = [(n * 7 + 17) % 48];
        A.push(C('sw', sweatDrop(), 0.32, 1.82 + 0.03 * Math.sin(f * 0.2), -1.1, 0.22, { fog: false }));
        H('CADA TECLA', 0, 1524);
      } else {
        const tap = ((f - 1621) % 4) / 3;
        A.push(P('nA', 'ninjaA', 0, 0, -1.25, { type: 2, tap, expr: 'smile_closed', look: 0 }, f));
        w.press = [0, 1, 2].map((j) => ((f * 13 + j * 17) % 48));
        'ASDFJKL'.split('').forEach((ch, i) => { const t0 = 1625 + i * 6, t = ((f - t0) % 36) / 36; if (f >= t0) A.push(C('kc' + i, keyCap(ch, i % 2), (i % 2 ? 1 : -1) * (0.42 + 0.06 * (i % 3) + 0.06 * t), 0.95 + t * 1.25, -0.45 + 0.2 * t, 0.2 * (1 - 0.4 * t), { fog: false, roll: (t - 0.5) * (i % 2 ? 1 : -1) })); });
        H('SEM OLHAR', 0, 1623);
      }
      keys = [[1521, [0, 1.6, 1.9], [0, 1.25, -0.9], 46, 0], [1620, [0, 1.55, 1.7], [0, 1.25, -0.9], 44, 0], [1621, [0.2, 1.65, 2.3], [0, 1.35, -0.9], 50, 0.01], [1675, [0.05, 1.65, 2.1], [0, 1.35, -0.9], 48, -0.01]];
      break;
    }
    case 11: { st.dof = true; // one hand; then no seal at all, just chakra control
      const orbOn = f >= 1783;
      const nA = P('nA', 'ninjaA', 0, 0, 0, orbOn ? { prop: [0, 0.35], expr: 'grin', look: 0 } : f >= 1743 ? { expr: 'smile', look: 0 } : { oneHand: true, expr: 'stern' }, f);
      A.push(nA);
      if (orbOn) after = (cam) => { const h = hand(nA, cam); A.push(C('orb', orb(f / 18), h[0], h[1] - 0.18, h[2] + 0.1, 0.32 * pop(f, 1783), { fog: false, order: 6 })); };
      if (f >= 1676 && f < 1692) A.push(C('sp', sparkle(prog(f, 1676, 1692)), 0.25, 1.4, 0.2, 0.3, { fog: false }));
      if (f < 1743) H('UMA MÃO SÓ', 0, 1678); else if (f < 1817) H('ZERO SELOS', 0, 1785); else H('PURO CHAKRA', 0, 1819);
      keys = [[1676, [0.3, 1.5, 3.4], [0, 1.25, 0], 46, 0], [1743, [0, 1.45, 3.0], [0.1, 1.25, 0], 44, 0], [1871, [0, 1.4, 2.6], [0.1, 1.25, 0], 42, 0.01]];
      break;
    }
    case 12: { st.dof = true; // question + comment
      A.push(P('nA', 'ninjaA', 0, 0, -1.3, { wave: 0.5 + 0.5 * Math.sin(f * 0.3), expr: 'grin', look: 0 }, f));
      if (f < 1952) H('TECLADO OU HOKAGE?', 0, 1880);
      if (f >= 1952) { H('COMENTA AÍ', 'c', 1952); }
      keys = [[1872, [0, 2.0, 3.6], [0, 1.85, -1.3], 46, 0], [N - 1, [0, 2.0, 3.8], [0, 1.85, -1.3], 46, 0]];
      g.fade = prog(f, 2005, N - 1);
      break;
    }
  }
  const k = window.CAMOVR ? [f, window.CAMOVR.pos, window.CAMOVR.look, window.CAMOVR.fov, 0] : camKeys(keys, f);
  let pos = k[1], look = k[2];
  let kick = 0; for (const [kf, amp] of KICKS) if (f >= kf && f < kf + 8) kick += amp * Math.sin((f - kf) * 2.2) * (1 - (f - kf) / 8);
  pos = [pos[0] + kick * 2 + 0.012 * Math.sin(f * 0.05), pos[1] + kick + 0.01 * Math.sin(f * 0.043 + 1), pos[2]];
  st.cam = { pos, look, fov: k[3], roll: k[4] + kick * 0.5 };
  if (after) after(pos);
  { // screen-anchored titles: same size and height on every shot (VOL. 16 style)
    const d = 1.0, th = Math.tan(st.cam.fov * Math.PI / 360);
    let fx = look[0] - pos[0], fy = look[1] - pos[1], fz = look[2] - pos[2]; const fl = Math.hypot(fx, fy, fz); fx /= fl; fy /= fl; fz /= fl;
    let rx = -fz, rz = fx; const rl = Math.hypot(rx, rz); rx /= rl; rz /= rl;
    const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
    if (!window.NOHUD) HUD.forEach(({ s, slot, t0, col }) => {
      const big = slot === 'c', sm = slot === 'h'; let fs = 220; MC.font = `${fs}px Anton`; while (MC.measureText(s).width > 1480 && fs > 120) { fs -= 8; MC.font = `${fs}px Anton`; }
      const card = txt(s, { col, w: 1700, size: fs, h: 352 }), sc = HUD_K * d * th * pop(f, t0, big ? 8 : 10) * (big ? 1.75 * (1 + 0.035 * Math.sin((f - t0) * 0.25)) : sm ? 0.55 : 1);
      const yc = (big ? 0.12 : sm ? -0.17 : HUD_Y - slot * HUD_GAP) * d * th - card.dh * 0.00225 * sc / 2;
      A.push({ id: 'hud' + slot + s, x: pos[0] + fx * d + ux * yc, y: pos[1] + fy * d + uy * yc, z: pos[2] + fz * d + uz * yc, scale: sc, blob: false, fog: false, order: 8, ...card });
    });
  }
  for (const fl of FLASHES) if (f >= fl && f < fl + 5) g.flash = Math.max(g.flash, 0.6 * (1 - (f - fl) / 5));
  st.center = [look[0], 0, look[2]];
  return st;
};

