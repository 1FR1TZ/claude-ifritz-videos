// Sets for "Quem desenha seu anime ganha quase nada": dark stage ("palco"), the animation studio ("estudio"), a suburban
// street at night ("rua"), the city with the big screens ("cidade") and the money pipes ("canos"). Kenney kits (CC0).
import { loadKit, place } from './kit.js';
import { THREE, scene, toon, ctex, tbox, add, mesh } from './engine.js';

const G = () => { const g = new THREE.Group(); scene.add(g); g.visible = false; return g; };
const KIT = await loadKit(['tree_default', 'tree_oak', 'plant_bushLarge', 'pot_large']);
const CITY = await loadKit(['building-skyscraper-a', 'building-skyscraper-b', 'building-skyscraper-c', 'building-skyscraper-d', 'building-skyscraper-e', 'building-a', 'building-c', 'building-f', 'building-g', 'building-k', 'building-l'], './assets/kenney-city/', { nearest: true, bright: 1.05 });
const FURN = await loadKit(['desk', 'chairDesk', 'bookcaseOpen', 'pottedPlant', 'lampSquareTable', 'books', 'trashcan', 'coatRackStanding', 'tableCoffee', 'kitchenFridgeSmall', 'bedSingle', 'cardboardBoxClosed', 'cardboardBoxOpen'], './assets/kenney-furn/');
const SUB = await loadKit(['building-type-a', 'building-type-b', 'building-type-c', 'building-type-d', 'building-type-e', 'building-type-f', 'building-type-g', 'building-type-k', 'building-type-m', 'fence-1x3', 'planter', 'tree-small', 'tree-large'], './assets/kenney-sub/', { nearest: true, bright: 1.05 });
const ROAD = await loadKit(['road-straight', 'road-crossroad-line', 'electricity-pole', 'electricity-wires', 'light-square', 'traffic-light', 'road-sign-stop', 'construction-cone'], './assets/kenney-roads/', { nearest: true, bright: 1.05 });
export const FOOD = await loadKit(['soda-can', 'rice-ball', 'cup-coffee', 'croissant', 'donut', 'bread', 'mug', 'bowl-broth', 'chopstick'], './assets/kenney-food/', { nearest: true, bright: 1.05 });
export const SETS = { palco: G(), estudio: G(), rua: G(), cidade: G(), canos: G() };
export const dyn = {};
const planks = (key, cols) => ctex(key, 512, 512, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = 'rgba(30,15,8,0.45)'; g.fillRect(0, i * 64 + 61, 512, 3); } });
const skyBall = (parent, top, bot, r = 300) => { const t = ctex('sky' + top + bot, 16, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(0.6, bot); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 16, 256); }); const m = mesh(new THREE.SphereGeometry(r, 20, 12), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false }), false); m.userData.noInk = true; parent.add(m); return m; };
const chair = (p, x, z, ry = 0, col = '#2a2f3d') => { const g = new THREE.Group(); add(p, g, x, 0, z, ry); add(g, tbox(0.6, 0.1, 0.6, toon(col), 1), 0, 0.5, 0); add(g, tbox(0.6, 0.8, 0.1, toon(col), 1), 0, 0.95, -0.28); add(g, mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.45, 8), toon('#5a5e66')), 0, 0.25, 0); add(g, tbox(0.55, 0.04, 0.08, toon('#5a5e66'), 1), 0, 0.03, 0); add(g, tbox(0.08, 0.04, 0.55, toon('#5a5e66'), 1), 0, 0.03, 0); return g; };
const desk = (p, x, z, w = 1.8, col = '#c8b08a') => { const g = new THREE.Group(); add(p, g, x, 0, z); add(g, tbox(w, 0.07, 0.9, toon(col), 1), 0, 0.82, 0); for (const [dx, dz] of [[-w / 2 + 0.08, -0.38], [w / 2 - 0.08, -0.38], [-w / 2 + 0.08, 0.38], [w / 2 - 0.08, 0.38]]) add(g, tbox(0.06, 0.8, 0.06, toon('#4a4e58'), 1), dx, 0.4, dz); return g; };
// ---------- PALCO (dark stage, gold accents) ----------
{
  const R = SETS.palco;
  const bg = mesh(new THREE.SphereGeometry(60, 16, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#120e1c'), side: THREE.BackSide, fog: false }), false); bg.userData.noInk = true; R.add(bg);
  const fl = ctex('pfl', 512, 512, (g) => { g.fillStyle = '#1a1526'; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(255,200,80,0.16)'; g.lineWidth = 3; for (let i = 0; i <= 512; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); } });
  add(R, tbox(16, 0.1, 12, toon('#ffffff', { map: fl }), 2), 0, -0.05, -1);
  const back = mesh(new THREE.PlaneGeometry(16, 9), new THREE.MeshBasicMaterial({ color: new THREE.Color('#1c1430'), fog: false }), false); back.userData.noInk = true; add(R, back, 0, 4, -6);
  dyn.palcoBack = back.material;
  // snack counter (Food kit): the coxinha's neighbours on the shelf
  const ct = new THREE.Group(); add(R, ct, 0, 0, 0); dyn.counter = ct;
  add(ct, tbox(3.4, 0.9, 0.9, toon('#c8a27a'), 1), 0, 0.45, -0.6); add(ct, tbox(3.6, 0.08, 1.0, toon('#f2efe6'), 1), 0, 0.92, -0.6);
  [['croissant', -0.75, 0.96, -0.95, 0.9], ['donut', -0.2, 0.96, -1.0, 0.9], ['soda-can', 0.25, 0.96, -1.0, 0.7], ['bread', 0.75, 0.96, -0.95, 0.8], ['cup-coffee', 1.15, 0.96, -0.85, 0.9], ['soda-can', -1.1, 0.96, -0.85, 0.7]].forEach(([n, x, y, z, s]) => place(ct, FOOD, n, x, y, z, s, 0.3));
  // tiny home table: an onigiri dinner and a mug
  const ht = new THREE.Group(); add(R, ht, 0, 0, 0); dyn.home = ht;
  add(ht, tbox(1.6, 0.06, 0.9, toon('#9a7050'), 1), 0, 0.42, -0.4); for (const [x, z] of [[-0.7, -0.75], [0.7, -0.75], [-0.7, -0.05], [0.7, -0.05]]) add(ht, tbox(0.06, 0.4, 0.06, toon('#7a5a40'), 1), x, 0.2, z);
  place(ht, FOOD, 'rice-ball', -0.25, 0.45, -0.35, 1.6, 0.4); place(ht, FOOD, 'mug', 0.45, 0.45, -0.45, 1.3, 0); place(ht, FOOD, 'bowl-broth', 0.05, 0.45, -0.6, 1.1, 0);
}


// ---------- CIDADE (street: the big publisher tower on the left, the smaller rival on the right, a newsstand, a big screen) ----------
const winTex = (key, wall, glass, cols = 6, rows = 10) => ctex(key, 256, 512, (g) => { g.fillStyle = wall; g.fillRect(0, 0, 256, 512); for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const w = 256 / cols, h = 512 / rows; g.fillStyle = glass; g.fillRect(c * w + w * 0.18, r * h + h * 0.2, w * 0.64, h * 0.55); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(c * w + w * 0.18, r * h + h * 0.2, w * 0.18, h * 0.55); } });
const emblem = (key, bg, fg, shape) => ctex(key, 256, 256, (g) => { g.fillStyle = bg; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = '#241726'; g.stroke(); g.fillStyle = fg; g.beginPath();
  if (shape === 'star') { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 40 : 95; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } }
  else { g.moveTo(128, 40); g.lineTo(210, 190); g.lineTo(46, 190); } g.closePath(); g.fill(); g.stroke(); });
{
  const U = SETS.cidade;
  dyn.skyDay = skyBall(U, '#5aa0e8', '#cfe8ff'); dyn.skyNight = skyBall(U, '#0b1030', '#2a2050', 290); dyn.skyNight.visible = false;
  const road = ctex('road', 256, 256, (g) => { g.fillStyle = '#4a4c58'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#e8e0c8'; for (let x = 0; x < 256; x += 64) g.fillRect(x, 124, 34, 8); });
  add(U, tbox(80, 0.1, 6, toon('#ffffff', { map: road }), 4), 0, -0.06, 3.2);
  const side = ctex('sdw', 256, 256, (g) => { g.fillStyle = '#b8b4aa'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 4; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } });
  add(U, tbox(80, 0.12, 6, toon('#ffffff', { map: side }), 2), 0, 0, -2.0);
  const bld = (x, z, w, h, d, wall, glass, key) => add(U, tbox(w, h, d, toon('#ffffff', { map: winTex(key, wall, glass) }), Math.max(w, h) / 2), x, h / 2, z);
  dyn.winMats = [];
  const kb = (name, x, zFront, sc, ry = 0) => { const proto = CITY[name]; const bb = new THREE.Box3().setFromObject(proto); const d = (bb.max.z - bb.min.z) * sc; const o = place(U, CITY, name, x, 0, zFront - d / 2, sc, ry); o.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); dyn.winMats.push(m.material); } }); return o; };
  // the big publisher: a kit skyscraper with our star emblem
  kb('building-skyscraper-a', -3.2, -4.45, 7.2);
  add(U, mesh(new THREE.CircleGeometry(1.5, 32), toon('#ffffff', { map: emblem('em1', '#e2453c', '#ffd43b', 'star') }), false), -3.2, 17.0, -4.2);
  add(U, tbox(2.2, 2.6, 0.3, toon('#2a2f3d'), 1), -3.2, 1.3, -4.3); add(U, mesh(new THREE.PlaneGeometry(1.8, 2.2), toon('#9fd0ff'), false), -3.2, 1.2, -4.13);
  // the rival: a smaller, warmer kit building with a triangle emblem
  kb('building-f', 4.6, -4.08, 5.0);
  add(U, mesh(new THREE.CircleGeometry(0.7, 32), toon('#ffffff', { map: emblem('em2', '#2f7a5a', '#ffffff', 'tri') }), false), 4.6, 3.45, -3.9);
  add(U, tbox(1.8, 2.4, 0.3, toon('#5a3a2a'), 1), 4.6, 1.2, -3.93); add(U, mesh(new THREE.PlaneGeometry(1.4, 2.0), toon('#ffe0a0'), false), 4.6, 1.1, -3.77);
  // filler blocks (kit)
  [['building-skyscraper-b', -9.5, -4.4, 6.0], ['building-c', 10.2, -4.4, 5.0], ['building-skyscraper-c', 16.0, -5.0, 6.0], ['building-skyscraper-d', -16.0, -5.0, 6.0], ['building-g', 21.5, -4.6, 5.0], ['building-skyscraper-e', 1.0, -14, 6.0], ['building-k', 26.5, -4.6, 5.0], ['building-l', -22, -4.6, 5.0]].forEach(([n, x, z, sc]) => kb(n, x, z, sc));
  // trees and planters along the sidewalk (Nature kit)
  [-6.8, 8.2, 16.5, -12.5].forEach((x, i) => { add(U, mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.12, 16), toon('#6a5a48')), x, 0.08, -2.4); place(U, KIT, i % 2 ? 'tree_default' : 'tree_oak', x, 0.1, -2.4, 1.6, i); });
  for (const x of [-10, -1, 9]) { add(U, mesh(new THREE.CylinderGeometry(0.06, 0.08, 3.6, 8), toon('#3a3f4a')), x, 1.8, -0.4); add(U, tbox(0.7, 0.12, 0.25, toon('#3a3f4a'), 1), x + 0.3, 3.6, -0.4); const lb = mesh(new THREE.SphereGeometry(0.14, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff3c0') }), false); add(U, lb, x + 0.55, 3.5, -0.4); }
  // the newsstand (x = 12.5): a green kiosk with racks
  const ns = new THREE.Group(); add(U, ns, 12.5, 0, -2.6); dyn.stand = ns;
  add(ns, tbox(3.2, 2.4, 1.4, toon('#3f7a4a'), 2), 0, 1.2, -0.2); add(ns, tbox(3.6, 0.15, 1.9, toon('#2a5a3a'), 1), 0, 2.5, 0.0);
  add(ns, tbox(3.0, 0.9, 0.5, toon('#8a6a4a'), 1), 0, 0.45, 0.75);
  // the big screen (night): a framed panel on the left filler block
  const scr = new THREE.Group(); add(U, scr, -9.5, 7.2, -4.4); dyn.screen = scr; scr.visible = false;
  add(scr, tbox(4.6, 3.0, 0.3, toon('#1a1c22'), 1), 0, 0, 0);
  const glow = mesh(new THREE.PlaneGeometry(4.2, 2.6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb46a') }), false); glow.userData.noInk = true; add(scr, glow, 0, 0, 0.17);
  dyn.cityLight = new THREE.PointLight(0xffb070, 0, 16, 1.2); add(U, dyn.cityLight, -6, 5, 1);
}


// ---------- ESTÚDIO (rows of animation desks, light boxes, paper everywhere; day or night) ----------
const paperTex = ctex('paperstack', 64, 64, (g) => { g.fillStyle = '#f6f2ea'; g.fillRect(0, 0, 64, 64); g.strokeStyle = 'rgba(0,0,0,0.18)'; for (let y = 4; y < 64; y += 5) { g.beginPath(); g.moveTo(0, y); g.lineTo(64, y); g.stroke(); } });
{
  const S = SETS.estudio;
  add(S, tbox(16, 0.1, 14, toon('#ffffff', { map: planks('st', ['#8a6a50', '#806246', '#927258']) }), 3), 0, -0.05, -3);
  const wall = toon('#6a7690'); dyn.stWall = wall; add(S, tbox(16, 4.2, 0.2, wall, 3), 0, 2.1, -6.5);
  add(S, tbox(0.2, 4.2, 14, wall, 3), -6.5, 2.1, -3); add(S, tbox(0.2, 4.2, 14, wall, 3), 6.5, 2.1, -3);
  // windows on the back wall: day sky / night sky with a moon
  const winDay = ctex('stwinD', 256, 160, (g) => { const gr = g.createLinearGradient(0, 0, 0, 160); gr.addColorStop(0, '#7ab8f0'); gr.addColorStop(1, '#d8ecff'); g.fillStyle = gr; g.fillRect(0, 0, 256, 160); for (let i = 0; i < 9; i++) { g.fillStyle = '#8a96aa'; const h = 40 + (i * 37) % 70; g.fillRect(i * 30, 160 - h, 26, h); } });
  const winNight = ctex('stwinN', 256, 160, (g) => { g.fillStyle = '#121838'; g.fillRect(0, 0, 256, 160); g.fillStyle = '#fff3c0'; g.beginPath(); g.arc(200, 40, 18, 0, 7); g.fill(); g.fillStyle = '#121838'; g.beginPath(); g.arc(208, 34, 16, 0, 7); g.fill(); for (let i = 0; i < 9; i++) { g.fillStyle = '#2a3050'; const h = 40 + (i * 37) % 70; g.fillRect(i * 30, 160 - h, 26, h); g.fillStyle = '#ffd77a'; for (let k = 0; k < 4; k++) g.fillRect(i * 30 + 5 + (k % 2) * 10, 160 - h + 8 + Math.floor(k / 2) * 14, 5, 6); } });
  dyn.winMatsSt = [];
  for (const x of [-3.6, 0, 3.6]) { add(S, tbox(2.6, 1.6, 0.12, toon('#2a2f3d'), 1), x, 2.3, -6.35); const m = new THREE.MeshBasicMaterial({ map: winDay }); dyn.winMatsSt.push(m); add(S, mesh(new THREE.PlaneGeometry(2.4, 1.4), m, false), x, 2.3, -6.28); }
  dyn.winDay = winDay; dyn.winNight = winNight;
  // rows of desks with light boxes, lamps, chairs and paper stacks
  const lightbox = (p, x, z) => { add(p, tbox(0.66, 0.04, 0.5, toon('#d8e2f0'), 1), x, 0.86, z); add(p, tbox(0.42, 0.006, 0.55, toon('#fbf8f0'), 1), x, 0.883, z); }; // flat light pad with a sheet, resting on the desk
  dyn.deskSpots = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const x = -4.2 + c * 2.8, z = -1.2 - r * 1.9;
    place(S, FURN, 'desk', x - 0.79, 0, z + 0.22, 2.2, 0);
    lightbox(S, x - 0.1, z - 0.35);
    if (!(r === 0 && c === 2)) place(S, FURN, 'lampSquareTable', x + 0.45, 0.838, z - 0.55, 2.0, 0);
    const n = 2 + ((r * 4 + c) * 7) % 6; add(S, tbox(0.42, 0.04 * n, 0.55, toon('#ffffff', { map: paperTex }), 0.3), x - 0.62, 0.84 + 0.02 * n, z - 0.4);
    dyn.deskSpots.push([x, z]);
  }
  for (const [x, z] of [[-6.0, -5.6], [6.0, -5.8]]) place(S, FURN, 'pottedPlant', x, 0, z, 2.6, 0);
  place(S, FURN, 'bookcaseOpen', 5.0, 0, -6.3, 2.6, 0); place(S, FURN, 'bookcaseOpen', -5.8, 0, -6.3, 2.6, 0);
  dyn.stLamp = new THREE.PointLight(0xffd9a0, 0, 10, 1.4); add(S, dyn.stLamp, 0.6, 2.2, -0.4);
}

// ---------- RUA (suburban street at night: power lines, small houses, a tiny apartment block) ----------
{
  const U = SETS.rua;
  skyBall(U, '#0b1030', '#2a2050', 290);
  add(U, mesh(new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2), toon('#3a3f4a')), 0, -0.02, -10);
  for (let i = -6; i <= 6; i++) place(U, ROAD, 'road-straight', i * 4, 0, 2.6, 4, Math.PI / 2);
  add(U, tbox(60, 0.12, 2.4, toon('#8a8a90'), 2), 0, 0.06, -0.4);
  const houses = ['building-type-a', 'building-type-c', 'building-type-k', 'building-type-e', 'building-type-m', 'building-type-g', 'building-type-b', 'building-type-d'];
  houses.forEach((n, i) => { const o = place(U, SUB, n, -14 + i * 4.2, 0.12, -4.6, 5.0, 0); o.traverse((m) => { if (m.isMesh) m.material = m.material.clone(), m.material.color.setScalar(0.7); }); });
  for (const x of [-14, -6.5, 7, 14]) { place(U, ROAD, 'electricity-pole', x, 0.12, -1.4, 14, 0); }
  for (const x of [-10, 10]) place(U, ROAD, 'light-square', x, 0.12, 0.6, 7, 0);
  for (const x of [-10.6, -2.2, 6.2]) place(U, SUB, 'fence-1x3', x, 0.12, -1.9, 3.2, 0);
  // power lines between the poles (a classic Japanese street look)
  for (const h of [6.4, 6.9]) { const ln = mesh(new THREE.CylinderGeometry(0.015, 0.015, 30, 6).rotateZ(Math.PI / 2), toon('#15131c'), false); add(U, ln, 0, h, -1.4); }
  dyn.streetLight = new THREE.PointLight(0xffe0a0, 7, 14, 1.3); add(U, dyn.streetLight, 2, 4.2, 0.6);
  dyn.winLight = new THREE.PointLight(0xffd070, 4, 8, 1.4); add(U, dyn.winLight, 2.6, 2.2, -2.0);
}

// ---------- CANOS (three company blocks joined by pipes; coins travel through and only a drop comes out) ----------
const label = (key, s, bg) => ctex(key, 512, 128, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 512, 128); g.lineWidth = 10; g.strokeStyle = '#1d1420'; g.strokeRect(5, 5, 502, 118); g.font = '78px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.fillText(s, 256, 68); });
export const PIPE = new THREE.CatmullRomCurve3([[-3.4, 5.6, -3], [-3.4, 4.6, -3], [-1.2, 4.6, -3], [-1.2, 3.4, -3], [1.2, 3.4, -3], [1.2, 2.2, -3], [3.0, 2.2, -3], [3.6, 2.2, -2.2], [3.6, 1.35, -1.2], [3.6, 1.3, -0.9]].map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.05);
{
  const C = SETS.canos;
  const bg = mesh(new THREE.SphereGeometry(60, 16, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#141024'), side: THREE.BackSide, fog: false }), false); bg.userData.noInk = true; C.add(bg);
  add(C, tbox(16, 0.1, 12, toon('#221c30'), 2), 0, -0.05, -2);
  [['PRODUTORAS', -3.4, 5.6, '#c8463c'], ['ESTÚDIOS', -1.2, 4.2, '#3a6ac2'], ['TERCEIRIZADAS', 1.2, 3.0, '#2f7a5a']].forEach(([s, x, h, col], i) => {
    add(C, tbox(1.7, h - 0.6, 1.4, toon(col), 1), x, (h - 0.6) / 2, -3.4);
    const lb = mesh(new THREE.PlaneGeometry(1.7, 0.42), new THREE.MeshBasicMaterial({ map: label('lb' + i, s, col) }), false); add(C, lb, x, h - 1.1, -2.69);
    for (let k = 0; k < 3; k++) add(C, tbox(0.3, 0.3, 0.05, toon('#ffe9a0'), 1), x - 0.45 + k * 0.45, h - 1.8, -2.69);
  });
  add(C, mesh(new THREE.TubeGeometry(PIPE, 120, 0.13, 10, false), toon('#8a96a8')), 0, 0, 0);
  // the animator's desk at the end of the pipe
  place(C, FURN, 'desk', 3.0 - 0.79, 0, -1.0 + 0.22, 2.2, 0);
}

export const updateWorld = (set, w, f) => {
  for (const [k, g] of Object.entries(SETS)) g.visible = k === set;
  if (dyn.palcoBack) dyn.palcoBack.color.set(w.backCol ?? '#1c1430');
  const night = !!w.night;
  dyn.skyDay.visible = !night; dyn.skyNight.visible = night; dyn.screen.visible = night;
  for (const m of dyn.winMats) m.color.setScalar(night ? 0.55 : 1);
  dyn.cityLight.intensity = night ? 6 : 0;
  for (const m of dyn.winMatsSt) { m.map = w.stNight ? dyn.winNight : dyn.winDay; }
  dyn.stWall.color.set(w.stNight ? '#3a4058' : '#6a7690');
  dyn.stLamp.intensity = w.stNight ? 5 : 0;
  dyn.counter.visible = !!w.counter; dyn.home.visible = !!w.home;
};
