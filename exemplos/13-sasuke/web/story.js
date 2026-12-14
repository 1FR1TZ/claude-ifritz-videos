// Shot plan for "O Sasuke nunca deveria ter existido" — 30 fps, voice 80.3 s + 2.2 s tail. Motor v2.
// All characters are our own (generic mangaka and editor, two original boys); no portraits of real people.
import { person, O, bodyFront, txt, fxQ, sparkle, sweatDrop, clockCard, storyboard, draft, oldBook, ninjaScroll, frost, heart, shout, angerMark } from './cast.js';
import { LOOKS } from './engine.js';
import { shotCam, isCut, blinkAt, walkCycle, gest } from './camera.js';
import { loadSprites, sprite } from './sprites.js';
await loadSprites('./assets/biblioteca-2d/objetos/', ['lampada_acesa', 'pilha_rascunhos_amassados', 'lapis_e_borracha', 'revista_manga_generica', 'balao_pensamento_vazio', 'explosao_impacto']);

const N_P = 2474;   // the plan was timed on the first recording (80.3 s); remapped below to the new voice
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (f, a, b) => cl((f - a) / (b - a));
const back = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const pop = (f, a, d = 14) => back(prog(f, a, a + d));

export const LIGHTS = {
  estDay: { ...LOOKS.interiorWarm, az: 180, el: 40, sunI: 1.4, hemi: 1.15, shadowSize: 7 },
  estGold: { sky: '#b09ad8', ground: '#7a5050', hemi: 1.1, sun: '#ffb070', sunI: 1.9, az: 175, el: 12, fog: '#e8b88a', bg: '#e8b88a', fogNear: 25, fogFar: 80, shadowSize: 7 },
  estNight: { sky: '#ffe0c0', ground: '#6a5a7a', hemi: 1.35, sun: '#ffd8a0', sunI: 1.5, az: 30, el: 50, fog: '#5a4a7a', bg: '#5a4a7a', fogNear: 20, fogFar: 60, shadowSize: 7 },
  office: { sky: '#e8f2ff', ground: '#8a8a9a', hemi: 1.25, sun: '#fff6e8', sunI: 1.5, az: 160, el: 45, fog: '#cfe2ee', bg: '#cfe2ee', fogNear: 25, fogFar: 90, shadowSize: 10 },
  stage: { sky: '#ffe8c8', ground: '#5a4a6a', hemi: 1.2, sun: '#fff0d8', sunI: 1.5, az: 20, el: 50, fog: '#3a4a8a', bg: '#3a4a8a', fogNear: 20, fogFar: 70, shadowSize: 7 },
  stageNight: { sky: '#b8b0ff', ground: '#3a3060', hemi: 1.15, sun: '#ffd8b0', sunI: 1.3, az: 25, el: 50, fog: '#2c3470', bg: '#2c3470', fogNear: 20, fogFar: 70, shadowSize: 7 },
  night: { ...LOOKS.night, hemi: 1.45, sunI: 1.25, shadowSize: 10 },
};
const P = (id, k, x, y, z, o = {}, f = 0, extra = {}) => {
  const seed = id.length * 7 + id.charCodeAt(0);
  const dy = 0.005 * Math.sin(f * 0.11 + seed), roll = 0.01 * Math.sin(f * 0.07 + seed * 2);
  const spec = person(k, { blink: blinkAt(f, seed), ...o });
  return { id, k, x, y: y + dy, z, scale: extra.scale ?? 1, roll: (extra.roll ?? 0) + roll, blob: true, blobY: y, ...spec, ...extra, key: spec.key };
};
const C = (id, card, x, y, z, sc, extra = {}) => ({ id, x, y, z, scale: sc, blob: false, order: 4, ...card, ...extra });
const SP = (id, name, x, y, z, h, extra = {}) => ({ id, x, y, z, scale: 1, blob: false, order: 4, ...sprite(name, { h }), ...extra });
const T = (id, s, x, y, z, sc, o = {}) => ({ id, x, y, z, scale: sc, blob: false, order: 2, ...txt(s, o) });

const SEAT = -0.2, MKX = -0.2, MKZ = -3.0;  // mangaka seated behind his desk, window behind him
const SHOTS = [
  { a: 0, b: 190, set: 'estudio', light: 'estDay', tod: 'day' },        // 0 hook: the rival sketch gets crossed out; the editor insisted
  { a: 191, b: 351, set: 'redacao', light: 'office', tod: 'day' },       // 1 1999: the magazine office, the debut is being prepared
  { a: 352, b: 473, set: 'redacao', light: 'office', tod: 'day' },       // 2 the plan: the story was Naruto's alone
  { a: 474, b: 633, set: 'redacao', light: 'office', tod: 'day' },       // 3 enter the editor: advice that changes everything
  { a: 634, b: 703, set: 'redacao', light: 'office', tod: 'day' },       // 4 "he needs a rival" -> a dashed ? on the storyboard
  { a: 704, b: 856, set: 'estudio', light: 'estDay', tod: 'day' },       // 5 the rival didn't exist: studying rivalries
  { a: 857, b: 1024, set: 'palco', light: 'stage' },                     // 6 the recipe: the cold genius, Naruto's exact opposite
  { a: 1025, b: 1115, set: 'estudio', light: 'estGold', tod: 'golden' },  // 7 drawing him became a nightmare
  { a: 1116, b: 1244, set: 'estudio', light: 'estGold', tod: 'golden' },  // 8 first drafts looked far too old for a 12-year-old
  { a: 1245, b: 1308, set: 'estudio', light: 'estGold', tod: 'golden' },  // 9 redrew the face many times
  { a: 1309, b: 1392, set: 'estudio', light: 'estGold', tod: 'golden' },  // 10 short hair to save time
  { a: 1393, b: 1614, set: 'palco', light: 'stageNight', back: 'biblio' }, // 11 the name: Shirato's manga + the legendary ninja
  { a: 1615, b: 1784, set: 'patio', light: 'night' },                    // 12 everything changes: half the story
  { a: 1785, b: 1945, set: 'patio', light: 'night' },                    // 13 yin and yang
  { a: 1946, b: 2185, set: 'estudio', light: 'estNight', tod: 'night' },  // 14 the irony: hardest to draw, and his favourite
  { a: 2186, b: 2276, set: 'estudio', light: 'estNight', tod: 'night' },  // 15 all because of an editor's advice
  { a: 2277, b: N_P - 1, set: 'patio', light: 'night' },                   // 16 would Naruto work without Sasuke? comment
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const MC = document.createElement('canvas').getContext('2d');
const HUD_K = 0.21, HUD_Y = 0.66, HUD_GAP = 0.2;
const FLASHES = [1615];
const KICKS = [[650, 0.8], [1080, 1.0], [1615, 1.3]];
const deskDrawing = (f) => ({ prop: [0, Math.round((1.05 + 0.05 * Math.sin(f * 0.45)) * 20) / 20], hold: 'pencil' });

const stateOld = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: { tod: S.tod, back: S.back }, actors: [], grade: {}, center: [0, 0, -1] };
  const w = st.world, A = st.actors, g = st.grade;
  let CAM = [{ f: 0, pos: [0, 1.6, 4], look: [0, 1.4, 0], fov: 42 }];
  const HUD = []; const H = (s, slot, t0, col = '#ffd43b') => HUD.push({ s, slot, t0, col });
  switch (si) {
    case 0: { // the rival sketch on the desk gets a red cross; pull back: the mangaka, and the editor walking in
      st.dof = f < 70;
      const ed = walkCycle(f, 92, 11), ex = lerp(2.0, 0.42, prog(f, 92, 150));
      A.push(P('mk', 'mk', MKX, SEAT, MKZ, f < 120 ? { expr: 'neutral', look: 0 } : { expr: 'shock', look: 1 }, f, { blob: false }));
      if (f >= 90) A.push(P('ed', 'ed', ex, 0, -2.0, f < 150 ? { mode: 'stroll', phase: ed.phase, expr: 'stern', look: -1 } : { expr: 'stern', look: -1, prop: [0, Math.round((0.55 + 0.12 * Math.sin(f * 0.7)) * gest(f, 150, 8) * 20) / 20] }, f));
      if (f >= 154) { A.push(C('sh', shout('MUDA ISSO!', f / 30), ex - 0.3, 1.72, -1.75, 0.3 * pop(f, 154, 10), { fog: false, order: 6 })); A.push(C('am', angerMark(f / 30), ex + 0.24, 1.66, -1.9, 0.42 * pop(f, 158, 8), { fog: false, order: 6 })); }
      A.push(C('sk', draft(2, prog(f, 22, 52)), -0.1, 0.875, -2.35, 0.26, { lit: true }));
      H('NÃO ERA PRA EXISTIR', 0, 6);
      CAM = [{ f: 0, pos: [0.2, 1.42, -0.7], look: [-0.1, 1.22, -2.35], fov: 40, push: 0.003 },
        { f: 78, dur: 40, pos: [0.5, 1.75, 1.9], look: [0.25, 1.35, -2.4], fov: 44, roll: -0.03, push: 0.0025 }];
      st.center = [0, 0, -2.4];
      break;
    }
    case 1: { // 1999: crane down into the busy office; giant 1999 between the wall and the desks
      w.tod = 'day';
      A.push(T('y99', '1999', -1.0, 1.4, -7.4, 2.3 * pop(f, 196, 16), { col: '#ffd43b', size: 260, w: 1100, h: 420 }));
      for (const [id, k, x, z] of [['s1', 'staffA', -5.4, -6.9], ['s2', 'r2', -2.8, -6.9], ['s3', 'staffB', 2.4, -6.9], ['s4', 'r4', 5.0, -4.8], ['s5', 'r1', -5.4, -4.8]]) A.push(P(id, k, x, SEAT, z, { expr: 'neutral', look: 0, ...deskDrawing(f + x * 10) }, f, { blob: false }));
      const mw = walkCycle(f, 240, 11), mx = lerp(-3.0, -0.75, prog(f, 240, 300));
      A.push(P('mk', 'mk', mx, 0, -0.7, f < 300 ? { mode: 'stroll', phase: mw.phase, expr: 'smile', look: 1 } : { expr: 'grin', look: -1, prop: [0, 0.6] }, f));
      if (f >= 300) A.push(C('sb', storyboard(0), -1.6, 1.0, -1.22, 0.55 * pop(f, 300), { lit: true, order: 3, flat: { rx: -0.05 } }));
      CAM = [{ f: 191, pos: [0.3, 5.6, 8.0], look: [0, 1.6, -5], fov: 44, push: 0.0015 },
        { f: 236, dur: 40, via: [1.0, 3.2, 5.2], pos: [-1.25, 1.7, 4.2], look: [-1.25, 1.42, -1.2], fov: 42, push: 0.0005 }];
      st.center = [0, 0, -3];
      break;
    }
    case 2: { st.dof = true; // the plan: only the hero on the storyboard; "only his"
      A.push(C('sb', storyboard(0), -1.6, 1.0, -1.22, 0.55, { lit: true, order: 3, flat: { rx: -0.05 } }));
      A.push(P('mk', 'mk', -0.75, 0, -0.7, { expr: f < 440 ? 'smile' : 'grin', look: -1, prop: [0, 0.6 + 0.3 * gest(f, 436, 8)] }, f));
      CAM = [{ f: 352, pos: [-1.25, 1.7, 4.2], look: [-1.25, 1.45, -1.2], fov: 42, push: 0.001 },
        { f: 430, dur: 18, pos: [-1.35, 1.65, 0.45], look: [-1.6, 1.6, -1.33], fov: 38, roll: 0.06, push: 0.006 }];
      st.center = [-1, 0, -1];
      break;
    }
    case 3: { st.dof = f > 540; // enter the editor; he points: the advice that changes everything
      const ew = walkCycle(f, 474, 10), ex = lerp(3.6, 0.28, prog(f, 474, 540));
      A.push(C('sb', storyboard(0), -1.6, 1.0, -1.22, 0.55, { lit: true, order: 3, flat: { rx: -0.05 } }));
      A.push(P('mk', 'mk', -0.7, 0, -0.7, { expr: f < 560 ? 'neutral' : 'shock', look: 1 }, f));
      A.push(P('ed', 'ed', ex, 0, -0.7, f < 540 ? { mode: 'stroll', phase: ew.phase, expr: 'stern', look: -1 } : { expr: 'grin', look: -1, prop: [0, 0.95 * gest(f, 556, 10)], ...(f >= 562 ? { hold: 'bulb' } : {}) }, f));
      CAM = [{ f: 474, pos: [0.3, 1.75, 4.6], look: [0.0, 1.4, -0.9], fov: 44, push: 0.0012 },
        { f: 548, dur: 30, pos: [-0.2, 1.6, 3.7], look: [-0.2, 1.4, -0.8], fov: 44, roll: -0.05, push: 0.0012 }];
      st.center = [0, 0, -1];
      break;
    }
    case 4: { st.dof = true; // "Naruto needs a rival": a dashed ? appears next to the hero
      A.push(C('sb', storyboard(1, prog(f, 640, 660)), -1.6, 1.0, -1.22, 0.55, { lit: true, order: 3, flat: { rx: -0.05 } }));
      A.push(P('ed', 'ed', 0.55, 0, -0.7, { expr: 'grin', look: -1, prop: [0, 0.95] }, f));
      H('UM RIVAL', 0, 640);
      CAM = [{ f: 634, pos: [-1.3, 1.6, 1.7], look: [-1.55, 1.45, -1.33], fov: 40, push: 0.004 }];
      st.center = [-1, 0, -1];
      break;
    }
    case 5: { st.dof = true; // the rival didn't exist: piles of manga to study, a thought balloon
      A.push(P('mk', 'mk', MKX, SEAT, MKZ, { expr: f < 760 ? 'nervous' : 'neutral', look: 0, prop: [0, 0.75], hold: 'book' }, f, { blob: false }));
      w.books = 14 * prog(f, 708, 800);   // the pile of mangas grows book by book while he reads, looking for inspiration
      if (f >= 760) A.push(SP('bal', 'balao_pensamento_vazio', MKX + 0.3, 1.8, MKZ + 0.3, 0.8 * pop(f, 760), { fog: false }));
      if (f >= 776) A.push(C('q', fxQ(), MKX + 0.3, 2.13, MKZ + 0.36, 0.16 * pop(f, 776), { fog: false, order: 6 }));
      CAM = [{ f: 704, pos: [0.15, 1.62, 0.25], look: [0.13, 1.12, -2.5], fov: 42, push: 0.0015 },
        { f: 752, dur: 34, pos: [0.4, 1.75, 0.4], look: [MKX + 0.2, 1.6, MKZ], fov: 42, roll: 0.04, push: 0.0025 }];
      st.center = [0, 0, -2.6];
      break;
    }
    case 6: { // the recipe: warm hero on the sunny side, cold genius on the snowy side
      st.dof = f < 950;
      A.push(P('pr', 'prota', -0.85, 0, -1.3, { expr: 'grin', look: 1, prop: [0, 0.9] }, f));
      if (f >= 900) A.push(P('rv', 'rival', 0.85, 0, -1.3, { expr: 'stern', look: -1 }, f, { scale: pop(f, 900, 12) }));
      if (f >= 914) A.push(C('fr', frost(f / 40), 0.85, 0.3, -1.0, 0.75 * pop(f, 914), { fog: false, order: 5, glow: 1.2 }));
      CAM = [{ f: 857, pos: [-0.75, 1.5, 2.2], look: [-0.85, 1.2, -1.3], fov: 40, push: 0.002 },
        { f: 896, dur: 30, pos: [0.75, 1.5, 2.0], look: [0.85, 1.2, -1.3], fov: 40, roll: -0.04, push: 0.0025 },
        { f: 950, dur: 36, pos: [0, 1.6, 5.2], look: [0, 1.25, -1.3], fov: 44, push: 0.001 }];
      st.center = [0, 0, -1.3];
      break;
    }
    case 7: { st.dof = true; // the nightmare: the crumpled pile grows, kick on the word
      A.push(P('mk', 'mk', MKX, SEAT, MKZ, { expr: f < 1075 ? 'nervous' : 'pained', look: 0, prop: [0, 0.95] }, f, { blob: false }));
      A.push(SP('pile', 'pilha_rascunhos_amassados', 1.0, 0, -1.9, 0.35 + 0.35 * prog(f, 1030, 1110), { lit: true }));
      if (f >= 1080) A.push(C('sw', sweatDrop(), MKX + 0.27, 1.5, MKZ + 0.25, 0.16 * pop(f, 1080), { fog: false, order: 6 }));
      CAM = [{ f: 1025, pos: [0.9, 1.55, 0.6], look: [MKX, 1.45, MKZ], fov: 42, push: 0.007 },
        { f: 1060, dur: 30, pos: [0.6, 1.6, 0.3], look: [MKX, 1.5, MKZ], fov: 40, roll: 0.06, push: 0.006 }];
      st.center = [0, 0, -2.6];
      break;
    }
    case 8: { st.dof = true; // the drafts: too old for twelve -> red crosses
      const k = f < 1180 ? 0 : 1, x = k === 0 ? prog(f, 1150, 1172) : prog(f, 1205, 1228);
      A.push(C('df', draft(k, x), -0.1, 0.875, -2.35, 0.3 * (k === 0 ? pop(f, 1116) : pop(f, 1180, 10)), { lit: true }));
      A.push(SP('pile', 'pilha_rascunhos_amassados', 1.0, 0, -1.9, 0.7, { lit: true }));
      CAM = [{ f: 1116, pos: [-0.05, 1.32, -1.0], look: [-0.1, 1.1, -2.35], fov: 40, push: 0.004 }];
      st.center = [0, 0, -2.2];
      break;
    }
    case 9: { st.dof = true; // redrew the face again and again
      const k = Math.floor((f - 1245) / 9) % 2;
      A.push(P('mk', 'mk', MKX, SEAT, MKZ, { expr: 'pained', look: 0, ...deskDrawing(f) }, f, { blob: false }));
      A.push(C('df', draft(k, 0), -0.1, 0.875, -2.35, 0.26, { lit: true }));
      A.push(SP('er', 'lapis_e_borracha', 0.18, 0.875, -2.2, 0.18, { roll: 0.3 * Math.sin(f * 0.8) }));
      A.push(SP('pile', 'pilha_rascunhos_amassados', 1.0, 0, -1.9, 0.75, { lit: true }));
      CAM = [{ f: 1245, pos: [-0.6, 1.6, -0.5], look: [-0.15, 1.2, -2.5], fov: 42, roll: 0.05, push: 0.004 }];
      st.center = [0, 0, -2.4];
      break;
    }
    case 10: { st.dof = true; // short hair to save time: the clock spins, the final young face appears
      A.push(P('mk', 'mk', MKX, SEAT, MKZ, { expr: f < 1350 ? 'nervous' : 'smile', look: 0, prop: [0, 0.6] }, f, { blob: false }));
      A.push(C('ck', clockCard(f / 12), 0.17, 0.875, -2.22, 0.22 * pop(f, 1312), { lit: true }));
      A.push(C('df', draft(3, 0), -0.1, 0.875, -2.35, 0.3 * pop(f, 1340, 12), { lit: true }));
      if (f >= 1352 && f < 1372) A.push(C('sp', sparkle(prog(f, 1352, 1372)), 0.22, 1.2, -2.25, 0.3, { fog: false, glow: 1.3 }));
      CAM = [{ f: 1309, pos: [0.15, 1.85, -0.1], look: [-0.05, 1.3, -2.6], fov: 42, push: 0.003 }];
      st.center = [0, 0, -2.4];
      break;
    }
    case 11: { // the name: two pedestals in front of a painted library; fly from the old book to the scroll
      w.peds = true; st.dof = true;
      A.push(C('ob', oldBook(), -1.6, 1.12, -1.6, 0.62 * pop(f, 1449), { lit: true }));
      if (f >= 1525) A.push(C('ns', ninjaScroll(), 1.6, 1.12, -1.6, 0.6 * pop(f, 1525), { lit: true }));
      CAM = [{ f: 1393, pos: [0, 2.0, 4.2], look: [0, 1.6, -1.6], fov: 44, push: 0.002 },
        { f: 1440, dur: 26, pos: [-1.3, 1.75, 1.2], look: [-1.6, 1.6, -1.6], fov: 40, push: 0.003 },
        { f: 1514, dur: 34, via: [0, 2.2, 1.8], pos: [1.3, 1.75, 1.3], look: [1.6, 1.55, -1.6], fov: 40, roll: -0.04, push: 0.003 }];
      st.center = [0, 0, -1.6];
      break;
    }
    case 12: { // everything changes: flash, the two boys face each other across the plaza
      A.push(P('pr', 'prota', -0.75, 0, 0.3, { expr: 'grin', look: 1 }, f));
      A.push(P('rv', 'rival', 0.75, 0, 0.3, { expr: 'stern', look: -1 }, f));
      CAM = [{ f: 1615, pos: [0, 2.4, 6.5], look: [0, 1.2, 0], fov: 44, roll: 0.08, push: 0.004 },
        { f: 1676, dur: 40, pos: [0, 1.6, 6.0], look: [0, 1.15, 0.3], fov: 42, push: 0.001 }];
      st.center = [0, 0, 0];
      break;
    }
    case 13: { // yin and yang: crane up over the giant symbol, one boy on each half
      A.push(P('pr', 'prota', 0.8, 0, -0.7, { expr: 'smile', look: -1 }, f));   // orange boy on the dark half, black-clad rival on the light half (contrast)
      A.push(P('rv', 'rival', -0.8, 0, 0.7, { expr: f < 1870 ? 'stern' : 'smile', look: 1 }, f));
      H('YIN E YANG', 0, 1790);
      CAM = [{ f: 1785, pos: [0, 2.4, 7.2], look: [0, 0.8, 0], fov: 44, push: 0.0008 },
        { f: 1800, dur: 40, pos: [0.4, 9.5, 5.6], look: [0, 0, 0], fov: 46, push: 0.0015 },
        { f: 1866, dur: 40, via: [6.5, 6, 4.5], pos: [5.4, 4.2, 5.4], look: [0, 0.6, 0], fov: 44, roll: -0.05, push: 0.001 }];
      st.center = [0, 0, 0];
      break;
    }
    case 14: { st.dof = true; // the irony: hardest to draw (sweat) ... and his favourite (heart)
      const fav = f >= 2123;
      A.push(P('mk', 'mk', MKX, SEAT, MKZ, fav ? { expr: 'grin', look: 0, prop: [0, 0.65] } : { expr: 'nervous', look: 0, ...deskDrawing(f) }, f, { blob: false }));
      if (!fav && f >= 2000) A.push(C('sw', sweatDrop(), MKX + 0.27, 1.5, MKZ + 0.25, 0.16 * pop(f, 2000), { fog: false, order: 6 }));
      if (fav) A.push(C('dk', draft(2, 0), 0.13, 0.875, -2.3, 0.22 * pop(f, 2123, 10), { lit: true }));   // he lifts the finished sketch onto the board
      if (fav) A.push(C('ht', heart(prog(f, 2128, 2140)), MKX - 0.3, 1.42, MKZ + 0.3, 0.28 * pop(f, 2128), { fog: false, glow: 1.1, order: 6 }));
      CAM = [{ f: 1946, pos: [0.3, 1.5, -0.4], look: [-0.1, 1.15, -2.4], fov: 42, push: 0.003 },
        { f: 1990, dur: 36, pos: [0.7, 1.65, 0.2], look: [MKX, 1.5, MKZ], fov: 42, roll: 0.04, push: 0.0025 },
        { f: 2118, dur: 20, pos: [0.5, 1.7, 0.2], look: [MKX + 0.05, 1.55, MKZ], fov: 40, push: 0.002 }];
      st.center = [0, 0, -2.6];
      break;
    }
    case 15: { // all because of an editor's advice: pull back, the editor in the doorway with the bulb
      A.push(P('mk', 'mk', MKX, SEAT, MKZ, { expr: 'grin', look: 1, prop: [0, 0.65] }, f, { blob: false }));
      A.push(C('dk', draft(2, 0), 0.13, 0.875, -2.3, 0.22, { lit: true }));   // the finished sketch standing on the board, clear of the manga pile
      A.push(P('ed', 'ed', 1.0, 0, -1.9, { expr: 'grin', look: -1, prop: [0, 0.9], ...(f >= 2196 ? { hold: 'bulb' } : {}) }, f));
      CAM = [{ f: 2186, pos: [0.4, 1.8, 2.4], look: [0.4, 1.5, -2.5], fov: 46, push: 0.0005 },
        { f: 2190, dur: 50, pos: [0.45, 1.85, 3.4], look: [0.4, 1.4, -2.4], fov: 46, push: 0.0008 }];
      st.center = [0, 0, -2.4];
      break;
    }
    case 16: { // the question: both boys, a big ?, then COMENTA AÍ
      const pt = f >= 2386;   // COMENTA AÍ: both point at the viewer
      // COMENTA AÍ: the loud one waves at the viewer, the cool one turns to camera with a small raised-hand greeting
      A.push(P('pr', 'prota', -0.55, 0, 0.2, pt ? { expr: 'laugh', look: 0, wave: Math.round(Math.sin((f - 2386) * 0.35) * 4) / 4 } : { expr: f < 2320 ? 'smile' : 'shock', look: 1 }, f));
      A.push(P('rv', 'rival', 0.55, 0, 0.2, pt ? { expr: 'smile', look: 0, prop: [0, Math.round(0.25 * gest(f, 2392, 10) * 20) / 20] } : { expr: 'stern', look: -1 }, f));
      if (f >= 2322 && f < 2392) A.push(C('q', fxQ(), 0, 1.75, 0.6, 0.38 * pop(f, 2322), { fog: false, order: 6 }));
      if (f >= 2392) H('COMENTA AÍ', 'c', 2395);
      CAM = [{ f: 2277, pos: [0, 1.3, 5.0], look: [0, 1.45, 0.2], fov: 42, push: 0.0008 }];
      g.fade = prog(f, 2440, N_P - 1);
      st.center = [0, 0, 0.2];
      break;
    }
  }
  if (S.set === 'estudio' && si > 5) w.books = 14;   // the studied mangas stay on the desk
  if (si >= 12) g.gam = 1.24;   // night acts: lift the mids with gamma (round 3)
  st.cam = shotCam(CAM, f, KICKS.filter(([k0]) => k0 >= S.a && k0 <= S.b)); st.cut = f === S.a;
  if (window.CAMOVR) st.cam = { pos: window.CAMOVR.pos, look: window.CAMOVR.look, fov: window.CAMOVR.fov ?? 44, roll: 0 };   // cover backgrounds
  const pos = st.cam.pos, look = st.cam.look;
  { // screen-anchored titles: same size and height on every shot
    const d = 1.0, th = Math.tan(st.cam.fov * Math.PI / 360);
    let fx = look[0] - pos[0], fy = look[1] - pos[1], fz = look[2] - pos[2]; const fl = Math.hypot(fx, fy, fz); fx /= fl; fy /= fl; fz /= fl;
    let rx = -fz, rz = fx; const rl = Math.hypot(rx, rz) || 1; rx /= rl; rz /= rl;
    const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
    if (!window.NOHUD) HUD.forEach(({ s, slot, t0, col }) => {
      const big = slot === 'c'; let fs = 220; MC.font = `${fs}px Anton`; while (MC.measureText(s).width > 1480 && fs > 120) { fs -= 8; MC.font = `${fs}px Anton`; }
      const card = txt(s, { col, w: 1700, size: fs, h: 352 }), sc = HUD_K * d * th * pop(f, t0, big ? 12 : 14) * (big ? 1.75 * (1 + 0.035 * Math.sin((f - t0) * 0.25)) : 1);
      const yc = (big ? 0.12 : HUD_Y - slot * HUD_GAP) * d * th - card.dh * 0.00225 * sc / 2;
      A.push({ id: 'hud' + slot + s, x: pos[0] + fx * d + ux * yc, y: pos[1] + fy * d + uy * yc, z: pos[2] + fz * d + uz * yc, scale: sc, blob: false, fog: false, order: 8, face: true, ...card });
    });
  }
  for (const fl of FLASHES) if (f >= fl && f < fl + 5) g.flash = Math.max(g.flash ?? 0, 0.45 * (1 - (f - fl) / 5));
  return st;
};

// ---- time remap: the user re-recorded the narration (2332 frames). New frame -> plan frame, piecewise linear between
// the start/end of every phrase in both recordings, so every beat still lands on its word. Fractional plan frames are fine.
const ANCH = [[0, 0], [71.82, 66.75], [83.28, 84.09], [145.59, 163.32], [164.7, 190.86], [229.65, 229.92], [242.7, 241.53], [329.4, 334.83], [349.38, 352.11], [369.99, 380.01], [415.71, 435.81], [423.78, 440.4], [441.33, 448.89], [459.66, 474.18], [504.24, 509.79], [537.66, 547.68], [549.69, 558.96], [601.17, 611.97], [614.73, 634.08], [662.4, 675.33], [678.42, 703.95], [726.3, 745.17], [735.87, 757.65], [823.08, 846.0], [831.06, 860.04], [869.91, 902.52], [882.93, 913.89], [903.3, 940.98], [920.25, 956.43], [973.56, 1002.99], [995.85, 1025.46], [1060.14, 1097.64], [1070.52, 1116.03], [1165.68, 1228.5], [1175.64, 1244.94], [1249.89, 1301.58], [1252.41, 1309.17], [1286.46, 1365.3], [1303.05, 1393.38], [1353.69, 1437.33], [1361.7, 1448.88], [1389.96, 1475.46], [1392.84, 1483.26], [1418.34, 1510.98], [1424.28, 1524.63], [1483.29, 1586.31], [1502.88, 1615.29], [1548.93, 1652.31], [1562.67, 1676.49], [1651.11, 1769.07], [1666.92, 1785.24], [1723.32, 1851.72], [1734.78, 1867.59], [1791.81, 1918.44], [1813.38, 1945.95], [1836.18, 1970.13], [1851.87, 1986.03], [1960.02, 2106.24], [1978.89, 2122.83], [2026.86, 2160.9], [2048.25, 2185.77], [2106.75, 2252.52], [2125.71, 2277.12], [2143.56, 2304.03], [2157.63, 2319.0], [2239.38, 2376.39], [2252.52, 2394.69], [2265.9, 2408.4], [2331, 2473]];
export const N = 2332;
export const toPlan = (n) => { if (n <= ANCH[0][0]) return ANCH[0][1]; for (let i = 1; i < ANCH.length; i++) if (n <= ANCH[i][0]) { const [x0, y0] = ANCH[i - 1], [x1, y1] = ANCH[i]; return y0 + (y1 - y0) * (n - x0) / (x1 - x0); } return ANCH[ANCH.length - 1][1]; };
export const state = (n) => {
  let m = toPlan(n); const sa = shotAt(m)[1].a; if (m < sa) m = sa;   // fractional frame in the gap between two shots: start of the new shot
  const st = stateOld(m);
  st.cut = n === 0 || shotAt(m)[0] !== shotAt(toPlan(n - 1))[0];
  return st;
};
