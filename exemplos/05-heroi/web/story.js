// Shot plan for "Treino em casa" — pure functions of the frame (30 fps, 2306 frames incl. 2 s tail).
import { person, personSide, exFig, monster, txt, fxX, fxQ, fxBurstCard, fxPuffCard, fxStarsCard, fxCreakCard, fxSweat, fxTuft, fxShine, fxZzz, fxCalendar } from './cast.js';

export const N = 2306;
const ss = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t * (t * (6 * t - 15) + 10));
const eo = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3);
const ei = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t);
const back = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const lv = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
const prog = (f, a, b) => cl((f - a) / (b - a));

export const LIGHTS = {
  room: { sky: '#fff4e0', ground: '#8a6a50', hemi: 1.15, sun: '#fff0d8', sunI: 1.7, az: 30, el: 55, fog: '#e8dcc4', fogNear: 30, fogFar: 80, shadowSize: 6 },
  summer: { sky: '#ffd8a0', ground: '#a06a40', hemi: 1.2, sun: '#ffc070', sunI: 2.2, az: 30, el: 55, fog: '#f0c898', fogNear: 30, fogFar: 80, shadowSize: 6 },
  winter: { sky: '#c8d8f0', ground: '#6a7080', hemi: 1.05, sun: '#e0e8ff', sunI: 1.3, az: 30, el: 55, fog: '#c8d4e8', fogNear: 30, fogFar: 80, shadowSize: 6 },
  street: { sky: '#cfe6ff', ground: '#8a8a6a', hemi: 1.15, sun: '#fff6e0', sunI: 2.3, az: 40, el: 50, fog: '#d8ecff', fogNear: 40, fogFar: 220, shadowSize: 18 },
  dark: { sky: '#6a78c0', ground: '#0a0a20', hemi: 0.5, sun: '#a8b8ff', sunI: 0.6, az: 0, el: 70, fog: '#0c0f22', fogNear: 30, fogFar: 80, shadowSize: 6 },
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
  return { id, x, y: y + dy, z, scale: 1, roll: (extra.roll ?? 0) + roll, blob: true, blobY: y, ...spec, ...extra, key: spec.key };
};
const EX = (kind, t, o, f, x = 0.4, z = -1.0, s = 1.15) => ({ id: 'ex', x, y: 0, z, scale: s, blob: true, blobW: 2.2, blobY: 0, ...exFig(kind, t, { blink: blinkAt(f, 3), ...o }) });
const T = (id, s, x, y, z, sc, o = {}, extra = {}) => ({ id, x, y, z, scale: sc, blob: false, fog: false, order: 5, ...txt(s, o), ...extra });
const pop = (f, a, d = 10) => back(prog(f, a, a + d));

const SHOTS = [
  { a: 0, b: 112, set: 'dark', light: 'dark' },      // 0 hook: a silhouette
  { a: 113, b: 208, set: 'dark', light: 'dark' },    // 1 bet you know him? doubt it?
  { a: 209, b: 246, set: 'sala', light: 'room' },    // 2 let's go: lights on
  { a: 247, b: 417, set: 'sala', light: 'room' },    // 3 no gym, no whey, no machine: just the floor
  { a: 418, b: 512, set: 'sala', light: 'room' },    // 4 100 push-ups
  { a: 513, b: 624, set: 'sala', light: 'room' },    // 5 100 sit-ups
  { a: 625, b: 704, set: 'sala', light: 'room' },    // 6 100 squats
  { a: 705, b: 871, set: 'rua', light: 'street' },   // 7 dessert: 10 km run, every day
  { a: 872, b: 937, set: 'sala', light: 'room' },    // 8 easy? it gets worse
  { a: 938, b: 985, set: 'sala', light: 'summer' },  // 9 no AC in summer
  { a: 986, b: 1034, set: 'sala', light: 'winter' }, // 10 no heater in winter
  { a: 1035, b: 1117, set: 'sala', light: 'room' },  // 11 head as hard as the punch
  { a: 1118, b: 1307, set: 'sala', light: 'room' },  // 12 hurt? trained anyway
  { a: 1308, b: 1428, set: 'sala', light: 'room' },  // 13 three years: 100 000 push-ups
  { a: 1429, b: 1562, set: 'rua', light: 'street' }, // 14 nobody believed him
  { a: 1563, b: 1774, set: 'sala', light: 'room' },  // 15 the price: his hair
  { a: 1775, b: 1941, set: 'rua', light: 'street' }, // 16 one punch
  { a: 1942, b: 2038, set: 'rua', light: 'street' }, // 17 every fight is boring
  { a: 2039, b: 2126, set: 'sala', light: 'room' },  // 18 hero as a hobby
  { a: 2127, b: N - 1, set: 'dark', light: 'dark' }, // 19 figured it out? comment
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const FLASHES = [209, 1401, 1895, 2127];
const KICKS = [[185, 0.02], [250, 0.015], [288, 0.015], [320, 0.015], [1105, 0.03], [1401, 0.035], [1895, 0.06], [1912, 0.03]];
const SIL = '#161a36';

export const state = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: {}, actors: [], grade: { sat: 1.12, vig: 0.3, tint: '#000000', tintAmt: 0, flash: 0, fade: 0 }, cam: null, center: [0, 0, 0] };
  const w = st.world, A = st.actors, g = st.grade;
  let keys;
  switch (si) {
    case 0: { // hook: a hero silhouette in the dark, cape moving
      A.push(P('h', 'heroSuit', 0, 0, 0, { expr: 'stern' }, f, { color: SIL }));
      keys = [[0, [0, 1.3, 7.0], [0, 1.5, 0], 40, 0], [112, [0, 1.4, 4.6], [0, 1.6, 0], 38, 0.02]];
      g.vig = 0.55;
      break;
    }
    case 1: { // bet you know this character. Doubt it?
      A.push(P('h', 'heroSuit', 0, 0, 0, { expr: 'stern' }, f, { color: SIL }));
      if (f >= 185) A.push({ id: 'q', x: 0, y: 2.55 + 0.04 * Math.sin(f * 0.2), z: 0.1, scale: 0.7 * pop(f, 185), blob: false, fog: false, order: 5, ...fxQ() });
      keys = [[113, [0, 1.4, 4.6], [0, 1.6, 0], 38, 0.02], [185, [0.3, 1.6, 4.8], [0, 1.9, 0], 42, -0.02], [208, [0.3, 1.7, 4.6], [0, 2.0, 0], 42, 0.03]];
      g.vig = 0.55;
      break;
    }
    case 2: { // so let's go: the room lights up, he stretches
      A.push(P('h', 'heroHair', 0.4, 0, 0.4, { expr: 'grin', wave: 0.5 + 0.5 * Math.sin(f * 0.25) }, f));
      keys = [[209, [0.6, 1.6, 3.7], [0.3, 1.3, -0.5], 50, 0], [246, [0.5, 1.5, 3.4], [0.3, 1.25, -0.5], 48, 0]];
      break;
    }
    case 3: { // no gym, no whey, no machine: just him and the floor
      const xs = [[250, 'x1', -2.0, 0.55, 0.95], [288, 'x2', -1.45, 0.55, 0.9], [320, 'x3', 2.15, 0.62, 0.45]];
      for (const [f0, id, x, y, z] of xs) if (f >= f0) A.push({ id, x, y, z: z + 0.25, scale: 0.32 * pop(f, f0, 8), blob: false, fog: false, order: 5, ...fxX() });
      const look = f >= 362;
      A.push(P('h', 'heroHair', 0.4, 0, 0.4, { expr: look ? 'smile' : 'neutral', look: look ? 0 : f < 300 ? -1 : 1 }, f));
      keys = [[247, [-1.0, 1.4, 3.2], [-1.75, 0.65, 0.8], 46, 0], [300, [-0.9, 1.4, 3.3], [-1.6, 0.7, 0.8], 46, 0], [330, [1.2, 1.5, 3.4], [2.0, 0.9, 0.2], 46, 0, eo], [362, [1.0, 1.5, 3.6], [1.6, 0.9, 0.2], 46, 0], [417, [0.5, 1.5, 3.6], [0.4, 1.2, 0.4], 50, -0.02]];
      break;
    }
    case 4: { // 100 push-ups, arms shaking like jelly
      const t = (f - 418) / 26, n = Math.min(100, Math.floor(ei(prog(f, 418, 505)) * 100));
      A.push(EX('push', t % 1, { expr: f < 459 ? 'stern' : 'pained', shake: f >= 459 ? 1 : 0 }, f));
      A.push(T('cnt', `${n}`, 0.4, 2.45, -1.0, 0.5, { col: '#ffd43b' }));
      A.push(T('lab', 'FLEXÕES', 0.4, 2.1, -1.0, 0.38, { size: 150 }));
      if (f >= 459) A.push({ id: 'sw', x: 1.0, y: 1.0 + 0.03 * Math.sin(f * 0.4), z: -0.7, scale: 0.18, blob: false, ...fxSweat() });
      keys = [[418, [0.4, 1.3, 3.7], [0.4, 1.15, -1.0], 50, 0], [512, [0.3, 1.2, 3.5], [0.4, 1.1, -1.0], 48, 0.02]];
      break;
    }
    case 5: { // 100 sit-ups, the kind that make you rethink your choices
      const t = (f - 513) / 24, n = Math.min(100, Math.floor(ei(prog(f, 513, 615)) * 100));
      A.push(EX('sit', t % 1, { expr: f < 550 ? 'stern' : f < 590 ? 'pained' : 'dazed' }, f));
      A.push(T('cnt', `${n}`, 0.4, 2.45, -1.0, 0.5, { col: '#ffd43b' }));
      A.push(T('lab', 'ABDOMINAIS', 0.4, 2.1, -1.0, 0.38, { size: 150 }));
      if (f > 590) A.push({ id: 'st', x: -0.1, y: 1.05, z: -0.7, scale: 0.4, blob: false, ...fxStarsCard(f / 20) });
      keys = [[513, [0.8, 1.3, 3.7], [0.4, 1.15, -1.0], 50, -0.02], [624, [0.6, 1.2, 3.5], [0.4, 1.1, -1.0], 48, 0]];
      break;
    }
    case 6: { // 100 squats, legs on fire
      const t = (f - 625) / 22, n = Math.min(100, Math.floor(ei(prog(f, 625, 700)) * 100));
      A.push(EX('squat', t % 1, { expr: f < 661 ? 'stern' : 'pained', fire: f >= 661 }, f));
      A.push(T('cnt', `${n}`, 0.4, 2.45, -1.0, 0.5, { col: '#ffd43b' }));
      A.push(T('lab', 'AGACHAMENTOS', 0.4, 2.1, -1.0, 0.38, { size: 150 }));
      keys = [[625, [0.0, 1.3, 3.7], [0.4, 1.2, -1.0], 50, 0.02], [704, [0.2, 1.2, 3.5], [0.4, 1.15, -1.0], 48, 0]];
      break;
    }
    case 7: { // dessert: 10 km run, every single day, no excuses
      const z = lerp(10, -70, prog(f, 705, 871));
      A.push({ id: 'run', x: 2.0, y: 0.08, z, scale: 1.15, blob: true, blobW: 1.4, blobY: 0.08, ...exFig('run', ((f - 705) / 20) % 1, { expr: f < 830 ? 'stern' : 'grin', blink: blinkAt(f, 4) }) });
      const km = Math.min(10, Math.floor(ei(prog(f, 739, 785)) * 100) / 10);
      if (f >= 735) A.push(T('km', `${km.toFixed(1).replace('.', ',')} KM`, 2.0, 3.0, z, 0.55, { col: '#ffd43b' }));
      if (f >= 790) A.push({ id: 'cal', x: 2.0, y: 2.3, z: z + 0.2, scale: 0.4 * pop(f, 790), blob: false, fog: false, order: 5, ...fxCalendar(1 + Math.min(30, Math.floor((f - 790) / 2))) });
      keys = [[705, [5.5, 1.6, z + 6], [2.0, 1.3, z], 46, 0], [871, [5.5, 1.6, z + 6], [2.0, 1.4, z], 46, 0]];
      st.cam0 = true;
      keys = [[f, [5.0 + 0.3 * Math.sin(f * 0.02), 1.7, z + 6.2], [2.0, 1.6, z - 0.5], 46, 0.01 * Math.sin(f * 0.05)]];
      break;
    }
    case 8: { // easy, right? Wait, it gets worse
      A.push(P('h', 'heroHair', 0.4, 0, 0.4, { expr: f < 900 ? 'grin' : 'nervous', look: f < 900 ? 0 : 1 }, f));
      keys = [[872, [0.6, 1.6, 3.6], [0.4, 1.5, 0], 44, 0], [900, [0.5, 1.75, 2.7], [0.4, 1.7, 0], 38, 0.03, eo], [937, [0.5, 1.75, 2.6], [0.4, 1.7, 0], 38, -0.02]];
      break;
    }
    case 9: { // cut the AC in summer
      w.season = 'summer';
      A.push(P('h', 'heroHair', 0.2, 0, 0.0, { expr: 'pained', look: 1 }, f));
      if (f >= 952) A.push({ id: 'x', x: 1.6, y: 2.85, z: -2.5, scale: 0.45 * pop(f, 952, 8), blob: false, fog: false, order: 5, ...fxX() });
      for (let i = 0; i < 2; i++) A.push({ id: 'sw' + i, x: 0.6 + i * 0.1, y: 1.85 - ((f * 0.02 + i * 0.4) % 0.6), z: 0.15, scale: 0.18, blob: false, ...fxSweat() });
      keys = [[938, [-0.6, 1.5, 3.2], [0.8, 1.8, -1.5], 50, 0], [985, [-0.5, 1.5, 3.0], [0.8, 1.9, -1.5], 50, 0.02]];
      g.tint = '#ff8a3a'; g.tintAmt = 0.12;
      break;
    }
    case 10: { // and the heater in winter
      w.season = 'winter';
      A.push(P('h', 'heroHair', 0.0, 0, 0.0, { expr: 'nervous', look: -1 }, f, { x: 0.0 + 0.012 * Math.sin(f * 2.3) }));
      if (f >= 1000) A.push({ id: 'x', x: -3.0, y: 0.45, z: -1.3, scale: 0.5 * pop(f, 1000, 8), blob: false, fog: false, order: 5, ...fxX() });
      keys = [[986, [1.4, 1.4, 3.0], [-1.2, 1.1, -1.0], 50, 0], [1034, [1.3, 1.4, 2.8], [-1.2, 1.1, -1.0], 50, -0.02]];
      g.tint = '#6a9aff'; g.tintAmt = 0.12;
      break;
    }
    case 11: { // so his head gets as hard as his punch
      A.push(P('h', 'heroHair', 0.4, 0, 0.4, { expr: 'stern' }, f));
      if (f >= 1098) A.push({ id: 'bst', x: 0.4, y: 1.95, z: 0.2, scale: 1.0, blob: false, ...fxBurstCard(prog(f, 1098, 1112)) });
      keys = [[1035, [0.5, 1.8, 3.0], [0.4, 1.75, 0], 40, 0], [1117, [0.45, 1.85, 2.4], [0.4, 1.85, 0], 36, 0.02]];
      break;
    }
    case 12: { // hurt? trained. Body making weird noises? trained anyway
      const t = (f - 1118) / 30;
      A.push(EX('push', t % 1, { expr: f < 1258 ? 'pained' : 'stern', band: true, shake: f > 1166 && f < 1250 ? 0.6 : 0 }, f));
      if (f >= 1166 && f < 1250) { const k = (f - 1166) % 28; A.push({ id: 'crk', x: 0.0 + 0.8 * Math.floor((f - 1166) / 28 % 2), y: 1.0, z: -0.6, scale: 0.5, blob: false, ...fxCreakCard(k / 28) }); }
      if (f >= 1145 && f < 1175) A.push(T('tr', 'TREINOU', 0.4, 2.3, -1.0, 0.5 * pop(f, 1145), { col: '#ffd43b' }));
      if (f >= 1258) A.push(T('tr2', 'TREINOU', 0.4, 2.3, -1.0, 0.5 * pop(f, 1258), { col: '#ffd43b' }));
      keys = [[1118, [-0.3, 1.3, 3.7], [0.4, 1.1, -1.0], 50, 0], [1307, [-0.1, 1.2, 3.5], [0.4, 1.1, -1.0], 48, 0.02]];
      break;
    }
    case 13: { // three years: 100 000 push-ups
      const t = prog(f, 1308, 1395), dn = (Math.cos(prog(f, 1300, 1428) * Math.PI * 3) + 1) / 2;
      { const mixc = (x, y) => { const A = parseInt(x.slice(1), 16), B = parseInt(y.slice(1), 16); const ch = (sh) => Math.round(((A >> sh) & 255) * dn + ((B >> sh) & 255) * (1 - dn)); return '#' + ((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1); };
        w.skyCols = [mixc('#7ab8ff', '#0e1430'), mixc('#d8ecff', '#3a3a70')]; }
      A.push(EX('push', ((f - 1308) / 8) % 1, { expr: 'stern' }, f));
      const n = Math.floor(ei(prog(f, 1372, 1401)) * 100000);
      if (f >= 1337) A.push(T('cnt', n.toLocaleString('pt-BR'), 0.4, 2.45, -1.0, 0.55 * (f >= 1401 ? 1 + 0.25 * (1 - prog(f, 1401, 1411)) : 1), { col: '#ffd43b', w: 1200, size: 210 }));
      if (f < 1337) A.push(T('anos', '3 ANOS', 0.4, 2.45, -1.0, 0.55 * pop(f, 1308), { col: '#ffffff' }));
      A.push({ id: 'cal', x: -1.6, y: 1.9, z: -2.7, scale: 0.35, blob: false, ...fxCalendar(1 + Math.floor(t * 12) % 31) });
      keys = [[1308, [0.6, 1.5, 3.7], [0.35, 1.4, -1.0], 52, 0], [1428, [0.5, 1.4, 3.6], [0.4, 1.35, -1.0], 52, 0]];
      break;
    }
    case 14: { // when he told the secret, nobody believed him: everyone thought it was a joke
      const laugh = f >= 1505;
      A.push(P('h', 'heroHair', -0.5, 0.08, -1.6, { expr: f < 1490 ? 'smile' : 'neutral', look: 1, wave: f < 1495 ? 0.4 + 0.3 * Math.sin(f * 0.3) : undefined }, f));
      A.push(P('a', 'manA', 0.6, 0.08, -2.8, { expr: laugh ? 'laugh' : 'neutral', look: -1 }, f, laugh ? { roll: 0.06 * Math.sin(f * 0.6) } : {}));
      A.push(P('b', 'manB', 1.5, 0.08, -2.0, { expr: laugh ? 'laugh' : 'shock', look: -1 }, f, laugh ? { roll: 0.06 * Math.sin(f * 0.6 + 1) } : {}));
      A.push(P('c', 'womC', 2.3, 0.08, -3.6, { expr: laugh ? 'laugh' : 'neutral', look: -1 }, f, laugh ? { roll: 0.05 * Math.sin(f * 0.6 + 2) } : {}));
      if (laugh) A.push(T('ha', 'HAHAHA', 1.3, 3.0, -2.4, 0.55 * pop(f, 1505), { col: '#ffd43b' }));
      keys = [[1429, [0.6, 1.7, 5.4], [0.7, 1.4, -2.4], 52, 0], [1562, [0.7, 1.7, 4.8], [0.7, 1.5, -2.4], 52, 0.01]];
      break;
    }
    case 15: { // everything has a price... his hair (played for laughs)
      const bald = f >= 1700;
      const fallT = prog(f, 1658, 1700), tx = 0.4 + 0.35 * Math.sin(fallT * Math.PI * 3), ty = lerp(1.8, 0.3, fallT);
      const expr = f < 1616 ? 'neutral' : f < 1658 ? 'nervous' : f < 1700 ? 'shock' : f < 1725 ? 'whistle' : 'grin';
      const look = f >= 1658 && f < 1700 ? Math.max(-1, Math.min(1, (tx - 0.4) * 3)) : 0;
      A.push(P('h', bald ? 'heroBald' : 'heroHair', 0.4, 0, 0.4, { expr, look }, f, f >= 1725 ? { y: 0.03 * Math.abs(Math.sin(f * 0.3)) } : {}));
      if (f >= 1640 && f < 1658) A.push({ id: 'tuft', x: 0.4, y: 1.8 + 0.02 * Math.sin(f * 1.5), z: 0.55, scale: 0.26, blob: false, ...fxTuft() });
      if (f >= 1658 && f < 1715) A.push({ id: 'tuft', x: tx, y: ty, z: 0.8, scale: 0.26, roll: 0.5 * Math.sin(fallT * Math.PI * 3), blob: false, ...fxTuft() });
      if (f >= 1698 && f < 1712) A.push({ id: 'pf', x: 0.4, y: 1.8, z: 0.6, scale: 0.5, blob: false, ...fxPuffCard(prog(f, 1698, 1712)) });
      for (const s0 of [1725, 1738]) if (f >= s0 && f < s0 + 16) A.push({ id: 'sh' + s0, x: 0.42 + (s0 - 1725) * 0.012, y: 1.78, z: 0.65, scale: 0.3, blob: false, fog: false, order: 6, ...fxShine(prog(f, s0, s0 + 16)) });
      if (f >= 1727) A.push(T('ting', 'TING!', 0.55, 2.08, 0.5, 0.2 * pop(f, 1727, 8), { col: '#ffffff', w: 700, size: 190 }));
      if (f >= 1616 && f < 1658) A.push({ id: 'sw', x: 0.85, y: 2.0, z: 0.6, scale: 0.18, blob: false, ...fxSweat() });
      keys = [[1563, [0.5, 1.7, 3.4], [0.4, 1.7, 0], 42, 0], [1650, [0.45, 1.85, 2.6], [0.4, 1.8, 0], 38, 0], [1700, [0.45, 1.6, 3.0], [0.4, 1.5, 0], 44, 0], [1725, [0.45, 1.9, 2.4], [0.4, 1.95, 0], 36, 0, eo], [1774, [0.45, 1.9, 2.5], [0.4, 1.95, 0], 36, 0]];
      break;
    }
    case 16: { // he got so strong he beats any enemy with one punch. One!
      const hitF = 1895, fly = prog(f, hitF, hitF + 40);
      const mz = lerp(-30, -9, eo(prog(f, 1775, 1880)));
      A.push({ id: 'mon', x: 0.6 + fly * 6, y: 0.05 + 30 * ei(fly) * 0.6, z: mz - fly * 30, scale: 3.4, roll: fly * 3, blob: f < hitF, blobW: 6, ...monster({ arms: f < hitF ? 0.5 + 0.5 * Math.sin(f * 0.2) : 1, ko: f >= hitF, look: -0.5 }) });
      const pose = f >= hitF - 6 ? { prop: [0, 0], expr: 'neutral' } : { expr: 'neutral', look: 0.3 };
      A.push(P('h', 'heroSuit', 0, 0.08, 0, pose, f));
      if (f >= hitF && f < hitF + 16) A.push({ id: 'bst', x: 0.4, y: 2.4, z: -1.5, scale: 3.5, blob: false, fog: false, ...fxBurstCard(prog(f, hitF, hitF + 16), '#ffe066') });
      if (f >= 1912) A.push(T('um', '1', 0, 3.6, -0.5, 1.1 * pop(f, 1912), { col: '#ffd43b', w: 400, h: 500, size: 440 }));
      keys = [[1775, [1.4, 1.0, 5.6], [0.3, 3.2, -10], 52, 0], [1880, [1.2, 0.9, 4.8], [0.3, 3.0, -8], 52, 0.02], [1895, [1.0, 1.1, 4.4], [0.3, 2.4, -4], 52, -0.03, eo], [1941, [0.6, 1.5, 4.6], [0.2, 2.6, -2], 52, 0]];
      break;
    }
    case 17: { // and the problem? Now every fight is boring
      A.push(P('h', 'heroSuit', 0, 0.08, 0, { expr: f < 1981 ? 'neutral' : 'dazed', blink: f > 1981 ? 0.55 : blinkAt(f, 9) ? 1 : 0 }, f));
      if (f >= 1990) A.push({ id: 'z', x: 0.15, y: 2.7 + 0.05 * Math.sin(f * 0.1), z: 0.2, scale: 0.38 * pop(f, 1990), blob: false, fog: false, order: 5, ...fxZzz() });
      keys = [[1942, [0.4, 1.8, 3.4], [0, 1.8, 0], 42, 0], [2038, [0.35, 1.85, 2.8], [0, 1.85, 0], 40, 0.02]];
      break;
    }
    case 18: { // the funniest part: he is a hero just as a hobby
      A.push(P('h', 'heroSuit', 0.6, 0.0, -0.6, { mode: 'sit', expr: f < 2069 ? 'smile' : 'grin' }, f));
      if (f >= 2069) A.push(T('hb', 'HERÓI POR HOBBY', 0.6, 2.2, -0.9, 0.45 * pop(f, 2069), { col: '#ffd43b', w: 1500, size: 170 }));
      keys = [[2039, [0.9, 1.5, 3.7], [0.6, 1.2, -0.6], 50, 0], [2126, [0.8, 1.45, 3.4], [0.6, 1.25, -0.6], 48, 0.01]];
      break;
    }
    case 19: { // figured it out? Drop the name in the comments
      A.push(P('h', 'heroSuit', 0, 0, 0, { expr: 'stern' }, f, { color: SIL }));
      A.push({ id: 'q', x: 0, y: 2.35 + 0.04 * Math.sin(f * 0.2), z: 0.1, scale: 0.6 * pop(f, 2135), blob: false, fog: false, order: 5, ...fxQ() });
      if (f >= 2209) A.push(T('cm', 'COMENTA AÍ', 0, 3.4, 0.1, 0.55 * pop(f, 2209), { col: '#ffffff', w: 1100, size: 190 }));
      keys = [[2127, [0, 1.6, 6.0], [0, 1.8, 0], 42, 0], [2305, [0, 1.7, 5.4], [0, 1.9, 0], 42, 0]];
      g.vig = 0.55; g.fade = prog(f, 2270, 2305);
      break;
    }
  }
  const k = camKeys(keys, f);
  let pos = k[1], look = k[2];
  let kick = 0; for (const [kf, amp] of KICKS) if (f >= kf && f < kf + 8) kick += amp * Math.sin((f - kf) * 2.2) * (1 - (f - kf) / 8);
  pos = [pos[0] + kick * 2 + 0.012 * Math.sin(f * 0.05), pos[1] + kick + 0.01 * Math.sin(f * 0.043 + 1), pos[2]];
  st.cam = { pos, look, fov: k[3], roll: k[4] + kick * 0.5 };
  for (const fl of FLASHES) if (f >= fl && f < fl + 6) g.flash = Math.max(g.flash, 1 - (f - fl) / 6);
  st.center = [look[0], 0, look[2]];
  return st;
};
