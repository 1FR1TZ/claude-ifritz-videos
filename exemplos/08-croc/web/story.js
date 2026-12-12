// Shot plan for "O autor sem rosto" (Demon Slayer's anonymous author) — 30 fps, 2255 frames incl. 2 s tail.
import { person, O, bodyFront, txt, stamp, plate, camCard, flash, mic, tumble, volCard, magazine, croc, crocBite, fxQ, fxBurstCard, fxPuffCard, fxStarsCard, sparkle, ticket, whisper, katana, katanaCard, wisteriaCard, crowCard, maskCard, coverCard, stripCard, bubble, clockTxt, duvetCard, pillowCard, thoughtCard } from './cast.js';
import { Pen } from './toonbase.js';

export const N = 2255;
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
  stage: { sky: '#8aa0ff', ground: '#1a1a40', hemi: 1.0, sun: '#ffffff', sunI: 1.6, az: 30, el: 55, fog: '#121634', fogNear: 30, fogFar: 80, shadowSize: 8 },
  studio: { sky: '#c8c8e8', ground: '#4a3a30', hemi: 0.75, sun: '#fff0d0', sunI: 1.0, az: 30, el: 60, fog: '#2a2f45', fogNear: 20, fogFar: 60, shadowSize: 6 },
  office: { sky: '#f0f4ff', ground: '#8a8a90', hemi: 1.15, sun: '#ffffff', sunI: 1.4, az: 20, el: 60, fog: '#e8e2d4', fogNear: 20, fogFar: 60, shadowSize: 8 },
  night: { sky: '#8a7ac8', ground: '#2a2030', hemi: 0.95, sun: '#ffd8b0', sunI: 1.2, az: 210, el: 40, fog: '#2a2448', fogNear: 25, fogFar: 120, shadowSize: 10 },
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
const CROC = (f, x, y, z, s, o = {}) => C('croc', croc(o), x, y + 0.01 * Math.sin(f * 0.15), z, s, { blob: true, roll: 0.02 * Math.sin(f * 0.09), order: 3 });

const SHOTS = [
  { a: 0, b: 88, set: 'grafico', light: 'stage' },     // 0 220 million copies sold...
  { a: 89, b: 166, set: 'estudio', light: 'studio' },  // 1 ...and nobody knows the author's face
  { a: 167, b: 219, set: 'grafico', light: 'stage' },  // 2 the manga is Demon Slayer
  { a: 220, b: 344, set: 'rua', light: 'night' },      // 3 one of the best sellers, record-breaking films
  { a: 345, b: 509, set: 'estudio', light: 'studio' }, // 4 the author? no photo, no video interview, nothing
  { a: 510, b: 639, set: 'estudio', light: 'studio' }, // 5 the name on the cover is a pen name
  { a: 640, b: 833, set: 'estudio', light: 'studio' }, // 6 the self-portrait: a crocodile. With glasses.
  { a: 834, b: 1012, set: 'quarto', light: 'night' },// 7 why? a manga that bites the reader and won't let go
  { a: 1013, b: 1204, set: 'estudio', light: 'studio' }, // 8 volume 16: the croc biting someone
  { a: 1205, b: 1558, set: 'estudio', light: 'office' }, // 9 the name sounds male... a Jump employee said it's a woman
  { a: 1559, b: 1662, set: 'estudio', light: 'office' }, // 10 never officially confirmed
  { a: 1663, b: 1921, set: 'rua', light: 'night' },    // 11 born 1989, Fukuoka, on the Time influential list
  { a: 1922, b: 2082, set: 'estudio', light: 'studio' }, // 12 one of the most influential people... nobody knows the face
  { a: 2083, b: N - 1, set: 'estudio', light: 'studio' }, // 13 will we ever find out? comment
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const HUD_K = 0.21, HUD_Y = 0.66, HUD_GAP = 0.2;
const FLASHES = [89, 220, 1205, 1663];
const KICKS = [[78, 0.03], [381, 0.02], [415, 0.02], [605, 0.03], [733, 0.03], [1069, 0.04], [1580, 0.03]];

export const state = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: {}, actors: [], grade: { sat: 1.12, vig: 0.3, tint: '#000000', tintAmt: 0, flash: 0, fade: 0 }, cam: null, center: [0, 0, 0] };
  const w = st.world, A = st.actors, g = st.grade;
  let keys, after = null;
  const HUD = []; const H = (s, slot, t0, col = '#ffd43b') => HUD.push({ s, slot, t0, col });
  const OX = 40, SLY = 0.08, KY = 1.55;
  switch (si) {
    case 0: { // the chart shoots up to 220 million
      const t = ei(prog(f, 0, 72)); w.grow = t; w.confetti = f > 60 ? 1 : 0;
      const n = Math.round(t * 220);
      A.push(T('n', `${n} MILHÕES`, 0, 4.1, -0.6, 1.05 * pop(f, 2), { col: '#e2353c', w: 1500, size: 230 }));
      A.push(T('cp', 'DE CÓPIAS', 0, 3.35, -0.6, 0.6 * pop(f, 10), { col: '#ffffff', w: 1100, size: 190 }));
      keys = [[0, [0, 1.4, 5.0], [0, 2.7, -1], 56, 0], [88, [0.3, 1.8, 6.6], [0, 3.0, -1], 58, 0.02]];
      break;
    }
    case 1: { // ...and nobody knows whose face it is
      w.spot = 22;
      if (f >= 108) A.push(C('q', fxQ(), 0, 1.0, 0.1, 0.35 * pop(f, 108), { fog: false }));
      keys = [[89, [0, 1.8, 4.0], [0, 0.9, -0.2], 44, 0], [166, [0, 1.6, 3.2], [0, 0.95, -0.2], 42, 0.02]];
      g.vig = 0.55;
      break;
    }
    case 2: { // the manga is Demon Slayer
      w.grow = 1; w.confetti = 1;
      A.push(...[[0, 0.62, 168, 0.0], [1, -0.62, 172, 0.05]].map(([k, r, t0, z]) => { const sc = 0.9 * pop(f, t0), L = 900 * 0.00225 * sc; return C('k' + k, katanaCard(k), (L / 2) * Math.sin(r), KY - (L / 2) * Math.cos(r), z, sc, { roll: r }); }));
      A.push(C('ws', wisteriaCard(), -1.25, 3.0, 0.3, 0.55 * pop(f, 176)), C('ws2', wisteriaCard(), 1.25, 3.0, 0.3, 0.55 * pop(f, 178)));
      A.push(C('cw', crowCard(f / 12), lerp(-2.5, 0.5, eo(prog(f, 170, 205))), 3.6 + 0.05 * Math.sin(f * 0.3), 0.5, 0.7, { fog: false }));
      A.push(C('mk', maskCard(), 0, 0.35, 0.8, 0.5 * pop(f, 182)));
      H('DEMON SLAYER', 0, 170);
      keys = [[167, [0, 1.8, 6.5], [0, 1.8, 0], 52, 0], [219, [0, 1.7, 6.0], [0, 1.8, 0], 52, 0]];
      break;
    }
    case 3: { // record-breaking films: fans in hunter cosplay cheer at the cinema
      const fans = [['a', 'fanA', -1.6, -3.2], ['b', 'fanB', -0.5, -2.6], ['c', 'fanC', 0.6, -3.0], ['d', 'fanD', 1.7, -2.5]];
      fans.forEach(([id, k, x, z], i) => { const a = P(id, k, x, 0, z, { expr: f > 277 ? 'laugh' : 'grin', wave: 0.6 + 0.35 * Math.sin(f * 0.3 + i) }, f); A.push(a); });
      if (f >= 277) for (let i = 0; i < 8; i++) { const t = ((f - 277) * 0.012 + i * 0.13) % 1; A.push(C('tk' + i, ticket(i), -2 + (i * 0.57) % 4, 4.2 - t * 4, -2.2 + (i % 3) * 0.3, 0.3, { roll: t * 6 + i, fog: false })); }
      keys = [[220, [0, 2.2, 5.0], [0, 2.4, -6], 52, 0], [344, [0.3, 1.8, 3.6], [0, 2.0, -4], 52, 0.01]];
      break;
    }
    case 4: { // no photo, no video interview, nothing
      w.spot = 22;
      const ph = [['p1', 'photoA', -0.95, 1.3], ['p2', 'photoB', 0.95, 1.1]];
      const phs = ph.map(([id, k, x, z]) => P(id, k, x, 0, z, { expr: f < 381 ? 'grin' : 'shock', prop: [0, 0.35], look: x < 0 ? 1 : -1 }, f));
      if (f < 460) A.push(...phs);
      after = (cam) => { if (f < 460) phs.forEach((a, i) => { const h = hand(a, cam); A.push(C('cam' + i, camCard(), h[0], h[1] - 0.12, h[2] + 0.05, 0.4)); for (const t0 of [350 + i * 9, 365 + i * 7]) if (f >= t0 && f < t0 + 8) A.push(C('fl' + i + t0, flash(prog(f, t0, t0 + 8)), h[0], h[1] - 0.25, h[2] + 0.1, 0.8, { fog: false })); }); };
      if (f >= 381) A.push(C('s1', stamp('NENHUMA FOTO'), 0, 1.85, 0.4, 0.42 * pop(f, 381, 6), { fog: false, order: 6 }));
      if (f >= 415 && f < 471) A.push(C('mic', mic(), 0.5, 0, 0.3, 0.6));
      if (f >= 415) A.push(C('s2', stamp('SEM ENTREVISTA'), 0, 1.4, 0.5, 0.4 * pop(f, 415, 6), { fog: false, order: 6 }));
      if (f >= 471) { const t = prog(f, 471, 509); A.push(C('tw', tumble(t), lerp(-2.2, 2.2, t), 0, 0.6, 0.6, { blob: true })); H('NADA.', 0, 471); }
      keys = [[345, [0, 1.8, 5.6], [0, 1.2, 0], 54, 0], [471, [0, 1.7, 4.8], [0, 1.1, 0], 52, 0], [509, [0, 1.6, 4.5], [0, 1.1, 0], 50, 0.01]];
      g.vig = 0.5;
      break;
    }
    case 5: { // the name on the cover is a pen name
      w.spot = 22;
      A.push(C('vol', coverCard(), 0, 0.95, 0.25, 0.5 * pop(f, 512)));
      A.push(C('pl', plate('KOYOHARU GOTOUGE'), 0, 2.3, -0.3, 0.35 * pop(f, 560), { fog: false }));
      if (f >= 605) A.push(C('s', stamp('PSEUDÔNIMO'), 0, 2.2, -0.1, 0.38 * pop(f, 605, 6), { fog: false, order: 6 }));
      keys = [[510, [0, 1.8, 2.8], [0, 1.75, -0.3], 46, 0], [639, [0, 1.85, 2.5], [0, 1.8, -0.3], 44, 0.01]];
      break;
    }
    case 6: { // when the author draws himself: a crocodile. With glasses.
      w.spot = 22;
      if (f >= 733) A.push(CROC(f, 0, 0.0, 0.45, 0.62 * eo(prog(f, 733, 745)), { wave: f > 760 ? 0.5 + 0.5 * Math.sin(f * 0.3) : 0 }));
      if (f >= 730 && f < 750) A.push(C('pf', fxPuffCard(prog(f, 730, 750)), 0, 0.5, 0.6, 1.8));
      if (f >= 791) { for (const [dx, t0] of [[-0.12, 791], [0.08, 797]]) if (f < t0 + 16) A.push(C('sp' + t0, sparkle(prog(f, t0, t0 + 16)), dx, 1.12, 0.75, 0.2, { fog: false, order: 6 })); H('DE ÓCULOS', 0, 791); }
      if (f < 733) A.push(T('q', '?', 0, 1.25, 0, 0.3 * pop(f, 660), { col: '#ffd43b', w: 300, h: 450, size: 380 }));
      keys = [[640, [0, 1.6, 3.6], [0, 1.0, -0.3], 46, 0], [733, [0, 1.5, 3.0], [0, 1.0, -0.2], 44, 0], [791, [0.05, 1.3, 2.0], [0, 1.05, -0.1], 40, 0.02, eo], [833, [0.05, 1.3, 1.9], [0, 1.05, -0.1], 40, -0.01]];
      break;
    }
    case 7: { // a manga that "bites the reader and never lets go": asleep at 3 am... wakes up thinking about the manga
      const W0 = 942, up = eo(prog(f, W0, W0 + 8)), awake = f >= W0;
      w.hour = 27;
      const r = P('rd', 'reader', -0.4, lerp(SLY, 0.52, up), -1.95, { mode: 'sit', expr: !awake ? 'neutral' : f < 968 ? 'shock' : 'grin', blink: awake ? 0 : 1, look: 0.2 }, f, { blob: false, roll: (1 - up) * 0.3, order: 2 });
      A.push(C('pw', pillowCard(), -0.55, lerp(0.72, 0.4, up), -2.25, 0.85, { order: 1 }));
      A.push(r);
      A.push(C('dv', duvetCard(), -0.4, 0.3, lerp(-1.7, -1.6, up), 1.0, { order: 3 }));
      if (!awake) for (let i = 0; i < 3; i++) { const t = ((f - 834) / 40 + i / 3) % 1; A.push(T('z' + i, 'Z', -0.1 + t * 0.5, 1.3 + t * 0.7, -1.8, 0.12 + t * 0.12, { col: '#ffffff', w: 300, h: 400, size: 300 })); }
      if (awake && f < 975) A.push(T('ex', '!', -0.05, 1.75, -1.6, 0.3 * pop(f, W0), { col: '#ffd43b', w: 300, h: 450, size: 380 }));
      if (awake) H('03:00', 0, W0, '#e2453c');
      if (f >= 952) { const s2 = pop(f, 952, 12); A.push(C('th', thoughtCard(), 0.5, 0.98, -1.3, 0.55 * s2, { fog: false, order: 5 })); A.push(C('thc', coverCard(), 0.57, 1.3, -1.25, 0.5 * s2, { fog: false, order: 6, roll: -0.08 })); }
      if (f >= 975) H('NÃO SOLTA MAIS', 1, 975);
      keys = [[834, [0.15, 1.7, 3.0], [-0.1, 1.0, -1.6], 48, 0], [W0, [0.15, 1.6, 2.7], [-0.05, 1.15, -1.5], 48, 0.01], [1012, [0.15, 1.6, 2.9], [0.0, 1.35, -1.4], 50, 0.01]];
      break;
    }
    case 8: { // volume 16 has a joke strip: the croc says "once I bite, I don't let go"
      w.spot = 22;
      const n = f < 1069 ? 1 : f < 1117 ? 2 : 3;
      A.push(CROC(f, -0.55, 0, 0.5, 0.45, { wave: 0.3 + 0.2 * Math.sin(f * 0.2) }));
      A.push(C('strip', stripCard(n), 0.35, 0.55, 0.6, 0.56 * pop(f, 1015)));
      H('VOL. 16', 0, 1020);
      if (f >= 1117 && f < 1133) A.push(C('sp', sparkle(prog(f, 1117, 1133)), -0.55, 1.3, 0.7, 0.25, { fog: false }));
      keys = [[1013, [0, 1.7, 4.2], [0, 1.5, 0.5], 50, 0], [1069, [0.05, 1.6, 3.8], [0.05, 1.45, 0.6], 50, 0, eo], [1204, [0.05, 1.6, 3.6], [0.05, 1.45, 0.6], 48, 0.01]];
      break;
    }
    case 9: { // the name sounds male... a magazine employee reportedly said it's a woman
      const a = P('s1', 'staffA', OX - 0.5, 0, 0.6, { expr: f < 1343 ? 'neutral' : 'whistle', look: 1 }, f);
      const b = P('s2', 'staffB', OX + 0.55, 0, 0.7, { expr: f < 1464 ? 'neutral' : 'shock', look: -1 }, f);
      A.push(a, b);
      if (f >= 1290 && f < 1343) H('NOME MASCULINO?', 0, 1290);
      if (f >= 1350) A.push(C('ps', whisper(), OX + 0.05, 1.82, 1.25, 0.3 * pop(f, 1350), { fog: false }));
      if (f >= 1464) H('UMA MULHER?', 0, 1464);
      keys = [[1205, [OX, 2.2, 5.8], [OX, 1.5, -1], 52, 0], [1280, [OX + 0.1, 1.7, 4.5], [OX, 1.55, 0.6], 50, 0, eo], [1343, [OX + 0.1, 1.7, 4.4], [OX, 1.55, 0.6], 50, 0, eo], [1558, [OX + 0.1, 1.7, 4.2], [OX, 1.55, 0.6], 50, 0.01]];
      break;
    }
    case 10: { // never officially confirmed
      A.push(P('s1', 'staffA', OX - 0.5, 0, 0.6, { expr: 'nervous', look: 1 }, f), P('s2', 'staffB', OX + 0.55, 0, 0.7, { expr: 'nervous', look: -1 }, f));
      if (f >= 1580) A.push(C('s', stamp('NÃO CONFIRMADO'), OX, 1.7, 1.1, 0.4 * pop(f, 1580, 6), { fog: false, order: 6 }));
      keys = [[1559, [OX + 0.1, 1.7, 4.2], [OX, 1.55, 0.6], 50, 0], [1662, [OX, 1.7, 4.4], [OX, 1.55, 0.6], 50, 0]];
      break;
    }
    case 11: { // born in 1989, Fukuoka, and on Time's list of the most influential people
      w.noMarquee = true;
      if (f >= 1708) H('1989', 0, 1708);
      if (f >= 1760) H('FUKUOKA', 1, 1760);
      if (f >= 1840) { const t = eo(prog(f, 1840, 1860)); A.push(C('mag', magazine('sil'), 0, lerp(-0.5, 0.35, t), -1.2, 0.55 * t, { roll: (1 - t) * 0.5, fog: false })); }
      keys = [[1663, [0, 2.0, 5.5], [0, 2.4, -6], 50, 0], [1840, [0, 1.8, 3.6], [0, 1.8, -3], 50, 0], [1921, [0, 1.6, 1.8], [0, 1.25, -1.2], 46, 0.01]];
      break;
    }
    case 12: { // one of the most influential people in the world... and nobody knows the face
      w.spot = 22;
      const sw = f >= 2010;
      A.push(C('mag', magazine(sw ? 'croc' : 'sil'), 0, 0.95, -0.3, 0.5, { roll: 0.02 * Math.sin(f * 0.05), fog: false }));
      if (f >= 2005 && f < 2021) A.push(C('pf', fxPuffCard(prog(f, 2005, 2021)), 0, 1.3, -0.1, 1.4));
      if (sw) H('SEM ROSTO', 0, 2012);
      keys = [[1922, [0, 1.8, 3.8], [0, 1.5, -0.3], 46, 0], [2082, [0, 1.7, 3.2], [0, 1.6, -0.3], 44, 0.01]];
      g.vig = 0.5;
      break;
    }
    case 13: { // will we ever find out? comment
      w.spot = 22;
      A.push(CROC(f, 0, 0, 0.45, 0.62, { wave: 0.5 + 0.5 * Math.sin(f * 0.35) }));
      if (f >= 2110 && f < 2182) A.push(C('q', fxQ(), 0.3, 1.35, 0.6, 0.28 * pop(f, 2110), { fog: false }));
      if (f >= 2182) H('COMENTA AÍ', 'c', 2182);
      keys = [[2083, [0, 1.5, 3.4], [0, 1.1, -0.2], 44, 0], [2254, [0, 1.5, 3.0], [0, 1.15, -0.2], 42, 0]];
      g.fade = prog(f, 2222, 2254);
      break;
    }
  }
  const k = camKeys(keys, f);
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
    HUD.forEach(({ s, slot, t0, col }) => {
      const big = slot === 'c', card = txt(s, { col, w: 1700, size: 220 }), sc = HUD_K * d * th * pop(f, t0, big ? 8 : 10) * (big ? 1.75 * (1 + 0.035 * Math.sin((f - t0) * 0.25)) : 1);
      const yc = (big ? 0.12 : HUD_Y - slot * HUD_GAP) * d * th - card.dh * 0.00225 * sc / 2;
      A.push({ id: 'hud' + slot + s, x: pos[0] + fx * d + ux * yc, y: pos[1] + fy * d + uy * yc, z: pos[2] + fz * d + uz * yc, scale: sc, blob: false, fog: false, order: 8, ...card });
    });
  }
  for (const fl of FLASHES) if (f >= fl && f < fl + 5) g.flash = Math.max(g.flash, 0.6 * (1 - (f - fl) / 5));
  st.center = [look[0], 0, look[2]];
  return st;
};
