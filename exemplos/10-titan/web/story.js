// Shot plan for "A Jump recusou Attack on Titan" — 30 fps, voice 76 s + 2 s tail. All characters and the giant are our own.
import { person, O, bodyFront, txt, fxQ, fxPuffCard, fxStarsCard, sparkle, stamp, burstBg, sweatDrop, folder, sketch, magStack, mag, bulb, xMark, giant, bars, volTower, globe, spotPool, windLines } from './cast.js';
import { Pen } from './toonbase.js';

export const N = 2345;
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
  day: { sky: '#d8ecff', ground: '#6a6a5a', hemi: 1.05, sun: '#fff4e0', sunI: 1.45, az: 35, el: 55, fog: '#cfe4f8', fogNear: 40, fogFar: 170, shadowSize: 12 },
  night: { sky: '#8a7ac8', ground: '#2a2030', hemi: 0.9, sun: '#c8c0ff', sunI: 0.9, az: 210, el: 45, fog: '#1a1838', fogNear: 30, fogFar: 140, shadowSize: 12 },
  office: { sky: '#f0e8d8', ground: '#5a4a3a', hemi: 1.0, sun: '#fff0d0', sunI: 1.15, az: 30, el: 60, fog: '#3a3f55', fogNear: 20, fogFar: 60, shadowSize: 6 },
  walltop: { sky: '#ffd0a8', ground: '#3a3a6a', hemi: 1.05, sun: '#ffc890', sunI: 1.35, az: 200, el: 40, fog: '#e0a088', fogNear: 60, fogFar: 260, shadowSize: 5, noShadow: true },
  sunset: { sky: '#ffd0a8', ground: '#3a3a6a', hemi: 1.0, sun: '#ffc890', sunI: 1.5, az: 200, el: 28, fog: '#e0a088', fogNear: 60, fogFar: 260, shadowSize: 22, noShadow: true },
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
  { a: 0, b: 128, set: 'palco', light: 'stage' },        // 0 hook: the biggest magazine refused it (stamp)
  { a: 129, b: 305, set: 'cidade', light: 'day' },       // 1 2006, nineteen, takes a draft to the big tower
  { a: 306, b: 380, set: 'palco', light: 'stage' },      // 2 the folder opens: Humanity vs Giants
  { a: 381, b: 452, set: 'palco', light: 'stage' },      // 3 the kid who read it growing up
  { a: 453, b: 547, set: 'escritorio', light: 'office' },// 4 change the art, change the story (red strikes)
  { a: 548, b: 612, set: 'escritorio', light: 'office' },// 5 bring us a manga that looks like ours (folder slides back)
  { a: 613, b: 710, set: 'cidade', light: 'day' },       // 6 anyone would change… he didn't
  { a: 711, b: 834, set: 'cidade', light: 'day' },       // 7 walks to the rival
  { a: 835, b: 912, set: 'escritorio', light: 'office' },// 8 someone there saw it (light bulb)
  { a: 913, b: 1034, set: 'cidade', light: 'day' },      // 9 2009: a thin monthly among thick weeklies
  { a: 1035, b: 1154, set: 'palco', light: 'stage' },    // 10 crude art, weird giants, nobody is safe
  { a: 1155, b: 1227, set: 'cidade', light: 'day' },     // 11 readers frown: is this shonen?
  { a: 1228, b: 1286, set: 'palco', light: 'stage' },    // 12 but that's where everything changes
  { a: 1287, b: 1399, set: 'cidade', light: 'night' },   // 13 2013: the anime, the world goes crazy (big screen)
  { a: 1400, b: 1469, set: 'palco', light: 'stage' },    // 14 every volume over a million
  { a: 1470, b: 1686, set: 'escritorio', light: 'office' },// 15 18 years without growth, then up; one of the reasons
  { a: 1687, b: 1799, set: 'muralha', light: 'sunset' }, // 16 140 million copies: the giant over the wall
  { a: 1800, b: 1842, set: 'palco', light: 'stage' },    // 17 and the rejected draft?
  { a: 1843, b: 2011, set: 'escritorio', light: 'office' },// 18 published free online; the old editor sweats
  { a: 2012, b: 2133, set: 'muralha', light: 'sunset' }, // 19 the kid who heard no became a legend
  { a: 2134, b: N - 1, set: 'muralha', light: 'sunset' },// 20 would you change? comment
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const MC = document.createElement('canvas').getContext('2d');
const HUD_K = 0.21, HUD_Y = 0.66, HUD_GAP = 0.2;
const FLASHES = [1228];
const KICKS = [[86, 0.02], [1228, 0.018]];
const walk = (f, f0, f1, x0, x1) => { const t = prog(f, f0, f1); return { x: lerp(x0, x1, t), moving: f > f0 && f < f1, phase: ((f - f0) * 0.045) % 1 }; };

export const state = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: {}, actors: [], grade: { sat: 1.12, vig: 0.3, tint: '#000000', tintAmt: 0, flash: 0, fade: 0 }, cam: null, center: [0, 0, 0] };
  const w = st.world, A = st.actors, g = st.grade;
  let keys, after = null;
  const HUD = []; const H = (s, slot, t0, col = '#ffd43b') => HUD.push({ s, slot, t0, col });
  switch (si) {
    case 0: { // stack of weeklies, the draft, and the stamp slamming down
      w.backCol = '#1a1430';
      A.push(C('bst', burstBg(f / 110), 0, -0.6, -3.5, 2.6, { fog: false, order: 1 }));
      A.push(C('ms', magStack(7), -0.62, 0, -0.6, 0.62 * pop(f, 6, 10)), C('ms2', magStack(5), 0.68, 0, -0.9, 0.5 * pop(f, 16, 10)));
      A.push(C('sk', sketch(0), 0, 0.95, 0.0, 0.5 * pop(f, 30, 10), { roll: 0.05 }));
      if (f >= 86) { const sl = prog(f, 86, 91); A.push(C('stp', stamp('RECUSADO'), 0, 1.5, 0.3, 0.46 * (1.8 - 0.8 * eo(sl)), { fog: false, order: 7, roll: 0.02 })); }
      if (f >= 86 && f < 104) A.push(C('pf', fxPuffCard(prog(f, 86, 104)), 0, 1.3, 0.2, 1.6, { fog: false }));
      H('ATTACK ON TITAN', 0, 96);
      keys = [[0, [0, 1.75, 4.6], [0, 1.45, -0.3], 50, 0], [85, [0, 1.7, 3.9], [0, 1.45, -0.2], 48, 0], [128, [0, 1.65, 3.6], [0, 1.45, -0.2], 47, 0.01]];
      break;
    }
    case 1: { // the walk to the big tower, then the camera cranes up its facade
      const wk = walk(f, 131, 246, -7.2, -3.4);
      const m = P('mk', 'mangaka', wk.x, 0, -0.9, wk.moving ? { mode: 'stroll', phase: wk.phase, prop: [0, 1], hold: 'folder', expr: 'smile' } : { prop: [0, 1], hold: 'folder', expr: 'smile', look: -1 }, f);
      A.push(m);
      H('2006', 0, 132); if (f >= 170) H('19 ANOS', 1, 170);
      keys = [[129, [-6.4, 1.5, 4.2], [-6.6, 1.25, -0.9], 48, 0], [246, [-3.0, 1.5, 4.0], [-3.3, 1.3, -0.9], 48, 0], [305, [-3.0, 1.6, 5.6], [-3.2, 12.5, -4.5], 54, 0, ss]];
      break;
    }
    case 2: { st.dof = true; // the folder opens and the draft rises out of it
      w.backCol = '#1a1430';
      const op = eo(prog(f, 310, 326));
      A.push(C('fd', folder(op), 0, 0.2, 0, 0.62));
      if (f >= 322) { const t = ss(prog(f, 322, 352)); A.push(C('sk', sketch(0), 0, 0.35 + 0.42 * t, -0.05, 0.5, { order: 3 })); }
      if (f >= 326 && f < 342) A.push(C('sp', sparkle(prog(f, 326, 342)), 0.42, 1.5, 0.2, 0.4, { fog: false }));
      H('HUMANIDADE VS GIGANTES', 0, 330);
      keys = [[306, [0, 1.6, 3.4], [0, 0.85, 0], 46, 0], [380, [0, 1.5, 2.9], [0, 1.05, 0], 44, 0]];
      break;
    }
    case 3: { st.dof = true; // the kid who grew up reading it: stars in his eyes
      w.backCol = '#3a2418'; g.tint = '#ffb070'; g.tintAmt = 0.12;
      A.push(P('kd', 'kid', 0, 0, 0, { prop: [0, 0.75], hold: 'mag', expr: 'grin', look: 0 }, f));
      A.push(C('st', fxStarsCard(f / 30), 0, 1.28, 0.2, 0.45, { fog: false }));
      H('DESDE CRIANÇA', 0, 384);
      keys = [[381, [0, 1.15, 3.0], [0, 0.95, 0], 46, 0], [452, [0, 1.1, 2.6], [0, 0.95, 0], 44, 0]];
      break;
    }
    case 4: { // the editor reads, then strikes the page in red
      const mk = f >= 516 ? 2 : f >= 491 ? 1 : 0;
      A.push(P('ed', 'editorA', 0.1, 0, -1.35, { prop: [0, 0.55], hold: 'sketch' + mk, expr: f < 488 ? 'neutral' : 'stern', look: 1 }, f));
      if (f >= 491 && f < 505) A.push(C('sp', sparkle(prog(f, 491, 505)), 0.75, 1.55, -0.9, 0.3, { fog: false }));
      if (f < 516) H('MUDA O DESENHO', 0, 491); else H('MUDA A HISTÓRIA', 0, 516);
      keys = [[453, [0.2, 1.45, 2.8], [0.25, 1.3, -1.0], 46, 0], [547, [0.25, 1.45, 2.3], [0.3, 1.3, -1.0], 44, 0.01]];
      break;
    }
    case 5: { // the folder slides back across the desk
      A.push(P('ed', 'editorA', 0.1, 0, -1.35, { prop: [0, 0.35], expr: 'stern', look: 0 }, f));
      const t = eo(prog(f, 556, 592));
      A.push(C('fd', folder(0), lerp(0.1, -0.15, t), 0.875, lerp(-0.55, 0.05, t), 0.32, { flat: { rx: -Math.PI / 2 + 0.55 } }));
      H('CARA DE JUMP', 0, 552);
      keys = [[548, [0.5, 1.5, 2.4], [0.1, 1.3, -0.6], 46, 0], [612, [0.2, 1.45, 1.9], [0, 1.25, -0.4], 44, 0]];
      break;
    }
    case 6: { st.dof = true; // close on him at the big tower's door: anyone would change… he doesn't
      const no = f >= 669;
      A.push(P('mk', 'mangaka', -3.2, 0, -1.4, { prop: [0, 1], hold: 'folder', expr: no ? 'stern' : 'nervous', look: 0 }, f));
      if (no && f < 685) A.push(C('sp', sparkle(prog(f, 669, 685)), -2.82, 1.72, -1.2, 0.26, { fog: false }));
      if (!no) H('MUDAR TUDO?', 0, 615); else H('ELE DISSE NÃO', 0, 669);
      keys = [[613, [-3.2, 1.65, 1.6], [-3.2, 1.55, -1.4], 46, 0], [668, [-3.2, 1.65, 1.4], [-3.2, 1.55, -1.4], 46, 0], [690, [-3.2, 1.65, 0.85], [-3.2, 1.6, -1.4], 42, 0.01, ss], [710, [-3.2, 1.65, 0.7], [-3.2, 1.6, -1.4], 42, 0.02]];
      break;
    }
    case 7: { // he walks from the tower to the rival's door
      const wk = walk(f, 716, 798, -3.2, 3.9);
      A.push(P('mk', 'mangaka', wk.x, 0, -0.9, wk.moving ? { mode: 'stroll', phase: wk.phase, prop: [0, 1], hold: 'folder', expr: 'stern' } : { prop: [0, 1], hold: 'folder', expr: 'smile', look: 1 }, f));
      if (f >= 800) H('A RIVAL', 0, 800);
      const cx = lerp(-2.6, 4.3, ss(prog(f, 711, 812)));
      keys = [[711, [cx, 1.6, 6.0], [cx, 1.6, -2], 50, 0], [834, [4.4, 1.6, 5.6], [4.4, 1.8, -2], 50, 0]];
      keys = [[f, [cx + 0.0, 1.6, lerp(6.0, 5.5, prog(f, 711, 834))], [cx, 1.75, -2], 50, 0]];
      break;
    }
    case 8: { // the rival editor reads… and the light bulb goes on
      w.office = '#8a6a50';
      A.push(P('eb', 'editoraB', -0.1, 0, -1.35, { prop: [0, 0.55], hold: 'sketch0', expr: f < 860 ? 'neutral' : f < 874 ? 'shock' : 'grin', look: 1 }, f));
      if (f >= 862) A.push(C('bl', bulb(prog(f, 862, 872)), -0.12, 2.12, -1.15, 0.25 * pop(f, 862)));
      if (f >= 862) H('ALGUÉM VIU', 0, 862);
      keys = [[835, [0.1, 1.5, 2.9], [0.1, 1.4, -1.0], 46, 0], [912, [0.05, 1.5, 2.4], [0.05, 1.45, -1.0], 44, -0.01]];
      break;
    }
    case 9: { st.dof = true; // the newsstand: three thick weeklies, then a thin monthly drops in
      const X = 12.5;
      [[-0.46, 0], [0, 1], [0.46, 3]].forEach(([dx, k], i) => A.push(C('tm' + i, mag(1, k), X + dx, 0.9, -1.8, 0.34)));
      if (f >= 966) { const d = eo(prog(f, 966, 986)); A.push(C('thin', mag(0, 5), X + 0.02 + 1.4 * (1 - d), 0.88, -1.5, f >= 1008 ? lerp(0.34, 0.24, eo(prog(f, 1008, 1018))) : 0.34, { order: 5, roll: 0.06 })); }
      if (f < 1008) H('2009', 0, 915); else H('BEM MENOR', 0, 1008);
      keys = [[913, [X, 1.35, 1.6], [X, 1.12, -1.75], 46, 0], [1034, [X, 1.3, 1.3], [X, 1.1, -1.75], 44, 0]];
      break;
    }
    case 10: { // crude art, weird giants, nobody is safe
      w.backCol = '#1a1430';
      A.push(C('bst', burstBg(f / 110), 0, -0.6, -3.5, 2.6, { fog: false, order: 1 }));
      if (f < 1050) A.push(C('pg', sketch(0), 0, 0.3, -0.3, 0.62 * pop(f, 1036, 8)));
      else if (f < 1079) A.push(C('gt', giant({ grin: 1.2, arms: 0.4 * Math.sin((f - 1050) * 0.25) + 0.4 }), 0, 0, -0.6, 0.9 * pop(f, 1050, 10)));
      else { const fl = eo(prog(f, 1084, 1094)); A.push(C('gt', giant({ grin: 1.4, arms: 0.2 }), 0.6, 0, -1.5, 0.75)); A.push(P('vt', 'r4', -0.85, 0.12 * fl, 0, { expr: fl > 0.5 ? 'dazed' : 'shock' }, f, { roll: -1.5 * fl, scale: 0.75, blobY: 0 })); if (f >= 1094) A.push(C('st', fxStarsCard(f / 30), 0.45, 0.42, 0.3, 0.35, { fog: false })); if (f >= 1092 && f < 1108) A.push(C('pf', fxPuffCard(prog(f, 1092, 1108)), 0.0, 0.15, 0.3, 1.2)); }
      if (f < 1050) H('TRAÇO CRU', 0, 1036); else if (f < 1079) H('GIGANTES BIZARROS', 0, 1050); else H('NINGUÉM A SALVO', 0, 1079);
      keys = f < 1079 ? [[1035, [0, 1.5, 4.4], [0, 1.25, -0.3], 50, 0], [1078, [0, 1.5, 4.25], [0, 1.25, -0.3], 50, 0]] : [[1079, [0, 1.2, 3.9], [0, 0.58, -0.3], 50, 0], [1154, [0, 1.2, 3.6], [0, 0.58, -0.3], 48, 0.01]];
      break;
    }
    case 11: { st.dof = true; // readers at the stand: is this even shonen?
      const X = 12.5;
      A.push(P('ra', 'r1', X - 0.55, 0, -0.6, { expr: 'nervous', look: 1 }, f), P('rb', 'r2', X + 0.55, 0, -0.5, { expr: f < 1190 ? 'neutral' : 'shock', look: -1 }, f));
      A.push(C('q', fxQ(), X + 0.02, 1.3, -0.3, 0.2 * pop(f, 1160), { fog: false }));
      H('ISSO É SHONEN?', 0, 1157);
      keys = [[1155, [X, 1.6, 3.6], [X, 1.3, -0.6], 46, 0], [1227, [X, 1.6, 3.2], [X, 1.32, -0.6], 46, 0]];
      break;
    }
    case 12: { // everything changes
      w.backCol = '#4a0e14'; g.tint = '#5a0a10'; g.tintAmt = 0.18;
      A.push(C('bst', burstBg(f / 110, '#ff6a6a'), 0, -0.6, -3.5, 2.6, { fog: false, order: 1 }));
      A.push(C('thin', mag(0, 5), 0, 0.55, 0, 0.62 * pop(f, 1230, 10), { roll: 0.04 * Math.sin(f * 0.2) }));
      if (f < 1246) A.push(C('sp', sparkle(prog(f, 1230, 1246)), 0.5, 1.9, 0.2, 0.5, { fog: false }));
      H('TUDO MUDA', 0, 1230, '#ff5a4a');
      keys = [[1228, [0, 1.4, 3.6], [0, 1.25, 0], 46, 0], [1286, [0, 1.4, 3.0], [0, 1.3, 0], 44, 0.02]];
      break;
    }
    case 13: { // night city: the anime on the big screen, the crowd goes wild
      w.night = true;
      A.push(C('gs', giant({ grin: 1.3, arms: 0.5 + 0.3 * Math.sin(f * 0.15) }), -9.5, 5.95, -4.18, 1.05, { fog: false, order: 3 }));
      [['c1', 'r1', -5.35, -0.3], ['c2', 'r2', -4.5, 0.2], ['c3', 'r3', -3.65, -0.2], ['c4', 'r4', -2.5, 0.3], ['c5', 'mangaka', -6.5, 0.1]].forEach(([id, k, x, z], i) => A.push(P(id, k, x, 0, z, { wave: 0.5 + 0.5 * Math.sin(f * 0.35 + i), expr: i % 2 ? 'laugh' : 'grin', look: -1 }, f)));
      if (f < 1340) H('2013', 0, 1290); else H('O MUNDO SURTA', 0, 1340);
      keys = [[1287, [-9.4, 2.4, 6.5], [-9.5, 5.8, -3], 54, 0], [1339, [-9.3, 2.3, 6.2], [-9.4, 5.7, -3], 54, 0], [1340, [-4.5, 1.6, 5.8], [-4.5, 1.45, 0], 50, 0], [1399, [-4.5, 1.6, 5.4], [-4.5, 1.5, 0], 48, -0.01, ss]];
      break;
    }
    case 14: { // the tower of volumes and the million counter
      w.backCol = '#1a1430';
      const n = Math.round(lerp(3, 24, eo(prog(f, 1402, 1440))));
      A.push(C('tw1', volTower(n), -0.84, 0, -0.3, 0.55), C('tw2', volTower(Math.max(2, n - 4)), 0.84, 0, -0.6, 0.5));
      if (f >= 1430) A.push(T('cnt', '1.000.000', 0, 1.45, 0.5, 0.34 * pop(f, 1430), { col: '#ffffff', w: 1400, size: 260 }));
      H('CADA VOLUME', 0, 1402);
      keys = [[1400, [0, 1.3, 4.2], [0, 1.1, -0.3], 50, 0], [1469, [0, 1.6, 4.4], [0, 1.5, -0.3], 52, 0]];
      break;
    }
    case 15: { // 18 years flat, then the arrow shoots up; she points at the thin monthly
      w.office = '#8a6a50';
      const up = eo(prog(f, 1545, 1585)), cheer = f >= 1548 && f < 1600;
      A.push(C('ch', bars(prog(f, 1478, 1538), up), 0.42, 0.9, -1.75, 0.5));
      A.push(P('eb', 'editoraB', -0.5, 0, -1.35, cheer ? { wave: 0.5 + 0.5 * Math.sin(f * 0.4), expr: 'laugh', look: 1 } : f >= 1600 ? { prop: [0, 0.4], hold: 'magThin', expr: 'grin', look: 1 } : { expr: 'nervous', look: 1 }, f));
      if (f < 1545) H('18 ANOS', 0, 1494); else if (f < 1601) H('VOLTOU A CRESCER', 0, 1548); else H('UM DOS MOTIVOS', 0, 1603);
      keys = [[1470, [0.05, 1.55, 3.4], [0.05, 1.35, -1.2], 48, 0], [1686, [0.0, 1.5, 3.0], [0.0, 1.35, -1.2], 46, 0]];
      break;
    }
    case 16: { // sunset: the giant rises over the colossal wall
      const r = eo(prog(f, 1690, 1740));
      A.push(C('gw', giant({ grin: 1.3, arms: 0.9, }), 0, lerp(-10, -3.2, r), -30, 13));
      H('140 MILHÕES', 0, 1700);
      keys = [[1687, [0, 4, 15], [0, 16.5, -22], 52, 0], [1799, [0, 3.6, 13], [0, 17.5, -22], 54, 0.01]];
      break;
    }
    case 17: { // the lone folder in a spotlight
      w.backCol = '#100c18';
      A.push(C('pool', spotPool(), 0, 0.01, 0, 1, { flat: { rx: -Math.PI / 2 }, fog: false, order: 1 }));
      A.push(C('fd', folder(0), 0, 0.02, 0, 0.42));
      H('E O RASCUNHO?', 0, 1802);
      keys = [[1800, [0, 1.3, 2.6], [0, 0.45, 0], 44, 0], [1842, [0, 1.2, 2.2], [0, 0.45, 0], 42, 0]];
      break;
    }
    case 18: { // the draft on a monitor, free for everyone; the old editor peeks and sweats
      w.monitor = true; w.office = '#4a5a78';
      A.push(C('ms', sketch(0), 0.75, 1.07, -0.8, 0.27, { order: 5 }));
      if (f >= 1925) { const t = eo(prog(f, 1925, 1945)); A.push(P('ed', 'editorA', lerp(2.6, 1.68, t), 0, -0.2, { expr: 'nervous', look: -1 }, f)); A.push(C('sw', sweatDrop(), lerp(2.6, 1.68, t) + 0.26, 1.92 + 0.03 * Math.sin(f * 0.2), -0.05, 0.18, { fog: false })); }
      if (f < 1951) H('DE GRAÇA', 0, 1880); else H('VOCÊS PERDERAM', 0, 1951);
      keys = [[1843, [0.75, 1.5, 1.6], [0.75, 1.25, -0.8], 44, 0], [1924, [0.85, 1.5, 2.0], [0.85, 1.25, -0.8], 46, 0], [1950, [1.3, 1.55, 3.1], [1.3, 1.35, -0.6], 50, 0], [2011, [1.32, 1.55, 2.95], [1.32, 1.35, -0.6], 48, 0]];
      break;
    }
    case 19: { // the legend on top of the wall, cape in the wind
      const Y = 16.0, Z = -21.6; st.cy = Y; st.light = 'walltop';
      A.push(C('sun', burstBg(f / 160, '#ffe6b0'), 0, Y - 3, Z - 14, 5.5, { fog: false, order: 1 }));
      A.push(P('lg', 'lenda', 0, Y, Z, { expr: 'smile', look: 0 }, f));
      A.push(C('wl', windLines(f / 40), 0.95, Y + 0.9, Z + 0.4, 0.45, { fog: false }));
      if (f >= 2068) H('VIROU LENDA', 0, 2068);
      const a = lerp(-0.5, 0.25, ss(prog(f, 2012, 2133)));
      keys = [[f, [Math.sin(a * 0.6) * 4.2, Y + 1.0, Z + Math.cos(a * 0.6) * 4.2], [0, Y + 1.5, Z], 50, 0]];
      break;
    }
    case 20: { // would you change your style? comment
      const Y = 16.0, Z = -21.6; st.cy = Y; st.light = 'walltop';
      A.push(C('sun', burstBg(f / 160, '#ffe6b0'), 0, Y - 3, Z - 14, 5.5, { fog: false, order: 1 }));
      A.push(P('lg', 'lenda', 0, Y, Z, f < 2260 ? { prop: [0, 0.55], expr: 'grin', look: 0 } : { wave: 0.5 + 0.5 * Math.sin(f * 0.3), expr: 'grin', look: 0 }, f));
      if (f < 2267) H('MUDARIA OU NÃO?', 0, 2160);
      if (f >= 2267) H('COMENTA AÍ', 'c', 2267);
      keys = [[2134, [1.0, Y + 1.7, Z + 3.5], [0, Y + 1.68, Z], 46, 0], [N - 1, [0.7, Y + 1.7, Z + 3.8], [0, Y + 1.68, Z], 46, 0]];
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
  }
  for (const fl of FLASHES) if (f >= fl && f < fl + 5) g.flash = Math.max(g.flash, 0.45 * (1 - (f - fl) / 5));
  st.center = [look[0], st.cy ?? 0, look[2]];
  return st;
};

