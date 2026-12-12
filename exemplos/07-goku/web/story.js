// Shot plan for "O Goku não nasceu no Japão" — pure functions of the frame (30 fps, 2488 frames incl. 2 s tail).
import { person, O, bodyFront, txt, plate, tail, cloudCard, scrollCard, pencil, fxQ, fxX, fxBurstCard, fxPuffCard, fxStarsCard, sparkle, aura, mangaPage, staffCard, orb } from './cast.js';
import { Pen } from './toonbase.js';

export const N = 2488;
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
  temple: { sky: '#ffe0c0', ground: '#5a3020', hemi: 1.0, sun: '#ffd8a8', sunI: 1.4, az: 30, el: 55, fog: '#3a2018', fogNear: 20, fogFar: 60, shadowSize: 6 },
  mountain: { sky: '#cfe6ff', ground: '#6a7a5a', hemi: 1.15, sun: '#fff0d8', sunI: 2.2, az: 220, el: 35, fog: '#ffe6c8', fogNear: 40, fogFar: 200, shadowSize: 10 },
  sky: { sky: '#dcecff', ground: '#c8c8e0', hemi: 1.25, sun: '#fff6e0', sunI: 2.0, az: 30, el: 45, fog: '#ffeec8', fogNear: 30, fogFar: 160, shadowSize: 10 },
  desert: { sky: '#ffe8c8', ground: '#a07a50', hemi: 1.15, sun: '#ffe0b0', sunI: 2.4, az: 250, el: 30, fog: '#ffe0b0', fogNear: 40, fogFar: 220, shadowSize: 14 },
  night: { sky: '#8a9ac8', ground: '#3a3040', hemi: 0.9, sun: '#fff0c8', sunI: 1.4, az: 300, el: 50, fog: '#2a3050', fogNear: 20, fogFar: 60, shadowSize: 6 },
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
const hand = (a, cam) => { const o = { ...a.o }; delete o.blink; delete o.tailT; const h = handOf(a.k, o).hand; return cardPt(a, cam, h[0], h[1]); };
const STAFF_K = 0.75;
const T = (id, s, x, y, z, sc, o = {}) => ({ id, x, y, z, scale: sc, blob: false, fog: false, order: 5, ...txt(s, o) });
const C = (id, card, x, y, z, sc, extra = {}) => ({ id, x, y, z, scale: sc, blob: false, order: 4, ...card, ...extra });
const PL = (id, kick, name, x, y, z, sc, f0, f, col) => C(id, plate(kick, name, col), x, y, z, sc * pop(f, f0, 9), { fog: false, order: 6 });
const MK = (f, x, y, z, o = {}, extra = {}) => { const st = o.staff; const oo = { expr: 'grin', ...o, tailT: Math.round((f / 40 % 1) * 12) / 12 }; delete oo.staff; if (st) { oo.prop = [0, STAFF_K]; delete oo.wave; } const a = P('mk', 'monkey', x, y, z, oo, f, extra); a.staff = st; return [a]; };

const SHOTS = [
  { a: 0, b: 66, set: 'templo', light: 'temple' },     // 0 did you know Goku wasn't born in Japan?
  { a: 67, b: 184, set: 'templo', light: 'temple' },   // 1 taken from a Chinese book over 400 years old
  { a: 185, b: 264, set: 'templo', light: 'temple' },  // 2 the book: Journey to the West
  { a: 265, b: 437, set: 'montanha', light: 'mountain' }, // 3 the hero: a monkey king, Sun Wukong
  { a: 438, b: 503, set: 'montanha', light: 'mountain' }, // 4 Son Goku. That's right
  { a: 504, b: 575, set: 'montanha', light: 'mountain' }, // 5 Goku has the Monkey King's name
  { a: 576, b: 677, set: 'montanha', light: 'mountain' }, // 6 not just any monkey: born from a stone
  { a: 678, b: 757, set: 'templo', light: 'temple' },  // 7 learned magic from a master
  { a: 758, b: 843, set: 'ceu', light: 'sky' },        // 8 so strong he challenged heaven itself
  { a: 844, b: 967, set: 'ceu', light: 'sky' },        // 9 a staff that grows to any size
  { a: 968, b: 1088, set: 'ceu', light: 'sky' },       // 10 a flying cloud. Ring a bell?
  { a: 1089, b: 1281, set: 'ceu', light: 'sky' },      // 11 straight from the legend; even the names match
  { a: 1282, b: 1366, set: 'montanha', light: 'mountain' }, // 12 the tail? he's a monkey
  { a: 1367, b: 1473, set: 'estrada', light: 'desert' }, // 13 the whole crew came along
  { a: 1474, b: 1680, set: 'estrada', light: 'desert' }, // 14 the monk -> the girl after the dragon balls
  { a: 1681, b: 1769, set: 'estrada', light: 'desert' }, // 15 the pig -> Oolong
  { a: 1770, b: 1844, set: 'estrada', light: 'desert' }, // 16 the desert bandit -> Yamcha
  { a: 1845, b: 2031, set: 'estrada', light: 'desert' }, // 17 the Bull Demon King -> Rei Cutelo
  { a: 2032, b: 2165, set: 'estudio', light: 'night' },  // 18 early Dragon Ball is a retelling
  { a: 2166, b: 2362, set: 'estudio', light: 'night' },  // 19 then Toriyama went further
  { a: 2363, b: N - 1, set: 'montanha', light: 'mountain' }, // 20 did you know? comment
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const FLASHES = [265, 438, 660, 758, 1367, 2032];
const KICKS = [[40, 0.02], [438, 0.03], [660, 0.03], [800, 0.04], [1203, 0.02], [1924, 0.03], [2227, 0.02], [2248, 0.02]];

export const state = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: {}, actors: [], grade: { sat: 1.12, vig: 0.3, tint: '#000000', tintAmt: 0, flash: 0, fade: 0 }, cam: null, center: [0, 0, 0] };
  const w = st.world, A = st.actors, g = st.grade;
  let keys;
  switch (si) {
    case 0: { // did you know?
      A.push(T('jp', 'JAPÃO?', 0, 1.42, -0.1, 0.42 * pop(f, 8), { col: '#ffffff', w: 900, size: 230 }));
      if (f >= 40) A.push(T('nao', 'NÃO!', 0, 1.0, 0.0, 0.34 * pop(f, 40, 6), { col: '#e2453c', w: 700, size: 230 }));
      keys = [[0, [0, 1.6, 2.8], [0, 1.2, 0], 44, 0], [66, [0, 1.55, 2.4], [0, 1.15, 0], 42, 0.02]];
      g.vig = 0.45;
      break;
    }
    case 1: { // taken from a Chinese book over 400 years old
      if (f >= 130) A.push(T('anos', '+400 ANOS', 0, 0.92, -0.45, 0.26 * pop(f, 130), { col: '#ffd43b', w: 1100, size: 230 }));
      keys = [[67, [0, 2.2, 2.6], [0, 0.6, 0], 44, 0], [184, [0.1, 1.6, 1.5], [0, 0.6, 0], 40, 0.02]];
      g.vig = 0.45;
      break;
    }
    case 2: { // Journey to the West
      w.open = eo(prog(f, 200, 240));
      A.push(T('jo', 'JORNADA AO OESTE', 0, 1.3, -0.3, 0.3 * pop(f, 188), { col: '#ffd43b', w: 1500, size: 200 }));
      keys = [[185, [0, 1.9, 1.6], [0, 0.6, 0], 42, 0], [264, [0, 1.8, 1.2], [0, 0.6, 0], 40, -0.02]];
      g.vig = 0.45;
      break;
    }
    case 3: { // the protagonist: a monkey king called Sun Wukong
      const show = f >= 290; w.eggShow = false;
      if (show) A.push(...MK(f, 0, 0.05, 0.6, { expr: f < 340 ? 'smile' : 'grin', staff: true }));
      if (f >= 286 && f < 306) A.push(C('pf', fxPuffCard(prog(f, 286, 306)), 0, 0.6, 0.9, 1.4));
      if (f >= 325) A.push(T('nm', 'SUN WUKONG', 0, 2.75, 0.4, 0.45 * pop(f, 325), { col: '#ffffff', w: 1200, size: 210 }));
      keys = [[265, [0, 2.5, 8], [0, 1.6, -2], 48, 0], [330, [0, 1.8, 4.2], [0, 1.6, 0.4], 46, 0], [437, [0, 2.1, 3.2], [0, 2.3, 0.4], 42, 0.02]];
      break;
    }
    case 4: { // Son Goku. Yes, really
      w.eggShow = false;
      A.push(...MK(f, 0, 0.05, 0.6, { expr: 'grin', staff: true }));
      A.push(T('nm', 'SON GOKU', 0, 2.75, 0.4, 0.5 * pop(f, 438, 8), { col: '#ffd43b', w: 1200, size: 230 }));
      if (f < 456) A.push(C('bst', fxBurstCard(prog(f, 438, 456), '#ffd43b'), 0, 2.4, 0.5, 1.2, { fog: false }));
      if (f >= 474) A.push(C('st', fxStarsCard(f / 20), 0, 2.25, 0.6, 0.5));
      keys = [[438, [0, 2.1, 3.2], [0, 2.3, 0.4], 42, 0], [503, [0, 2.0, 3.6], [0, 2.1, 0.4], 44, 0]];
      break;
    }
    case 5: { // Goku has the Monkey King's name
      w.eggShow = false;
      A.push(...MK(f, -0.5, 0.05, 0.6, { expr: 'grin', staff: true }));
      A.push(T('rm', 'REI MACACO', 0.2, 2.6, 0.3, 0.42 * pop(f, 520), { col: '#ffd43b', w: 1100, size: 200 }));
      A.push(T('eq', '= GOKU', 0.2, 2.15, 0.3, 0.32 * pop(f, 535), { col: '#ffffff', w: 900, size: 200 }));
      keys = [[504, [0.4, 1.8, 4.0], [0, 1.7, 0.4], 46, 0], [575, [0.3, 1.8, 3.6], [0, 1.75, 0.4], 44, 0.01]];
      break;
    }
    case 6: { // not just any monkey: he was born from a stone
      const crack = eo(prog(f, 655, 672));
      w.egg = crack; w.glow = f >= 640 ? 1 : 0;
      if (f >= 664) A.push(...MK(f, 0, 0.05, -0.2, { expr: 'shock' }, { scale: lerp(0.4, 1, eo(prog(f, 664, 677))) }));
      if (f >= 655 && f < 677) A.push(C('bst', fxBurstCard(prog(f, 655, 677), '#fff3b0'), 0, 0.3, 0, 2.0, { fog: false }));
      keys = [[576, [0, 3.5, 9], [0, 1.0, -0.6], 46, 0], [631, [0, 1.6, 3.6], [0, 0.8, -0.6], 44, 0], [677, [0, 1.4, 3.2], [0, 0.9, -0.6], 44, 0.02]];
      break;
    }
    case 7: { // learned magic arts from a master
      w.open = 1;
      A.push(P('sg', 'sage', -0.8, 0, -1.2, { expr: 'smile', wave: 0.6 + 0.2 * Math.sin(f * 0.2), look: 1 }, f));
      A.push(...MK(f, 0.8, 0, -1.0, { expr: 'stern', prop: [0, 0.6], look: -1 }));
      for (let i = 0; i < 3; i++) { const t0 = 690 + i * 20; if (f >= t0 && f < t0 + 20) A.push(C('sp' + i, sparkle(prog(f, t0, t0 + 20)), 0.3 + i * 0.4, 1.6 + i * 0.2, -0.8, 0.35, { fog: false })); }
      A.push(T('ar', 'ARTES MÁGICAS', 0, 2.75, -1.1, 0.36 * pop(f, 700), { col: '#ffd43b', w: 1300, size: 190 }));
      keys = [[678, [0, 1.7, 3.2], [0, 1.6, -1.0], 48, 0], [757, [0.1, 1.7, 2.9], [0, 1.65, -1.0], 46, 0.01]];
      break;
    }
    case 8: { // so strong he challenged heaven itself
      const fly = eo(prog(f, 758, 800));
      A.push(C('cld', cloudCard(f / 30), 0, -0.25, 0.25, 1.0));
      A.push(...MK(f, 0, 0.35, 0, { expr: f < 800 ? 'stern' : 'grin', staff: true }));
      if (f >= 800 && f < 820) A.push(C('bst', fxBurstCard(prog(f, 800, 820), '#ffd43b'), 0.5, 2.3, -0.5, 1.6, { fog: false }));
      A.push(T('ce', 'DESAFIOU O CÉU', 0, 3.6, -1.5, 0.4 * pop(f, 790), { col: '#ffffff', w: 1400, size: 200 }));
      keys = [[758, [lerp(-2.0, -0.6, fly), 1.4, 4.0], [0, 2.4, -10], 52, 0.03], [843, [-0.5, 1.3, 4.2], [0, 2.6, -12], 52, -0.02]];
      break;
    }
    case 9: { // a staff that grows to whatever size he wants
      const L = lerp(1.6, 9, ei(prog(f, 885, 950)));
      A.push(C('cld', cloudCard(f / 30), 0, -0.25, 0.25, 1.0));
      const [m9] = MK(f, 0, 0.35, 0, { expr: f < 900 ? 'smile' : 'grin' }); m9.o = { ...m9.o }; A.push(m9);
      st.staff3d = (cam) => { const h = hand(m9, cam); w.staff = L; w.staffBase = [h[0], h[1] - 0.8, h[2] + 0.02]; };
      keys = [[844, [-0.3, 1.5, 3.6], [0, 1.4, 0], 46, 0], [900, [-0.6, 1.2, 4.4], [0.2, 2.2, 0], 50, 0], [967, [-1.6, 0.6, 7.5], [0.4, 4.2, 0], 58, 0.03]];
      break;
    }
    case 10: { // and a flying cloud to cross the sky. Ring a bell?
      const x = lerp(-3.5, 3.0, ss(prog(f, 968, 1060)));
      A.push(C('cld', cloudCard(f / 30), x, -0.25, 0.25, 1.0));
      A.push(...MK(f, x, 0.35, 0, { expr: 'grin', staff: true }));
      if (f >= 1041) A.push(C('q', fxQ(), x + 0.1, 2.5, 0.2, 0.35 * pop(f, 1041), { fog: false }));
      keys = [[968, [x * 0.6, 1.6, 5.2], [x, 1.2, 0], 50, 0], [1088, [1.8, 1.6, 5.2], [3.0, 1.4, 0], 50, 0]];
      keys = [[f, [x * 0.7, 1.6, 5.0], [x, 1.3, 0], 50, 0.01 * Math.sin(f * 0.05)]];
      break;
    }
    case 11: { // the staff and the cloud come straight from the legend; even the Japanese names are the same
      A.push(C('cld', cloudCard(f / 30), 0.1, -0.25, 0.25, 1.0));
      A.push(...MK(f, 0, 0.35, 0, { expr: 'grin', staff: true }));
      A.push(PL('p1', 'BASTÃO', 'NYOIBŌ', -0.5, 2.85, 0.3, 0.36, 1100, f));
      A.push(PL('p2', 'NUVEM', 'KINTO\'UN', 0.55, 0.05, 0.6, 0.36, 1130, f));
      if (f >= 1203) A.push(T('mn', 'MESMOS NOMES!', 0, 3.45, 0.3, 0.42 * pop(f, 1203), { col: '#ffd43b', w: 1300, size: 200 }));
      keys = [[1089, [0, 1.9, 4.8], [0, 1.75, 0], 52, 0], [1281, [0, 1.9, 4.5], [0, 1.8, 0], 52, 0.01]];
      break;
    }
    case 12: { // and the tail? well... he's a monkey
      w.eggShow = false;
      const t = (f - 1282) / 18;
            A.push(P('mk', 'monkey', 0, 0.05, 0.6, { expr: f < 1320 ? 'neutral' : 'smile_closed', blink: f > 1320 ? 0.5 : 0, tailT: Math.round((t % 1) * 12) / 12 }, f));
      if (f >= 1290) A.push(T('q', '?', 0.75, 1.35, 0.7, 0.3 * pop(f, 1290), { col: '#ffd43b', w: 300, h: 400, size: 360 }));
      keys = [[1282, [1.6, 1.0, 2.6], [0.4, 0.8, 0.5], 44, 0.02], [1323, [0.4, 1.5, 3.0], [0.1, 1.3, 0.6], 44, 0, eo], [1366, [0.4, 1.55, 2.8], [0.1, 1.35, 0.6], 42, -0.02]];
      break;
    }
    case 13: { // the whole crew came along
      const crew = [['mo', 'monk', -1.5], ['mk', 'monkey', -0.5], ['pg', 'pig', 0.5], ['sd', 'sand', 1.5]];
      crew.forEach(([id, k, x], i) => { const z = -0.5 - i * 0.15 - (f - 1367) * 0.004; const a = P(id, k, x, 0.02 + 0.03 * Math.abs(Math.sin(f * 0.25 + i)), z, { expr: 'smile', ...(k === 'monkey' ? { tailT: Math.round((f / 40 % 1) * 12) / 12, prop: [0, STAFF_K] } : {}) }, f); if (k === 'monkey') a.staff = true; A.push(a); });
      A.push(T('tm', 'A TURMA TODA', 0, 2.95, -0.8, 0.42 * pop(f, 1395), { col: '#ffd43b', w: 1300, size: 200 }));
      keys = [[1367, [0, 2.6, 6.5], [0, 1.4, -1], 50, 0], [1473, [0, 2.0, 5.0], [0, 1.4, -1.2], 50, 0.01]];
      break;
    }
    case 14: { // the monk on his journey west -> in the manga, the girl searching for the dragon balls
      A.push(P('mo', 'monk', 0, 0.02, 0, { expr: 'smile', prop: [0, 0.7] }, f));
      A.push(C('scr', scrollCard(), 0.38, 1.0, 0.15, 0.6));
      if (f < 1595) A.push(PL('p1', 'NO LIVRO', 'O MONGE', 0, 2.75, 0.2, 0.5, 1476, f, '#ffffff'));
      if (f >= 1595) A.push(PL('p2', 'NO MANGÁ', 'BULMA', 0, 2.75, 0.25, 0.5, 1595, f));
      if (f >= 1611) for (let i = 0; i < 4; i++) A.push(C('orb' + i, orb(i), -0.75 + i * 0.5, 1.75 + 0.06 * Math.sin(f * 0.12 + i) - (i % 2) * 0.25, 0.6, 0.16 * pop(f, 1611 + i * 4), { fog: false }));
      keys = [[1474, [0.8, 1.6, 4.0], [0.3, 1.6, -1], 48, 0], [1680, [0.5, 1.65, 3.6], [0.2, 1.75, -0.5], 46, 0.01]];
      break;
    }
    case 15: { // the greedy shape-shifting pig -> Oolong
      const pf = f >= 1740 && f < 1758;
      A.push(P('pg', 'pig', 0, 0.02, 0, { expr: f < 1740 ? 'grin' : 'smile_closed' }, f));
      if (pf) A.push(C('pf', fxPuffCard(prog(f, 1740, 1758)), 0, 0.9, 0.3, 1.6));
      if (f < 1740) A.push(PL('p1', 'NO LIVRO', 'O PORCO', 0, 2.75, 0.2, 0.5, 1683, f, '#ffffff'));
      if (f >= 1740) A.push(PL('p2', 'NO MANGÁ', 'OOLONG', 0, 2.75, 0.25, 0.5, 1740, f));
      keys = [[1681, [-0.6, 1.6, 3.8], [0, 1.6, 0], 46, 0], [1769, [-0.4, 1.65, 3.5], [0, 1.75, 0], 46, 0.01]];
      break;
    }
    case 16: { // the desert bandit -> Yamcha
      A.push(P('sd', 'sand', 0, 0.02, 0, { expr: 'stern', look: 1 }, f));
      if (f < 1815) A.push(PL('p1', 'NO LIVRO', 'O BANDIDO DO DESERTO', 0, 2.75, 0.2, 0.5, 1772, f, '#ffffff'));
      if (f >= 1815) A.push(PL('p2', 'NO MANGÁ', 'YAMCHA', 0, 2.75, 0.25, 0.5, 1815, f));
      keys = [[1770, [0.6, 1.6, 3.8], [0, 1.6, 0], 46, 0], [1844, [0.4, 1.65, 3.5], [0, 1.75, 0], 46, -0.01]];
      break;
    }
    case 17: { // the dreaded Bull Demon King -> Rei Cutelo, Goku's father-in-law
      A.push(P('bl', 'bull', 0, 0.02, -0.3, { expr: f < 1900 ? 'stern' : 'grin' }, f, { scale: 1.6 }));
      if (f < 1924) A.push(PL('p1', 'NO LIVRO', 'REI DEMÔNIO TOURO', 0, 3.45, 0.3, 0.5, 1848, f, '#ffffff'));
      if (f >= 1924) A.push(PL('p2', 'MESMO NOME DO', 'REI CUTELO', 0, 3.45, 0.3, 0.5, 1924, f));
      if (f >= 1987) A.push(T('sg', 'O SOGRO DO GOKU', 0, 0.55, 0.8, 0.36 * pop(f, 1987), { col: '#ffffff', w: 1400, size: 180 }));
      keys = [[1845, [0, 1.2, 4.6], [0, 2.1, -0.3], 52, 0], [1924, [0, 1.4, 4.3], [0, 2.2, -0.3], 52, 0.02], [2031, [0, 1.5, 4.2], [0, 2.25, -0.3], 52, 0]];
      break;
    }
    case 18: { // early Dragon Ball is practically a retelling of this legend
      w.open = 1;
      const t = prog(f, 2060, 2140);
      A.push(C('pg', mangaPage(t), -0.35, 0.89, -0.15, 0.45, { fog: false }));
      A.push(T('rl', 'RELEITURA', -0.1, 1.85, -0.4, 0.38 * pop(f, 2090), { col: '#ffd43b', w: 1000, size: 220 }));
      keys = [[2032, [0.1, 1.9, 3.0], [-0.05, 1.15, -0.1], 46, 0], [2165, [0.1, 1.85, 2.6], [-0.05, 1.2, -0.1], 44, 0.01]];
      break;
    }
    case 19: { // then Toriyama went further: a little fighter toy on his desk powers up
      const on = f >= 2227, tx = 0.25, ty = 0.89, tz = 0.38;
      A.push(P('ar', 'artist', -0.2, 0, 1.2, { expr: f < 2227 ? 'smile' : 'grin', prop: [0, 0.7], look: 0.6 }, f));
      if (on) A.push(C('au', aura(f / 30, '#ffd43b'), tx, ty, tz - 0.04, 0.3 * eo(prog(f, 2227, 2240)), { fog: false }));
      const pw = on ? 0.012 * Math.sin(f * 2.1) : 0;
      A.push(P('ty', 'toy', tx + pw, ty, tz, { expr: on ? 'stern' : 'neutral', prop: on ? [0, 0.1] : undefined }, f, { scale: on ? 0.24 + 0.02 * eo(prog(f, 2227, 2236)) : 0.24, blob: false }));
      if (f >= 2225 && f < 2241) A.push(C('pf', fxBurstCard(prog(f, 2225, 2241), '#fff3b0'), tx, ty + 0.1, tz + 0.06, 0.55, { fog: false }));
      if (f >= 2248) for (let i = 0; i < 3; i++) { const t0 = 2248 + i * 9, tt = ((f - t0) / 22) % 1; if (f >= t0) A.push(C('spk' + i, sparkle(tt), tx - 0.25 + i * 0.25, ty + 0.35 + (i % 2) * 0.15, tz + 0.08, 0.12, { fog: false })); }
      if (f < 2227) A.push(T('t1', 'TORIYAMA FOI ALÉM', 0.2, 2.9, 0.4, 0.36 * pop(f, 2170), { col: '#ffffff', w: 1500, size: 190 }));
      if (f >= 2227) A.push(T('t2', 'SAIYAJINS', tx, ty + 0.84, tz, 0.16 * pop(f, 2227), { col: '#ffd43b', w: 1000, size: 200 }));
      if (f >= 2248) A.push(T('t3', 'TRANSFORMAÇÕES', tx, ty + 0.68, tz, 0.13 * pop(f, 2248), { col: '#ffd43b', w: 1400, size: 190 }));
      if (f >= 2300) A.push(T('t4', 'SÓ DELE', tx, ty + 1.0, tz, 0.17 * pop(f, 2300), { col: '#ffffff', w: 900, size: 220 }));
      keys = [[2166, [0.4, 1.7, 4.4], [0.2, 1.6, 0.4], 50, 0], [2215, [0.4, 1.7, 4.2], [0.3, 1.6, 0.4], 50, 0], [2236, [0.45, 1.35, 2.0], [0.25, 1.32, 0.38], 44, 0.02, eo], [2362, [0.42, 1.38, 1.8], [0.25, 1.35, 0.38], 42, -0.01]];
      break;
    }
    case 20: { // and you, did you know? Comment
      w.eggShow = false;
      A.push(...MK(f, 0, 0.05, 0.6, { expr: 'grin', staff: true }));
      if (f >= 2385) A.push(C('q', fxQ(), 0.55, 2.0, 0.5, 0.32 * pop(f, 2385), { fog: false }));
      if (f >= 2415) A.push(T('cm', 'COMENTA AÍ', 0, 2.85, 0.4, 0.45 * pop(f, 2415), { col: '#ffffff', w: 1100, size: 190 }));
      keys = [[2363, [0, 1.9, 4.4], [0, 1.6, 0.4], 46, 0], [2487, [0, 1.95, 4.0], [0, 1.7, 0.4], 46, 0]];
      g.fade = prog(f, 2455, 2487);
      break;
    }
  }
  const k = camKeys(keys, f);
  let pos = k[1], look = k[2];
  let kick = 0; for (const [kf, amp] of KICKS) if (f >= kf && f < kf + 8) kick += amp * Math.sin((f - kf) * 2.2) * (1 - (f - kf) / 8);
  pos = [pos[0] + kick * 2 + 0.012 * Math.sin(f * 0.05), pos[1] + kick + 0.01 * Math.sin(f * 0.043 + 1), pos[2]];
  st.cam = { pos, look, fov: k[3], roll: k[4] + kick * 0.5 };
  for (const a2 of A.slice()) if (a2.staff) { const h = hand(a2, pos); const s2 = 0.75 * (a2.scale ?? 1); A.push(C('stf' + a2.id, staffCard(), h[0], h[1] - 0.45 * 900 * 0.00225 * s2 / 0.9 * 0.9 * 1.0, h[2] + 0.04, s2)); }
  if (st.staff3d) { st.staff3d(pos); delete st.staff3d; }
  for (const fl of FLASHES) if (f >= fl && f < fl + 5) g.flash = Math.max(g.flash, 0.6 * (1 - (f - fl) / 5));
  st.center = [look[0], 0, look[2]];
  return st;
};
