// Shot plan for "Quem desenha seu anime ganha quase nada" — 30 fps, voice 76.1 s + 2 s tail. All characters are our own.
import { person, O, bodyFront, txt, fxQ, fxPuffCard, fxStarsCard, sparkle, burstBg, sweatDrop, sheet, pauseIcon, tvFrame, coxinha, priceTag, coin, clockCard, phone, bars2, badge, coinPile, pinBoard, moneyBag, growth, stockScreen } from './cast.js';
import { PIPE } from './world.js';
import { Pen } from './toonbase.js';

export const N = 2343;
const ss = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t * (t * (6 * t - 15) + 10));
const eo = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3);
const ei = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t);
const back = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const lv = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
const prog = (f, a, b) => cl((f - a) / (b - a));
const pop = (f, a, d = 14) => back(prog(f, a, a + d));

export const LIGHTS = {
  stage: { sky: '#8aa0ff', ground: '#1a1a40', hemi: 1.0, sun: '#ffffff', sunI: 1.5, az: 30, el: 55, fog: '#120e1c', fogNear: 30, fogFar: 80, shadowSize: 8 },
  studio: { sky: '#f0ecdf', ground: '#5a4a3a', hemi: 1.05, sun: '#fff2d8', sunI: 1.2, az: 25, el: 60, fog: '#6a7690', fogNear: 20, fogFar: 60, shadowSize: 9 },
  studioNight: { sky: '#6a70a8', ground: '#2a2030', hemi: 0.75, sun: '#a8b0ff', sunI: 0.5, az: 25, el: 60, fog: '#2a2f45', fogNear: 15, fogFar: 50, shadowSize: 9 },
  night: { sky: '#8a7ac8', ground: '#2a2030', hemi: 0.9, sun: '#c8c0ff', sunI: 0.9, az: 210, el: 45, fog: '#1a1838', fogNear: 30, fogFar: 140, shadowSize: 12 },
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
  { a: 0, b: 188, set: 'palco', light: 'stage' },          // 0 pause the anime; this drawing = one coxinha; maybe less
  { a: 189, b: 379, set: 'estudio', light: 'studio' },     // 1 thousands of drawings; someone you will never know
  { a: 380, b: 506, set: 'estudio', light: 'studio' },     // 2 the in-between animator: between one pose and the next
  { a: 507, b: 669, set: 'palco', light: 'stage' },        // 3 not per hour, per drawing: about six reais
  { a: 670, b: 951, set: 'palco', light: 'stage' },        // 4 the first month on the phone: 82 drawings, ~R$600
  { a: 952, b: 1001, set: 'rua', light: 'night' },         // 5 living in Japan
  { a: 1002, b: 1163, set: 'estudio', light: 'studioNight' },// 6 eleven hours a day, every day
  { a: 1164, b: 1257, set: 'palco', light: 'stage' },      // 7 many couldn't live on drawing alone
  { a: 1258, b: 1308, set: 'palco', light: 'stage' },      // 8 now look at the other side
  { a: 1309, b: 1515, set: 'cidade', light: 'night' },     // 9 2025 record: US$ 28 billion in one year
  { a: 1516, b: 1785, set: 'canos', light: 'stage' },      // 10 the money exists, it just doesn't arrive
  { a: 1786, b: 2012, set: 'estudio', light: 'studio' },   // 11 there's a light: doubled, fixed salaries
  { a: 2013, b: 2237, set: 'estudio', light: 'studio' },   // 12 someone drew it sheet by sheet, for a coxinha
  { a: 2238, b: N - 1, set: 'estudio', light: 'studio' },  // 13 did you know? comment
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const MC = document.createElement('canvas').getContext('2d');
const HUD_K = 0.21, HUD_Y = 0.66, HUD_GAP = 0.2;
const FLASHES = [1258];
// quadros de impacto (imagem invertida em duas cores por 2 quadros, no instante do golpe). Regra de fotossensibilidade:
// no máximo 3 clarões ou impactos por segundo somados, e só nos golpes de verdade (padrão 4.2). Ex.: [1192]
const IMPACTOS = [];
// efeitos na tela inteira (linhas de velocidade/concentração do fx.js), de f0 a f1: { f0, f1, card: (f) => velocidade(f / 30) }
const TELA = [];
const KICKS = [[1258, 0.015]];
const walk = (f, f0, f1, x0, x1) => { const t = prog(f, f0, f1); return { x: lerp(x0, x1, t), moving: f > f0 && f < f1, phase: ((f - f0) * 0.045) % 1 }; };
const AX = 1.4, AZ = -2.05, SEAT = -0.2; // seated behind the desk: the card sinks so hands reach the desk top // the animator's desk spot (front row) in the studio
const drawing = (f, i = 0) => ({ prop: [0, Math.round((1.1 + 0.05 * Math.sin(f * 0.45 + i * 1.7)) * 20) / 20], hold: 'pencil' }); // seated: hand down on the paper // pencil on the light box, small strokes
const others = (A, f, night = false) => [['o1', 'r1', -4.2, -2.05], ['o2', 'r2', -1.4, -3.95], ['o3', 'r3', 4.2, -3.95], ['o4', 'r4', -4.2, -5.85], ['o5', 'r2', 1.4, -5.85]].forEach(([id, k, x, z], i) => A.push(P(id, k, x, SEAT, z, { ...drawing(f, i), expr: night ? 'nervous' : 'neutral', look: 0 }, f, { blob: false })));

export const state = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: {}, actors: [], grade: { sat: 1.12, vig: 0.3, tint: '#000000', tintAmt: 0, flash: 0, fade: 0 }, cam: null, center: [0, 0, 0] };
  const w = st.world, A = st.actors, g = st.grade;
  let keys, after = null;
  const HUD = []; const H = (s, slot, t0, col = '#ffd43b') => HUD.push({ s, slot, t0, col });
  switch (si) {
    case 0: { // a frozen TV + pause, then the counter: one drawing next to one coxinha
      w.backCol = '#1a1430'; w.counter = f >= 56;
      if (f < 56) { A.push(C('bst', burstBg(f / 110), 0, -0.6, -3.5, 2.6, { fog: false, order: 1 })); A.push(C('tv', tvFrame(1, f / 26, f >= 28), 0, 0.05, -0.4, 0.82)); if (f >= 28) A.push(C('ps', pauseIcon(), 0, 0.6, 0.1, 0.38 * pop(f, 28), { fog: false, order: 6 })); }
      else {
        A.push(C('sh', sheet(1), -0.42, 0.94, -0.45, 0.36, { order: 3 }));
        if (f >= 96) A.push(C('cx', coxinha(f >= 150 ? 1 : 0), 0.36, 0.94, -0.4, 0.4 * pop(f, 96), { order: 4 }));
        if (f >= 104) A.push(C('pt', priceTag('≈ R$ 6'), 0.3, 1.58, -0.2, 0.32 * pop(f, 104), { fog: false, order: 5 }));
      }
      if (f < 56) H('PAUSA O ANIME', 0, 28); else if (f < 145) H('= UMA COXINHA', 0, 98); else H('TALVEZ MENOS', 0, 147);
      keys = f < 56 ? [[0, [0, 1.1, 4.4], [0, 1.0, -0.4], 46, 0], [27, [0, 1.1, 4.2], [0, 1.0, -0.4], 46, 0], [36, [0, 1.1, 3.9], [0, 1.0, -0.4], 46, 0, eo], [55, [0, 1.1, 3.85], [0, 1.0, -0.4], 46, 0]] : [[56, [0, 1.55, 3.3], [0, 1.25, -0.5], 46, 0], [188, [0, 1.5, 2.9], [0, 1.25, -0.5], 44, 0]];
      break;
    }
    case 1: { // the studio: rows of animators; the camera finds the one in the front row
      others(A, f); A.push(P('an', 'animadora', AX, SEAT, AZ, { ...drawing(f, 9), expr: 'neutral', look: 0 }, f, { blob: false }));
      if (f < 272) H('MILHARES DE DESENHOS', 0, 192); else H('QUEM DESENHA?', 0, 276);
      keys = [[189, [0, 3.2, 5.2], [0, 1.0, -3.4], 50, 0], [270, [0.3, 2.8, 4.4], [0.3, 1.0, -3.2], 50, 0], [379, [AX, 1.55, 0.9], [AX, 1.4, AZ], 46, 0, ss]];
      break;
    }
    case 2: { st.dof = true; // the animator at her light box; the pin board shows pose A, pose B... and the in-between
      A.push(P('an', 'animadora', AX, 0, AZ, { prop: [0, 0.55], hold: 'sheet1', expr: 'smile', look: -1 }, f));
      A.push(C('pb', pinBoard(f >= 462 ? 3 : 2), 1.8, 1.6, -6.2, 0.4 * pop(f, 382), { flat: { rx: 0 }, order: 2 }));
      if (f >= 462 && f < 478) A.push(C('sp', sparkle(prog(f, 462, 478)), 1.8, 2.1, -6.0, 0.35, { fog: false }));
      if (f < 433) H('ANIMADOR DE INTERVALO', 0, 382); else H('O MEIO DO MOVIMENTO', 0, 435);
      keys = f < 433 ? [[380, [AX + 0.2, 1.6, 0.6], [AX, 1.45, AZ], 46, 0], [432, [AX + 0.1, 1.6, 0.4], [AX, 1.45, AZ], 46, 0]] : [[433, [1.8, 2.0, -3.4], [1.8, 2.15, -6.2], 46, 0], [506, [1.8, 2.0, -3.8], [1.8, 2.15, -6.2], 46, 0]];
      break;
    }
    case 3: { // not per hour (clock crossed), per drawing: a sheet, a coin, a coxinha and the price
      w.backCol = '#1a1430';
      if (f < 541) A.push(C('ck', clockCard(f / 40, f >= 518), 0, 0.45, -0.3, 0.7 * pop(f, 508)));
      else {
        A.push(C('sh', sheet(0), -0.36, 0.3, -0.3, 0.42 * pop(f, 541)));
        if (f >= 552) { const d = Math.min(1, (f - 552) / 10); A.push(C('cn', coin(f / 12), -0.36, 1.9 - 0.75 * d * d, -0.1, 0.26, { fog: false, order: 5 })); }
        if (f >= 616) A.push(C('cx', coxinha(0), 0.34, 0.3, -0.3, 0.38 * pop(f, 616)), C('pt', priceTag('≈ R$ 6'), 0.3, 1.4, -0.1, 0.32 * pop(f, 620), { fog: false, order: 6 }));
      }
      if (f < 541) H('POR HORA? NÃO', 0, 510); else if (f < 575) H('POR DESENHO', 0, 543); else H('CADA FOLHA VALE...', 0, 577);
      keys = [[507, [0, 1.3, 3.4], [0, 1.0, -0.3], 46, 0], [669, [0, 1.25, 3.0], [0, 1.0, -0.3], 44, 0]];
      break;
    }
    case 4: { // the phone with the first month
      w.backCol = '#1a1430';
      const n = eo(prog(f, 775, 820)), tot = f >= 904;
      A.push(C('ph', phone(f < 775 ? 0 : n, tot), 0, 0.72, -0.2, 0.52 * pop(f, 672)));
      if (tot && f < 922) A.push(C('sp', sparkle(prog(f, 904, 922)), 0.36, 1.45, 0.1, 0.28, { fog: false }));
      if (f < 773) H('O PRIMEIRO MÊS', 0, 674); else if (f < 875) H('82 DESENHOS', 0, 775); else if (f < 904) H('O TOTAL?', 0, 877); else H('≈ R$ 600', 0, 906, '#ff5a4a');
      keys = [[670, [0, 1.3, 3.6], [0, 1.05, -0.2], 46, 0], [951, [0, 1.25, 3.0], [0, 1.05, -0.2], 44, 0]];
      break;
    }
    case 5: { // night street in Japan: she walks home under the power lines
      const wk = walk(f, 952, 1001, -0.6, 0.9);
      A.push(P('an', 'animadora', wk.x, 0.12, -0.2, { mode: 'stroll', phase: wk.phase, expr: 'nervous', look: 1 }, f));
      H('MORANDO NO JAPÃO', 0, 954);
      keys = [[952, [0.0, 1.6, 3.6], [0.0, 1.8, -1.5], 50, 0], [1001, [0.4, 1.6, 3.4], [0.4, 1.8, -1.5], 50, 0]];
      break;
    }
    case 6: { // the studio at night: the moon in the window, the clock spinning, still drawing
      w.stNight = true; others(A, f, true);
      A.push(P('an', 'animadora', AX, SEAT, AZ, { ...drawing(f, 9), expr: 'nervous', look: 0 }, f, { blob: false }));
      A.push(C('ck', clockCard(f / 6), AX + 0.95, 2.3, -6.3, 0.3, { flat: { rx: 0 } }));
      if (f < 1049) H('2015', 0, 1004); else if (f < 1133) H('11 HORAS POR DIA', 0, 1052); else H('TODO DIA', 0, 1135);
      keys = [[1002, [AX + 0.5, 1.7, 1.4], [AX + 0.3, 1.6, -3], 48, 0], [1163, [AX + 0.4, 1.65, 0.9], [AX + 0.3, 1.6, -3], 46, 0]];
      break;
    }
    case 7: { st.dof = true; // home: an onigiri dinner, counting coins
      w.backCol = '#20182a'; w.home = true;
      A.push(P('an', 'animadora', 0.05, 0, -1.05, { expr: 'nervous', look: 0 }, f));
      [-0.55, -0.42, -0.3].forEach((x, i) => { if (f >= 1170 + i * 8) A.push(C('cn' + i, coin(0), x + 0.62, 0.46, -0.15, 0.12, { flat: { rx: -Math.PI / 2 } })); });
      A.push(C('sw', sweatDrop(), 0.32, 1.92 + 0.02 * Math.sin(f * 0.2), -0.9, 0.16, { fog: false }));
      H('SÓ COM O DESENHO?', 0, 1166);
      keys = [[1164, [0.0, 1.35, 2.2], [0.0, 1.05, -0.8], 46, 0], [1257, [0.0, 1.3, 1.9], [0.0, 1.05, -0.8], 44, 0]];
      break;
    }
    case 8: { // the other side: a big gold coin flips on the red stage
      w.backCol = '#4a0e14'; g.tint = '#5a0a10'; g.tintAmt = 0.15;
      A.push(C('bst', burstBg(f / 110, '#ff6a6a'), 0, -0.6, -3.5, 2.6, { fog: false, order: 1 }));
      { const d = Math.min(1, Math.max(0, (f - 1262) / 10)); const sq = f >= 1272 && f < 1280 ? 0.9 : 1; A.push(C('mb', moneyBag(), 0, 0.95 + 1.2 * (1 - d * d), 0, 0.8 * sq)); if (f >= 1272 && f < 1290) A.push(C('pf', fxPuffCard(prog(f, 1272, 1290)), 0, 0.9, 0.3, 1.4)); }
      H('O OUTRO LADO', 0, 1260, '#ff5a4a');
      keys = [[1258, [0, 1.4, 3.6], [0, 1.25, 0], 46, 0], [1308, [0, 1.4, 3.2], [0, 1.3, 0], 44, 0.01]];
      break;
    }
    case 9: { // night city: big screens, a gold rain of coins
      w.night = true;
      A.push(C('scr', stockScreen(eo(prog(f, 1320, 1470)), (f - 1309) / 90), -9.5, 6.0, -4.15, 1.62, { fog: false, order: 3 }));
      if (f >= 1409) for (let i = 0; i < 6; i++) { const t = ((f - 1409) / 55 + i * 0.17) % 1; A.push(C('rb' + i, moneyBag(), -11.6 + (i * 0.83) % 4.2, 9.2 - t * 9.0, -2.3 + (i % 3) * 0.5, 0.45, { fog: false, roll: 0.3 * Math.sin(f * 0.1 + i) })); }
      if (f < 1347) H('2025', 0, 1311); else if (f < 1409) H('RECORDE', 0, 1349); else if (f < 1483) H('US$ 28 BILHÕES', 0, 1411); else H('NUM ANO SÓ', 0, 1485);
      keys = [[1309, [-9.5, 5.0, 4.6], [-9.5, 6.6, -4.2], 50, 0], [1515, [-9.5, 5.2, 3.6], [-9.5, 6.7, -4.2], 48, 0]];
      break;
    }
    case 10: { // the pipes: a pile at the top, coins travel down through three companies, a single coin drops on her desk
      [[-3.8, 5.6, 0.42], [-3.0, 5.6, 0.4], [-3.4, 6.0, 0.45]].forEach(([x, y, s], i) => A.push(C('bag' + i, moneyBag(), x, y, -3.0 + i * 0.05, s)));
      const flow = f >= 1590 && f < 1680;
      for (let i = 0; i < 16; i++) { const u = ((f - 1590) / 70 + i / 16); if (!flow || u > 1) continue; const p = PIPE.getPointAt(Math.min(1, u)); if (u > 0.98) continue; if (i % 4 && u > 0.35) continue; if (i % 2 && u > 0.6) continue; if (i > 1 && u > 0.85) continue; A.push(u < 0.55 ? C('pc' + i, moneyBag(), p.x, p.y - 0.2, p.z + 0.25, lerp(0.18, 0.08, u / 0.55), { fog: false, order: 4 }) : C('pc' + i, coin(f / 10 + i), p.x, p.y - 0.12, p.z + 0.25, 0.1, { fog: false, order: 4 })); }
      A.push(P('an', 'animadora', 2.8, 0, -1.9, { expr: f >= 1745 ? 'pained' : 'neutral', look: -1 }, f));
      if (f >= 1700) { const d = Math.min(1, (f - 1700) / 22); A.push(C('drop', coin(f / 8), 3.6, 1.12 - 0.26 * d * d, -0.9, 0.12, { fog: false, order: 5 })); }
      if (f < 1551) H('O DINHEIRO EXISTE', 0, 1518); else if (f < 1590) H('SÓ NÃO CHEGA', 0, 1553); else if (f < 1678) H('PASSA POR TODOS', 0, 1592); else H('SOBRA QUASE NADA', 0, 1739);
      keys = [[1516, [-3.0, 5.4, 2.4], [-3.3, 5.2, -3.2], 48, 0], [1588, [-2.6, 5.0, 2.6], [-2.8, 4.8, -3.0], 48, 0], [1676, [1.6, 2.6, 2.8], [1.8, 2.2, -2.6], 52, 0, ss], [1785, [3.15, 1.6, 1.7], [3.15, 1.4, -1.2], 46, 0, ss]];
      break;
    }
    case 11: { // daylight: the bars double, a producer hands her a staff badge
      others(A, f);
      if (f < 1917) { A.push(P('an', 'animadora', AX, SEAT, AZ, { ...drawing(f, 9), expr: 'smile', look: 0 }, f, { blob: false })); if (f >= 1846) A.push(C('b2', bars2(eo(prog(f, 1850, 1890))), AX - 0.82, 1.0, AZ - 0.15, 0.42 * pop(f, 1846), { order: 4 })); }
      else { A.push(P('an', 'animadora', AX - 0.4, 0, AZ, f < 1955 ? { expr: 'shock', look: 1 } : { prop: [0, 0.3], hold: 'badge', expr: 'laugh', look: 1 }, f)); A.push(P('pr', 'produtor', AX + 0.55, 0, AZ - 0.1, { prop: [0, 0.4], expr: 'smile', look: -1 }, f)); }
      if (f < 1848) H('EXISTE UMA LUZ', 0, 1788); else if (f < 1917) H('MAIS QUE DOBROU', 0, 1850); else H('SALÁRIO FIXO', 0, 1920);
      keys = f < 1917 ? [[1786, [AX - 0.4, 1.7, 1.5], [AX - 0.5, 1.35, AZ], 48, 0], [1916, [AX - 0.45, 1.65, 1.1], [AX - 0.5, 1.35, AZ], 46, 0]] : [[1917, [AX, 1.6, 1.3], [AX, 1.4, AZ], 46, 0], [2012, [AX, 1.6, 1.0], [AX, 1.4, AZ], 44, 0]];
      break;
    }
    case 12: { st.dof = true; // the last sheet: the drawing comes alive in her hands; a coxinha next to the stack
      const k = f >= 2113 ? Math.floor((f - 2113) / 5) % 3 : 1;
      A.push(P('an', 'animadora', AX, 0, AZ, { prop: [0, 0.5], hold: 'sheet' + k, expr: f < 2113 ? 'smile' : 'grin', look: 0 }, f));
      if (f >= 2183) A.push(C('cx', coxinha(0), AX - 0.62, 0.86, AZ + 1.3, 0.16 * pop(f, 2183), { order: 5 }));
      if (f < 2113) H('LEMBRA DISSO', 0, 2094); else if (f < 2183) H('FOLHA POR FOLHA', 0, 2115); else H('= UMA COXINHA', 0, 2185);
      keys = [[2013, [AX + 0.3, 1.6, 0.9], [AX, 1.45, AZ], 46, 0], [2237, [AX + 0.15, 1.58, 0.5], [AX, 1.45, AZ], 44, 0]];
      break;
    }
    case 13: { // did you know? comment
      A.push(P('an', 'animadora', AX, 0, AZ, f < 2265 ? { prop: [0, 0.5], hold: 'sheet1', expr: 'smile', look: 0 } : { wave: 0.5 + 0.5 * Math.sin(f * 0.3), expr: 'grin', look: 0 }, f));
      if (f < 2271) H('VOCÊ SABIA?', 0, 2240); else H('COMENTA AÍ', 'c', 2271);
      keys = [[2238, [AX, 1.6, 1.2], [AX, 1.6, AZ], 46, 0], [N - 1, [AX, 1.6, 1.4], [AX, 1.6, AZ], 46, 0]];
      g.fade = prog(f, 2300, N - 1);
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
      const card = txt(s, { col, w: 1700, size: fs, h: 352 }), sc = HUD_K * d * th * pop(f, t0, big ? 12 : 14) * (big ? 1.75 * (1 + 0.035 * Math.sin((f - t0) * 0.25)) : sm ? 0.55 : 1);
      const yc = (big ? 0.12 : sm ? -0.17 : HUD_Y - slot * HUD_GAP) * d * th - card.dh * 0.00225 * sc / 2;
      A.push({ id: 'hud' + slot + s, x: pos[0] + fx * d + ux * yc, y: pos[1] + fy * d + uy * yc, z: pos[2] + fz * d + uz * yc, scale: sc, blob: false, fog: false, order: 8, face: true, ...card });
    });
    // efeitos de tela inteira (cartão 1080×1920): ocupam o quadro todo, entre a câmera e a cena
    TELA.forEach(({ f0, f1, card }, i) => { if (f < f0 || f > f1) return; const c = card(f), dt = 0.6, sc = (2 * dt * th) / (c.dh * 0.00225), yb = -dt * th;
      A.push({ id: 'tela' + i, x: pos[0] + fx * dt + ux * yb, y: pos[1] + fy * dt + uy * yb, z: pos[2] + fz * dt + uz * yb, scale: sc, blob: false, fog: false, order: 7, face: true, ...c }); });
  }
  for (const fl of FLASHES) if (f >= fl && f < fl + 5) g.flash = Math.max(g.flash, 0.45 * (1 - (f - fl) / 5));
  for (const im of IMPACTOS) if (f >= im && f < im + 2) { g.impact = 1; g.flash = 0; }
  st.center = [look[0], st.cy ?? 0, look[2]];
  return st;
};

