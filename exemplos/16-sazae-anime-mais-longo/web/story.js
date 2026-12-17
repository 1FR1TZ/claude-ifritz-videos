// Shot plan for "O anime mais longo do mundo não é One Piece" (Sazae-san, motor v2) — 30 fps, voice 68.34 s + tail.
// All characters are our own (a housewife with a ponytail and blue clothes, her family, a 1970 Brazil fan); the real
// show is never drawn: only our housewife on our TVs.
import { person, txt, fxQ, sparkle, mic, xMark, fxBurstCard } from './cast.js';
import { screen, device, yearCard, toyShip, ball, flag70, confetti, vhs, split3, trophy, bookClose, counter, doorPlate, flashCard } from './saz.js';
import { recSign } from './pika.js';
import { LOOKS } from './engine.js';
import { shotCam, blinkAt } from './camera.js';
import { POD, STU, GATE } from './world.js';

export const N = 2100;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (f, a, b) => cl((f - a) / (b - a));
const back = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const pop = (f, a, d = 14) => back(prog(f, a, a + d));
const ease = (t) => t * t * (3 - 2 * t);

export const LIGHTS = {
  dark: { sky: '#6a78c0', ground: '#0a0a20', hemi: 0.8, sun: '#fff0d0', sunI: 1.0, az: 10, el: 70, fog: '#0c0f22', bg: '#0c0f22', fogNear: 30, fogFar: 80, shadowSize: 5 },
  casa: { ...LOOKS.interiorWarm, sky: '#fff4e4', hemi: 1.3, sunI: 1.4, az: 35, el: 58, fog: '#e9d8c0', bg: '#e9d8c0', fogNear: 25, fogFar: 80, shadowSize: 6 },
  casaRetro: { ...LOOKS.interiorWarm, sky: '#ffe8c8', hemi: 1.2, sunI: 1.3, az: 35, el: 50, fog: '#e0c8a0', bg: '#e0c8a0', fogNear: 25, fogFar: 80, shadowSize: 6 },
  day: { ...LOOKS.day, shadowSize: 12 },
  golden: { ...LOOKS.golden, shadowSize: 12 },
  studio: { ...LOOKS.interiorNight, hemi: 1.25, sunI: 1.2, shadowSize: 6 },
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
const TVX = 0, TVZ = -2.55, TVS = 0.55;               // the house TV card (900 x 900 units)
const TVSCR = [TVX + (390 - 450) * 0.00225 * TVS, (900 - 380) * 0.00225 * TVS, TVZ];   // its screen centre
const SHOTS = [
  { a: 0, b: 115, set: 'casa', light: 'casaRetro' },      // 0 hook: a 1969 tube TV switches on, a football rolls past
  { a: 116, b: 166, set: 'casa', light: 'casaRetro' },    // 1 not One Piece: a toy pirate ship gets an X
  { a: 167, b: 353, set: 'casa', light: 'casaRetro' },    // 2 the calendar OUT 1969 -> the TV: our housewife, label
  { a: 354, b: 449, set: 'jardim', light: 'day' },        // 3 eight months later: a Brazil fan, the 1970 flag, confetti
  { a: 450, b: 504, set: 'casa', light: 'casa' },         // 4 never went off the air: calendar years flipping, TV on
  { a: 505, b: 598, set: 'jardim', light: 'day' },        // 5 no powers, no fights: an action hero gets two X
  { a: 599, b: 730, set: 'jardim', light: 'day' },        // 6 a housewife and her family, day to day
  { a: 731, b: 899, set: 'casa', light: 'casa' },         // 7 2,700+ episodes: a tape tower; three stories each
  { a: 900, b: 1027, set: 'casa', light: 'casa' },        // 8 One Piece still far behind: two towers
  { a: 1028, b: 1177, set: 'dark', light: 'dark' },       // 9 Guinness 2013: our TV on step 1, a yellow TV on step 2, trophy
  { a: 1178, b: 1345, set: 'casa', light: 'casa' },       // 10 longer than the manga: the book closes, FIM 1974, the TV stays on
  { a: 1346, b: 1540, set: 'studio', light: 'studio' },   // 11 the most impressive detail: the same voice since episode one
  { a: 1541, b: 1781, set: 'studio', light: 'studio' },   // 12 the voice actress (door plate), 55 years counter
  { a: 1782, b: 1964, set: 'casa', light: 'casa' },       // 13 she never aged: tube TV -> flat TV -> phone, same housewife
  { a: 1965, b: N - 1, set: 'jardim', light: 'golden', tod: 'golden' }, // 14 would you watch it? wave at the gate, COMENTA AÍ
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const MC = document.createElement('canvas').getContext('2d');
const HUD_K = 0.21, HUD_Y = 0.66, HUD_GAP = 0.2;
const FLASHES = [1850, 1910];
const KICKS = [[128, 0.5], [1053, 0.6], [1300, 0.6]];
const TVcard = (st, o, f, x = TVX, z = TVZ, s = TVS, extra = {}) => ({ id: 'tv', x, y: 0, z, scale: s, blob: true, blobW: 1.4, blobY: 0, order: 3, lit: true, ...device(st, { t: Math.round(f / 3) / 10, ...o }), ...extra });
const FAM = (f, gx, gz, wave) => [
  P('dona', 'dona', gx, 0, gz, { expr: 'grin', look: 0, wave }, f),
  P('mar', 'marido', gx + 0.95, 0, gz - 0.45, { expr: 'smile', look: -1 }, f),
  P('vov', 'vovo', gx - 1.0, 0, gz - 0.5, { expr: 'smile', look: 1 }, f),
  P('mn', 'menino', gx + 0.55, 0, gz + 0.35, { expr: 'grin', look: -1 }, f),
  P('ma', 'menina', gx - 0.55, 0, gz + 0.35, { expr: 'grin', look: 1 }, f)];

export const state = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: { tod: S.tod ?? 'day' }, actors: [], grade: {}, center: [0, 0, -1.5] };
  const w = st.world, A = st.actors, g = st.grade;
  let CAM = [{ f: S.a, pos: [0, 1.4, 3], look: [0, 1, -2], fov: 50 }];
  const HUD = []; const H = (s, slot, t0, col = '#ffd43b') => HUD.push({ s, slot, t0, col });
  const [sx, sy, sz] = TVSCR;
  switch (si) {
    case 0: { // the TV switches on (black-and-white), a football rolls across the tatami
      A.push(TVcard(0, { bw: true, on: prog(f, 20, 34) }, f));
      const u = prog(f, 40, 100);
      A.push(C('ball', ball(u * 3), lerp(-1.4, 1.2, u), 0, -1.7, 0.8 * (u > 0 && u < 1 ? 1 : 0), { order: 5, lit: true, blob: true, blobW: 0.4, blobY: 0 }));
      if (f >= 8) H('ANTES DO TRI?', 0, 8);
      CAM = [{ f: 0, pos: [sx + 0.3, 1.0, sz + 3.4], look: [sx, 0.75, sz], fov: 46, push: 0.003 }, { f: 60, dur: 40, pos: [sx - 0.4, 0.8, sz + 2.6], look: [sx, 0.65, sz], fov: 48, push: 0.002 }];
      g.vig = 0.4;
      break;
    }
    case 1: { // a toy pirate ship sails across the floor and gets an X
      A.push(TVcard(0, { bw: true }, f));
      const u = ease(prog(f, 116, 140));
      A.push(C('ship', toyShip(), lerp(-1.6, -0.3, u), 0, -1.0, 0.45, { order: 5, lit: true, blob: true, blobW: 0.6, blobY: 0, roll: 0.05 * Math.sin(f * 0.3) }));
      if (f >= 128) A.push(C('x', xMark(), -0.3, 0.12, -0.9, 0.55 * pop(f, 128, 10), { order: 6, lit: false }));
      CAM = [{ f: 116, pos: [-0.6, 0.7, 1.4], look: [-0.5, 0.35, -1.0], fov: 50, push: 0.003 }];
      st.dof = true;
      break;
    }
    case 2: { // the calendar 1969, then the TV: our housewife waving, SAZAE-SAN on the screen
      A.push(C('cal', yearCard(1969), -2.2, 1.35, -3.18, 0.6, { flat: {}, order: 3, lit: true }));
      A.push(TVcard(0, { bw: true, label: f >= 290 ? 'SAZAE-SAN' : undefined }, f));
      CAM = [{ f: 167, pos: [-2.1, 1.75, -1.2], look: [-2.2, 1.7, -3.2], fov: 46, push: 0.003 },
        { f: 250, dur: 34, pos: [sx + 0.2, sy + 0.1, sz + 1.7], look: [sx, sy, sz], fov: 48, push: 0.003 }];
      st.center = [-1, 0, -2.5];
      break;
    }
    case 3: { // eight months later: a Brazil fan celebrates the 1970 title
      const fx = -1.6, fz = -2.0;
      A.push(P('fan', 'torcedor', fx, 0, fz, { expr: f < 382 ? 'smile' : 'laugh', armsUp: f >= 382 ? 0.6 + 0.4 * Math.sin(f * 0.35) : undefined, look: 1 }, f, { y: f >= 382 ? 0.05 * Math.abs(Math.sin(f * 0.35)) : 0 }));
      A.push(C('flag', flag70(f / 40), fx + 1.0, 0, fz - 0.6, 0.6, { order: 3, lit: true }));
      if (f >= 382) A.push(C('cf', confetti(f / 60), fx + 0.4, 0.0, fz + 0.6, 1.0, { order: 6, lit: false }));
      CAM = [{ f: 354, pos: [fx + 0.6, 1.3, fz + 3.3], look: [fx + 0.5, 1.1, fz], fov: 52, push: 0.002 }, { f: 380, dur: 30, pos: [fx + 0.3, 0.9, fz + 3.0], look: [fx + 0.45, 1.25, fz], fov: 56, roll: 0.04, push: 0.002 }];
      st.center = [fx, 0, fz];
      break;
    }
    case 4: { // it never went off the air: the calendar flips through the years, the TV stays on (now in colour)
      const yr = Math.min(2026, 1970 + Math.floor(prog(f, 452, 500) * 56));
      A.push(C('cal', yearCard(yr, 'ANO', '#2f6ac2'), -2.2, 1.35, -3.18, 0.6, { flat: {}, order: 3, lit: true }));
      A.push(TVcard(0, { bw: yr < 1975 }, f));
      CAM = [{ f: 450, pos: [-1.3, 1.35, 1.2], look: [-1.4, 1.25, -3.0], fov: 56, push: 0.003 }];
      st.center = [-1, 0, -2.5];
      break;
    }
    case 5: { // no powers, no fights: an action hero strikes a pose and gets crossed out twice
      const hx = -1.4, hz = -1.8;
      A.push(P('hero', 'heroi', hx, 0, hz, { expr: f < 560 ? 'stern' : 'shock', armsUp: f < 560 ? 0.9 : undefined, look: 1 }, f));
      if (f >= 534) A.push(C('x1', xMark(), hx - 0.35, 1.25, hz + 0.3, 0.6 * pop(f, 534, 10), { order: 6, lit: false }));
      if (f >= 571) A.push(C('x2', xMark(), hx + 0.35, 0.8, hz + 0.3, 0.6 * pop(f, 571, 10), { order: 6, lit: false }));
      CAM = [{ f: 505, pos: [hx + 0.4, 1.25, hz + 3.2], look: [hx, 1.15, hz], fov: 52, push: 0.002 }];
      st.dof = true; st.center = [hx, 0, hz];
      break;
    }
    case 6: case 14: { // the family in the front yard; she waves (at the gate in the final shot)
      const gx = GATE.x, gz = si === 6 ? -1.2 : 2.7;
      A.push(...FAM(f, gx, gz, (si === 6 && f >= 638) || (si === 14 && f >= 1990) ? 0.5 + 0.5 * Math.sin(f * 0.25) : undefined));
      if (si === 6) CAM = [{ f: 599, pos: [gx + 1.6, 1.4, gz + 5.4], look: [gx, 1.1, gz], fov: 54, push: 0.002 }, { f: 632, dur: 30, pos: [gx + 0.3, 1.45, gz + 4.3], look: [gx, 1.3, gz], fov: 54, push: 0.002 }];
      else {
        if (f >= 2034) H('COMENTA AÍ', 'c', 2034);
        CAM = [{ f: 1965, pos: [gx + 0.6, 1.5, gz + 4.6], look: [gx, 1.2, gz], fov: 54, push: 0.002 }, { f: 2010, dur: 30, pos: [gx + 0.2, 2.25, gz + 5.2], look: [gx, 2.05, gz], fov: 54, push: 0.0015 }];
        g.fade = prog(f, N - 20, N - 1);
      }
      st.dof = si === 6 && f > 640; st.center = [gx, 0, gz];
      break;
    }
    case 7: { // the tape tower grows to the ceiling; then one tape splits into three short stories
      A.push(TVcard(0, {}, f, 1.4, -2.6, 0.5));
      const n = Math.round(lerp(3, 34, ease(prog(f, 754, 838))));
      A.push(C('st', vhs(n, f >= 760 ? 'SAZAE-SAN' : null), -0.6, 0, -1.6, 0.8, { order: 3, lit: true, blob: true, blobW: 1.2, blobY: 0 }));
      if (f >= 790) H('+2.700', 0, 790);
      if (f >= 840) A.push(C('s3', split3(prog(f, 850, 868)), 2.2, 1.45, -3.17, 0.5, { flat: {}, order: 3, lit: true }));
      CAM = [{ f: 731, pos: [-0.3, 0.9, 2.2], look: [-0.5, 0.9, -1.6], fov: 54, push: 0.002 }, { f: 770, dur: 50, pos: [-0.2, 1.9, 2.8], look: [-0.5, 2.0, -1.6], fov: 56, push: 0.002 }, { f: 842, dur: 24, pos: [2.2, 1.75, -0.9], look: [2.2, 1.72, -3.18], fov: 48, push: 0.002 }];
      break;
    }
    case 8: { // two towers: SAZAE-SAN (34 tapes) vs ONE PIECE (14)
      A.push(C('st', vhs(34, 'SAZAE-SAN'), -0.75, 0, -1.6, 0.8, { order: 3, lit: true, blob: true, blobW: 1.2, blobY: 0 }));
      A.push(C('op', vhs(Math.round(lerp(3, 14, ease(prog(f, 925, 975)))), 'ONE PIECE', '#c8302c'), 0.75, 0, -1.6, 0.8, { order: 3, lit: true, blob: true, blobW: 1.2, blobY: 0 }));
      CAM = [{ f: 900, pos: [0.6, 0.8, 2.6], look: [0.5, 0.9, -1.6], fov: 54, push: 0.002 }, { f: 975, dur: 36, pos: [0.0, 1.7, 3.6], look: [0, 1.6, -1.6], fov: 56, push: 0.002 }];
      break;
    }
    case 9: { // the podium: our TV on step 1, a yellow TV on step 2, the Guinness trophy drops in front
      w.spot = 'both';
      A.push(TVcard(0, {}, f, POD.x1, POD.z, 0.42, { y: POD.h1, blobY: POD.h1 }));
      A.push({ ...TVcard(0, { yellow: true }, f, POD.x2, POD.z, 0.34, { y: POD.h2, blobY: POD.h2 }), id: 'tv2' });
      const d = ease(prog(f, 1053, 1068));
      A.push(C('tr', trophy(), POD.x1, lerp(2.5, 0, d), POD.z + 0.75, 0.42, { order: 5, lit: true, blob: d > 0.9, blobW: 0.5, blobY: 0 }));
      if (f >= 1068 && f < 1095) A.push(C('sp', sparkle(prog(f, 1068, 1095)), POD.x1, 0.45, POD.z + 0.9, 1.0, { order: 6, lit: false, glow: true }));
      CAM = [{ f: 1028, pos: [0.0, 1.1, 3.4], look: [-0.1, 0.9, 0], fov: 46, push: 0.002 }, { f: 1140, dur: 30, pos: [0.3, 1.0, 3.1], look: [0.1, 0.8, 0], fov: 48, roll: -0.03, push: 0.002 }];
      g.vig = 0.4; st.center = [0, 0, 0];
      break;
    }
    case 10: { // the manga closes (FIM 1974) on the low table; the TV behind keeps playing
      A.push(TVcard(0, {}, f));
      A.push(C('bk', bookClose(prog(f, 1250, 1290)), 1.6, 0.385, -0.85, 0.42, { order: 4, lit: true }));
      CAM = [{ f: 1178, pos: [2.3, 0.95, 0.9], look: [1.3, 0.75, -1.4], fov: 52, push: 0.003 }, { f: 1240, dur: 30, pos: [1.75, 1.1, 1.25], look: [1.6, 0.62, -0.85], fov: 50, push: 0.0015 }];
      st.dof = true; st.center = [0.8, 0, -1.5];
      break;
    }
    case 11: case 12: { // the studio: mic, REC sign; then the door plate and the 55-year counter
      A.push(C('mic', mic(), STU.micX, 0, STU.micZ, 0.72, { order: 3 }));
      A.push(C('rec', recSign(1), -1.3, 2.5, -3.14, 0.42, { flat: {}, order: 3, lit: false, glow: 1.1 }));
      A.push(C('dp', doorPlate('MIDORI KATŌ'), 2.4, 1.7, -3.1, 0.42, { flat: {}, order: 3, lit: false }));
      const yrs = Math.round(55 * ease(prog(f, 1640, 1740)));
      if (si === 12) A.push(C('cn', counter(yrs), 0.75, 1.45, -3.12, 0.5, { flat: {}, order: 3, lit: false, glow: 1.05 }));
      if (si === 11) CAM = [{ f: 1346, pos: [STU.micX - 1.2, 1.3, STU.micZ + 3.0], look: [STU.micX, 1.3, STU.micZ], fov: 50, push: 0.002 }, { f: 1430, dur: 40, pos: [STU.micX + 0.3, 1.55, STU.micZ + 1.6], look: [STU.micX, 1.6, STU.micZ], fov: 46, push: 0.003 }];
      else {
        if (f >= 1745) H('55 ANOS', 0, 1745);
        CAM = [{ f: 1541, pos: [2.1, 1.7, -1.2], look: [2.4, 1.7, -3.2], fov: 46, push: 0.003 }, { f: 1620, dur: 34, pos: [0.75, 1.55, -1.0], look: [0.75, 1.75, -3.2], fov: 48, push: 0.003 }];
      }
      g.vig = 0.4; st.center = [STU.micX, 0, STU.micZ];
      break;
    }
    case 13: { // the screen changes with the decades (tube -> flat -> phone); our housewife beside it never changes
      const stg = f < 1850 ? 0 : f < 1910 ? 1 : 2;
      A.push(TVcard(stg, {}, f));
      A.push(P('dona', 'dona', 0.8, 0, -2.1, { expr: 'grin', look: -1 }, f));
      for (const fl of [1850, 1910]) if (f >= fl - 3 && f < fl + 8) A.push(C('fl' + fl, flashCard(prog(f, fl - 3, fl + 8)), TVX, 0.1, TVZ + 0.2, 0.9, { order: 6, lit: false, glow: true }));
      CAM = [{ f: 1782, pos: [0.4, 1.15, 2.1], look: [0.35, 0.95, -2.3], fov: 52, push: 0.0012 }];
      st.center = [0.4, 0, -2.3];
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
  for (const fl of FLASHES) if (f >= fl && f < fl + 5) g.flash = Math.max(g.flash ?? 0, 0.3 * (1 - (f - fl) / 5));
  return st;
};
