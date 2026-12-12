// Sets for "A Jump recusou Attack on Titan": dark stage ("palco"), a city street with two publishers, a newsstand and a
// night big screen ("cidade"), an editor's office ("escritorio") and a walled city at sunset ("muralha"). Kenney kits (CC0).
import { loadKit, place } from './kit.js';
import { THREE, scene, toon, ctex, tbox, add, mesh } from './engine.js';

const G = () => { const g = new THREE.Group(); scene.add(g); g.visible = false; return g; };
const KIT = await loadKit(['tree_default', 'tree_oak', 'tree_pineRoundA', 'tree_pineRoundC', 'plant_bushLarge', 'plant_bush', 'pot_large']);
const RF = await loadKit(['tower', 'tower-top', 'battlement', 'wall-pane-wood', 'wall-pane-wood-window', 'wall-pane-wood-door', 'roof', 'detail-barrel', 'detail-crate', 'detail-crate-small', 'fence-wood'], './assets/kenney-retro/');
const CK = await loadKit(['wall', 'wall-half', 'tower-square', 'tower-square-base', 'tower-square-mid', 'tower-square-mid-windows', 'tower-square-top', 'tower-square-top-roof', 'flag', 'flag-banner-long', 'gate', 'stairs-stone'], './assets/kenney-castle/', { nearest: true, bright: 1.05 });
const CITY = await loadKit(['building-skyscraper-a', 'building-skyscraper-b', 'building-skyscraper-c', 'building-skyscraper-d', 'building-skyscraper-e', 'building-a', 'building-b', 'building-c', 'building-d', 'building-e', 'building-f', 'building-g', 'building-h', 'building-k', 'building-l', 'detail-awning-wide', 'detail-parasol-a'], './assets/kenney-city/', { nearest: true, bright: 1.05 });
const FURN = await loadKit(['desk', 'chairDesk', 'bookcaseOpen', 'bookcaseClosedWide', 'pottedPlant', 'lampRoundTable', 'books', 'plantSmall1', 'rugRectangle', 'trashcan', 'coatRackStanding'], './assets/kenney-furn/', { colors: { carpet: '#5a6a8a' } });
const STONE_T = await new THREE.TextureLoader().loadAsync('./assets/kenney-retro/Textures/cobblestone.png');
export const SETS = { palco: G(), cidade: G(), escritorio: G(), muralha: G() };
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

// ---------- ESCRITÓRIO (desk, window with skyline, bookshelf of manga) ----------
{
  const S = SETS.escritorio;
  add(S, tbox(10, 0.1, 8, toon('#ffffff', { map: planks('of', ['#a8784a', '#9e6e40', '#b08252']) }), 3), 0, -0.05, 0);
  const wall = toon('#5a6680'); dyn.offWall = wall; add(S, tbox(10, 4, 0.2, wall, 3), 0, 2, -2.6);
  const sky = ctex('ofsky', 512, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#7ab8f0'); gr.addColorStop(1, '#d8ecff'); g.fillStyle = gr; g.fillRect(0, 0, 512, 256); for (let i = 0; i < 14; i++) { g.fillStyle = ['#8a96aa', '#9aa4b8', '#7a869a'][i % 3]; const h = 60 + (i * 53) % 130; g.fillRect(i * 37, 256 - h, 32, h); } });
  add(S, tbox(2.6, 1.7, 0.12, toon('#2a2f3d'), 1), -1.9, 2.0, -2.45); add(S, mesh(new THREE.PlaneGeometry(2.4, 1.5), new THREE.MeshBasicMaterial({ map: sky }), false), -1.9, 2.0, -2.38);
  add(S, tbox(0.06, 1.5, 0.06, toon('#2a2f3d'), 1), -1.9, 2.0, -2.36);
  // furniture kit: bookcases with books, the desk, a lamp, a plant, a coat rack, a bin
  for (const x of [1.25, 2.35]) { place(S, FURN, 'bookcaseOpen', x, 0, -2.0, 2.6, 0); for (let r = 0; r < 4; r++) for (let i = 0; i < 3; i++) place(S, FURN, 'books', x + 0.08 + i * 0.32, 0.12 + r * 0.56, -2.25, 2.0, 0); }
  place(S, FURN, 'desk', -0.79, 0, -0.38, 2.2, 0);
  [[-0.6, 0.12], [-0.35, -0.1], [0.65, 0.05]].forEach(([x, r]) => { const p = tbox(0.42, 0.012, 0.55, toon('#f6f2ea'), 1); p.rotation.y = r; add(S, p, x, 0.845, -0.65); });
  place(S, FURN, 'pottedPlant', -3.3, 0, -1.6, 2.6, 0); place(S, FURN, 'coatRackStanding', -3.0, 0, -0.4, 2.4, 0); place(S, FURN, 'trashcan', -2.3, 0, -1.2, 2.0, 0);
  const mon = new THREE.Group(); add(S, mon, 0.75, 0.838, -0.85); dyn.monitor = mon; mon.visible = false; add(mon, tbox(1.0, 0.62, 0.05, toon('#1a1c22'), 1), 0, 0.45, 0); add(mon, tbox(0.08, 0.15, 0.08, toon('#1a1c22'), 1), 0, 0.08, 0);
  const scrn = mesh(new THREE.PlaneGeometry(0.92, 0.54), new THREE.MeshBasicMaterial({ color: new THREE.Color('#e8f0ff') }), false); add(mon, scrn, 0, 0.45, 0.03);
    dyn.spot = new THREE.SpotLight(0xfff0d0, 6, 12, 0.6, 0.5, 1.2); add(S, dyn.spot, 0, 4, 2); dyn.spot.target.position.set(0, 0.8, -0.6); S.add(dyn.spot.target);
}

// ---------- MURALHA (walled city at sunset: a colossal stone wall, a timber town in front) ----------
{
  const M = SETS.muralha, S = 2.4, Z = -16;
  skyBall(M, '#3a3a8a', '#ffb070');
  add(M, mesh(new THREE.PlaneGeometry(160, 160).rotateX(-Math.PI / 2), toon('#86a85c')), 0, 0, -20);
  // the colossal wall: one stone slab (retro-kit stone texture), retro-kit battlements on the OUTER edge, castle-kit banners and flags
  const stoneT = STONE_T; stoneT.colorSpace = THREE.SRGBColorSpace; stoneT.wrapS = stoneT.wrapT = THREE.RepeatWrapping; stoneT.anisotropy = 4;
  const WH = 16, WW = 80, WZ = -22; const wm = toon('#ffffff', { map: stoneT }); wm.color.setScalar(1.3);
  add(M, tbox(WW, WH, 3, wm, 3.2), 0, WH / 2, WZ);
  // parapet built from plain boxes (the kit battlement has overlapping faces that made the outlines shimmer)
  add(M, tbox(WW, 0.9, 0.6, wm, 3.2), 0, WH + 0.45, WZ - 1.2);
  for (let i = -16; i <= 16; i++) add(M, tbox(1.2, 0.8, 0.6, wm, 3.2), i * 2.4, WH + 1.3, WZ - 1.2);
  for (const x of [-16, 16]) { for (let l = 0; l < 8; l++) place(M, RF, 'tower', x, l * S, WZ + 1.8, S * 1.4, 0); place(M, RF, 'tower-top', x, 8 * S, WZ + 1.8, S * 1.4, 0); }
  for (const x of [-14, 14]) place(M, CK, 'flag', x, WH, WZ - 1.0, 3, 0);
  dyn.WH = WH;
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) {
    const x = -12.8 + i * 3.2 + (r % 2) * 1.6, z = -12 + r * 3.4; if (Math.abs(x) < 2.4 && r > 0) continue;
    const h = 2.0 + ((i + r) % 3) * 0.3; place(M, RF, ['wall-pane-wood', 'wall-pane-wood-window', 'wall-pane-wood-door'][(i + r) % 3], x, 0, z, h, 0); place(M, RF, 'roof', x, h, z, h, 0);
  }
  [[-4.2, -1.2, 'tree_oak'], [4.6, -1.8, 'tree_default'], [-8.5, -3.5, 'tree_oak'], [9, -4, 'tree_default']].forEach(([x, z, n], i) => place(M, KIT, n, x, 0, z, 2.6, i));
  place(M, RF, 'detail-barrel', 1.6, 0, -1.6, 1.1, 0); place(M, RF, 'detail-crate', 2.3, 0, -1.9, 1.1, 0.4);
}

export const updateWorld = (set, w, f) => {
  for (const [k, g] of Object.entries(SETS)) g.visible = k === set;
  if (dyn.palcoBack) dyn.palcoBack.color.set(w.backCol ?? '#1c1430');
  const night = !!w.night;
  dyn.skyDay.visible = !night; dyn.skyNight.visible = night; dyn.screen.visible = night;
  for (const m of dyn.winMats) m.color.setScalar(night ? 0.55 : 1);
  dyn.cityLight.intensity = night ? 6 : 0;
  dyn.offWall.color.set(w.office ?? '#5a6680');
  dyn.monitor.visible = !!w.monitor;
};
