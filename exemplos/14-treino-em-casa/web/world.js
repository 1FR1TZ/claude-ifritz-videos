// Sets for "Ele ficou super forte com um treino em casa" (remake, motor v2): the hero's living room ("sala"), a city
// street for the run, the crowd and the fight ("rua") and a classroom chalkboard for the explanation ("lousa").
// Kenney kits (CC0: Furniture, City, Roads, Nature) + painted canvas textures.
import { loadKit, place } from './kit.js';
import { THREE, scene, toon, ctex, tbox, add, mesh, glow } from './engine.js';

const G = () => { const g = new THREE.Group(); scene.add(g); g.visible = false; return g; };
const FURN = await loadKit(['loungeSofa', 'cabinetTelevision', 'televisionModern', 'pottedPlant', 'plantSmall2', 'lampRoundFloor', 'rugRounded', 'tableCoffee', 'bookcaseOpenLow', 'books', 'pillowBlue', 'desk', 'chair'], './assets/kenney-furn/');
const CITY = await loadKit(['low-detail-building-a', 'low-detail-building-b', 'low-detail-building-c', 'low-detail-building-d', 'low-detail-building-e', 'low-detail-building-f', 'low-detail-building-g', 'low-detail-building-h', 'building-skyscraper-a', 'building-skyscraper-c', 'building-skyscraper-e'], './assets/kenney-city/', { nearest: true, bright: 1.05 });
const ROAD = await loadKit(['road-straight', 'light-square'], './assets/kenney-roads/', { nearest: true, bright: 1.05 });
const NAT = await loadKit(['tree_default', 'tree_oak', 'plant_bushLarge']);
export const SETS = { sala: G(), rua: G(), lousa: G(), dark: G() };
const BX = {}; window.dbgBox = () => Object.fromEntries(Object.entries(BX).map(([k, o]) => { o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o); return [k, [b.min.toArray().map((v) => +v.toFixed(2)), b.max.toArray().map((v) => +v.toFixed(2))]]; }));
export const dyn = {};
const PAL = ['#f2a07a', '#f6d48a', '#9cc8e8', '#e88a8a', '#b8d890', '#f0b8d0', '#f4c27a', '#a8b8f0'];
const tint = (o, col, k = 0.5) => { if (!o) return o; o.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.lerp(new THREE.Color(col), k); } }); return o; };
const plane = (w, h, map, basic = false) => mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map, fog: false }) : toon('#ffffff', { map }), false);
const planks = (key, cols) => ctex(key, 512, 512, (g, r) => { for (let i = 0; i < 8; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = 'rgba(40,20,10,0.45)'; g.fillRect(0, i * 64 + 61, 512, 3); for (let k = 0; k < 2; k++) g.fillRect(r() * 512, i * 64, 3, 64); } });
const wallTex = (key, base, line) => ctex(key, 512, 512, (g) => { g.fillStyle = base; g.fillRect(0, 0, 512, 512); g.fillStyle = line; for (let y = 0; y < 512; y += 64) g.fillRect(0, y, 512, 4); });
// painted views through the window: day / summer (scorching) / winter (snow) / golden / night
const skyline = (key, top, bot, bld, win, o = {}) => ctex(key, 1024, 512, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  if (o.sun) { g.fillStyle = o.sun; g.beginPath(); g.arc(780, 120, 70, 0, 7); g.fill(); g.strokeStyle = o.sun; g.lineWidth = 10; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(780 + Math.cos(a) * 92, 120 + Math.sin(a) * 92); g.lineTo(780 + Math.cos(a) * 130, 120 + Math.sin(a) * 130); g.stroke(); } }
  if (o.stars) { g.fillStyle = '#fff6d8'; for (let i = 0; i < 60; i++) g.fillRect(r() * 1024, r() * 220, 3, 3); g.beginPath(); g.arc(820, 110, 46, 0, 7); g.fill(); }
  let x = 0; while (x < 1024) { const w = 60 + r() * 90, h = 140 + r() * 260; g.fillStyle = bld[Math.floor(r() * bld.length)]; g.fillRect(x, 512 - h, w, h);
    if (o.snow) { g.fillStyle = '#ffffff'; g.fillRect(x - 3, 512 - h - 10, w + 6, 14); }
    g.fillStyle = win; for (let yy = 512 - h + 16; yy < 500; yy += 28) for (let xx = x + 10; xx < x + w - 16; xx += 24) g.fillRect(xx, yy, 12, 14); x += w + 4; }
  if (o.snow) { g.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 140; i++) { g.beginPath(); g.arc(r() * 1024, r() * 512, 2 + r() * 4, 0, 7); g.fill(); } }
});
const SKY = {
  day: skyline('sk-day', '#5e93d9', '#cfe4ff', ['#8fb0d8', '#a8c4e4', '#9aa8cc', '#b8c8e0'], 'rgba(255,255,255,0.55)'),
  summer: skyline('sk-sum', '#ff8a3a', '#ffe08a', ['#d88a6a', '#e8a07a', '#c87a6a', '#e0a88a'], 'rgba(255,240,200,0.6)', { sun: '#fff3a0' }),
  winter: skyline('sk-win', '#8a9ab8', '#e8eef8', ['#9aa4bc', '#aeb6c8', '#8e98b0', '#b8c0d0'], 'rgba(255,240,190,0.8)', { snow: true }),
  golden: skyline('sk-gold', '#9a7e9a', '#ffd18a', ['#b07a8a', '#c08878', '#a07090', '#c89a80'], 'rgba(255,220,150,0.8)'),
  night: skyline('sk-night', '#16307a', '#3f5fb8', ['#2a3a78', '#33468a', '#26326a', '#3a4c90'], 'rgba(255,214,120,0.95)', { stars: true }),
};
const label = (key, w, h, bg, fg, s, size, font = 'Anton') => ctex(key, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineWidth = 12; g.strokeStyle = '#241726'; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = fg; g.font = `${size}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, w / 2, h / 2 + size * 0.05); });

// ---------- SALA: room 9 x 9, back wall z = -3.6, left wall x = -4.1, right wall x = 4.1 ----------
{
  const R = SETS.sala;
  add(R, tbox(9, 0.1, 9, toon('#ffffff', { map: planks('fl', ['#d99a5c', '#cf8f52', '#e0a366']) }), 2), 0, -0.05, -0.5);
  const wall = toon('#ffffff', { map: wallTex('wl', '#8fd0b8', 'rgba(255,255,255,0.18)') });
  add(R, tbox(9, 3.6, 0.2, wall, 2), 0, 1.8, -3.7); add(R, tbox(0.2, 3.6, 9, wall, 2), -4.2, 1.8, -0.5); add(R, tbox(0.2, 3.6, 9, wall, 2), 4.2, 1.8, -0.5);
  add(R, tbox(9, 0.12, 9, toon('#f4efe6'), 2), 0, 3.65, -0.5);
  add(R, tbox(8.9, 0.16, 0.06, toon('#ffffff'), 1), 0, 0.08, -3.58);
  // window on the back wall (right), the view changes with the season / time of day
  const win = plane(2.4, 1.6, SKY.day, true); win.userData.noInk = true; add(R, win, 1.6, 1.9, -3.58); dyn.win = win;
  for (const [w, h, x, y] of [[2.6, 0.12, 1.6, 2.75], [2.6, 0.12, 1.6, 1.05], [0.12, 1.8, 0.3, 1.9], [0.12, 1.8, 2.9, 1.9], [0.08, 1.6, 1.6, 1.9]]) add(R, tbox(w, h, 0.14, toon('#ffffff'), 1), x, y, -3.55);
  // air conditioner above the window, heater by the left wall
  const ac = new THREE.Group(); add(R, ac, 1.6, 3.12, -3.45); dyn.ac = ac;
  add(ac, tbox(1.3, 0.36, 0.3, toon('#f4f4f0'), 1), 0, 0, 0); add(ac, tbox(1.1, 0.05, 0.02, toon('#9aa0a8'), 1), 0, -0.11, 0.16);
  dyn.acLed = mesh(new THREE.SphereGeometry(0.025, 8, 6), glow('#5aff8a', 2), false); add(ac, dyn.acLed, 0.52, 0.08, 0.16);
  const ht = new THREE.Group(); add(R, ht, -3.9, 0, -0.55, Math.PI / 2); dyn.heater = ht;
  add(ht, tbox(0.9, 0.7, 0.25, toon('#e8e2d4'), 1), 0, 0.45, 0);
  dyn.heatBars = []; for (let i = 0; i < 3; i++) { const c = mesh(new THREE.BoxGeometry(0.7, 0.05, 0.02), glow('#ff7a3a', 1.6), false); add(ht, c, 0, 0.32 + i * 0.13, 0.135); dyn.heatBars.push(c); }
  add(ht, tbox(0.08, 0.1, 0.25, toon('#5a5e66'), 1), -0.35, 0.05, 0); add(ht, tbox(0.08, 0.1, 0.25, toon('#5a5e66'), 1), 0.35, 0.05, 0);
  // our own posters: a red fist circle, and a gym ad (crossed out in the story)
  const poster = (key, draw) => ctex(key, 256, 340, (g) => { g.fillStyle = '#fff6e6'; g.fillRect(0, 0, 256, 340); g.lineWidth = 10; g.strokeStyle = '#241726'; g.strokeRect(5, 5, 246, 330); draw(g); });
  add(R, plane(0.8, 1.06, poster('p-fist', (g) => { g.fillStyle = '#e2453c'; g.beginPath(); g.arc(128, 150, 80, 0, 7); g.fill(); g.fillStyle = '#fff6e6'; g.beginPath(); g.roundRect(86, 112, 84, 74, 16); g.fill(); g.fillStyle = '#e2453c'; for (let i = 0; i < 3; i++) g.fillRect(110 + i * 22, 112, 4, 36); g.fillStyle = '#241726'; g.fillRect(50, 270, 156, 20); g.fillRect(80, 300, 96, 14); })), -1.0, 2.05, -3.58);
  const gymAd = plane(1.0, 1.32, poster('p-gym', (g) => { g.fillStyle = '#2a4fa0'; g.fillRect(14, 14, 228, 90); g.fillStyle = '#ffffff'; g.font = '44px Anton'; g.textAlign = 'center'; g.fillText('ACADEMIA', 128, 76); g.fillStyle = '#241726'; g.fillRect(56, 186, 144, 16); g.fillRect(40, 160, 26, 68); g.fillRect(190, 160, 26, 68); g.fillRect(22, 172, 18, 44); g.fillRect(216, 172, 18, 44); g.fillStyle = '#e2453c'; g.font = '34px Anton'; g.fillText('R$ 199/MÊS', 128, 290); }));
  add(R, gymAd, -4.08, 1.95, -2.2); gymAd.rotation.y = Math.PI / 2; dyn.gymAd = gymAd;
  // furniture (Kenney Furniture Kit, CC0): placed by their measured bounding box (the kit's origin is a corner)
  const fit = (name, cx, y, cz, sc, ry = 0) => { const o = place(R, FURN, name, 0, 0, 0, sc, ry); if (!o) return null; o.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(o);
    o.position.set(cx - (bb.min.x + bb.max.x) / 2, y - bb.min.y, cz - (bb.min.z + bb.max.z) / 2); BX[name] = o; return o; };
  fit('rugRounded', 0.0, 0.005, -0.8, 2.2, 0);
  fit('loungeSofa', -2.45, 0, -3.1, 2.2, 0);                 // back against the wall (z -3.6), seat facing the room
  fit('tableCoffee', -2.45, 0, -1.95, 2.2, 0);              // in front of the sofa
  fit('lampRoundFloor', -3.8, 0, -3.35, 2.4, 0);
  fit('bookcaseOpenLow', -3.8, 0, 0.6, 2.3, Math.PI / 2);  fit('books', -3.8, 0.92, 0.6, 2.2, Math.PI / 2);
  fit('cabinetTelevision', 3.78, 0, 1.2, 2.2, -Math.PI / 2); fit('televisionModern', 3.85, 0.68, 1.2, 2.2, -Math.PI / 2);
  fit('pottedPlant', 3.7, 0, -3.25, 2.4, 0);
  // ceiling lamp
  const bulb = mesh(new THREE.SphereGeometry(0.22, 16, 12), glow('#fff3c8', 2.0), false); add(R, bulb, -0.6, 3.3, -1.0); dyn.bulb = bulb;
  add(R, mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 6), toon('#333333'), false), -0.6, 3.5, -1.0);
  // whey tub on the coffee table
  const whey = new THREE.Group(); add(R, whey, -2.0, 0.515, -1.95); dyn.whey = whey; BX.whey = whey;
  add(whey, mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.38, 24), toon('#2a2a33')), 0, 0.19, 0);
  add(whey, mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 24), toon('#e2453c')), 0, 0.42, 0);
  add(whey, mesh(new THREE.CylinderGeometry(0.162, 0.162, 0.16, 24, 1, true, -0.9, 1.8), toon('#ffffff', { map: ctex('whey', 256, 128, (g) => { g.fillStyle = '#ffd43b'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#241726'; g.font = '64px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WHEY', 128, 68); }) })), 0, 0.2, 0);
  // an expensive home-gym bench (bench + rack + barbell), on the floor at the right, off the rug
  const mach = new THREE.Group(); add(R, mach, 2.75, 0, -2.25, 0); dyn.mach = mach; BX.mach = mach;
  const steel = toon('#b8c0c8'), dark = toon('#2a2f3d'), pad = toon('#c8302c');
  add(mach, tbox(0.42, 0.12, 1.25, pad, 1), 0, 0.5, 0.15);                         // padded bench
  for (const z of [-0.35, 0.65]) { add(mach, tbox(0.08, 0.44, 0.08, steel, 1), 0, 0.22, z); add(mach, tbox(0.5, 0.06, 0.12, dark, 1), 0, 0.03, z); }
  for (const x of [-0.42, 0.42]) { add(mach, tbox(0.08, 1.25, 0.08, steel, 1), x, 0.625, -0.45); add(mach, tbox(0.12, 0.06, 0.4, dark, 1), x, 0.03, -0.45); add(mach, tbox(0.14, 0.06, 0.1, steel, 1), x, 1.12, -0.4); }
  const barM = mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.6, 10), steel); barM.rotation.z = Math.PI / 2; add(mach, barM, 0, 1.18, -0.4);
  for (const s2 of [-1, 1]) { const w = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.07, 20), dark); w.rotation.z = Math.PI / 2; add(mach, w, s2 * 0.62, 1.18, -0.4); }
}

// ---------- RUA: street along x (road z 2.2..6.2), sidewalk z -2..2.2, buildings from z = -2.2 back ----------
{
  const U = SETS.rua;
  add(U, tbox(140, 0.1, 40, toon('#9a958a'), 8), 0, -0.06, -8);
  for (let i = -16; i <= 16; i++) { const r = place(U, ROAD, 'road-straight', i * 4, 0, 4.2, 4, Math.PI / 2); if (i === 0) BX.road = r; }
  const side = ctex('sidew', 256, 256, (g) => { g.fillStyle = '#d8d0c0'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(0,0,0,0.16)'; for (let i = 0; i < 256; i += 64) { g.fillRect(i, 0, 3, 256); g.fillRect(0, i, 256, 3); } });
  add(U, tbox(130, 0.12, 4.2, toon('#ffffff', { map: side }), 30), 0, 0.06, 0.1);
  add(U, tbox(130, 0.16, 0.2, toon('#a8a296'), 1), 0, 0.08, 2.15);
  const kb = (name, x, zFront, sc, col, ry = 0) => { const proto = CITY[name]; if (!proto) return; const bb = new THREE.Box3().setFromObject(proto); const d = (bb.max.z - bb.min.z) * sc; tint(place(U, CITY, name, x, 0, zFront - d / 2 * (ry ? -1 : 1), sc, ry), col, 0.4); };
  const names = ['low-detail-building-a', 'low-detail-building-b', 'low-detail-building-c', 'low-detail-building-d', 'low-detail-building-e', 'low-detail-building-f', 'low-detail-building-g', 'low-detail-building-h'];
  for (let i = 0; i < 18; i++) kb(names[i % names.length], -50 + i * 6, -2.2, 5.5, PAL[i % PAL.length]);
  for (let i = 0; i < 7; i++) kb(['building-skyscraper-a', 'building-skyscraper-c', 'building-skyscraper-e'][i % 3], -42 + i * 14, -16, 6, PAL[(i + 3) % PAL.length]);
  for (let i = 0; i < 14; i++) kb(names[(i + 3) % names.length], -45 + i * 7, 8.6, 5.5, PAL[(i + 5) % PAL.length], Math.PI);
  for (let i = 0; i < 9; i++) place(U, ROAD, 'light-square', -40 + i * 10, 0.12, -1.7, 4.5, 0);
  dyn.lamps = []; for (let i = 0; i < 9; i++) { const b = mesh(new THREE.SphereGeometry(0.16, 10, 8), glow('#ffe7a8', 1.8), false); add(U, b, -40 + i * 10, 4.4, -1.1); dyn.lamps.push(b); }
  for (let i = 0; i < 9; i++) place(U, NAT, i % 2 ? 'tree_oak' : 'tree_default', -35 + i * 10, 0.12, -1.2, 2.4, i);
  for (let i = 0; i < 6; i++) place(U, NAT, 'plant_bushLarge', -30 + i * 13, 0.12, -1.6, 1.6, i);
  // a 10 KM marker on the sidewalk (its sign faces the street / camera)
  const km = new THREE.Group(); add(U, km, -7.4, 0.12, -0.6); dyn.km = km;
  add(km, tbox(0.1, 2.0, 0.1, toon('#5a5e66'), 1), 0, 1.0, 0);
  add(km, plane(1.2, 0.6, label('km10', 384, 192, '#2f8a5a', '#ffffff', '10 KM', 110)), 0, 2.15, 0.06);
  // sky dome, sun and moon
  const skyTex = (key, top, bot) => ctex(key, 16, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(0.62, bot); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 16, 256); });
  dyn.skies = { day: skyTex('rs-day', '#5e93d9', '#cfe4ff'), golden: skyTex('rs-gold', '#7a6aa8', '#ffc88a'), night: skyTex('rs-night', '#16307a', '#3f5fb8') };
  const sk = mesh(new THREE.SphereGeometry(300, 20, 12), new THREE.MeshBasicMaterial({ map: dyn.skies.day, side: THREE.BackSide, fog: false, depthWrite: false }), false); sk.userData.noInk = true; U.add(sk); dyn.sky = sk;
  dyn.sun = mesh(new THREE.SphereGeometry(7, 20, 14), glow('#fff2b0', 1.6), false); add(U, dyn.sun, -40, 60, -200);
  dyn.moon = mesh(new THREE.SphereGeometry(5, 20, 14), glow('#fff2c8', 1.6), false); add(U, dyn.moon, 30, 50, -150);
}

// ---------- LOUSA: a classroom chalkboard for the explanation (the numbers are chalk cards in the story) ----------
{
  const L = SETS.lousa;
  add(L, tbox(14, 0.1, 10, toon('#ffffff', { map: planks('ls-fl', ['#b8844e', '#ac7a46', '#c08c56']) }), 3), 0, -0.05, -1);
  const w2 = toon('#ffffff', { map: wallTex('ls-wl', '#f2d7a8', 'rgba(255,255,255,0.25)') });
  add(L, tbox(14, 4.4, 0.2, w2, 3), 0, 2.2, -3.2); add(L, tbox(0.2, 4.4, 10, w2, 2), -7, 2.2, -1); add(L, tbox(0.2, 4.4, 10, w2, 2), 7, 2.2, -1);
  add(L, tbox(14, 0.2, 10, toon('#efe6d6'), 2), 0, 4.4, -1);
  const board = ctex('board', 1024, 512, (g, r) => { g.fillStyle = '#2f5a48'; g.fillRect(0, 0, 1024, 512); for (let i = 0; i < 90; i++) { g.fillStyle = 'rgba(255,255,255,0.05)'; g.beginPath(); g.ellipse(r() * 1024, r() * 512, 40 + r() * 90, 8 + r() * 14, r() * 3, 0, 7); g.fill(); } });
  add(L, plane(6.4, 2.6, board), 0, 2.05, -3.08);
  for (const [w, h, x, y] of [[6.7, 0.16, 0, 3.4], [6.7, 0.16, 0, 0.7], [0.16, 2.86, -3.28, 2.05], [0.16, 2.86, 3.28, 2.05]]) add(L, tbox(w, h, 0.12, toon('#8a5a34'), 1), x, y, -3.04);
  add(L, tbox(6.4, 0.06, 0.18, toon('#8a5a34'), 1), 0, 0.72, -2.95);
  for (let i = 0; i < 3; i++) add(L, tbox(0.12, 0.03, 0.03, toon('#ffffff'), 1), -2.4 + i * 0.2, 0.77, -2.92);
  place(L, FURN, 'pottedPlant', -5.8, 0, -2.6, 2.4, 0); place(L, FURN, 'bookcaseOpenLow', 5.9, 0, -2.6, 2.3, 0);
  const clock = mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.06, 24), toon('#ffffff', { map: ctex('clk', 128, 128, (g) => { g.fillStyle = '#fff8ea'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#241726'; g.lineWidth = 8; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 24); g.moveTo(64, 64); g.lineTo(94, 70); g.stroke(); }) }));
  clock.rotation.x = Math.PI / 2; add(L, clock, 4.6, 3.3, -3.06);
  add(L, mesh(new THREE.SphereGeometry(0.24, 16, 12), glow('#fff3c8', 2.0), false), 0, 4.0, -0.5);
}

// ---------- DARK: the silhouette opening (as in the first version of this video) ----------
{
  const D = SETS.dark;
  const bg = mesh(new THREE.SphereGeometry(60, 16, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#0c0f22'), side: THREE.BackSide, fog: false }), false); bg.userData.noInk = true; D.add(bg);
  const spot = mesh(new THREE.CircleGeometry(1.6, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color('#2a3070'), fog: false }), false); spot.rotation.x = -Math.PI / 2; spot.userData.noInk = true; add(D, spot, 0, 0.01, 0);
  const rays = ctex('rays', 256, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, 'rgba(120,140,255,0)'); gr.addColorStop(1, 'rgba(120,140,255,0.35)'); g.fillStyle = gr; g.beginPath(); g.moveTo(110, 0); g.lineTo(146, 0); g.lineTo(256, 512); g.lineTo(0, 512); g.fill(); });
  const beam = mesh(new THREE.PlaneGeometry(4, 8), new THREE.MeshBasicMaterial({ map: rays, transparent: true, depthWrite: false, fog: false }), false); beam.userData.noInk = true; add(D, beam, 0, 4, -0.8);
}

export const updateWorld = (set, w, f) => {
  for (const [k, g] of Object.entries(SETS)) g.visible = k === set;
  const tod = w.tod ?? 'day';
  dyn.win.material.map = SKY[tod] ?? SKY.day;
  dyn.bulb.visible = w.lightOn !== false;
  dyn.whey.visible = w.gym !== false; dyn.mach.visible = w.gym !== false; dyn.gymAd.visible = w.gym !== false;
  dyn.acLed.visible = w.acOn !== false;
  dyn.heatBars.forEach((b) => { b.visible = w.heatOn !== false; });
  const st = tod === 'night' ? 'night' : tod === 'golden' ? 'golden' : 'day';
  dyn.sky.material.map = dyn.skies[st]; dyn.sun.visible = st === 'day'; dyn.moon.visible = st === 'night';
  dyn.lamps.forEach((b) => { b.visible = st !== 'day'; });
  dyn.km.visible = !!w.km;
  if (w.lightOn === false) dyn.bulb.visible = false;
};
