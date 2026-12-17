// Shot plan for "O Pikachu era o plano B" (motor v2) — 30 fps, voice 72.85 s + tail.
// Two ORIGINAL plush mascots carry the story: a pink rounded star (Clefairy's colours) and a yellow mochi with a zigzag
// antenna (Pikachu's colours). Shapes, faces and props are our own; the names appear only in the narration.
import { person, txt, fxQ, sparkle, sweatDrop, plate, mic, sayBubble, fxBurstCard } from './cast.js';
import { typeBadge, thumbs, pinkStar, yelBall, yelGhost, yearCard, betBoard, mangaPage, PANELS, toyBox, bag, notebook, tvScreen, lupa, crown, colorCard, rumorBubble, bigStamp, voiceMap, recSign, doorPlate, scriptStand, phones } from './pika.js';
import { LOOKS } from './engine.js';
import { shotCam, blinkAt } from './camera.js';
import { POD, TABLE, PAGE, SHELF, TV, BENCH, STU } from './world.js';

export const N = 2236;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (f, a, b) => cl((f - a) / (b - a));
const back = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const pop = (f, a, d = 14) => back(prog(f, a, a + d));
const ease = (t) => t * t * (3 - 2 * t);

export const LIGHTS = {
  dark: { sky: '#6a78c0', ground: '#0a0a20', hemi: 0.75, sun: '#fff0d0', sunI: 1.0, az: 10, el: 70, fog: '#0c0f22', bg: '#0c0f22', fogNear: 30, fogFar: 80, shadowSize: 5 },
  office: { ...LOOKS.interiorWarm, sky: '#fff4e4', hemi: 1.25, sunI: 1.4, az: 30, el: 55, fog: '#e0d8d0', bg: '#e0d8d0', fogNear: 25, fogFar: 80, shadowSize: 7 },
  gallery: { sky: '#c8c0ff', ground: '#3a3060', hemi: 1.15, sun: '#fff0d8', sunI: 1.2, az: 10, el: 60, fog: '#2a3058', bg: '#2a3058', fogNear: 20, fogFar: 60, shadowSize: 6 },
  store: { ...LOOKS.interiorWarm, sky: '#fffaf0', hemi: 1.35, sunI: 1.3, az: 20, el: 70, fog: '#f0e6d4', bg: '#f0e6d4', fogNear: 18, fogFar: 60, shadowSize: 8 },
  room: { ...LOOKS.interiorWarm, sky: '#fff4e4', hemi: 1.25, sunI: 1.4, az: 35, el: 58, fog: '#e9d8c0', bg: '#e9d8c0', fogNear: 25, fogFar: 80, shadowSize: 6 },
  roomNight: { ...LOOKS.interiorNight, hemi: 1.2, sunI: 1.2, shadowSize: 6 },
  day: { ...LOOKS.day, shadowSize: 12 },
  golden: { ...LOOKS.golden, shadowSize: 12 },
  studio: { ...LOOKS.interiorNight, hemi: 1.25, sunI: 1.2, shadowSize: 6 },
  map: { sky: '#9aa8ff', ground: '#1a2050', hemi: 1.2, sun: '#ffffff', sunI: 0.8, az: 0, el: 60, fog: '#0e1640', bg: '#0e1640', fogNear: 30, fogFar: 90, shadowSize: 4 },
};
const SIL = '#161a36';
const P = (id, k, x, y, z, o = {}, f = 0, extra = {}) => {
  const seed = id.length * 7 + id.charCodeAt(0);
  const dy = 0.005 * Math.sin(f * 0.11 + seed), roll = 0.01 * Math.sin(f * 0.07 + seed * 2);
  const spec = person(k, { blink: blinkAt(f, seed), ...o });
  return { id, k, x, y: y + dy, z, scale: extra.scale ?? 1, roll: (extra.roll ?? 0) + roll, blob: true, blobY: y, ...spec, ...extra, key: spec.key };
};
const C = (id, card, x, y, z, sc, extra = {}) => ({ id, x, y, z, scale: sc, blob: false, order: 4, ...card, ...extra });
// plush mascots: 'pk' pink star (card 500x520), 'yb' yellow mochi (card 500x560); idle wobble + blink
const M = (id, kind, x, y, z, s, o = {}, f = 0, extra = {}) => {
  const seed = id.charCodeAt(0) * 3 + id.length;
  const card = (kind === 'pk' ? pinkStar : yelBall)({ blink: blinkAt(f, seed) > 0.5 ? 1 : 0, wob: Math.round((0.05 * Math.sin(f * 0.13 + seed)) * 50) / 50, ...o });
  const hop = o.hop ? Math.abs(Math.sin(f * 0.32 + seed)) * 0.06 : 0;
  return { id, x, y: y + hop, z, scale: s, blob: true, blobW: 1.0, blobY: y, lit: true, order: 2, ...card, ...extra };
};
const pageXY = (u, v) => [PAGE.x + (u - 530) * 0.00225 * PAGE.s, PAGE.y + (2000 - v) * 0.00225 * PAGE.s];

const SHOTS = [
  { a: 0, b: 100, set: 'dark', light: 'dark' },            // 0 hook: the famous mascot was plan B (silhouette on step 2)
  { a: 101, b: 184, set: 'dark', light: 'dark' },          // 1 "Sério": light on, the yellow one on step 2, step 1 empty
  { a: 185, b: 327, set: 'office', light: 'office' },      // 2 1996 office: calendar -> executives -> the bets board
  { a: 328, b: 416, set: 'office', light: 'office' },      // 3 the pink star lands on the table: Clefairy
  { a: 417, b: 525, set: 'manga', light: 'gallery' },      // 4 the first manga: she walked beside the hero
  { a: 526, b: 609, set: 'manga', light: 'gallery' },      // 5 jokes / mess / stole the scene (panel to panel)
  { a: 610, b: 691, set: 'manga', light: 'gallery' },      // 6 exactly the role the yellow one would play (dashed ghost)
  { a: 692, b: 817, set: 'store', light: 'store' },        // 7 toys, backpacks, notebooks: pink vs yellow
  { a: 818, b: 938, set: 'tvroom', light: 'room' },        // 8 then the anime: the TV had one slot
  { a: 939, b: 994, set: 'tvroom', light: 'roomNight' },   // 9 "é aí que tudo muda" (dramatic push on the slot)
  { a: 995, b: 1063, set: 'patio', light: 'day' },         // 10 recess: kids crowd the yellow one
  { a: 1064, b: 1131, set: 'patio', light: 'day' },        // 11 boys liked it, girls too
  { a: 1132, b: 1227, set: 'store', light: 'store' },      // 12 the yellow seen from the other end of the store
  { a: 1228, b: 1319, set: 'patio', light: 'golden', tod: 'golden' }, // 13 the bench: the pink star on the reserves bench
  { a: 1320, b: 1506, set: 'patio', light: 'golden', tod: 'golden' }, // 14 the rumour: gossip balloon -> BOATO stamp
  { a: 1507, b: 1591, set: 'studio', light: 'studio' },    // 15 the detail nobody notices (magnifier)
  { a: 1592, b: 1650, set: 'studio', light: 'studio' },    // 16 it only says its own name
  { a: 1651, b: 1798, set: 'mapa', light: 'map' },         // 17 same original voice in every dub, Brazil too
  { a: 1799, b: 1935, set: 'studio', light: 'studio' },    // 18 the voice: door plate, mic, recording light
  { a: 1936, b: 2086, set: 'dark', light: 'dark' },        // 19 the reserve now on step 1 with the crown
  { a: 2087, b: N - 1, set: 'patio', light: 'golden', tod: 'golden' }, // 20 which one would you pick? kids with colours, COMENTA AÍ
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const MC = document.createElement('canvas').getContext('2d');
const HUD_K = 0.21, HUD_Y = 0.66, HUD_GAP = 0.2;
const FLASHES = [944];
const KICKS = [[345, 0.5], [944, 0.8], [1494, 1.0], [1972, 0.7]];
const PK = 0.47, YB = 0.45;   // plush card scales (~0.55 m tall)

export const state = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: { tod: S.tod ?? 'day' }, actors: [], grade: {}, center: [0, 0, 0] };
  const w = st.world, A = st.actors, g = st.grade;
  let CAM = [{ f: S.a, pos: [0, 1.4, 4], look: [0, 1, 0], fov: 50 }];
  const HUD = []; const H = (s, slot, t0, col = '#ffd43b') => HUD.push({ s, slot, t0, col });
  switch (si) {
    case 0: case 1: { // the podium in the dark: the yellow mochi on step 2, step 1 empty
      const lit = f >= 104;
      w.spot = lit ? '2' : 'none';
      A.push(M('y', 'yb', POD.x2, POD.h2, POD.z, YB, { expr: f < 150 ? 'nervous' : 'sad', look: f >= 140 ? 1 : 0 }, f, lit ? {} : { color: SIL, lit: false }));
      if (f >= 138) A.push(C('q', fxQ(), POD.x1, POD.h1 + 0.25 + 0.03 * Math.sin(f * 0.2), POD.z, 0.22 * pop(f, 138, 10), { order: 6, fog: false, lit: false }));
      if (f >= 8 && f < 128) H('PLANO B?', 0, 8);
      CAM = si === 0 ? [{ f: 0, pos: [-0.2, 1.2, 6.5], look: [-0.15, 0.7, 0], fov: 40, push: 0.003 }, { f: 40, dur: 56, pos: [-0.6, 0.95, 3.4], look: [-0.7, 0.72, 0], fov: 40, roll: 0.04, push: 0.002 }]
        : [{ f: 101, pos: [-0.7, 0.9, 3.0], look: [-0.72, 0.7, 0], fov: 40, push: 0.003 }, { f: 126, dur: 30, pos: [-0.15, 1.1, 3.9], look: [-0.15, 0.85, 0], fov: 50, push: 0.002 }];
      g.vig = 0.55; st.center = [0, 0, 0]; st.dof = si === 1 && f < 130;
      break;
    }
    case 2: { // 1996: the wall calendar, the executives, the bets board (red circle around the pink photo)
      A.push(C('yr', yearCard('1996'), -3.4, 1.5, -3.57, 0.8, { flat: {}, order: 3, lit: false }));
      A.push(C('bd', betBoard(prog(f, 284, 318)), -1.2, 1.5, -3.57, 0.9, { flat: {}, order: 3, lit: false }));
      const ex = [['e1', 'staffA', 0.35], ['e2', 'editorA', 1.15], ['e3', 'staffB', 1.95]];
      for (const [id, k, x] of ex) A.push(P(id, k, x, 0, TABLE.z - 1.05, { expr: f < 284 ? 'neutral' : 'smile', look: f >= 284 ? -1 : 0 }, f));
      CAM = [{ f: 185, pos: [-3.3, 2.0, -0.9], look: [-3.4, 2.05, -3.6], fov: 44, push: 0.003 },
        { f: 240, dur: 30, pos: [0.3, 1.55, 3.4], look: [0.3, 1.25, -1.6], fov: 52, push: 0.002 },
        { f: 280, dur: 26, pos: [-1.3, 2.3, -0.3], look: [-1.25, 2.3, -3.6], fov: 48, push: 0.003 }];
      st.center = [0, 0, -1.5];
      break;
    }
    case 3: { // the pink star drops on the table, a name plate, the executives light up
      const drop = ease(prog(f, 330, 345)), ty = TABLE.y;
      A.push(M('p', 'pk', -0.8, lerp(ty + 1.6, ty, drop), TABLE.z - 0.1, PK, { expr: f < 346 ? 'shock' : 'happy', wave: f >= 360 ? 0.5 + 0.5 * Math.sin(f * 0.3) : undefined }, f, { blob: drop > 0.95 }));
      if (f >= 346 && f < 372) A.push(C('sp', sparkle(prog(f, 346, 372)), -0.8, ty + 0.25, TABLE.z, 1.2, { order: 6, lit: false, glow: true }));
      A.push(C('pl', plate('CLEFAIRY'), -0.8, ty + 0.005, TABLE.z + 0.45, 0.3 * pop(f, 352, 12), { order: 5, lit: false }));
      const ex = [['e1', 'staffA', 0.35], ['e2', 'editorA', 1.15], ['e3', 'staffB', 1.95]];
      for (const [id, k, x] of ex) A.push(P(id, k, x, 0, TABLE.z - 1.05, { expr: f < 346 ? 'shock' : 'grin', look: -1 }, f));
      A.push(C('bd', betBoard(1), -1.2, 1.5, -3.57, 0.9, { flat: {}, order: 3, lit: false }));
      CAM = [{ f: 328, pos: [-0.5, 1.4, 1.9], look: [-0.5, 1.15, -1.2], fov: 52, push: 0.003 },
        { f: 372, dur: 30, pos: [-1.4, 1.15, 0.9], look: [-0.7, 1.0, -1.0], fov: 46, roll: -0.03, push: 0.003 }];
      st.dof = f > 380; st.center = [0, 0, -1];
      break;
    }
    case 4: case 5: case 6: { // the manga page: wide -> panel 0 -> 1 -> 2 -> 3 -> pull back with the dashed ghost
      const hl = f < 458 ? -1 : f < 526 ? 0 : f < 543 ? 1 : f < 574 ? 2 : 3;
      A.push(C('pg', mangaPage(si === 6 ? -1 : hl), PAGE.x, PAGE.y, PAGE.z, PAGE.s, { flat: {}, order: 2, lit: false }));
      const pc = (i) => { const [x, y, w2, h] = PANELS[i]; return pageXY(x + w2 / 2, y + h / 2); };
      const at = (i, d, fov = 44) => { const [x, y] = pc(i); return { pos: [x + 0.15, y + 0.05, PAGE.z + d], look: [x, y, PAGE.z], fov }; };
      if (si === 4) CAM = [{ f: 417, pos: [0.4, 1.7, 3.4], look: [0, 2.0, PAGE.z], fov: 56, push: 0.002 }, { f: 456, dur: 30, ...at(0, 2.2), push: 0.002 }];
      if (si === 5) CAM = [{ f: 526, ...at(0, 2.2) }, { f: 527, dur: 14, ...at(1, 1.7, 42), push: 0.002 }, { f: 544, dur: 16, ...at(2, 1.7, 42), push: 0.002 }, { f: 575, dur: 18, ...at(3, 2.2, 44), roll: 0.03, push: 0.002 }];
      if (si === 6) {
        const [gx, gy] = pageXY(790, 1935);
        A.push(C('gh', yelGhost(prog(f, 618, 640)), gx, gy, PAGE.z + 0.06, 0.5 * pop(f, 618, 14), { flat: {}, order: 5, lit: false }));
        CAM = [{ f: 610, ...at(3, 2.2, 44) }, { f: 611, dur: 34, pos: [0.25, 1.4, PAGE.z + 3.0], look: [0.05, 1.1, PAGE.z], fov: 46, push: 0.002 }];
      }
      st.center = [0, 0, -2];
      break;
    }
    case 7: { // the front shelves: pink unit (left) vs yellow unit (right): boxes, backpacks, notebooks
      const zc = SHELF.z + 0.06;
      for (const [s, kind] of [[-1, 'pink'], [1, 'yel']]) for (let i = 0; i < 4; i++) {
        const x = s * 1.6 + (i - 1.5) * 0.68;
        A.push(C(`b${s}${i}`, toyBox(kind), x, SHELF.ys[0] + 0.035, zc, 0.55, { flat: {}, order: 3, lit: true }));
        A.push(C(`g${s}${i}`, bag(kind), x, SHELF.ys[1] + 0.035, zc, 0.5, { flat: {}, order: 3, lit: true }));
        A.push(C(`n${s}${i}`, notebook(kind), x, SHELF.ys[2] + 0.035, zc, 0.5, { flat: {}, order: 3, lit: true }));
      }
      A.push(C('vs', txt('VS', { w: 500, h: 360, size: 230, col: '#ffd43b', stroke: 26 }), 0, 1.15, -1.7, 0.5 * pop(f, 706, 12), { order: 6, lit: false }));
      CAM = [{ f: 692, pos: [-1.8, 1.0, 1.6], look: [-1.7, 0.8, SHELF.z], fov: 48, push: 0.002 },
        { f: 730, dur: 34, pos: [1.7, 1.0, 1.6], look: [1.7, 0.8, SHELF.z], fov: 48, push: 0.002 },
        { f: 768, dur: 30, pos: [0.0, 1.6, 3.4], look: [0.0, 1.35, SHELF.z], fov: 56, push: 0.002 }];
      st.center = [0, 0, -1.5];
      break;
    }
    case 8: case 9: { // the TV: one slot only; both plushes on the rug look up at it
      const t = f / 30;
      A.push(C('tv', tvScreen(0, t), TV.x, TV.y - 0.375, TV.z, 0.5556, { flat: {}, order: 3, lit: false, glow: 1.1 }));
      A.push(M('p', 'pk', -0.38, 0, -1.5, PK, { expr: si === 9 ? 'shock' : 'smile', look: 1 }, f));
      A.push(M('y', 'yb', 0.38, 0, -1.5, YB, { expr: si === 9 ? 'shock' : 'smile', look: -1 }, f));
      if (si === 8 && f >= 880) H('1 ROSTO SÓ', 0, 880);
      CAM = si === 8 ? [{ f: 818, pos: [1.6, 1.3, 2.6], look: [0, 0.95, -1.8], fov: 54, push: 0.002 }, { f: 860, dur: 30, pos: [0.15, 1.05, 1.5], look: [0, 0.85, -2.1], fov: 56, push: 0.003 }]
        : [{ f: 939, pos: [0.15, 1.05, 1.4], look: [0, 0.85, -2.1], fov: 56, roll: 0.07, push: 0.006 }];
      if (si === 9) { g.vig = 0.45; }
      st.center = [0, 0, -1.6];
      break;
    }
    case 10: case 11: { // recess: kids crowd the yellow mochi; then a boy and a girl give it a thumbs up (cards raised)
      const cx = -1.5, cz = -0.9;
      A.push(M('y', 'yb', cx, 0, cz + 0.2, YB, { expr: 'happy', hop: true, wave: 0.5 + 0.5 * Math.sin(f * 0.3) }, f));
      const kids = [['k1', 'kidA', cx - 1.1, cz - 0.5, 1], ['k2', 'kidB', cx + 1.1, cz - 0.4, -1], ['k3', 'kidC', cx - 0.5, cz - 1.0, 1], ['k4', 'kidE', cx + 0.6, cz - 1.1, -1]];
      for (const [id, k, x, z, lk] of kids) {
        const cheer = si === 11 ? (id === 'k1' && f < 1099) || (id === 'k2' && f >= 1099) : true;
        A.push(P(id, k, x, 0, z, { expr: cheer ? 'grin' : 'smile', look: lk, armsUp: si === 10 ? 0.6 + 0.4 * Math.sin(f * 0.3 + x) : undefined, prop: si === 11 && cheer ? [0, 0.35] : null }, f, { y: si === 10 ? 0.04 * Math.abs(Math.sin(f * 0.3 + x * 2)) : 0 }));
      }
      if (si === 11) { const who = f < 1099 ? kids[0] : kids[1]; A.push(C('th', thumbs(), who[2] + 0.32, 0.95, who[3] + 0.1, 0.55 * pop(f, f < 1099 ? 1066 : 1100, 10), { order: 6, lit: true })); }
      CAM = si === 10 ? [{ f: 995, pos: [cx + 0.3, 1.35, cz + 4.0], look: [cx, 0.8, cz - 0.4], fov: 54, push: 0.002 }, { f: 1030, dur: 30, pos: [cx - 0.2, 0.55, cz + 2.4], look: [cx, 0.6, cz - 0.5], fov: 54, roll: 0.03, push: 0.003 }]
        : [{ f: 1064, pos: [cx - 0.8, 1.05, cz + 2.7], look: [cx - 1.0, 0.95, cz - 0.5], fov: 48, push: 0.003 }, { f: 1092, dur: 28, pos: [cx + 1.0, 1.05, cz + 2.7], look: [cx + 1.1, 0.95, cz - 0.4], fov: 48, push: 0.003 }];
      st.dof = si === 11; st.center = [cx, 0, cz];
      break;
    }
    case 12: { // the long aisle: pink boxes close by, the yellow box glowing at the far end; the camera backs away
      const X = SHELF.aisleX;
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {
        const z = -4 - i * 3.6 + (j - 1.5) * 0.8;
        for (const [s, ry] of [[-1, Math.PI / 2], [1, -Math.PI / 2]]) {
          const kind = (i + j + (s > 0 ? 1 : 0)) % 3 === 0 ? 'yel' : 'pink';
          for (const r of [0, 1]) A.push(C(`a${i}${j}${s}${r}`, toyBox(i < 2 ? 'pink' : kind), X + s * (1.6 - 0.06), SHELF.ys[r] + 0.035, z, 0.5, { flat: { ry }, order: 3, lit: true }));
        }
      }
      w.endGlow = 0.35 + 0.25 * (0.5 + 0.5 * Math.sin(f * 0.15));
      A.push(C('end', toyBox('yel'), X, 0.8, SHELF.endZ + 0.2, 1.0, { flat: {}, order: 4, lit: false, glow: 1.15 }));
      A.push(C('esp', sparkle(((f - 1132) % 40) / 40), X + 0.6, 1.7, SHELF.endZ + 0.4, 1.0, { order: 6, lit: false, glow: true }));
      CAM = [{ f: 1132, pos: [X, 1.45, -8], look: [X, 1.35, SHELF.endZ], fov: 46, push: 0 }, { f: 1133, dur: 80, pos: [X, 1.5, -1.5], look: [X, 1.3, SHELF.endZ], fov: 46, push: 0.002 }];
      st.center = [X, 0, -10];
      break;
    }
    case 13: { // the reserves bench at sunset: the pink star alone, sad, a sweat drop
      const by = 0.475;
      A.push(M('p', 'pk', BENCH.x, by, BENCH.z + 0.02, PK, { expr: f < 1250 ? 'nervous' : 'sad', look: -1 }, f, { blobY: by }));
      if (f >= 1262) A.push(C('sw', sweatDrop(), BENCH.x + 0.24, by + 0.5 - 0.05 * ((f * 0.03) % 1), BENCH.z + 0.15, 0.2, { order: 5 }));
      A.push(C('rs', txt('RESERVA', { w: 900, h: 300, size: 170, col: '#ffffff', stroke: 22 }), BENCH.x, by + 0.75, BENCH.z, 0.3 * pop(f, 1252, 12), { order: 6, lit: false }));
      CAM = [{ f: 1228, pos: [BENCH.x - 2.6, 1.5, BENCH.z + 4.2], look: [BENCH.x, 0.8, BENCH.z], fov: 50, push: 0.002 }, { f: 1248, dur: 34, pos: [BENCH.x - 0.4, 0.95, BENCH.z + 2.0], look: [BENCH.x, 0.8, BENCH.z], fov: 46, roll: -0.04, push: 0.002 }];
      st.dof = f > 1270; st.center = [BENCH.x, 0, BENCH.z];
      break;
    }
    case 14: { // gossip: two kids whisper, a balloon with "1º POKÉMON?"; "nunca foi confirmado" -> BOATO stamp
      const gx = 2.2, gz = -1.4;
      const doubt = f >= 1426;
      A.push(P('g1', 'kidC', gx - 0.4, 0, gz, { expr: doubt ? 'nervous' : 'whistle', look: 1, prop: !doubt ? [0, 0.15] : null }, f));
      A.push(P('g2', 'kidE', gx + 0.4, 0, gz - 0.1, { expr: doubt ? 'nervous' : 'shock', look: -1 }, f));
      A.push(C('rb', rumorBubble(), gx, 1.36, gz + 0.05, 0.55 * pop(f, 1332, 14), { order: 5, lit: false }));
      if (f >= 1494) A.push(C('bs', bigStamp('BOATO', prog(f, 1494, 1502)), gx, 1.62, gz + 0.3, 0.7, { order: 7, lit: false }));
      CAM = [{ f: 1320, pos: [gx - 0.7, 1.4, gz + 4.3], look: [gx, 1.4, gz], fov: 54, push: 0.002 }, { f: 1360, dur: 34, pos: [gx, 1.6, gz + 3.8], look: [gx, 1.6, gz], fov: 54, push: 0.0015 },
        { f: 1422, dur: 28, pos: [gx + 0.25, 1.5, gz + 3.9], look: [gx, 1.5, gz], fov: 54, roll: 0.03, push: 0.002 }, { f: 1488, dur: 10, pos: [gx, 1.6, gz + 3.6], look: [gx, 1.6, gz], fov: 54, push: 0.002 }];
      st.center = [gx, 0, gz];
      break;
    }
    case 15: case 16: case 18: { // studio: the yellow mochi by the mic; magnifier; "PIKA!"; then door plate + REC light
      w.rec = si === 18 ? Math.floor(f / 18) % 2 === 0 : true;
      A.push(C('mic', mic(), STU.micX, 0, STU.micZ, 0.72, { order: 3 }));
      A.push(C('ss', scriptStand(), STU.micX + 1.0, 0, STU.micZ - 0.3, 0.6, { order: 3 }));
      A.push(C('hp', phones(), STU.micX + 0.95, 1.0, STU.micZ - 0.25, 0.4, { order: 4 }));
      A.push(M('y', 'yb', STU.micX - 0.55, 0, STU.micZ + 0.25, YB, { expr: si === 16 ? 'happy' : si === 15 ? 'smile' : 'smile', look: si === 15 ? 1 : 0, wave: si === 16 ? 0.5 + 0.5 * Math.sin(f * 0.3) : undefined }, f));
      A.push(C('rec', recSign(si === 18 ? (Math.floor(f / 18) % 2 === 0 ? 1 : 0) : 1), -1.3, 2.5, -3.14, 0.42, { flat: {}, order: 3, lit: false, glow: 1.1 }));
      A.push(C('dp', doorPlate('IKUE ŌTANI'), 2.4, 1.7, -3.1, 0.42, { flat: {}, order: 3, lit: false }));
      if (si === 15) {
        const u = prog(f, 1512, 1580);
        A.push(C('lp', lupa(), lerp(STU.micX + 0.3, STU.micX - 0.65, ease(u)), 0.15, STU.micZ + 0.55, 0.55, { order: 6, lit: false, roll: 0.15 }));
        CAM = [{ f: 1507, pos: [STU.micX + 1.4, 1.4, STU.micZ + 3.4], look: [STU.micX - 0.1, 0.8, STU.micZ], fov: 54, push: 0.002 }, { f: 1540, dur: 34, pos: [STU.micX - 0.2, 0.85, STU.micZ + 2.2], look: [STU.micX - 0.5, 0.55, STU.micZ], fov: 50, push: 0.003 }];
        g.vig = 0.45;
      }
      if (si === 16) {
        A.push(C('pb', sayBubble(f < 1620 ? 'PIKA!' : 'PIKA PIKA!'), STU.micX - 0.45, 0.72, STU.micZ + 0.3, 0.32 * pop(f, 1596, 10), { order: 6, lit: false }));
        CAM = [{ f: 1592, pos: [STU.micX - 0.4, 0.85, STU.micZ + 2.1], look: [STU.micX - 0.5, 0.75, STU.micZ], fov: 48, push: 0.004 }];
        st.dof = true;
      }
      if (si === 18) {
        CAM = [{ f: 1799, pos: [2.0, 1.75, -1.1], look: [2.4, 1.7, -3.2], fov: 46, push: 0.003 },
          { f: 1868, dur: 34, pos: [STU.micX + 0.8, 1.3, STU.micZ + 3.0], look: [STU.micX - 0.3, 1.25, STU.micZ], fov: 54, push: 0.002 }];
      }
      st.center = [STU.micX, 0, STU.micZ];
      break;
    }
    case 17: { // the globe: rings leave Japan; at "aqui no Brasil" Brazil lights up
      A.push(C('vm', voiceMap(f / 45, prog(f, 1753, 1768)), 0, 0.0, 0, 1.0, { flat: {}, order: 3, lit: false }));
      if (f >= 1700) H('MESMA VOZ', 0, 1700);
      CAM = [{ f: 1651, pos: [0.3, 1.25, 4.6], look: [0.05, 1.12, 0], fov: 46, push: 0.002 }, { f: 1745, dur: 34, pos: [-0.2, 1.0, 3.8], look: [-0.1, 1.0, 0], fov: 46, push: 0.002 }];
      st.center = [0, 0, 0];
      break;
    }
    case 19: { // the podium again: the yellow mochi now on step 1, crown drops; the pink star cheers on step 2
      w.spot = 'both';
      A.push(M('y', 'yb', POD.x1, POD.h1, POD.z, YB, { expr: f < 1972 ? 'smile' : 'happy' }, f));
      A.push(M('p', 'pk', POD.x2, POD.h2, POD.z, PK, { expr: 'happy', wave: 0.5 + 0.5 * Math.sin(f * 0.3) }, f));
      const cd = ease(prog(f, 1952, 1972));
      A.push(C('cr', crown(), POD.x1, lerp(POD.h1 + 2.2, POD.h1 + 0.62, cd), POD.z + 0.05, 0.3, { order: 5, lit: false }));
      if (f >= 1972 && f < 2000) A.push(C('sp', sparkle(prog(f, 1972, 2000)), POD.x1, POD.h1 + 0.5, POD.z + 0.1, 1.1, { order: 6, lit: false, glow: true }));
      CAM = [{ f: 1936, pos: [0.5, 1.15, 2.2], look: [0.45, 1.0, 0], fov: 46, push: 0.002 }, { f: 1975, dur: 50, pos: [-0.15, 1.3, 5.2], look: [-0.15, 0.9, 0], fov: 46, push: 0.002 }];
      g.vig = 0.45; st.center = [0, 0, 0];
      break;
    }
    case 20: { // which one would you swap it for? kids raise colour cards; both plushes in front; COMENTA AÍ
      const cx = -1.5, cz = -0.9;
      const cols = ['#f8d030', '#f6b6c6', '#e2453c', '#3a8ad8', '#5ab85a'];
      const kids = [['k1', 'kidA', cx - 1.0, cz - 0.7], ['k2', 'kidB', cx - 0.34, cz - 1.0], ['k3', 'kidC', cx + 0.34, cz - 1.0], ['k4', 'kidE', cx + 1.0, cz - 0.7]];
      kids.forEach(([id, k, x, z], i) => {
        A.push(P(id, k, x, 0, z, { expr: 'grin', look: 0, prop: [0, 0.35] }, f));
        A.push(C('c' + i, typeBadge(['fada', 'fogo', 'agua', 'planta'][i]), x + 0.3, 1.25 + 0.03 * Math.sin(f * 0.2 + i), z + 0.05, 0.5 * pop(f, 2096 + i * 4, 10), { order: 6, lit: true }));
      });
      A.push(M('y', 'yb', cx - 0.4, 0, cz + 0.4, YB, { expr: 'happy' }, f));
      A.push(M('p', 'pk', cx + 0.4, 0, cz + 0.4, PK, { expr: 'happy' }, f));
      if (f >= 2140 && f < 2168) A.push(C('q', fxQ(), cx, 1.85, cz, 0.2 * pop(f, 2140, 10), { order: 6 }));
      if (f >= 2170) H('COMENTA AÍ', 'c', 2170);
      CAM = [{ f: 2087, pos: [cx + 1.0, 1.3, cz + 4.6], look: [cx, 1.0, cz], fov: 54, push: 0.002 }, { f: 2130, dur: 30, pos: [cx + 0.2, 1.75, cz + 5.0], look: [cx, 1.5, cz], fov: 54, push: 0.0015 }];
      g.fade = prog(f, N - 20, N - 1);
      st.center = [cx, 0, cz];
      break;
    }
  }
  if (!st.cam) st.cam = shotCam(CAM, f, KICKS.filter(([k0]) => k0 >= S.a && k0 <= S.b));
  st.cut = f === S.a;
  if (window.CAMOVR) st.cam = { pos: window.CAMOVR.pos, look: window.CAMOVR.look, fov: window.CAMOVR.fov ?? 44, roll: 0 };
  const pos = st.cam.pos, look = st.cam.look;
  { // screen-anchored titles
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
