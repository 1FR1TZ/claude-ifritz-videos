// Sets for "O caderno proibido": classroom (x 0), school corridor with lockers (x 40), committee room (x 80), a street with a
// stationery stall and a newsstand ("rua"), and a dark void with a desk for the notebook close-ups ("dark").
import { THREE, scene, toon, ctex, tbox, add, mesh } from './engine.js';

const G = () => { const g = new THREE.Group(); scene.add(g); g.visible = false; return g; };
export const SETS = { escola: G(), rua: G(), dark: G() };
export const dyn = {};

const planks = (key, cols) => ctex(key, 512, 512, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = 'rgba(40,20,10,0.45)'; g.fillRect(0, i * 64 + 61, 512, 3); g.fillRect(((i * 197) % 400) + 40, i * 64, 3, 64); } });
const tiles = (key, a, b) => ctex(key, 256, 256, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 64, y * 64, 64, 64); } });
const paintWall = (key, top, bot) => ctex(key, 256, 256, (g) => { g.fillStyle = top; g.fillRect(0, 0, 256, 256); g.fillStyle = bot; g.fillRect(0, 150, 256, 106); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 146, 256, 6); });
const board = (key, lines) => ctex(key, 1024, 512, (g, r) => {
  g.fillStyle = '#2f5a45'; g.fillRect(0, 0, 1024, 512); g.strokeStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 30; i++) { g.beginPath(); g.moveTo(r() * 1024, r() * 512); g.lineTo(r() * 1024, r() * 512); g.stroke(); }
  g.fillStyle = '#f1f4ee'; g.font = '72px Anton'; g.textAlign = 'left'; lines.forEach((l, i) => g.fillText(l, 60, 120 + i * 110));
});

const desk = (p, x, z, ry = 0) => {
  const g = new THREE.Group(); add(p, g, x, 0, z, ry);
  add(g, tbox(1.1, 0.06, 0.6, toon('#c8955a'), 1), 0, 0.76, 0);
  for (const [dx, dz] of [[-0.5, -0.25], [0.5, -0.25], [-0.5, 0.25], [0.5, 0.25]]) add(g, tbox(0.05, 0.74, 0.05, toon('#5a5e66'), 1), dx, 0.37, dz);
  return g;
};
export const notebook = (scale = 1) => { // our own plain black notebook: black cover, pale label strip with scribbles
  const g = new THREE.Group(); g.scale.setScalar(scale);
  const label = ctex('nblabel', 256, 64, (c) => { c.fillStyle = '#e8e4da'; c.fillRect(0, 0, 256, 64); c.strokeStyle = '#2a2a33'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(30, 18 + i * 12); c.bezierCurveTo(80, 8 + i * 12, 150, 28 + i * 12, 226, 16 + i * 12); c.stroke(); } });
  add(g, tbox(0.42, 0.04, 0.58, toon('#f4f0e6'), 1), 0, 0.026, 0);
  add(g, tbox(0.44, 0.012, 0.6, toon('#16161c'), 1), 0, 0.0, 0);
  const cover = new THREE.Group(); add(g, cover, -0.22, 0.052, 0); g.userData.cover = cover;
  add(cover, tbox(0.44, 0.012, 0.6, toon('#16161c'), 1), 0.22, 0, 0);
  const lab = mesh(new THREE.PlaneGeometry(0.3, 0.07), toon('#ffffff', { map: label }), false); lab.rotation.x = -Math.PI / 2; add(cover, lab, 0.22, 0.008, -0.16);
  const page = ctex('nbpage', 256, 352, (c) => { c.fillStyle = '#f4f0e6'; c.fillRect(0, 0, 256, 352); c.strokeStyle = 'rgba(80,90,140,0.35)'; c.lineWidth = 1; for (let y = 30; y < 352; y += 26) { c.beginPath(); c.moveTo(14, y); c.lineTo(242, y); c.stroke(); } c.strokeStyle = '#1f1a26'; c.lineWidth = 3;
    for (let i = 0; i < 9; i++) { c.beginPath(); let x = 24; const y0 = 24 + i * 26; c.moveTo(x, y0); while (x < 110 + (i * 37) % 120) { x += 9; c.lineTo(x, y0 + ((x / 9) % 2 ? -6 : 3)); } c.stroke(); } });
  const pg = mesh(new THREE.PlaneGeometry(0.4, 0.56), toon('#ffffff', { map: page }), false); pg.rotation.x = -Math.PI / 2; add(g, pg, 0, 0.048, 0); g.userData.page = pg;
  return g;
};

// ---------- ESCOLA ----------
{
  const E = SETS.escola;
  add(E, tbox(9, 0.1, 9, toon('#ffffff', { map: planks('fl', ['#c89a68', '#be905e', '#d0a272']) }), 3), 0, -0.05, 0);
  const wall = toon('#ffffff', { map: paintWall('cw', '#e8e2cf', '#9ab8a0') });
  add(E, tbox(9, 3.4, 0.2, wall, 3.4), 0, 1.7, -4.1); add(E, tbox(0.2, 3.4, 9, wall, 3.4), -4.5, 1.7, 0); add(E, tbox(0.2, 3.4, 9, wall, 3.4), 4.5, 1.7, 0);
  add(E, tbox(9, 0.1, 9, toon('#f4f1e8'), 3), 0, 3.42, 0);
  dyn.board = mesh(new THREE.PlaneGeometry(4.2, 1.6), toon('#ffffff', { map: board('b1', ['AULA DE HOJE:', 'MATEMÁTICA']) }), false); add(E, dyn.board, 0, 1.8, -3.97);
  add(E, tbox(4.4, 0.08, 0.1, toon('#8a5a34'), 1), 0, 0.98, -3.95); add(E, tbox(4.4, 0.08, 0.06, toon('#8a5a34'), 1), 0, 2.62, -3.97);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) desk(E, -2.4 + c * 2.4, -2.0 + r * 1.6);
  add(E, tbox(1.6, 0.8, 0.7, toon('#8a5a34'), 1), -2.6, 0.4, -3.2);
  for (let i = 0; i < 3; i++) { const w = mesh(new THREE.PlaneGeometry(1.4, 1.5), new THREE.MeshBasicMaterial({ color: new THREE.Color('#bfe0ff'), fog: false }), false); w.rotation.y = -Math.PI / 2; w.userData.noInk = true; add(E, w, 4.37, 1.9, -2.6 + i * 2.6);
    add(E, tbox(0.1, 0.08, 1.5, toon('#f1ece0'), 1), 4.33, 1.15, -2.6 + i * 2.6); add(E, tbox(0.1, 0.08, 1.5, toon('#f1ece0'), 1), 4.33, 2.65, -2.6 + i * 2.6); }
  add(E, mesh(new THREE.CircleGeometry(0.28, 24), toon('#ffffff'), false), -3.0, 2.95, -3.98);
  add(E, mesh(new THREE.TorusGeometry(0.28, 0.03, 6, 24), toon('#2a2f3d')), -3.0, 2.95, -3.97);
  // corridor with lockers (x 36..44)
  const cx = 40;
  add(E, tbox(5.4, 0.1, 30, toon('#ffffff', { map: tiles('ct', '#d8d4c8', '#c4bfb2') }), 2), cx, -0.05, -6);
  const cw2 = toon('#ffffff', { map: paintWall('cw2', '#e4e8ee', '#6a8ab8') });
  add(E, tbox(0.2, 3.4, 30, cw2, 3.4), cx - 2.6, 1.7, -6); add(E, tbox(0.2, 3.4, 30, cw2, 3.4), cx + 2.6, 1.7, -6);
  add(E, tbox(5.4, 0.1, 30, toon('#f4f1e8'), 3), cx, 3.42, -6);
  const lockTex = ctex('lock', 128, 512, (g) => { g.fillStyle = '#3a6ac2'; g.fillRect(0, 0, 128, 512); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(0, 0, 4, 512); g.fillRect(124, 0, 4, 512); for (let y = 40; y < 140; y += 14) g.fillRect(30, y, 68, 6); g.fillStyle = '#c8ccd2'; g.fillRect(96, 250, 12, 40); });
  const lockM = toon('#ffffff', { map: lockTex });
  for (let i = 0; i < 26; i++) for (const s of [-1, 1]) { const m = mesh(new THREE.PlaneGeometry(0.46, 1.9), lockM, false); add(E, m, cx + s * 2.48, 0.95, 7 - i * 0.48, s > 0 ? -Math.PI / 2 : Math.PI / 2); }
  for (let i = 0; i < 6; i++) add(E, mesh(new THREE.BoxGeometry(0.8, 0.05, 0.3), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fffbe8') }), false), cx, 3.35, 4 - i * 4);
  // committee room (x 76..84)
  const mx = 80;
  add(E, tbox(9, 0.1, 9, toon('#ffffff', { map: planks('fl2', ['#8a5a3a', '#7e5234', '#94623f']) }), 3), mx, -0.05, 0);
  const w2 = toon('#ffffff', { map: paintWall('mw', '#efe6d6', '#c8b08a') });
  add(E, tbox(9, 3.4, 0.2, w2, 3.4), mx, 1.7, -4.1); add(E, tbox(0.2, 3.4, 9, w2, 3.4), mx - 4.5, 1.7, 0); add(E, tbox(0.2, 3.4, 9, w2, 3.4), mx + 4.5, 1.7, 0);
  add(E, tbox(9, 0.1, 9, toon('#f4f1e8'), 3), mx, 3.42, 0);
  add(E, tbox(5.2, 0.08, 1.0, toon('#6a4428'), 1), mx, 0.85, -2.2); add(E, tbox(5.2, 0.8, 0.06, toon('#5a3a22'), 1), mx, 0.45, -1.68);
  const banner = ctex('ban', 1024, 200, (g) => { g.fillStyle = '#2a3a5a'; g.fillRect(0, 0, 1024, 200); g.fillStyle = '#f1ece0'; g.font = '96px Anton'; g.textAlign = 'center'; g.fillText('CONSELHO ESCOLAR', 512, 135); });
  add(E, mesh(new THREE.PlaneGeometry(3.6, 0.7), toon('#ffffff', { map: banner }), false), mx, 2.75, -3.97);
  add(E, tbox(0.8, 1.1, 0.5, toon('#8a5a34'), 1), mx + 1.6, 0.55, 1.2);
  add(E, new THREE.PointLight(0xfff4dd, 1.0, 12, 1.4), 0, 3.2, 0);
}

// ---------- RUA ----------
{
  const U = SETS.rua;
  const asph = ctex('asph', 512, 512, (g, r) => { g.fillStyle = '#5a5e66'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 700; i++) { g.fillStyle = 'rgba(255,255,255,0.04)'; g.fillRect(r() * 512, r() * 512, 3, 3); } });
  add(U, tbox(40, 0.1, 120, toon('#ffffff', { map: asph }), 8), 0, -0.05, -40);
  add(U, tbox(40, 0.14, 8, toon('#ffffff', { map: tiles('sw', '#c8c2b6', '#bdb6a8') }), 2), 0, 0.02, -4);
  const facade = (key, col) => ctex(key, 256, 512, (g) => { g.fillStyle = col; g.fillRect(0, 0, 256, 512); for (let y = 30; y < 470; y += 70) for (let x = 24; x < 240; x += 70) { g.fillStyle = '#2a2f3d'; g.fillRect(x - 3, y - 3, 46, 46); g.fillStyle = '#ffe9a0'; g.fillRect(x, y, 40, 40); } });
  ['#c8644a', '#d8b27a', '#8aa0c8', '#b8c89a', '#c88aa0', '#e0c890', '#a8b8d8', '#d89a7a'].forEach((c, i) => { const h = 9 + (i % 3) * 3; add(U, tbox(5, h, 4, toon('#ffffff', { map: facade('f' + c, c) }), 1), -17.5 + i * 5, h / 2, -10); });
  const st = new THREE.Group(); add(U, st, -2.6, 0, -6.0);
  add(st, tbox(3.2, 1.0, 0.9, toon('#c25a3a'), 1), 0, 0.5, 0.4);
  const aw = ctex('aw', 256, 64, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#e2453c' : '#f6efe0'; g.fillRect(i * 32, 0, 32, 64); } });
  const awn = tbox(3.6, 0.08, 1.3, toon('#ffffff', { map: aw }), 3.6); awn.rotation.x = 0.25; add(st, awn, 0, 2.6, 0.55);
  for (const s of [-1, 1]) add(st, tbox(0.08, 2.6, 0.08, toon('#5a5e66'), 1), s * 1.65, 1.3, 1.0);
  add(st, tbox(3.2, 2.4, 0.1, toon('#e8dcc4'), 2), 0, 1.2, -0.05);
  dyn.stallBooks = [];
  for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) { const n = notebook(0.7); n.rotation.y = ((i * 7 + k) % 3 - 1) * 0.1; add(st, n, -1.1 + i * 0.72, 1.0 + k * 0.04, 0.45); dyn.stallBooks.push(n); }
  const sign = ctex('sign', 512, 128, (g) => { g.fillStyle = '#ffd43b'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#1f2430'; g.font = '80px Anton'; g.textAlign = 'center'; g.fillText('PAPELARIA', 256, 98); });
  add(st, mesh(new THREE.PlaneGeometry(2.0, 0.5), toon('#ffffff', { map: sign }), false), 0, 2.0, 0.02);
  const ns = new THREE.Group(); add(U, ns, 3.0, 0, -6.0);
  add(ns, tbox(2.4, 2.6, 1.2, toon('#3a7a5a'), 1), 0, 1.3, 0); add(ns, tbox(2.8, 0.12, 1.6, toon('#2a5a40'), 1), 0, 2.66, 0.1);
  const comic = (k) => ctex('cm' + k, 64, 96, (g) => { g.fillStyle = ['#e2453c', '#3a6ac2', '#ffd43b', '#1f1a26', '#6ac2a0', '#c25ab0'][k % 6]; g.fillRect(0, 0, 64, 96); g.fillStyle = '#f6efe0'; g.fillRect(6, 6, 52, 16); g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.arc(32, 62, 16, 0, 7); g.fill(); });
  dyn.comics = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const m = mesh(new THREE.PlaneGeometry(0.3, 0.44), toon('#ffffff', { map: comic(r * 6 + c) }), false); add(ns, m, -0.95 + c * 0.38, 0.75 + r * 0.55, 0.61); dyn.comics.push(m); }
  const sign2 = ctex('sign2', 512, 128, (g) => { g.fillStyle = '#f6efe0'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#2a5a40'; g.font = '80px Anton'; g.textAlign = 'center'; g.fillText('BANCA', 256, 98); });
  add(ns, mesh(new THREE.PlaneGeometry(1.6, 0.4), toon('#ffffff', { map: sign2 }), false), 0, 2.4, 0.61);
  dyn.rsky = mesh(new THREE.SphereGeometry(300, 16, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#cfe6ff'), side: THREE.BackSide, fog: false }), false); dyn.rsky.userData.noInk = true; U.add(dyn.rsky);
}

// ---------- DARK ----------
{
  const D = SETS.dark;
  const bg = mesh(new THREE.SphereGeometry(60, 16, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#0d0c18'), side: THREE.BackSide, fog: false }), false); bg.userData.noInk = true; D.add(bg);
  add(D, tbox(2.4, 0.08, 1.4, toon('#6a4428'), 1), 0, 0.76, 0);
  for (const [dx, dz] of [[-1.1, -0.6], [1.1, -0.6], [-1.1, 0.6], [1.1, 0.6]]) add(D, tbox(0.07, 0.74, 0.07, toon('#3a2a20'), 1), dx, 0.37, dz);
  const nb = notebook(1.3); add(D, nb, 0, 0.8, 0.05); dyn.darkBook = nb;
  dyn.stack = new THREE.Group(); add(D, dyn.stack, 0, 0.8, 0);
  const vol = (k) => ctex('vol' + k, 64, 96, (g) => { g.fillStyle = ['#1f1a26', '#3a2a4a', '#2a2a3a'][k % 3]; g.fillRect(0, 0, 64, 96); g.fillStyle = '#f6efe0'; g.fillRect(8, 10, 48, 12); g.fillStyle = '#e2453c'; g.fillRect(8, 80, 48, 6); });
  for (let i = 0; i < 7; i++) { const b = tbox(0.46, 0.07, 0.66, [toon('#f4f0e6'), toon('#f4f0e6'), toon('#ffffff', { map: vol(i) }), toon('#1f1a26'), toon('#f4f0e6'), toon('#f4f0e6')], 1); b.rotation.y = (i % 3 - 1) * 0.12; add(dyn.stack, b, 0.05 * (i % 2), 0.04 + i * 0.072, 0); }
}

export const updateWorld = (set, w, f) => {
  for (const [k, g] of Object.entries(SETS)) g.visible = k === set;
  const nb = dyn.darkBook; nb.visible = w.darkBook !== false; nb.userData.cover.rotation.z = (w.open ?? 0) * Math.PI * 0.95;
  nb.userData.page.visible = (w.open ?? 0) > 0.3;
  dyn.stack.visible = !!w.stack;
  dyn.rsky.material.color.set(w.rsky ?? '#cfe6ff');
  dyn.comics.forEach((m, i) => { m.visible = i >= (w.removed ?? 0); });
  dyn.stallBooks.forEach((b, i) => { b.visible = i >= (w.sold ?? 0); });
};
