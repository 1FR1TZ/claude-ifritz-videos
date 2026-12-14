// Shot plan for "Ele ficou super forte com um treino em casa" (remake, motor v2) — 30 fps, voice 74.9 s + 2 s tail.
// All characters are our own: an everyman in a navy tracksuit who ends bald, in a teal hero suit with a purple coat
// (no yellow suit, no white cape, no red gloves), townsfolk and a purple three-eyed rock monster.
import { person, txt, fxQ, xMark, priceTag, sweatDrop, sparkle, fxBurstCard, fxPuffCard, fxStarsCard, exFig, monster, fxCreakCard, tuft, snowflake, heatWaves, shiver, calendar, chalk, rain, choice, cakeThought, kkk, sayBubble, zzz, sofaIcon, ting } from './cast.js';
import { LOOKS } from './engine.js';
import { shotCam, blinkAt, walkCycle } from './camera.js';

export const N = 2306;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (f, a, b) => cl((f - a) / (b - a));
const back = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const pop = (f, a, d = 14) => back(prog(f, a, a + d));
const ease = (t) => t * t * (3 - 2 * t);

export const LIGHTS = {
  room: { ...LOOKS.interiorWarm, sky: '#fff4e4', hemi: 1.25, sunI: 1.45, az: 35, el: 58, fog: '#e9d8c0', bg: '#e9d8c0', fogNear: 25, fogFar: 80, shadowSize: 6 },
  roomGold: { sky: '#e8c0d8', ground: '#7a5050', hemi: 1.15, sun: '#ffb070', sunI: 1.8, az: 150, el: 16, fog: '#e8b88a', bg: '#e8b88a', fogNear: 25, fogFar: 80, shadowSize: 6 },
  summer: { sky: '#ffe0b0', ground: '#8a5a3a', hemi: 1.2, sun: '#ffb060', sunI: 1.9, az: 150, el: 40, fog: '#f4b878', bg: '#f4b878', fogNear: 25, fogFar: 80, shadowSize: 6 },
  winter: { sky: '#d8e4ff', ground: '#6a7090', hemi: 1.3, sun: '#e4ecff', sunI: 1.2, az: 150, el: 30, fog: '#c8d4ec', bg: '#c8d4ec', fogNear: 25, fogFar: 80, shadowSize: 6 },
  roomNight: { ...LOOKS.interiorNight, hemi: 1.3, sunI: 1.25, shadowSize: 6 },
  class: { sky: '#ffe8c8', ground: '#5a4a6a', hemi: 1.25, sun: '#fff0d8', sunI: 1.4, az: 20, el: 50, fog: '#e8d4b0', bg: '#e8d4b0', fogNear: 25, fogFar: 80, shadowSize: 7 },
  day: { ...LOOKS.day, shadowSize: 12 },
  golden: { ...LOOKS.golden, shadowSize: 12 },
  night: { ...LOOKS.night, hemi: 1.45, sunI: 1.25, shadowSize: 12 },
  dark: { sky: '#6a78c0', ground: '#0a0a20', hemi: 0.5, sun: '#a8b8ff', sunI: 0.6, az: 0, el: 70, fog: '#0c0f22', bg: '#0c0f22', fogNear: 30, fogFar: 80, shadowSize: 6 },
};
const SIL = '#161a36';
const P = (id, k, x, y, z, o = {}, f = 0, extra = {}) => {
  const seed = id.length * 7 + id.charCodeAt(0);
  const dy = 0.005 * Math.sin(f * 0.11 + seed), roll = 0.01 * Math.sin(f * 0.07 + seed * 2);
  const spec = person(k, { blink: blinkAt(f, seed), ...o });
  return { id, k, x, y: y + dy, z, scale: extra.scale ?? 1, roll: (extra.roll ?? 0) + roll, blob: true, blobY: y, ...spec, ...extra, key: spec.key };
};
const C = (id, card, x, y, z, sc, extra = {}) => ({ id, x, y, z, scale: sc, blob: false, order: 4, ...card, ...extra });
const EX = (kind, t, o, f, x, z, s = 1.25, extra = {}) => ({ id: 'ex', x, y: -0.045 * s, z, scale: s, blob: true, blobW: 1.9, blobY: 0, lit: true, ...exFig(kind, t, { blink: blinkAt(f, 3) > 0.5, ...o }), ...extra });

const HX = -0.4, HZ = -0.9;   // the hero's spot on the rug
const SHOTS = [
  { a: 0, b: 112, set: 'dark', light: 'dark' },           // 0 hook: the hero's silhouette in a spotlight (as in v1)
  { a: 113, b: 184, set: 'dark', light: 'dark' },         // 1 "bet you know him"
  { a: 185, b: 206, set: 'dark', light: 'dark' },         // 2 "doubt it?": a big ?
  { a: 207, b: 244, set: 'sala', light: 'room' },         // 3 time jump: the same guy with hair, stretching: let's go
  { a: 245, b: 360, set: 'sala', light: 'room' },         // 4 no gym (ad X), no whey (X), no expensive machine (price, X)
  { a: 361, b: 416, set: 'sala', light: 'room' },         // 5 just him and the living-room floor (high orbit)
  { a: 417, b: 512, set: 'sala', light: 'room' },         // 6 100 push-ups, arms shaking like jelly
  { a: 513, b: 622, set: 'sala', light: 'room' },         // 7 100 sit-ups, rethinking his choices (sofa + pizza balloon)
  { a: 623, b: 702, set: 'sala', light: 'room' },         // 8 100 squats, legs on fire
  { a: 703, b: 736, set: 'sala', light: 'room' },         // 9 "and for dessert?": flat on the floor
  { a: 737, b: 793, set: 'rua', light: 'day' },           // 10 10 km run past the marker
  { a: 794, b: 812, set: 'rua', light: 'golden' },        // 11 every single day: sunset run
  { a: 813, b: 830, set: 'rua', light: 'night' },         // 12 night run
  { a: 831, b: 870, set: 'rua', light: 'day' },           // 13 no excuses: rain run
  { a: 871, b: 899, set: 'sala', light: 'room' },         // 14 easy, right?
  { a: 900, b: 936, set: 'sala', light: 'roomGold', tod: 'golden' }, // 15 wait, it gets worse
  { a: 937, b: 985, set: 'sala', light: 'summer', tod: 'summer' },   // 16 no AC in summer
  { a: 986, b: 1034, set: 'sala', light: 'winter', tod: 'winter' },  // 17 no heater in winter
  { a: 1035, b: 1117, set: 'sala', light: 'roomGold', tod: 'golden' }, // 18 head as hard as the punch
  { a: 1118, b: 1307, set: 'sala', light: 'roomGold', tod: 'golden' }, // 19 hurt? trained. weird noises? trained anyway
  { a: 1308, b: 1336, set: 'sala', light: 'roomNight', tod: 'night' }, // 20 three years: the calendar
  { a: 1337, b: 1428, set: 'lousa', light: 'class' },     // 21 do the maths: 100 x 365 x 3
  { a: 1429, b: 1562, set: 'rua', light: 'day' },         // 22 he told the secret, nobody believed, everyone laughed
  { a: 1563, b: 1699, set: 'sala', light: 'roomGold', tod: 'golden' }, // 23 everything has a price... his hair
  { a: 1700, b: 1774, set: 'sala', light: 'roomGold', tod: 'golden' }, // 24 it all fell out: not a single strand
  { a: 1775, b: 1941, set: 'rua', light: 'night' },       // 25 one punch
  { a: 1942, b: 2038, set: 'rua', light: 'night' },       // 26 now every fight is boring
  { a: 2039, b: 2126, set: 'sala', light: 'room' },       // 27 a hero just as a hobby
  { a: 2127, b: N - 1, set: 'rua', light: 'golden' },     // 28 figured him out? comment
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const MC = document.createElement('canvas').getContext('2d');
const HUD_K = 0.21, HUD_Y = 0.66, HUD_GAP = 0.2;
const FLASHES = [1912];
const KICKS = [[196, 0.6], [338, 0.5], [1056, 0.9], [1401, 0.9], [1912, 1.6]];
const front = (d = 4.2, y = 1.45, fov = 50, dx = 0.3) => ({ pos: [HX + dx, y, HZ + d], look: [HX, 1.2, HZ], fov });

export const state = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: { tod: S.tod ?? 'day' }, actors: [], grade: {}, center: [HX, 0, HZ] };
  const w = st.world, A = st.actors, g = st.grade;
  let CAM = [{ f: S.a, ...front() }];
  const HUD = []; const H = (s, slot, t0, col = '#ffd43b') => HUD.push({ s, slot, t0, col });
  if (S.set === 'sala' && si >= 5) w.gym = false;
  switch (si) {
    case 0: case 1: case 2: { // the silhouette in the dark spotlight, slow push-in (the opening of the first version)
      A.push(P('h', 'heroSuit', 0, 0, 0, { expr: 'stern' }, f, { color: SIL, lit: false }));
      if (f >= 185) A.push(C('q', fxQ(), -0.1, 1.98 + 0.03 * Math.sin(f * 0.2), 0.1, 0.3 * pop(f, 185, 10), { order: 6, fog: false, lit: false }));
      else CAM = [{ f: 113, pos: [0, 1.4, 4.6], look: [0, 1.6, 0], fov: 38, roll: 0.02, push: 0 }, { f: 114, dur: 94, pos: [0.3, 1.7, 4.6], look: [0, 2.0, 0], fov: 42, roll: 0.03, push: 0 }];
      if (si === 0) CAM = [{ f: 0, pos: [0, 1.3, 7.0], look: [0, 1.5, 0], fov: 40, push: 0 }, { f: 1, dur: 111, pos: [0, 1.4, 4.6], look: [0, 1.6, 0], fov: 38, roll: 0.02, push: 0 }];
      g.vig = 0.55; st.center = [0, 0, 0];
      break;
    }
    case 3: { // time jump: the same guy with hair, stretching
      const up = 0.6 + 0.4 * Math.sin(prog(f, 207, 244) * Math.PI * 2 - 1.2);
      w.lightOn = f >= 211;
      A.push(P('h', 'heroHair', HX, 0, HZ, { expr: 'grin', armsUp: up }, f));
      CAM = [{ f: 207, pos: [HX - 1.2, 1.2, HZ + 3.6], look: [HX, 1.2, HZ], fov: 54, push: 0.003 }];
      break;
    }
    case 4: { // no gym, no whey, no machine: the camera visits each one, red X on each
      const shake = f > 250 ? Math.sin(f * 0.45) * 0.6 : 0;
      A.push(P('h', 'heroHair', HX, 0, HZ, { expr: 'stern', look: f < 315 ? -1 : 1, headTilt: shake * 4 }, f));
      A.push(C('x1', xMark(), -3.98, 1.95, -2.2, 0.6 * pop(f, 254, 10), { flat: { ry: Math.PI / 2 }, order: 5 }));
      A.push(C('x2', xMark(), -2.0, 0.78, -1.72, 0.45 * pop(f, 292, 10), { order: 5 }));
      A.push(C('pt', priceTag('R$ 5.000'), 2.75, 0.9, -2.5, 0.55 * pop(f, 318, 12), { order: 5, lit: false }));
      A.push(C('x3', xMark(), 2.75, 0.75, -1.7, 0.8 * pop(f, 338, 10), { order: 6 }));
      CAM = [{ f: 245, pos: [HX + 0.6, 1.5, HZ + 3.8], look: [HX - 0.3, 1.3, HZ], fov: 52, push: 0.002 },
        { f: 247, dur: 22, pos: [HX + 0.4, 1.7, HZ + 1.6], look: [-4.0, 1.7, -2.2], fov: 52, push: 0.002 },
        { f: 282, dur: 20, pos: [HX - 0.4, 1.4, HZ + 1.8], look: [-2.0, 0.8, -1.95], fov: 50, push: 0.003 },
        { f: 314, dur: 22, pos: [HX + 0.9, 1.5, HZ + 2.4], look: [2.7, 0.95, -2.2], fov: 52, roll: 0.03, push: 0.003 }];
      st.dof = f > 282 && f < 314;
      break;
    }
    case 5: { // just him and the floor: high orbit
      const a = prog(f, 361, 416) * 0.7 - 0.2;
      A.push(P('h', 'heroHair', HX, 0, HZ, { expr: 'smile', look: 0 }, f));
      st.cam = { pos: [HX + 3.0 * Math.sin(a), 2.7, HZ + 3.0 * Math.cos(a)], look: [HX, 0.85, HZ], fov: 58, roll: 0 };
      break;
    }
    case 6: { // 100 push-ups; at "gelatina" the arms wobble
      const t = (f - 417) / 26, jelly = f >= 456 ? 1 : 0;
      A.push(EX('push', jelly ? 0.55 + 0.03 * Math.sin(f) : t, { expr: jelly ? 'pained' : 'stern', shake: jelly }, f, HX, HZ));
      if (jelly) A.push(C('sw', sweatDrop(), HX + 0.75, 0.8 + 0.04 * Math.sin(f * 0.3), HZ + 0.1, 0.3, { order: 5 }));
      CAM = [{ f: 417, pos: [HX + 0.7, 0.9, HZ + 3.6], look: [HX + 0.35, 0.55, HZ], fov: 54, push: 0.002 },
        { f: 454, dur: 24, pos: [HX + 0.9, 0.55, HZ + 1.6], look: [HX + 0.45, 0.45, HZ], fov: 46, roll: -0.05, push: 0.003 }];
      st.dof = f > 460;
      break;
    }
    case 7: { // 100 sit-ups; "rethink your choices": thought balloon with the sofa and a pizza
      const t = f < 548 ? (f - 513) / 24 : 0.5 + 0.06 * Math.sin(f * 0.2);
      A.push(EX('sit', t, { expr: f < 548 ? 'stern' : 'pained' }, f, HX, HZ));
      if (f >= 552) A.push(C('th', choice(), HX - 0.3, 1.2, HZ + 0.05, 0.48 * pop(f, 552, 14), { order: 6 }));
      CAM = [{ f: 513, pos: [HX - 0.2, 1.0, HZ + 4.0], look: [HX - 0.2, 0.62, HZ], fov: 56, push: 0.002 },
        { f: 548, dur: 26, pos: [HX - 0.4, 1.3, HZ + 4.0], look: [HX - 0.35, 0.95, HZ], fov: 58, push: 0.002 }];
      st.dof = f > 550;
      break;
    }
    case 8: { // 100 squats; legs on fire
      const t = (f - 623) / 24, fire = prog(f, 658, 668);
      A.push(EX('squat', f < 662 ? t : 0.5 + 0.04 * Math.sin(f * 0.6), { expr: f < 662 ? 'stern' : 'pained', fire }, f, HX, HZ));
      CAM = [{ f: 623, pos: [HX + 1.6, 1.2, HZ + 3.8], look: [HX, 1.0, HZ], fov: 56, push: 0.002 },
        { f: 656, dur: 20, pos: [HX + 0.7, 0.45, HZ + 2.8], look: [HX + 0.1, 0.95, HZ], fov: 58, roll: 0.06, push: 0.004 }];
      break;
    }
    case 9: { // "and for dessert?": standing, panting, he dreams of a slice of cake... (the answer is the run)
      A.push(P('h', 'heroHair', HX, 0, HZ, { expr: f < 716 ? 'pained' : 'smile', look: 1 }, f));
      A.push(C('sw', sweatDrop(), HX + 0.3, 1.6 - 0.08 * ((f * 0.04) % 1), HZ + 0.1, 0.22, { order: 5 }));
      if (f >= 712) A.push(C('ck', cakeThought(), HX + 0.62, 1.75, HZ + 0.05, 0.42 * pop(f, 712, 12), { order: 6 }));
      CAM = [{ f: 703, pos: [HX + 0.5, 1.4, HZ + 3.4], look: [HX + 0.3, 1.35, HZ], fov: 52, push: 0.004, roll: 0.03 }];
      st.dof = true;
      break;
    }
    case 10: case 11: case 12: case 13: { // the run: the camera tracks him along the sidewalk
      const x = -12 + (f - 737) * 0.09, z = 0.6;
      w.km = si === 10; w.tod = si === 11 ? 'golden' : si === 12 ? 'night' : 'day';
      A.push({ id: 'run', x, y: 0.12 - 0.045 * 1.25, z, scale: 1.25, blob: true, blobW: 1.4, blobY: 0.12, lit: true, ...exFig('run', ((f - 705) / 18) % 1, { expr: si === 13 ? 'grin' : 'stern', blink: blinkAt(f, 4) > 0.5 }) });
      if (si === 13) { A.push(C('rain', rain(f / 30), x + 0.5, 0.0, z + 1.6, 1.0, { order: 7, fog: false, lit: false })); g.sat = 0.85; }
      if (si === 11 || si === 12) A.push(C('cal', calendar(si === 11 ? 2 : 3), x + 1.4, 1.9, -2.05, 0.5, { flat: {}, order: 4 }));
      st.cam = si === 10 ? { pos: [x - 1.6, 1.4, z + 4.6], look: [x + 0.6, 1.1, z], fov: 56, roll: 0 }
        : { pos: [x + 2.2, si === 12 ? 0.6 : 1.2, z + 3.6], look: [x + 0.2, 1.0, z], fov: 54, roll: si === 12 ? -0.05 : 0 };
      st.center = [x, 0, z];
      break;
    }
    case 14: { // easy, right? (smug)
      A.push(P('h', 'heroHair', HX, 0, HZ, { expr: f < 882 ? 'grin' : 'smile', look: 0, prop: [0, 0.25] }, f));
      CAM = [{ f: 871, pos: [HX + 0.3, 1.45, HZ + 2.6], look: [HX, 1.4, HZ], fov: 50, push: 0.003 }];
      st.dof = true;
      break;
    }
    case 15: { // wait, it gets worse: sunset, dutch push-in, nervous
      A.push(P('h', 'heroHair', HX, 0, HZ, { expr: 'nervous', look: 1 }, f));
      A.push(C('sw', sweatDrop(), HX + 0.32, 1.66, HZ + 0.1, 0.24 * pop(f, 908, 8), { order: 5 }));
      CAM = [{ f: 900, pos: [HX - 0.6, 1.3, HZ + 3.2], look: [HX, 1.35, HZ], fov: 52, roll: 0.09, push: 0.006 }];
      st.dof = true;
      break;
    }
    case 16: { // summer: AC off (X), sweating, heat waves
      w.acOn = false;
      const hx = HX + 1.1, hz = HZ - 0.8;
      A.push(P('h', 'heroHair', hx, 0, hz, { expr: 'pained', look: 1 }, f, { x: hx + 0.006 * Math.sin(f * 0.9) }));
      A.push(C('hw', heatWaves(f / 30), hx, 0.3, hz + 0.3, 0.9, { order: 5, lit: false }));
      A.push(C('sw1', sweatDrop(), hx + 0.32, 1.62 - 0.1 * ((f * 0.03) % 1), hz + 0.2, 0.22, { order: 6 }));
      A.push(C('sw2', sweatDrop(), hx - 0.3, 1.5 - 0.1 * ((f * 0.03 + 0.5) % 1), hz + 0.2, 0.18, { order: 6 }));
      A.push(C('xa', xMark(), 1.6, 3.12, -3.25, 0.42 * pop(f, 946, 10), { flat: {}, order: 5 }));
      CAM = [{ f: 937, pos: [HX + 0.6, 1.9, HZ + 2.9], look: [1.4, 2.4, -3.4], fov: 54, push: 0.002 },
        { f: 952, dur: 26, pos: [hx + 0.2, 1.1, hz + 3.0], look: [hx, 0.95, hz], fov: 54, push: 0.003 }];
      st.center = [hx, 0, hz];
      break;
    }
    case 17: { // winter: heater off (X), shivering, snow outside
      w.heatOn = false; g.tint = '#9ab8ff'; g.tintAmt = 0.12;
      A.push(P('h', 'heroHair', -2.6, 0, -0.9, { expr: 'nervous', look: -1, hug: true }, f, { x: -2.6 + 0.012 * Math.sin(f * 2.1) }));
      A.push(C('sv', shiver(f / 30), -2.6, 0.55, -0.85, 0.8, { order: 5, lit: false }));
      A.push(C('xh', xMark(), -3.74, 0.48, -0.55, 0.35 * pop(f, 994, 10), { flat: { ry: Math.PI / 2 }, order: 5 }));
      for (let i = 0; i < 5; i++) { const k = ((f - 986) * 0.012 + i * 0.21) % 1; A.push(C('sn' + i, snowflake(), -3.0 + i * 0.35 + 0.1 * Math.sin(f * 0.05 + i), 2.4 - 1.6 * k, -0.6, 0.2, { order: 6, lit: false })); }
      CAM = [{ f: 986, pos: [-1.2, 1.3, 2.4], look: [-3.0, 1.0, -1.0], fov: 54, push: 0.003, roll: -0.04 }];
      st.center = [-2.6, 0, -0.9];
      break;
    }
    case 18: { // head as hard as the punch: punches the air, then knocks his own head — stars
      if (f < 1074) {
        const pt = f < 1050 ? 0 : ease(prog(f, 1050, 1056));
        A.push(EX('punch', pt, { expr: 'stern' }, f, HX, HZ));
        if (f >= 1056 && f < 1070) A.push(C('bu', fxBurstCard(prog(f, 1056, 1070)), HX + 0.95, 1.05, HZ + 0.1, 0.5, { order: 5, lit: false }));
        CAM = [{ f: 1035, pos: [HX + 0.4, 1.3, HZ + 3.9], look: [HX + 0.25, 1.2, HZ], fov: 54, push: 0.003 }];
      } else {
        const knock = f < 1100 ? Math.abs(Math.sin((f - 1074) * 0.5)) : 0;
        A.push(P('h', 'heroHair', HX, 0, HZ, { expr: f < 1082 ? 'stern' : 'dazed', prop: [0, 0.05 + 0.25 * knock] }, f));
        if (f >= 1080) A.push(C('st', fxStarsCard(f / 30), HX, 2.0, HZ + 0.05, 0.6, { order: 6, lit: false }));
        CAM = [{ f: 1074, pos: [HX + 0.2, 1.6, HZ + 2.0], look: [HX, 1.55, HZ], fov: 48, push: 0.003, roll: 0.03 }];
        st.dof = true;
      }
      break;
    }
    case 19: { // hurt? trained. weird noises? trained anyway
      if (f < 1145) { // bandage, he looks at it
        A.push(P('h', 'heroBand', HX, 0, HZ, { expr: 'pained', look: 1 }, f));
        CAM = [{ f: 1118, pos: [HX + 0.3, 1.55, HZ + 2.2], look: [HX, 1.5, HZ], fov: 48, push: 0.003 }];
        st.dof = true;
      } else if (f < 1165) { // push-ups with the bandage
        A.push(EX('push', (f - 1145) / 20, { outfit: 'heroBand', expr: 'stern' }, f, HX, HZ));
        CAM = [{ f: 1145, pos: [HX + 0.6, 0.8, HZ + 3.6], look: [HX + 0.45, 0.55, HZ], fov: 56, push: 0.003 }];
      } else if (f < 1256) { // squats, the knees creak
        A.push(EX('squat', (f - 1165) / 28, { outfit: 'heroBand', expr: f < 1200 ? 'stern' : 'nervous' }, f, HX, HZ));
        if (f >= 1178) A.push(C('ck', fxCreakCard(((f - 1178) % 28) / 28), HX + 0.15, 0.6, HZ + 0.15, 0.45, { order: 5, lit: false }));
        CAM = [{ f: 1165, pos: [HX - 1.0, 1.15, HZ + 4.2], look: [HX + 0.1, 1.0, HZ], fov: 56, push: 0.0025 },
          { f: 1206, dur: 30, pos: [HX - 0.3, 0.75, HZ + 4.0], look: [HX + 0.1, 1.05, HZ], fov: 58, roll: 0.05, push: 0.002 }];
      } else { // push-ups again: determined, low angle
        A.push(EX('push', (f - 1256) / 22, { outfit: 'heroBand', expr: 'stern' }, f, HX, HZ));
        A.push(C('sw', sweatDrop(), HX + 0.78, 0.95 + 0.04 * Math.sin(f * 0.3), HZ + 0.1, 0.25, { order: 5 }));
        CAM = [{ f: 1256, pos: [HX + 1.0, 0.4, HZ + 3.6], look: [HX + 0.35, 0.65, HZ], fov: 58, push: 0.004, roll: -0.04 }];
      }
      break;
    }
    case 20: { // three years: the wall calendar flips ANO 1 -> 2 -> 3, push-ups blurred in front
      const yr = f < 1316 ? 1 : f < 1325 ? 2 : 3;
      A.push(C('cal', calendar(yr, 'ANO'), -2.4, 1.85, -3.55, 0.85, { flat: {}, order: 3 }));
      A.push(EX('push', (f - 1308) / 14, { expr: 'stern' }, f, -1.5, -0.95));
      CAM = [{ f: 1308, pos: [-1.4, 1.55, 1.2], look: [-2.3, 1.75, -3.5], fov: 50, push: 0.004 }];
      st.dof = true; st.dofFocus = 4.9;
      st.center = [-2.0, 0, -2.0];
      break;
    }
    case 21: { // do the maths on the chalkboard
      A.push(P('h', 'heroHair', 0.95, 0, -1.8, { expr: f < 1401 ? 'smile' : 'shock', look: -1, prop: [0, 0.15] }, f));
      A.push(C('c1', chalk('100 × 365 × 3', 230), -0.6, 2.35, -3.0, 0.5 * pop(f, 1344, 12), { flat: {}, order: 3, lit: false }));
      A.push(C('c2', chalk('= 109.500', 260), -0.6, 1.4, -3.0, 0.5 * pop(f, 1376, 12), { flat: {}, order: 3, lit: false }));
      if (f >= 1401) H('+100 MIL', 0, 1401);
      CAM = [{ f: 1337, pos: [0.25, 1.6, 2.4], look: [0.15, 1.75, -3.0], fov: 58, push: 0.002 },
        { f: 1374, dur: 24, pos: [-0.3, 1.7, 1.0], look: [-0.5, 1.8, -3.0], fov: 56, push: 0.003 }];
      st.center = [0, 0, -2];
      break;
    }
    case 22: { // he tells the secret; nobody believes it; everyone laughs
      const hx = -1.2, z = 0.2;
      A.push(P('h', 'heroHair', hx, 0.12, z, { expr: f < 1490 ? 'smile' : 'neutral', look: 1, prop: f < 1490 ? [0, 0.35 + 0.15 * Math.sin(f * 0.25)] : null }, f));
      if (f >= 1432 && f < 1468) A.push(C('sb', sayBubble('É SÓ TREINAR TODO DIA!'), hx + 0.2, 2.1, z + 0.1, 0.42 * pop(f, 1432, 12), { order: 6, lit: false }));
      const crowd = [['c1', 'manA', 0.0, -0.3], ['c2', 'womC', 0.75, 0.05], ['c3', 'manB', 1.5, -0.4], ['c4', 'kidD', 1.9, 0.1]];
      for (const [id, k, x, dz] of crowd) {
        const laugh = f >= 1505, bob = laugh ? 0.03 * Math.abs(Math.sin(f * 0.4 + x)) : 0;
        A.push(P(id, k, x, 0.12 + bob, z + dz, { expr: laugh ? 'laugh' : f >= 1469 ? 'stern' : 'neutral', look: -1 }, f));
      }
      if (f >= 1508) A.push(C('kk', kkk(), 1.0, 2.6, 0.0, 0.62 * pop(f, 1508, 10), { order: 6, lit: false, roll: 0.06 * Math.sin(f * 0.3) }));
      CAM = [{ f: 1429, pos: [-0.6, 1.45, z + 3.8], look: [-0.6, 1.4, z], fov: 50, push: 0.002 },
        { f: 1466, dur: 30, pos: [0.45, 1.7, z + 6.8], look: [0.45, 1.3, z], fov: 60, push: 0.002 },
        { f: 1540, dur: 18, pos: [hx + 0.2, 1.5, z + 2.0], look: [hx, 1.45, z], fov: 48, roll: -0.05, push: 0.003 }];
      st.center = [0.5, 0, z];
      if (f >= 1540) st.dof = true;
      break;
    }
    case 23: { // everything has a price... his hair
      A.push(P('h', 'heroHair', HX, 0, HZ, { expr: f < 1655 ? 'neutral' : 'shock', look: f < 1655 ? 0 : -1 }, f));
      CAM = [{ f: 1563, pos: [HX + 0.4, 1.4, HZ + 3.6], look: [HX, 1.35, HZ], fov: 52, push: 0.002, roll: -0.03 },
        { f: 1652, dur: 22, pos: [HX + 0.1, 1.75, HZ + 2.0], look: [HX, 1.62, HZ], fov: 48, push: 0.004, roll: 0.04 }];
      st.dof = true;
      break;
    }
    case 24: { // it all fell out: tufts drop, a shiny bald head (TING)
      A.push(P('h', 'heroBald', HX, 0, HZ, { expr: f < 1725 ? 'shock' : 'grin', look: f < 1725 ? -1 : 0 }, f));
      for (let i = 0; i < 4; i++) { const k = ease(prog(f, 1700 + i * 3, 1724 + i * 3)); A.push(C('tf' + i, tuft(i), HX - 0.3 + i * 0.2, lerp(1.95, 0.04, k), HZ + 0.25, 0.32, { order: 5, roll: k * (i % 2 ? 1.2 : -1.2) })); }
      if (f >= 1727) { A.push(C('tg', sparkle(prog(f, 1727, 1767)), HX - 0.12, 1.75, HZ + 0.25, 1.0, { order: 6, lit: false, glow: true })); A.push(C('ting', ting(), HX + 0.4, 2.25, HZ + 0.1, 0.28 * pop(f, 1729, 8), { order: 6, lit: false })); }
      CAM = [{ f: 1700, pos: [HX + 0.1, 1.85, HZ + 2.0], look: [HX, 1.6, HZ], fov: 50, push: 0.002 },
        { f: 1725, dur: 24, pos: [HX + 0.5, 1.5, HZ + 2.8], look: [HX, 1.45, HZ], fov: 52, push: 0.002 }];
      break;
    }
    case 25: { // the monster stands on the road; ONE punch sends it flying down the street to the horizon
      const RZ = 4.0, hx = 0, mx = 2.7, hit = 1912;
      const fly = prog(f, hit + 3, hit + 37), fe = 1 - (1 - fly) ** 3;
      A.push({ id: 'mon', x: mx + 90 * fe, y: -0.14 + 28 * fe, z: RZ - 0.4, scale: 3.2, roll: fly * 5, blob: f < hit, blobW: 4.2, blobY: 0.09, lit: true, ...monster({ arms: f < hit ? 0.5 + 0.5 * Math.sin(f * 0.18) : 1, ko: f >= hit, look: -0.6 }) });
      if (f >= hit + 30 && f < hit + 44) A.push(C('star', sparkle(prog(f, hit + 30, hit + 44)), mx + 90, 28.5, RZ - 0.4, 6, { order: 6, lit: false, glow: true, fog: false }));
      if (f < 1898) {
        const walk = walkCycle(f, 1791, 11), wx = lerp(-3.4, hx, prog(f, 1791, 1840));
        A.push(P('h', 'heroSuit', wx, 0.08, RZ, f < 1840 ? { mode: 'stroll', phase: walk.phase, expr: 'neutral', look: 1 } : { expr: 'neutral', look: 1 }, f));
      } else {
        A.push(EX('punch', ease(prog(f, 1904, 1912)), { outfit: 'heroSuit', expr: 'stern' }, f, hx, RZ, 1.25, { y: 0.08 - 0.056, blobY: 0.08 }));
      }
      if (f >= hit && f < hit + 8) A.push(C('bu', fxBurstCard(prog(f, hit, hit + 14)), hx + 0.95, 1.55, RZ + 0.05, 1.0, { order: 6, lit: false, glow: true }));
      if (f >= hit) { H('1 SOCO', 0, hit); g.bloom = 0.35; }
      CAM = [{ f: 1775, pos: [-6.5, 0.9, 6.8], look: [2.7, 3.2, 3.4], fov: 60, push: 0.002, roll: 0.04 },
        { f: 1800, dur: 36, pos: [-5.2, 1.4, 7.2], look: [0.6, 2.0, 3.6], fov: 60, push: 0.0015 },
        { f: 1852, dur: 24, pos: [hx - 0.5, 1.5, RZ + 2.6], look: [hx, 1.45, RZ], fov: 48, push: 0.003, roll: -0.03 },
        { f: 1896, dur: 10, pos: [hx - 0.3, 1.45, RZ + 3.7], look: [hx + 0.95, 1.85, RZ - 0.3], fov: 62, push: 0.003 },
        { f: hit + 2, dur: 22, pos: [hx - 1.0, 1.5, RZ - 1.6], look: [mx + 60, 20, RZ - 0.4], fov: 60, push: 0.001 }];
      st.center = [2, 0, RZ];
      break;
    }
    case 26: { // every fight is boring now: alone on the empty street, he yawns
      const RZ = 4.0;
      const yawn = f >= 1984 && f < 2016;
      A.push(P('h', 'heroSuit', 0, 0.08, RZ, { expr: yawn ? 'whistle' : 'neutral', look: 0, prop: yawn ? [0, 0.1] : null }, f));
      if (f >= 1990) A.push(C('zz', zzz(), 0.7, 2.0, RZ + 0.1, 0.3 * pop(f, 1990, 10), { order: 6, lit: false }));
      CAM = [{ f: 1942, pos: [-3.0, 1.3, RZ + 3.4], look: [1.5, 1.3, RZ - 0.5], fov: 58, push: 0.002 },
        { f: 1978, dur: 24, pos: [-0.3, 1.45, RZ + 2.8], look: [0.2, 1.35, RZ], fov: 50, push: 0.003 }];
      st.dof = f > 1990; st.center = [0, 0, RZ];
      break;
    }
    case 27: { // a hero just as a hobby: standing on the rug in his suit, relaxed, a casual raised hand
      A.push(P('h', 'heroSuit', HX, 0, HZ, { expr: f < 2069 ? 'smile' : 'grin', look: 0, prop: f >= 2069 ? [0, 0.3] : null }, f));
      if (f >= 2069) H('SÓ POR HOBBY', 0, 2069);
      CAM = [{ f: 2039, pos: [HX + 1.2, 1.3, HZ + 3.8], look: [HX, 1.05, HZ], fov: 54, push: 0.003 },
        { f: 2066, dur: 26, pos: [HX + 0.3, 1.35, HZ + 3.0], look: [HX, 1.15, HZ], fov: 52, push: 0.002 }];
      st.dof = true;
      break;
    }
    case 28: { // figured him out? wave, "?" then COMENTA AÍ
      const hx = 0.0, z = 0.6;
      A.push(P('h', 'heroSuit', hx, 0.12, z, { expr: f < 2205 ? 'smile' : 'grin', look: 0, wave: f >= 2150 && f < 2206 ? 0.5 + 0.5 * Math.sin(f * 0.25) : undefined }, f));
      if (f >= 2146 && f < 2206) A.push(C('q', fxQ(), hx - 0.09, 2.15, z + 0.1, 0.24 * pop(f, 2146, 10), { order: 6 }));
      if (f >= 2209) H('COMENTA AÍ', 'c', 2209);
      CAM = [{ f: 2127, pos: [hx + 1.4, 1.3, z + 4.4], look: [hx, 1.3, z], fov: 54, push: 0.002 },
        { f: 2190, dur: 30, pos: [hx + 0.2, 1.35, z + 3.6], look: [hx, 2.2, z], fov: 52, push: 0.0015 }];
      g.fade = prog(f, N - 20, N - 1);
      st.center = [0, 0, 0];
      break;
    }
  }
  if (!st.cam) st.cam = shotCam(CAM, f, KICKS.filter(([k0]) => k0 >= S.a && k0 <= S.b));
  st.cut = f === S.a;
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
