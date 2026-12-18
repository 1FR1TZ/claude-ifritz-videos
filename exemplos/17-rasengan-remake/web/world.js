// Sets for "O Pikachu era o plano B": a dark stage with a two-step podium, a 1996 office, a manga-page gallery wall,
// a toy shop (front shelf + long aisle), a living room with an old TV, a school yard (with a park bench corner),
// a dubbing studio and a starry map room. Kenney kits (CC0) + painted canvas textures.
import { loadKit, place } from './kit.js';
import { THREE, scene, toon, ctex, tbox, add, mesh, glow } from './engine.js';

const G = () => { const g = new THREE.Group(); scene.add(g); g.visible = false; return g; };
const FURN = await loadKit(['chair', 'pottedPlant', 'rugRounded', 'lampRoundFloor', 'bench', 'bookcaseOpenLow', 'speaker'], './assets/kenney-furn/');
const CITY = await loadKit(['low-detail-building-a', 'low-detail-building-c', 'low-detail-building-e', 'low-detail-building-g'], './assets/kenney-city/', { nearest: true, bright: 1.05 });
const NAT = await loadKit(['tree_default', 'tree_oak', 'plant_bushLarge', 'flower_redA', 'flower_yellowA', 'tree_pineTallA', 'tree_fat', 'rock_largeA', 'rock_largeC', 'stump_round', 'log', 'plant_bush', 'grass_large', 'statue_block', 'flower_purpleA']);
export const SETS = { dark: G(), office: G(), manga: G(), store: G(), tvroom: G(), patio: G(), studio: G(), mapa: G(), casa: G(), jardim: G(), campo: G(), lab: G() };
const BX = {}; window.dbgBox = () => Object.fromEntries(Object.entries(BX).map(([k, o]) => { o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o); return [k, [b.min.toArray().map((v) => +v.toFixed(2)), b.max.toArray().map((v) => +v.toFixed(2))]]; }));
export const dyn = {};
const plane = (w, h, map, basic = false) => mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map, fog: false }) : toon('#ffffff', { map }), false);
const planks = (key, cols) => ctex(key, 512, 512, (g, r) => { for (let i = 0; i < 8; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = 'rgba(40,20,10,0.45)'; g.fillRect(0, i * 64 + 61, 512, 3); for (let k = 0; k < 2; k++) g.fillRect(r() * 512, i * 64, 3, 64); } });
const wallTex = (key, base, line) => ctex(key, 512, 512, (g) => { g.fillStyle = base; g.fillRect(0, 0, 512, 512); g.fillStyle = line; for (let y = 0; y < 512; y += 64) g.fillRect(0, y, 512, 4); });
const label = (key, w, h, bg, fg, s, size) => ctex(key, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineWidth = 12; g.strokeStyle = '#241726'; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = fg; g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, w / 2, h / 2 + size * 0.05); });
const skyline = (key, top, bot, bld, win) => ctex(key, 1024, 512, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  let x = 0; while (x < 1024) { const w = 60 + r() * 90, h = 140 + r() * 260; g.fillStyle = bld[Math.floor(r() * bld.length)]; g.fillRect(x, 512 - h, w, h); g.fillStyle = win; for (let yy = 512 - h + 16; yy < 500; yy += 28) for (let xx = x + 10; xx < x + w - 16; xx += 24) g.fillRect(xx, yy, 12, 14); x += w + 4; } });
const fitIn = (R) => (kit, name, cx, y, cz, sc, ry = 0) => { const o = place(R, kit, name, 0, 0, 0, sc, ry); if (!o) return null; o.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(o);
  o.position.set(cx - (bb.min.x + bb.max.x) / 2, y - bb.min.y, cz - (bb.min.z + bb.max.z) / 2); BX[name + cx] = o; return o; };
const spotPool = (R, x, z, r, col = '#3a3f8a') => { const s = mesh(new THREE.CircleGeometry(r, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(col), fog: false }), false); s.rotation.x = -Math.PI / 2; s.userData.noInk = true; add(R, s, x, 0.012, z); return s; };
const rays = ctex('rays', 256, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, 'rgba(255,240,200,0)'); gr.addColorStop(1, 'rgba(255,240,200,0.16)'); g.fillStyle = gr; g.beginPath(); g.moveTo(110, 0); g.lineTo(146, 0); g.lineTo(256, 512); g.lineTo(0, 512); g.fill(); });
const beam = (R, x, z, w = 3, h = 7) => { const b = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: rays, transparent: true, depthWrite: false, fog: false }), false); b.userData.noInk = true; add(R, b, x, h / 2, z); return b; };

// ---------- DARK: two-step podium. Step "1" (right, 0.62 m) is empty at first; step "2" (left, 0.36 m) ----------
export const POD = { x1: 0.45, h1: 0.62, x2: -0.75, h2: 0.36, z: 0 };
{
  const D = SETS.dark;
  const bg = mesh(new THREE.SphereGeometry(60, 16, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#0c0f22'), side: THREE.BackSide, fog: false }), false); bg.userData.noInk = true; D.add(bg);
  add(D, tbox(30, 0.1, 30, toon('#141834'), 4), 0, -0.05, 0);
  dyn.pool1 = spotPool(D, POD.x1, 0.2, 1.1, '#4a4f9a'); dyn.pool2 = spotPool(D, POD.x2, 0.2, 1.0, '#4a4f9a');
  const stepMat = toon('#f2efe6');
  add(D, tbox(1.2, POD.h1, 1.0, stepMat, 1), POD.x1, POD.h1 / 2, POD.z);
  add(D, tbox(1.2, POD.h2, 1.0, stepMat, 1), POD.x2, POD.h2 / 2, POD.z);
  add(D, plane(0.42, 0.42, label('pd1', 256, 256, '#ffd43b', '#241726', '1', 200)), POD.x1, POD.h1 / 2, POD.z + 0.505);
  add(D, plane(0.3, 0.3, label('pd2', 256, 256, '#c8ccd8', '#241726', '2', 200)), POD.x2, POD.h2 / 2, POD.z + 0.505);
  dyn.beam1 = beam(D, POD.x1, -0.3); dyn.beam2 = beam(D, POD.x2, -0.3);
}

// ---------- OFFICE (1996): back wall z = -3.6; table top at y 0.78, centred on z -0.9 ----------
export const TABLE = { y: 0.78, z: -0.9 };
{
  const R = SETS.office, fit = fitIn(R);
  add(R, tbox(12, 0.1, 10, toon('#ffffff', { map: planks('of-fl', ['#a87a52', '#9e7048', '#b4845a']) }), 3), 0, -0.05, -0.5);
  const wall = toon('#ffffff', { map: wallTex('of-wl', '#c8d8e4', 'rgba(255,255,255,0.25)') });
  add(R, tbox(12, 3.8, 0.2, wall, 3), 0, 1.9, -3.7); add(R, tbox(0.2, 3.8, 10, wall, 2), -5.2, 1.9, -0.5); add(R, tbox(0.2, 3.8, 10, wall, 2), 5.2, 1.9, -0.5);
  add(R, tbox(12, 0.12, 10, toon('#f4efe6'), 2), 0, 3.85, -0.5);
  const win = plane(2.4, 1.6, skyline('of-sky', '#5e93d9', '#cfe4ff', ['#8fb0d8', '#a8c4e4', '#9aa8cc'], 'rgba(255,255,255,0.55)'), true); win.userData.noInk = true; add(R, win, 3.4, 2.0, -3.58);
  for (const [w, h, x, y] of [[2.6, 0.12, 3.4, 2.85], [2.6, 0.12, 3.4, 1.15], [0.12, 1.8, 2.1, 2.0], [0.12, 1.8, 4.7, 2.0]]) add(R, tbox(w, h, 0.14, toon('#ffffff'), 1), x, y, -3.55);
  const wood = toon('#6a4630'), top = toon('#8a5a3a');
  add(R, tbox(3.4, 0.08, 1.5, top, 1), 0, TABLE.y - 0.04, TABLE.z);
  for (const [x, z] of [[-1.5, -0.6], [1.5, -0.6], [-1.5, 0.6], [1.5, 0.6]]) add(R, tbox(0.1, TABLE.y - 0.08, 0.1, wood, 1), x, (TABLE.y - 0.08) / 2, TABLE.z + z);
  fit(FURN, 'pottedPlant', -4.6, 0, -3.2, 2.4, 0); fit(FURN, 'pottedPlant', 4.7, 0, -2.6, 2.4, 0);
  for (const [x, z, r] of [[-1.2, -0.5, 0.2], [0.9, -0.4, -0.3], [1.3, -1.2, 0.1]]) add(R, tbox(0.3, 0.01, 0.4, toon('#fbf8ef'), 1), x, TABLE.y + 0.006, TABLE.z + z + 0.4, r);
  for (const [x, z, c] of [[-0.6, -1.2, '#d8302c'], [1.6, -0.2, '#2f6ac2']]) add(R, mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 14), toon(c)), x, TABLE.y + 0.06, TABLE.z + z + 0.4);
  add(R, mesh(new THREE.SphereGeometry(0.22, 16, 12), glow('#fff3c8', 2.0), false), 0, 3.5, -1.0);
}

// ---------- MANGA: a gallery wall (z = -3) with the big framed page ----------
export const PAGE = { x: 0, y: 0.35, z: -2.95, s: 0.78 };   // page card 1060 x 2000 units -> 1.86 x 3.51 m
{
  const M = SETS.manga;
  add(M, tbox(14, 0.1, 10, toon('#ffffff', { map: planks('mg-fl', ['#4a3a4e', '#42344a', '#524258']) }), 3), 0, -0.05, -0.5);
  const wall = toon('#ffffff', { map: ctex('mg-wl', 512, 512, (g) => { g.fillStyle = '#2a3058'; g.fillRect(0, 0, 512, 512); g.fillStyle = 'rgba(255,255,255,0.05)'; for (let y = 0; y < 512; y += 16) for (let x = (y / 16) % 2 * 8; x < 512; x += 16) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); } }) });
  add(M, tbox(14, 5, 0.2, wall, 3), 0, 2.5, -3.15);
  const W = 1060 * 0.00225 * PAGE.s, H = 2000 * 0.00225 * PAGE.s;
  for (const [w, h, x, y] of [[W + 0.24, 0.12, 0, PAGE.y + H + 0.06], [W + 0.24, 0.12, 0, PAGE.y - 0.06], [0.12, H + 0.24, -W / 2 - 0.06, PAGE.y + H / 2], [0.12, H + 0.24, W / 2 + 0.06, PAGE.y + H / 2]]) add(M, tbox(w, h, 0.1, toon('#c8a04a'), 1), x, y, -3.0);
  spotPool(M, 0, -1.6, 2.0, '#5a5a8a');
  beam(M, 0, -2.6, 3.5, 6);
  for (const x of [-3.5, 3.5]) add(M, plane(1.1, 1.5, ctex('mg-p' + x, 256, 340, (g) => { g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, 256, 340); g.strokeStyle = '#241726'; g.lineWidth = 8; for (const [a, b, c, d] of [[14, 14, 228, 150], [14, 176, 108, 150], [134, 176, 108, 150]]) g.strokeRect(a, b, c, d); g.fillStyle = 'rgba(36,23,38,0.2)'; for (let i = 0; i < 300; i++) g.fillRect((i * 37) % 228 + 14, (i * 19) % 150 + 14, 3, 3); })), x, 2.0, -3.02);
}

// ---------- STORE: front shelf wall at z = -2.45 (pink left, yellow right) + a long aisle at x = 12 down to z = -26 ----------
export const SHELF = { z: -2.45, ys: [0.12, 0.92, 1.72], aisleX: 12, endZ: -26 };
{
  const S = SETS.store;
  add(S, tbox(40, 0.1, 40, toon('#ffffff', { map: ctex('st-fl', 256, 256, (g) => { g.fillStyle = '#e8e4dc'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#d8d2c6'; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128); }) }), 20), 6, -0.05, -10);
  const wall = toon('#ffffff', { map: wallTex('st-wl', '#f4e6c8', 'rgba(255,255,255,0.3)') });
  add(S, tbox(9, 3.8, 0.2, wall, 3), 0, 1.9, -3.0);
  const shelfMat = toon('#f2efe6'), side = toon('#c8c2b4');
  const shelfUnit = (x, z, w, ry = 0) => { const u = new THREE.Group(); add(S, u, x, 0, z, ry);
    add(u, tbox(w, 2.5, 0.08, toon('#e8dcc8'), 1), 0, 1.25, -0.3);
    for (const y of SHELF.ys) add(u, tbox(w, 0.06, 0.6, shelfMat, 1), 0, y, 0);
    for (const s of [-1, 1]) add(u, tbox(0.06, 2.5, 0.62, side, 1), s * w / 2, 1.25, 0);
    return u; };
  shelfUnit(-1.6, SHELF.z, 3.0); shelfUnit(1.6, SHELF.z, 3.0);
  add(S, plane(1.6, 0.4, label('st-sg', 512, 128, '#d8302c', '#ffffff', 'BRINQUEDOS', 90)), 0, 2.85, -2.88);
  for (let i = 0; i < 6; i++) { const z = -4 - i * 3.6; shelfUnit(SHELF.aisleX - 1.6, z, 3.4, Math.PI / 2); shelfUnit(SHELF.aisleX + 1.6, z, 3.4, -Math.PI / 2); }
  add(S, tbox(5, 3.8, 0.2, wall, 2), SHELF.aisleX, 1.9, SHELF.endZ - 0.6);
  add(S, tbox(1.4, 0.8, 0.9, toon('#2f6ac2'), 1), SHELF.aisleX, 0.4, SHELF.endZ + 0.2);
  dyn.endGlow = mesh(new THREE.CircleGeometry(1.4, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2a8'), transparent: true, opacity: 0.55, fog: false }), false); dyn.endGlow.userData.noInk = true; add(S, dyn.endGlow, SHELF.aisleX, 1.6, SHELF.endZ - 0.45);
  for (let i = 0; i < 7; i++) add(S, mesh(new THREE.BoxGeometry(0.9, 0.05, 0.3), glow('#fffbe8', 1.6), false), SHELF.aisleX, 3.4, -2 - i * 3.6);
  add(S, tbox(40, 0.1, 40, toon('#f4efe6'), 6), 6, 3.5, -10);
}

// ---------- TV ROOM: old TV on a cabinet at z = -2.55; screen centre (0, 1.15, -2.15) ----------
export const TV = { x: 0, y: 1.15, z: -2.13 };
{
  const R = SETS.tvroom, fit = fitIn(R);
  add(R, tbox(10, 0.1, 9, toon('#ffffff', { map: planks('tv-fl', ['#c88a5c', '#be8052', '#d09466']) }), 2), 0, -0.05, -0.5);
  const wall = toon('#ffffff', { map: wallTex('tv-wl', '#e8b8a0', 'rgba(255,255,255,0.18)') });
  add(R, tbox(10, 3.6, 0.2, wall, 3), 0, 1.8, -3.3); add(R, tbox(0.2, 3.6, 9, wall, 2), -4.6, 1.8, -0.5); add(R, tbox(0.2, 3.6, 9, wall, 2), 4.6, 1.8, -0.5);
  fit(FURN, 'rugRounded', 0, 0.005, -0.6, 2.4, 0);
  add(R, tbox(2.0, 0.56, 0.7, toon('#8a5a3a'), 1), 0, 0.28, -2.55);
  add(R, tbox(1.3, 1.0, 0.75, toon('#6a4a3a'), 1), 0, 0.56 + 0.5, -2.55);
  add(R, tbox(1.12, 0.84, 0.04, toon('#2a2a33'), 1), 0, 1.15, -2.17);
  fit(FURN, 'lampRoundFloor', -2.6, 0, -2.8, 2.4, 0); fit(FURN, 'pottedPlant', 2.6, 0, -2.8, 2.4, 0); fit(FURN, 'bookcaseOpenLow', -3.9, 0, -0.6, 2.3, Math.PI / 2);
  add(R, mesh(new THREE.SphereGeometry(0.2, 16, 12), glow('#fff3c8', 2.0), false), 0, 3.3, -0.6);
}

// ---------- PATIO: school yard (ground y 0), school wall at z = -7.2, park bench corner at x = 7 ----------
export const BENCH = { x: 7.0, z: -2.6 };
{
  const P = SETS.patio, fit = fitIn(P);
  add(P, tbox(80, 0.1, 60, toon('#ffffff', { map: ctex('pt-fl', 256, 256, (g) => { g.fillStyle = '#d8c8a8'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(120,90,60,0.12)'; for (let i = 0; i < 160; i++) g.fillRect((i * 71) % 256, (i * 37) % 256, 4, 4); }) }), 20), 0, -0.05, -10);
  const court = plane(10, 6, ctex('pt-ct', 512, 320, (g) => { g.fillStyle = '#4a8ac2'; g.fillRect(0, 0, 512, 320); g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.strokeRect(14, 14, 484, 292); g.beginPath(); g.moveTo(256, 14); g.lineTo(256, 306); g.stroke(); g.beginPath(); g.arc(256, 160, 50, 0, 7); g.stroke(); }));
  court.rotation.x = -Math.PI / 2; add(P, court, -1.5, 0.006, -1.2);
  const wtex = ctex('pt-wl', 512, 512, (g) => { g.fillStyle = '#f2c27a'; g.fillRect(0, 0, 512, 512); g.fillStyle = '#e2a860'; g.fillRect(0, 440, 512, 72); for (let i = 0; i < 3; i++) { g.fillStyle = '#9ad0f0'; g.fillRect(40 + i * 160, 120, 110, 140); g.fillStyle = '#ffffff'; g.fillRect(40 + i * 160 + 52, 120, 6, 140); g.fillRect(40 + i * 160, 186, 110, 6); } });
  add(P, tbox(40, 5, 0.4, toon('#ffffff', { map: wtex }), 6), 0, 2.5, -7.2);
  add(P, plane(3.2, 0.7, label('pt-sg', 512, 112, '#2f6ac2', '#ffffff', 'ESCOLA', 80)), -1.5, 4.2, -6.98);
  for (const [n, x, z, s] of [['tree_oak', -7, -5.5, 2.6], ['tree_default', 4.5, -6, 2.8], ['tree_oak', 10, -5, 2.6], ['tree_default', -11, -4, 2.8], ['tree_oak', 12.5, -1.5, 2.4]]) place(P, NAT, n, x, 0, z, s, x);
  for (const [x, z] of [[-5, -6.4], [2, -6.6], [8.5, -6.2]]) place(P, NAT, 'plant_bushLarge', x, 0, z, 1.6, x);
  for (let i = 0; i < 8; i++) place(P, NAT, i % 2 ? 'flower_redA' : 'flower_yellowA', 5.5 + i * 0.4, 0, -4.0 - (i % 3) * 0.2, 2.0, i);
  { const wd = toon('#a8683a'), ir = toon('#3a3a44');
    for (let i = 0; i < 3; i++) add(P, tbox(1.9, 0.05, 0.13, wd, 1), BENCH.x, 0.45, BENCH.z - 0.15 + i * 0.15);
    for (let i = 0; i < 2; i++) add(P, tbox(1.9, 0.12, 0.04, wd, 1), BENCH.x, 0.68 + i * 0.18, BENCH.z - 0.28);
    for (const s of [-1, 1]) { add(P, tbox(0.06, 0.45, 0.4, ir, 1), BENCH.x + s * 0.8, 0.225, BENCH.z); add(P, tbox(0.06, 0.5, 0.06, ir, 1), BENCH.x + s * 0.8, 0.7, BENCH.z - 0.28); } }
  for (let i = 0; i < 6; i++) place(P, CITY, ['low-detail-building-a', 'low-detail-building-c', 'low-detail-building-e', 'low-detail-building-g'][i % 4], -24 + i * 9, 0, -16, 5, 0);
  const skyTex = (key, top, bot) => ctex(key, 16, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(0.62, bot); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 16, 256); });
  dyn.skies = { day: skyTex('ps-day', '#5e93d9', '#cfe4ff'), golden: skyTex('ps-gold', '#7a6aa8', '#ffc88a') };
  const sk = mesh(new THREE.SphereGeometry(300, 20, 12), new THREE.MeshBasicMaterial({ map: dyn.skies.day, side: THREE.BackSide, fog: false, depthWrite: false }), false); sk.userData.noInk = true; P.add(sk); dyn.sky = sk;
  dyn.sun = mesh(new THREE.SphereGeometry(7, 20, 14), glow('#ffd8a0', 1.6), false); add(P, dyn.sun, 60, 18, -200);
}

// ---------- STUDIO: dubbing room (night blue), booth window on the back wall z = -3.2 ----------
export const STU = { micX: 0.2, micZ: -1.2 };
{
  const R = SETS.studio, fit = fitIn(R);
  add(R, tbox(10, 0.1, 9, toon('#3a3f5a'), 2), 0, -0.05, -0.5);
  const foam = toon('#ffffff', { map: ctex('stu-fm', 256, 256, (g) => { g.fillStyle = '#2a3048'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 32) for (let x = 0; x < 256; x += 32) { g.fillStyle = ((x + y) / 32) % 2 ? '#323a58' : '#262c44'; g.beginPath(); g.moveTo(x, y + 32); g.lineTo(x + 16, y); g.lineTo(x + 32, y + 32); g.fill(); } }) });
  add(R, tbox(10, 3.6, 0.2, foam, 6), 0, 1.8, -3.3); add(R, tbox(0.2, 3.6, 9, foam, 5), -4.4, 1.8, -0.5); add(R, tbox(0.2, 3.6, 9, foam, 5), 4.4, 1.8, -0.5);
  const glass = mesh(new THREE.PlaneGeometry(2.6, 1.3), glow('#24406e', 0.9), false); glass.userData.noInk = true; add(R, glass, -1.3, 1.7, -3.18);
  for (const [w, h, x, y] of [[2.8, 0.1, -1.3, 2.4], [2.8, 0.1, -1.3, 1.0], [0.1, 1.5, -2.7, 1.7], [0.1, 1.5, 0.1, 1.7]]) add(R, tbox(w, h, 0.12, toon('#1a1e2e'), 1), x, y, -3.15);
  add(R, tbox(1.0, 2.2, 0.08, toon('#5a4a3a'), 1), 2.4, 1.1, -3.17);
  add(R, mesh(new THREE.SphereGeometry(0.05, 10, 8), toon('#c8a04a')), 2.05, 1.1, -3.1);
  fit(FURN, 'speaker', -3.7, 0, -2.6, 2.4, 0); fit(FURN, 'speaker', 3.7, 0, -2.6, 2.4, 0);
  fit(FURN, 'rugRounded', 0.2, 0.005, -1.2, 1.8, 0);
  dyn.recLamp = mesh(new THREE.SphereGeometry(0.06, 10, 8), glow('#ff3a3a', 2.2), false); add(R, dyn.recLamp, -1.3, 2.88, -3.1);
}

// ---------- MAPA: starry room for the globe ----------
{
  const R = SETS.mapa;
  const st = ctex('mp-st', 1024, 512, (g, r) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#0e1640'); gr.addColorStop(1, '#2a3a8a'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512); g.fillStyle = '#fff6d8'; for (let i = 0; i < 260; i++) { const s = r() < 0.1 ? 4 : 2; g.fillRect(r() * 1024, r() * 512, s, s); } });
  const bg = mesh(new THREE.SphereGeometry(60, 24, 14), new THREE.MeshBasicMaterial({ map: st, side: THREE.BackSide, fog: false }), false); bg.userData.noInk = true; R.add(bg);
}


// ---------- CASA: a Japanese living room (tatami, shoji), back wall z = -3.2; the TV card stands at (0, 0, -2.5) ----------
{
  const R = SETS.casa;
  add(R, tbox(10, 0.1, 9, toon('#ffffff', { map: ctex('cs-fl', 512, 512, (g) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#5aa848' : '#64b250'; g.fillRect(j * 256, i * 128, 256, 128); g.fillStyle = 'rgba(30,80,20,0.18)'; for (let k = 0; k < 128; k += 6) g.fillRect(j * 256, i * 128 + k, 256, 2); g.strokeStyle = '#2f6a2a'; g.lineWidth = 6; g.strokeRect(j * 256 + 3, i * 128 + 3, 250, 122); } }) }), 3), 0, -0.05, -0.5);
  const shoji = toon('#ffffff', { map: ctex('cs-sj', 512, 512, (g) => { g.fillStyle = '#f6eedc'; g.fillRect(0, 0, 512, 512); g.fillStyle = '#8a6a44'; for (let x = 0; x <= 512; x += 64) g.fillRect(x - 4, 0, 8, 512); for (let y = 0; y <= 512; y += 85) g.fillRect(0, y - 4, 512, 8); }) });
  const wood = toon('#8a6a44');
  add(R, tbox(10, 3.4, 0.2, shoji, 3), 0, 1.7, -3.3); add(R, tbox(0.2, 3.4, 9, shoji, 3), -4.4, 1.7, -0.5); add(R, tbox(0.2, 3.4, 9, shoji, 3), 4.4, 1.7, -0.5);
  add(R, tbox(10, 0.18, 0.24, wood, 1), 0, 3.3, -3.18); add(R, tbox(10, 0.14, 0.24, wood, 1), 0, 0.07, -3.18);
  for (const x of [-3.2, -1.2, 1.2, 3.2]) add(R, tbox(0.16, 3.4, 0.24, wood, 1), x, 1.7, -3.16);
  add(R, tbox(10, 0.12, 9, toon('#e8dcc0'), 2), 0, 3.45, -0.5);
  // chabudai (low round table) with a teapot and cups, two floor cushions
  add(R, mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 32), toon('#7a4a2a')), 1.6, 0.36, -0.9);
  for (const a of [0, 2.1, 4.2]) add(R, mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.34, 8), toon('#5a3a22')), 1.6 + 0.4 * Math.cos(a), 0.17, -0.9 + 0.4 * Math.sin(a));
  add(R, mesh(new THREE.SphereGeometry(0.1, 16, 10), toon('#3a6a5a')), 1.5, 0.47, -1.0);
  for (const dx of [0.2, -0.15]) add(R, mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.07, 12), toon('#f2efe6')), 1.6 + dx, 0.42, -0.7);
  for (const [x, z] of [[2.5, -0.6], [0.8, -0.4]]) add(R, tbox(0.55, 0.08, 0.55, toon('#c8302c'), 1), x, 0.04, z);
  const lamp = mesh(new THREE.CylinderGeometry(0.35, 0.42, 0.3, 16), glow('#fff0c8', 1.15), false); add(R, lamp, 0, 3.05, -0.4);
  add(R, mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.4, 6), toon('#333333'), false), 0, 3.3, -1.0);
  const fit = fitIn(R); fit(FURN, 'pottedPlant', -3.8, 0, -2.8, 2.2, 0);
}

// ---------- JARDIM: the family house (facade at z = -4), front yard, wooden fence and gate at z = 1.8 ----------
export const GATE = { x: 1.6, z: 1.6 };
{
  const J = SETS.jardim;
  add(J, tbox(80, 0.1, 60, toon('#ffffff', { map: ctex('jd-gr', 256, 256, (g, r) => { g.fillStyle = '#7ab85a'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(40,90,30,0.25)'; for (let i = 0; i < 400; i++) g.fillRect(r() * 256, r() * 256, 3, 6); }) }), 20), 0, -0.05, -10);
  const path = plane(1.6, 5.6, ctex('jd-pt', 128, 512, (g) => { g.fillStyle = '#c8b898'; g.fillRect(0, 0, 128, 512); g.fillStyle = '#a89878'; for (let y = 0; y < 512; y += 64) { g.beginPath(); g.ellipse(64, y + 32, 50, 24, 0, 0, 7); g.fill(); } }));
  path.rotation.x = -Math.PI / 2; add(J, path, GATE.x, 0.006, -1.2);
  const wall = toon('#f2ead8'), beam = toon('#6a4a2a');
  add(J, tbox(9, 3.0, 0.3, wall, 3), 0, 1.5, -4.0);
  for (const x of [-4.3, -2, 0.2, 3.0, 4.3]) add(J, tbox(0.2, 3.0, 0.34, beam, 1), x, 1.5, -3.96);
  add(J, tbox(9, 0.16, 0.34, beam, 1), 0, 2.95, -3.96);
  add(J, tbox(9.8, 0.25, 1.6, toon('#4a5a6a'), 2), 0, 3.2, -3.6); add(J, tbox(9.4, 0.8, 0.9, toon('#3e4c5a'), 2), 0, 3.6, -3.9);
  add(J, tbox(1.1, 2.2, 0.12, toon('#a8784a'), 1), GATE.x, 1.1, -3.82);
  for (const [x, y] of [[-2.9, 1.7], [-1.0, 1.7], [3.7, 1.7]]) { add(J, tbox(1.1, 0.9, 0.06, toon('#ffffff', { map: ctex('jd-w', 128, 128, (g) => { g.fillStyle = '#f6eedc'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#6a4a2a'; for (let k = 0; k <= 128; k += 32) { g.fillRect(k - 3, 0, 6, 128); g.fillRect(0, k - 3, 128, 6); } }) }), 1), x, y, -3.83); }
  // fence with a gate opening at GATE.x
  for (let x = -6; x <= 6; x += 0.36) { if (Math.abs(x - GATE.x) < 0.7) continue; add(J, tbox(0.12, 1.0, 0.06, toon('#a8784a'), 1), x, 0.5, GATE.z + 0.2); }
  for (const y of [0.3, 0.8]) for (const [a, b] of [[-6, GATE.x - 0.7], [GATE.x + 0.7, 6]]) add(J, tbox(b - a, 0.08, 0.05, toon('#8a6a44'), 1), (a + b) / 2, y, GATE.z + 0.16);
  for (const s of [-1, 1]) add(J, tbox(0.16, 1.4, 0.16, toon('#6a4a2a'), 1), GATE.x + s * 0.7, 0.7, GATE.z + 0.2);
  for (const [n, x, z, sc] of [['tree_oak', -5.5, -2.6, 2.4], ['tree_default', 5.6, -2.4, 2.6], ['tree_oak', -9, -6, 2.8], ['tree_default', 9, -7, 2.8]]) place(J, NAT, n, x, 0, z, sc, x);
  for (let i = 0; i < 10; i++) place(J, NAT, i % 2 ? 'flower_redA' : 'flower_yellowA', -3.6 + i * 0.35, 0, -3.3, 1.8, i);
  place(J, NAT, 'plant_bushLarge', -4.6, 0, -3.3, 1.4, 1); place(J, NAT, 'plant_bushLarge', 4.0, 0, -3.3, 1.4, 2);
  for (let i = 0; i < 5; i++) place(J, CITY, ['low-detail-building-a', 'low-detail-building-c', 'low-detail-building-e', 'low-detail-building-g'][i % 4], -18 + i * 9, 0, -16, 5, 0);
  const skyTex = (key, top, bot) => ctex(key, 16, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(0.62, bot); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 16, 256); });
  dyn.jskies = { day: skyTex('js-day', '#5e93d9', '#cfe4ff'), golden: skyTex('js-gold', '#7a6aa8', '#ffc88a') };
  const sk = mesh(new THREE.SphereGeometry(300, 20, 12), new THREE.MeshBasicMaterial({ map: dyn.jskies.day, side: THREE.BackSide, fog: false, depthWrite: false }), false); sk.userData.noInk = true; J.add(sk); dyn.jsky = sk;
}

// ---------- CAMPO: a ninja training field ringed by trees; posts, a dirt circle, hills and far mountains ----------
export const MEMO = { x: 5.5, z: -5.5 };
{
  const R = SETS.campo;
  const grass = ctex('cp-gr', 512, 512, (g, r) => { g.fillStyle = '#6aac48'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.5 ? 'rgba(40,90,30,0.35)' : 'rgba(170,220,110,0.3)'; g.fillRect(r() * 512, r() * 512, 2, 5); } });
  grass.repeat?.set?.(1, 1);
  add(R, tbox(160, 0.1, 160, toon('#ffffff', { map: grass }), 40), 0, -0.05, 0);
  const dirt = mesh(new THREE.CircleGeometry(3.2, 48), toon('#c8a070'), false); dirt.rotation.x = -Math.PI / 2; add(R, dirt, 0, 0.004, -0.5);
  const dirt2 = mesh(new THREE.CircleGeometry(2.2, 48), toon('#b88e5e'), false); dirt2.rotation.x = -Math.PI / 2; add(R, dirt2, 0, 0.006, -0.5);
  const wood = toon('#9a6a3a'), rope = toon('#e8d8b0');
  for (const [x, z, h] of [[-2.6, -3.2, 1.5], [2.8, -3.0, 1.3], [3.6, -1.0, 1.1]]) { add(R, mesh(new THREE.CylinderGeometry(0.16, 0.18, h, 14), wood), x, h / 2, z); add(R, mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.12, 14), rope), x, h * 0.7, z); }
  const T = [['tree_default', -5.5, -4.5, 3.0], ['tree_oak', -7.5, -1.5, 3.2], ['tree_pineTallA', -4.0, -8.0, 3.4], ['tree_fat', 0.5, -9.0, 3.4], ['tree_default', 4.5, -9.5, 3.2], ['tree_oak', 8.0, -3.0, 3.2],
    ['tree_pineTallA', 9.0, 1.0, 3.6], ['tree_default', -9.0, 2.5, 3.2], ['tree_fat', -12, -8, 3.8], ['tree_pineTallA', 12, -9, 3.8], ['tree_oak', -2.5, -13, 3.6], ['tree_default', 7.5, -14, 3.6]];
  for (const [n, x, z, sc] of T) place(R, NAT, n, x, 0, z, sc, x * 1.7);
  for (const [n, x, z, sc] of [['rock_largeA', -3.8, -2.0, 1.6], ['rock_largeC', 4.6, -4.2, 1.8], ['stump_round', -1.6, -4.0, 2.2], ['log', 1.6, -4.6, 2.0], ['plant_bushLarge', -6.0, -6.5, 2.2], ['plant_bushLarge', 6.6, -6.8, 2.2], ['plant_bush', -4.6, 0.6, 2.0], ['plant_bush', 5.2, 0.4, 2.0]]) place(R, NAT, n, x, 0, z, sc, x);
  for (let i = 0; i < 40; i++) { const a = i * 2.4, rr = 3.6 + (i * 37 % 50) / 10; place(R, NAT, i % 3 ? 'grass_large' : (i % 2 ? 'flower_yellowA' : 'flower_purpleA'), Math.cos(a) * rr, 0, -0.5 + Math.sin(a) * rr * 0.8, 1.6, i); }
  for (const [x, z, r, c] of [[-40, -70, 26, '#5a9a4a'], [10, -85, 34, '#4e8e44'], [55, -70, 28, '#5a9a4a'], [-80, -60, 30, '#4a8a42']]) add(R, mesh(new THREE.SphereGeometry(r, 24, 14), toon(c)), x, -r * 0.6, z);
  for (const [x, z, h, r] of [[-60, -140, 60, 40], [-10, -160, 80, 46], [45, -150, 66, 42], [90, -130, 50, 36]]) { add(R, mesh(new THREE.ConeGeometry(r, h, 6), toon('#7a88a8')), x, h / 2 - 2, z); add(R, mesh(new THREE.ConeGeometry(r * 0.32, h * 0.32, 6), toon('#f4f4f8')), x, h - h * 0.16 - 2, z); }
  // the memorial: a stone block with flowers and two candles (lit at night)
  place(R, NAT, 'statue_block', MEMO.x, 0, MEMO.z, 1.6, 0);
  for (let i = 0; i < 6; i++) place(R, NAT, i % 2 ? 'flower_redA' : 'flower_yellowA', MEMO.x - 0.7 + i * 0.28, 0, MEMO.z + 0.75, 1.4, i);
  dyn.candles = []; for (const s of [-1, 1]) { add(R, mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.22, 10), toon('#f4efe0')), MEMO.x + s * 0.45, 0.11, MEMO.z + 0.6); const fl = mesh(new THREE.SphereGeometry(0.045, 10, 8), glow('#ffc870', 2.4), false); add(R, fl, MEMO.x + s * 0.45, 0.26, MEMO.z + 0.6); dyn.candles.push(fl); }
  const skyTex = (key, top, bot, stars = 0) => ctex(key, 64, 256, (g, r) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(0.62, bot); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); g.fillStyle = '#fff6d8'; for (let i = 0; i < stars; i++) g.fillRect(r() * 64, r() * 140, 1, 1); });
  dyn.cskies = { day: skyTex('cp-day', '#4f8ad8', '#cfe6ff'), golden: skyTex('cp-gold', '#7a6aa8', '#ffc88a'), dusk: skyTex('cp-dusk', '#3a3a7a', '#f08a6a', 20), night: skyTex('cp-night', '#0a1238', '#2c4a8a', 70), dawn: skyTex('cp-dawn', '#6a8ad0', '#ffd8a8') };
  const sk = mesh(new THREE.SphereGeometry(300, 20, 12), new THREE.MeshBasicMaterial({ map: dyn.cskies.day, side: THREE.BackSide, fog: false, depthWrite: false }), false); sk.userData.noInk = true; R.add(sk); dyn.csky = sk;
  dyn.cmoon = mesh(new THREE.SphereGeometry(5, 20, 14), glow('#f4f0e0', 1.3), false); add(R, dyn.cmoon, 60, 70, -200);
}

// ---------- LAB: the explanation stage — a dark blue void, a grid disc and a glowing ring ----------
{
  const R = SETS.lab;
  const bg = mesh(new THREE.SphereGeometry(60, 20, 12), new THREE.MeshBasicMaterial({ map: ctex('lb-bg', 64, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#050a1e'); gr.addColorStop(0.6, '#10224a'); gr.addColorStop(1, '#0a1634'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); }), side: THREE.BackSide, fog: false }), false); bg.userData.noInk = true; R.add(bg);
  const grid = ctex('lb-grid', 512, 512, (g) => { g.fillStyle = '#0e1c3c'; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(90,200,255,0.45)'; g.lineWidth = 3; for (let i = 0; i <= 512; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); } });
  const fl = mesh(new THREE.CircleGeometry(9, 64), toon('#ffffff', { map: grid }), false); fl.rotation.x = -Math.PI / 2; fl.userData.noInk = true; add(R, fl, 0, 0, 0);
  const ring = mesh(new THREE.TorusGeometry(1.7, 0.035, 8, 80), glow('#6ad8ff', 1.8), false); ring.rotation.x = Math.PI / 2; add(R, ring, 0, 0.02, 0);
  const ring2 = mesh(new THREE.TorusGeometry(2.6, 0.02, 8, 90), glow('#3a8aff', 1.4), false); ring2.rotation.x = Math.PI / 2; add(R, ring2, 0, 0.02, 0);
  for (let i = 0; i < 30; i++) { const a = i * 2.1, rr = 3 + (i * 13 % 40) / 10; add(R, mesh(new THREE.SphereGeometry(0.03, 6, 5), glow('#8ae0ff', 2.0), false), Math.cos(a) * rr, 0.6 + (i * 7 % 30) / 10, Math.sin(a) * rr - 1); }
}

export const updateWorld = (set, w, f) => {
  for (const [k, g] of Object.entries(SETS)) g.visible = k === set;
  const sp = w.spot ?? 'both';
  dyn.pool1.visible = sp === 'both' || sp === '1'; dyn.beam1.visible = false;
  dyn.pool2.visible = sp === 'both' || sp === '2'; dyn.beam2.visible = false;
  dyn.sky.material.map = dyn.skies[w.tod === 'golden' ? 'golden' : 'day']; dyn.sun.visible = w.tod === 'golden';
  dyn.endGlow.material.opacity = w.endGlow ?? 0.35;
  dyn.recLamp.visible = w.rec !== false;
  dyn.jsky.material.map = dyn.jskies[w.tod === 'golden' ? 'golden' : 'day'];
  dyn.csky.material.map = dyn.cskies[w.tod] ?? dyn.cskies.day; dyn.cmoon.visible = w.tod === 'night'; dyn.candles.forEach((c) => { c.visible = w.tod === 'night'; });
};
