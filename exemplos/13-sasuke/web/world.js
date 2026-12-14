// Sets for "O Sasuke nunca deveria ter existido": the mangaka's home studio ("estudio"), the magazine office in 1999
// ("redacao"), a small theatre with painted backdrops for the explanations ("palco") and a night plaza with a giant
// yin-yang painted on the stones ("patio"). Kenney kits (CC0) + painted canvas textures. Motor v2 looks.
import { loadKit, place } from './kit.js';
import { THREE, scene, toon, ctex, tbox, add, mesh, glow } from './engine.js';

const G = () => { const g = new THREE.Group(); scene.add(g); g.visible = false; return g; };
const NAT = await loadKit(['tree_default', 'tree_oak', 'plant_bushLarge', 'pot_large', 'flower_redA', 'flower_yellowA']);
const FURN = await loadKit(['desk', 'chairDesk', 'bookcaseOpen', 'bookcaseClosedWide', 'pottedPlant', 'plantSmall1', 'lampSquareTable', 'books', 'trashcan', 'coatRackStanding', 'rugRectangle', 'sideTable', 'cardboardBoxClosed', 'cardboardBoxOpen', 'computerScreen', 'laptop', 'radio'], './assets/kenney-furn/');
const CITY = await loadKit(['low-detail-building-a', 'low-detail-building-b', 'low-detail-building-c', 'low-detail-building-d', 'low-detail-building-e', 'low-detail-building-f', 'building-skyscraper-a', 'building-skyscraper-c'], './assets/kenney-city/', { nearest: true, bright: 1.05 });
export const SETS = { estudio: G(), redacao: G(), palco: G(), patio: G() };
export const dyn = {};
const PAL = ['#f2a07a', '#f6d48a', '#9cc8e8', '#e88a8a', '#b8d890', '#f0b8d0', '#f4c27a', '#a8b8f0'];
const tint = (o, col, k = 0.5) => { o.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.lerp(new THREE.Color(col), k); } }); return o; };
const noInk = (m) => { m.userData.noInk = true; return m; };
const planks = (key, cols, seam = 'rgba(40,20,10,0.5)') => ctex(key, 512, 512, (g, r) => { for (let i = 0; i < 8; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = seam; g.fillRect(0, i * 64 + 61, 512, 3); for (let k = 0; k < 3; k++) { const x = Math.floor(r() * 512); g.fillRect(x, i * 64, 3, 61); } for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(60,30,15,0.12)'; g.fillRect(Math.floor(r() * 500), i * 64 + 10 + Math.floor(r() * 40), 40 + Math.floor(r() * 60), 3); } } });
const plaster = (key, base, spots) => ctex(key, 512, 512, (g, r) => { g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 260; i++) { g.fillStyle = spots[i % spots.length]; g.globalAlpha = 0.18; g.beginPath(); g.arc(r() * 512, r() * 512, 6 + r() * 26, 0, 7); g.fill(); } g.globalAlpha = 1; g.fillStyle = 'rgba(40,20,30,0.35)'; g.fillRect(0, 488, 512, 24); });
const poster = (key, bg, fg, kind) => ctex(key, 256, 360, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 256, 360); g.lineWidth = 10; g.strokeStyle = '#241726'; g.strokeRect(5, 5, 246, 350); g.fillStyle = fg;
  if (kind === 0) { g.beginPath(); g.arc(128, 150, 70, 0, 7); g.fill(); g.fillRect(40, 260, 176, 26); g.fillRect(70, 300, 116, 18); }
  else if (kind === 1) { for (let i = 0; i < 9; i++) { g.save(); g.translate(128, 160); g.rotate(i * 0.7); g.fillRect(-6, -110, 12, 90); g.restore(); } g.fillRect(48, 290, 160, 30); }
  else { g.beginPath(); g.moveTo(128, 50); g.lineTo(220, 250); g.lineTo(36, 250); g.closePath(); g.fill(); g.fillRect(60, 280, 136, 24); } });
const plane = (w, h, map, basic = false) => mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map, fog: false }) : toon('#ffffff', { map }), false);
// painted city seen through a window: day / golden / night variants
const skyline = (key, top, bot, bld, win, stars = false) => ctex(key, 1024, 512, (g, r) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  if (stars) { g.fillStyle = '#fff6d8'; for (let i = 0; i < 60; i++) g.fillRect(r() * 1024, r() * 220, 3, 3); g.beginPath(); g.arc(820, 110, 46, 0, 7); g.fill(); }
  let x = 0; while (x < 1024) { const w = 60 + r() * 90, h = 140 + r() * 260; g.fillStyle = bld[Math.floor(r() * bld.length)]; g.fillRect(x, 512 - h, w, h); g.fillStyle = win; for (let yy = 512 - h + 16; yy < 500; yy += 28) for (let xx = x + 10; xx < x + w - 14; xx += 22) if (r() < 0.6) g.fillRect(xx, yy, 10, 14); x += w + 6; } });
const SKY = {
  day: skyline('sk-day', '#5e93d9', '#cfe4ff', ['#8fb0d8', '#a8c4e4', '#9aa8cc', '#b8c8e0'], 'rgba(255,255,255,0.55)'),
  golden: skyline('sk-gold', '#9a7e9a', '#ffd18a', ['#b07a8a', '#c08878', '#a07090', '#c89a80'], 'rgba(255,220,150,0.8)'),
  night: skyline('sk-night', '#16307a', '#3f5fb8', ['#2a3a78', '#33468a', '#26326a', '#3a4c90'], 'rgba(255,214,120,0.95)', true),
};

// ---------- ESTUDIO (the mangaka's home studio: drawing desk under a big window, shelves, cork board) ----------
{
  const R = SETS.estudio;
  add(R, tbox(9, 0.1, 8, toon('#ffffff', { map: planks('st-floor', ['#c48a5a', '#b87e50', '#cc9464', '#be8456']) }), 2), 0, -0.05, -1.5);
  const wall = toon('#ffffff', { map: plaster('st-wall', '#f2d7a8', ['#e8c48a', '#f8e4c0', '#e0b880']) });
  add(R, tbox(9, 4, 0.2, wall, 2), 0, 2, -4.6); add(R, tbox(0.2, 4, 8, wall, 2), -4.4, 2, -1); add(R, tbox(0.2, 4, 8, wall, 2), 4.4, 2, -1);
  add(R, tbox(9, 0.3, 8, toon('#e8c89a'), 2), 0, 4.1, -1);
  // big window behind the desk
  const win = plane(3.2, 1.9, SKY.day, true); add(R, noInk(win), 0, 2.35, -4.48); dyn.stWin = win.material;
  for (const [w, h, x, y] of [[3.5, 0.14, 0, 3.35], [3.5, 0.14, 0, 1.36], [0.14, 2.1, -1.68, 2.35], [0.14, 2.1, 1.68, 2.35], [0.08, 1.9, 0, 2.35]]) add(R, tbox(w, h, 0.18, toon('#7a5236'), 1), x, y, -4.42);
  add(R, tbox(3.7, 0.1, 0.4, toon('#8a5e3e'), 1), 0, 1.28, -4.3);
  // the drawing desk (front), tilted drawing board, lamp with a glowing bulb
  place(R, FURN, 'desk', -0.95, 0, -2.15, 2.2, 0);
  const board = tbox(0.72, 0.03, 0.6, toon('#f4efe2'), 1); add(R, board, -0.1, 0.86, -2.48); dyn.board = board;   // flat drawing board on the desk top
  place(R, FURN, 'lampSquareTable', 0.43, 0.845, -2.72, 1.6, 0);
  const bulb = mesh(new THREE.SphereGeometry(0.07, 12, 8), glow('#fff0c0', 2.4), false); add(R, bulb, 0.53, 1.22, -2.82); dyn.stBulb = bulb;
  place(R, FURN, 'chairDesk', -0.5, 0, -3.75, 2.2, 0);   // chair behind the desk: the mangaka faces the camera, window behind him
  // shelves full of books and boxes, a plant, the cork board for sketches
  place(R, FURN, 'bookcaseOpen', -4.25, 0, -2.2, 2.4, Math.PI / 2); place(R, FURN, 'books', -4.05, 1.06, -2.6, 2.2, Math.PI / 2); place(R, FURN, 'books', -4.05, 1.6, -2.2, 2.2, Math.PI / 2);
  place(R, FURN, 'bookcaseClosedWide', 3.3, 0, -4.4, 2.3, 0);
  place(R, NAT, 'pot_large', 2.6, 0, -3.6, 1.6, 0); place(R, NAT, 'plant_bushLarge', 2.6, 0.5, -3.6, 1.1, 0);
  place(R, FURN, 'cardboardBoxOpen', -2.9, 0, -3.8, 2, 0.3); place(R, FURN, 'trashcan', 1.5, 0, -1.6, 2, 0);
  add(R, tbox(2.0, 1.3, 0.06, toon('#c89a64'), 1), -2.65, 2.3, -4.46); // cork board
  [[0, '#e88a5a', '#fff2d8'], [1, '#5a8ae8', '#f2f6ff'], [2, '#e8c45a', '#fff6e0']].forEach(([k, a, b], i) => add(R, plane(0.62, 0.86, poster('pst' + k, b, a, k)), -3.2 + i * 0.55, 2.3, -4.42));
  add(R, plane(0.9, 1.25, poster('pst3', '#f0b8d0', '#c2453c', 1)), 3.6, 2.6, -1.6).rotation.y = -Math.PI / 2;
  place(R, FURN, 'rugRectangle', 0, 0.01, -0.8, 2.6, 0);
  // the desk TOP spans x -0.97..0.64, z -2.99..-2.13 (front part of the model is the drawer): everything stays inside.
  // A pile of manga volumes that grows book by book (w.books = how many, fractional = the top one dropping in).
  const spine = (col) => ctex('mg' + col, 64, 128, (g) => { g.fillStyle = col; g.fillRect(0, 0, 64, 128); g.fillStyle = '#fff6e0'; g.fillRect(8, 14, 48, 22); g.fillStyle = 'rgba(36,23,38,0.8)'; g.fillRect(14, 20, 36, 4); g.fillRect(14, 28, 24, 4); g.fillStyle = '#241726'; g.fillRect(0, 0, 64, 4); g.fillRect(0, 124, 64, 4); });
  const MG = ['#e2453c', '#f2c94c', '#3a8ae8', '#4ab87a', '#e88a5a', '#a86ad8', '#f0b8d0'];
  let yb = 0.845; dyn.books = [];
  for (let i = 0; i < 14; i++) { const col = MG[(i * 3) % MG.length], h = 0.03 + ((i * 7) % 3) * 0.008, w = 0.15 + ((i * 5) % 3) * 0.02, d = 0.21 + ((i * 3) % 3) * 0.02;
    const m = [toon('#ffffff', { map: spine(col) }), toon('#ffffff', { map: spine(col) }), toon('#f4efe2'), toon('#f4efe2'), toon(col), toon(col)];
    const b = mesh(new THREE.BoxGeometry(w, h, d), m); b.rotation.y = (((i * 7) % 5) - 2) * 0.12;
    const x = 0.47 + (((i * 5) % 5) - 2) * 0.012, z = -2.38 + (((i * 3) % 5) - 2) * 0.015, y = yb + h / 2; yb += h;
    add(R, b, x, y, z); b.visible = false; b.userData.rest = y; dyn.books.push(b); }
}

// ---------- REDACAO (1999 magazine office: rows of desks, paper stacks, big windows, the storyboard easel) ----------
{
  const R = SETS.redacao;
  add(R, tbox(16, 0.1, 12, toon('#ffffff', { map: planks('rd-floor', ['#c48a5a', '#b87e50', '#cc9464', '#be8456']) }), 2), 0, -0.05, -3);
  const wall = toon('#ffffff', { map: plaster('rd-wall', '#a8dcc4', ['#8ccab0', '#c4ead8', '#94d0b8']) });
  add(R, tbox(16, 4.4, 0.2, wall, 2), 0, 2.2, -8.6); add(R, tbox(0.2, 4.4, 12, wall, 2), -7.6, 2.2, -3);
  for (const x of [-4.5, 0, 4.5]) { const w = plane(3.4, 2.2, SKY.day, true); add(R, noInk(w), x, 2.5, -8.48); (dyn.rdWins ??= []).push(w.material); for (const [ww, hh, dx, dy] of [[3.6, 0.12, 0, 1.15], [3.6, 0.12, 0, -1.15], [0.12, 2.3, -1.75, 0], [0.12, 2.3, 1.75, 0]]) add(R, tbox(ww, hh, 0.16, toon('#e8ecf2'), 1), x + dx, 2.5 + dy, -8.42); }
  // desk rows with paper stacks, screens, colourful magazine piles
  const stackCols = ['#e2453c', '#f2c94c', '#3a8ae8', '#4ab87a', '#e88a5a', '#a86ad8'];
  let n = 0;
  for (const z of [-6.4, -4.3]) for (const x of [-5.2, -2.6, 2.6, 5.2]) {
    place(R, FURN, 'desk', x - 0.95, 0, z, 2.2, 0); place(R, FURN, 'chairDesk', x - 0.2, 0, z + 0.9, 2.2, Math.PI);
    place(R, FURN, 'computerScreen', x - 0.85, 0.845, z - 0.25, 2.2, 0);
    for (let k = 0; k < 3; k++) add(R, tbox(0.32, 0.05 + 0.05 * ((n + k) % 3), 0.42, toon(stackCols[(n + k) % 6]), 1), x + 0.3 + k * 0.04, 0.87 + 0.05 * k, z - 0.35 + k * 0.02);
    n++;
  }
  place(R, FURN, 'coatRackStanding', -6.8, 0, -7.6, 2.2, 0); place(R, NAT, 'pot_large', 6.8, 0, -7.8, 1.7, 0); place(R, NAT, 'plant_bushLarge', 6.8, 0.5, -7.8, 1.2, 0);
  place(R, FURN, 'bookcaseClosedWide', -6.9, 0, -3.5, 2.3, Math.PI / 2);
  // wall calendar 1999 (diegetic, our own drawing) and magazine posters
  add(R, plane(1.1, 1.4, ctex('cal99', 256, 320, (g) => { g.fillStyle = '#fff8ea'; g.fillRect(0, 0, 256, 320); g.fillStyle = '#e2453c'; g.fillRect(0, 0, 256, 90); g.lineWidth = 10; g.strokeStyle = '#241726'; g.strokeRect(5, 5, 246, 310); g.fillStyle = '#fff'; g.font = '80px Anton'; g.textAlign = 'center'; g.fillText('1999', 128, 78); g.fillStyle = '#241726'; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.fillRect(22 + c * 32, 110 + r * 40, 22, 26); })), -2.3, 2.6, -8.46);
  [[0, '#3a8ae8', '#f6d48a'], [1, '#e2453c', '#fff2d8'], [2, '#4ab87a', '#f2f6ff']].forEach(([k, a, b], i) => add(R, plane(0.9, 1.25, poster('rp' + k, b, a, k)), 2.2 + i * 1.1, 2.6, -8.46));
  // binders shelf along the back wall + wall clock (detail)
  const bindCols = ['#e2453c', '#f2c94c', '#3a8ae8', '#4ab87a', '#e88a5a', '#a86ad8', '#f0b8d0'];
  for (const sx of [-6.2, 6.0]) { add(R, tbox(2.2, 0.08, 0.35, toon('#8a5e3e'), 1), sx, 1.6, -8.3); add(R, tbox(2.2, 0.08, 0.35, toon('#8a5e3e'), 1), sx, 2.3, -8.3);
    for (let k = 0; k < 14; k++) { add(R, tbox(0.12, 0.5, 0.28, toon(bindCols[k % 7]), 1), sx - 1.0 + k * 0.15, 1.9, -8.3); if (k % 2) add(R, tbox(0.12, 0.45, 0.28, toon(bindCols[(k + 3) % 7]), 1), sx - 1.0 + k * 0.15, 2.57, -8.3); } }
  add(R, mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 24).rotateX(Math.PI / 2), toon('#f4f4f0'), false), 0, 3.95, -8.45);
  // the editor's corner (front right) and the storyboard easel (front left)
  place(R, FURN, 'desk', 1.4 - 0.95, 0, -1.6, 2.2, 0); place(R, FURN, 'laptop', 1.25, 0.845, -1.75, 2.2, 0);
  for (let k = 0; k < 4; k++) add(R, tbox(0.34, 0.06, 0.44, toon(stackCols[k]), 1), 0.75, 0.875 + k * 0.06, -1.85);
  const easel = new THREE.Group(); add(R, easel, -1.6, 0, -1.4);
  for (const dx of [-0.5, 0.5]) { const leg = tbox(0.06, 2.2, 0.06, toon('#8a5e3e'), 1); leg.rotation.z = dx * 0.12; add(easel, leg, dx, 1.1, 0); }
  add(easel, tbox(1.3, 0.06, 0.12, toon('#8a5e3e'), 1), 0, 0.95, 0.06);
}

// ---------- PALCO (little theatre: wooden stage, red curtains, footlights, swappable painted backdrop) ----------
const backSplit = ctex('bk-split', 1024, 640, (g, r) => { const L = g.createLinearGradient(0, 0, 0, 640); L.addColorStop(0, '#ffb35a'); L.addColorStop(1, '#ffe2a0'); g.fillStyle = L; g.fillRect(0, 0, 512, 640);
  const Rg = g.createLinearGradient(0, 0, 0, 640); Rg.addColorStop(0, '#2a5ab8'); Rg.addColorStop(1, '#9ac4ff'); g.fillStyle = Rg; g.fillRect(512, 0, 512, 640);
  g.fillStyle = '#fff0b0'; g.beginPath(); g.arc(250, 220, 90, 0, 7); g.fill(); g.strokeStyle = '#fff0b0'; g.lineWidth = 14; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(250 + Math.cos(a) * 115, 220 + Math.sin(a) * 115); g.lineTo(250 + Math.cos(a) * 165, 220 + Math.sin(a) * 165); g.stroke(); }
  g.strokeStyle = '#eaf6ff'; g.lineWidth = 8; for (let i = 0; i < 9; i++) { const x = 600 + r() * 380, y = 60 + r() * 480, s = 18 + r() * 22; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; g.beginPath(); g.moveTo(x - Math.cos(a) * s, y - Math.sin(a) * s); g.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); g.stroke(); } }
  g.fillStyle = '#241726'; g.fillRect(506, 0, 12, 640); });
const backBiblio = ctex('bk-bib', 1024, 640, (g, r) => { g.fillStyle = '#3a2a5a'; g.fillRect(0, 0, 1024, 640); const cols = ['#e2453c', '#f2c94c', '#3a8ae8', '#4ab87a', '#e88a5a', '#a86ad8', '#f0b8d0'];
  for (let s = 0; s < 5; s++) { const y = 40 + s * 120; g.fillStyle = '#7a5236'; g.fillRect(0, y + 96, 1024, 16); let x = 10; while (x < 1010) { const w = 14 + r() * 22, h = 60 + r() * 34; g.fillStyle = cols[Math.floor(r() * cols.length)]; g.fillRect(x, y + 96 - h, w, h); g.fillStyle = 'rgba(36,23,38,0.6)'; g.fillRect(x + w - 3, y + 96 - h, 3, h); x += w + 2; } } });
{
  const R = SETS.palco;
  add(R, tbox(12, 0.1, 12, toon('#ffffff', { map: planks('pl-floor', ['#2a3a6a', '#33447a']) }), 2), 0, -0.6, 2);   // hall floor below the stage
  add(R, tbox(10, 0.6, 5, toon('#ffffff', { map: planks('pl-stage', ['#c48a5a', '#b87e50', '#cc9464']) }), 2), 0, -0.3, -1.5);
  const back = plane(10, 6.2, backSplit, true); add(R, noInk(back), 0, 3.0, -3.95); dyn.back = back.material;
  const curt = ctex('curtain', 256, 512, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#a82a3a' : '#c8343f'; g.fillRect(i * 32, 0, 32, 512); } g.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 8; i++) g.fillRect(i * 32 + 26, 0, 6, 512); });
  for (const s of [-1, 1]) add(R, tbox(1.8, 6.4, 0.3, toon('#ffffff', { map: curt }), 3), s * 4.4, 3.0, -3.6);
  add(R, tbox(10.4, 1.0, 0.4, toon('#ffffff', { map: curt }), 3), 0, 5.7, -3.6);
  for (let i = 0; i < 7; i++) { const x = -3.6 + i * 1.2; add(R, tbox(0.4, 0.14, 0.2, toon('#3a3a44'), 1), x, 0.07, 0.85); add(R, mesh(new THREE.SphereGeometry(0.08, 10, 8), glow('#ffe9b0', 2.0), false), x, 0.12, 0.92); }
  // two pedestals for the name origin (shown when w.peds)
  const peds = new THREE.Group(); add(R, peds, 0, 0, 0); dyn.peds = peds;
  for (const x of [-1.6, 1.6]) { add(peds, tbox(1.1, 1.0, 1.1, toon('#e8e2d0'), 1), x, 0.5, -1.6); add(peds, tbox(1.25, 0.12, 1.25, toon('#c8b890'), 1), x, 1.05, -1.6); }
}

// ---------- PATIO (night plaza: stone floor with a giant painted yin-yang, lanterns, trees, roofs, the moon) ----------
const yinyang = ctex('yy-floor', 1024, 1024, (g) => { const c = 512, R = 470; g.fillStyle = '#8e94a6'; g.fillRect(0, 0, 1024, 1024);
  for (let y = 0; y < 1024; y += 64) for (let x = 0; x < 1024; x += 64) { g.fillStyle = ((x + y) / 64) % 2 ? '#9aa0b2' : '#8a90a2'; g.fillRect(x + 2, y + 2, 60, 60); }
  g.save(); g.translate(c, c); g.fillStyle = '#f4efe2'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill();
  g.fillStyle = '#30344f'; g.beginPath(); g.arc(0, 0, R, -Math.PI / 2, Math.PI / 2); g.arc(0, R / 2, R / 2, Math.PI / 2, -Math.PI / 2, true); g.arc(0, -R / 2, R / 2, Math.PI / 2, -Math.PI / 2, false); g.fill();
  g.fillStyle = '#30344f'; g.beginPath(); g.arc(0, -R / 2, R / 7, 0, 7); g.fill(); g.fillStyle = '#f4efe2'; g.beginPath(); g.arc(0, R / 2, R / 7, 0, 7); g.fill();
  g.lineWidth = 16; g.strokeStyle = '#241726'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke(); g.restore(); });
{
  const R = SETS.patio;
  const stone = ctex('pt-stone', 512, 512, (g, r) => { g.fillStyle = '#8a90a2'; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = ['#9298aa', '#848a9c', '#8e94a6'][Math.floor(r() * 3)]; g.fillRect(x * 64 + 3, y * 64 + 3, 58, 58); } });
  add(R, tbox(60, 0.1, 60, toon('#ffffff', { map: stone }), 3), 0, -0.05, -10);
  const yy = plane(7, 7, yinyang); yy.rotation.x = -Math.PI / 2; add(R, yy, 0, 0.012, 0);
  // low walls with roofs around the plaza (rooftop-town look), lanterns, trees, the moon
  const roofCol = '#2a3a6a', wallCol = '#e8dcc0';
  for (const [x, z, w, ry] of [[0, -9, 18, 0], [-9, -2, 14, Math.PI / 2], [9, -2, 14, -Math.PI / 2]]) { const g = new THREE.Group(); add(R, g, x, 0, z, ry); add(g, tbox(w, 2.2, 0.5, toon(wallCol), 2), 0, 1.1, 0); const roof = tbox(w + 0.6, 0.18, 1.3, toon(roofCol), 2); roof.rotation.x = 0.35; add(g, roof, 0, 2.45, 0.1); }
  for (const [i, b] of ['low-detail-building-a', 'low-detail-building-c', 'low-detail-building-e', 'low-detail-building-b', 'low-detail-building-d'].entries()) tint(place(R, CITY, b, -14 + i * 7, 0, -18 - (i % 2) * 3, 5, 0), PAL[i + 2], 0.35);
  place(R, CITY, 'building-skyscraper-c', 6, 0, -30, 6, 0);
  for (const [x, z] of [[-5.5, -6.5], [5.5, -6.5], [-6.5, 2.5], [6.5, 2.5]]) { add(R, tbox(0.12, 2.2, 0.12, toon('#3a2a2a'), 1), x, 1.1, z); add(R, mesh(new THREE.SphereGeometry(0.32, 14, 10), glow('#ffb35a', 1.8), false), x, 2.4, z); }
  // noren banners and paper lanterns hanging on the walls (detail + colour at night)
  const noren = (col, key) => ctex(key, 256, 256, (g) => { g.fillStyle = col; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(128, 110, 46, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 1; i < 3; i++) g.fillRect(i * 85, 0, 6, 256); });
  for (const [x, col] of [[-5, '#c8343f'], [-1.5, '#2a6ac2'], [2.2, '#2f8a5a'], [5.4, '#d88a2a']]) add(R, plane(1.6, 1.4, noren(col, 'nr' + col)), x, 1.5, -8.7);
  for (const x of [-6.5, -3.2, 0.5, 3.8, 7]) add(R, mesh(new THREE.SphereGeometry(0.28, 12, 10), glow('#ff8a5a', 1.6), false), x, 2.15, -8.5);
  place(R, NAT, 'tree_oak', -7.2, 0, -6.8, 2.8, 1); place(R, NAT, 'tree_default', 7.4, 0, -7.0, 2.8, 2);
  const moon = mesh(new THREE.SphereGeometry(5, 20, 14), glow('#fff2c8', 1.6), false); add(R, moon, 28, 42, -120);
  const sk = mesh(new THREE.SphereGeometry(300, 20, 12), new THREE.MeshBasicMaterial({ map: ctex('pt-sky', 16, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#16307a'); gr.addColorStop(0.6, '#3f5fb8'); gr.addColorStop(1, '#3f5fb8'); g.fillStyle = gr; g.fillRect(0, 0, 16, 256); }), side: THREE.BackSide, fog: false, depthWrite: false }), false);
  sk.userData.noInk = true; R.add(sk);
}

export const updateWorld = (set, w, f) => {
  for (const [k, g] of Object.entries(SETS)) g.visible = k === set;
  const tod = w.tod ?? 'day';
  dyn.stWin.map = SKY[tod]; dyn.stBulb.visible = tod !== 'day';
  for (const m of dyn.rdWins) m.map = SKY[tod];
  dyn.back.map = w.back === 'biblio' ? backBiblio : backSplit;
  dyn.peds.visible = !!w.peds;
  const nb = w.books ?? 0; dyn.books.forEach((b, i) => { b.visible = i < Math.ceil(nb - 1e-6); const fr = nb - i; b.position.y = b.userData.rest + (fr < 1 ? (1 - fr) ** 2 * 0.35 : 0); });
};
