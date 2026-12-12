// Sets for "O trem que derrubou a Chihiro": museum, cinema street, railway, reel mountain, race, infinite castle.
import { THREE, scene, toon, glow, ctex, tbox, add, mesh, ndFlat } from './engine.js';

const G = () => { const g = new THREE.Group(); scene.add(g); g.visible = false; return g; };
export const SETS = { museum: G(), street: G(), rail: G(), reels: G(), race: G(), castle: G() };
export const dyn = {};

// ---------- painters ----------
const plaster = (key, col) => ctex(key, 256, 256, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 240; i++) { g.fillStyle = `rgba(0,0,0,${0.02 + r() * 0.03})`; g.beginPath(); g.arc(r() * 256, r() * 256, 2 + r() * 8, 0, 7); g.fill(); }
});
const wood = (key, col = '#8a5a34') => ctex(key, 256, 256, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(40,20,10,${0.1 + r() * 0.15})`; g.lineWidth = 1 + r() * 2; g.beginPath(); const y = r() * 256; g.moveTo(0, y); g.bezierCurveTo(80, y + r() * 10 - 5, 170, y + r() * 10 - 5, 256, y); g.stroke(); }
});
const asphalt = () => ctex('asphalt', 512, 512, (g, r) => {
  g.fillStyle = '#5d5a66'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},0.05)`; g.fillRect(r() * 512, r() * 512, 3, 3); }
});
const grass = () => ctex('grass', 512, 512, (g, r) => {
  g.fillStyle = '#7aa04f'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1400; i++) { g.strokeStyle = `rgba(${40 + r() * 40},${90 + r() * 60},30,0.35)`; g.lineWidth = 2; const x = r() * 512, y = r() * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 4 - 2, y - 6 - r() * 6); g.stroke(); }
});
const textTex = (key, w, h, lines, bg = '#f6f1e4', fg = '#241726') => ctex(key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const [t, y, size, col] of lines) { g.font = `bold ${size}px Arial Black, Arial, sans-serif`; g.fillStyle = col ?? fg; g.fillText(t, w / 2, y); }
});
const dynTex = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return { c, g: c.getContext('2d'), t, key: null }; };
const drawBoard = (d, text, sub = '', col = '#ffd43b') => {
  const k = text + '|' + sub; if (d.key === k) return; d.key = k;
  const g = d.g, w = d.c.width, h = d.c.height;
  g.fillStyle = '#14101c'; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,0.05)'; for (let x = 0; x < w; x += 8) for (let y = 0; y < h; y += 8) g.fillRect(x, y, 5, 5);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.font = `bold ${Math.round(h * 0.42)}px Arial Black, Arial`; g.fillText(text, w / 2, h * (sub ? 0.42 : 0.52));
  if (sub) { g.fillStyle = '#ffffff'; g.font = `bold ${Math.round(h * 0.17)}px Arial Black, Arial`; g.fillText(sub, w / 2, h * 0.8); }
  d.t.needsUpdate = true;
};
const reelTex = () => ctex('reel', 512, 512, (g) => {
  g.fillStyle = '#5a5f6a'; g.fillRect(0, 0, 512, 512);
  g.fillStyle = '#3a3e48'; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.beginPath(); g.arc(256 + Math.cos(a) * 150, 256 + Math.sin(a) * 150, 62, 0, 7); g.fill(); }
  g.beginPath(); g.arc(256, 256, 40, 0, 7); g.fill();
  g.strokeStyle = '#2a2d35'; g.lineWidth = 14; g.beginPath(); g.arc(256, 256, 248, 0, 7); g.stroke();
});
const goldReelTex = () => ctex('reelG', 512, 512, (g) => {
  g.fillStyle = '#f2c94c'; g.fillRect(0, 0, 512, 512);
  g.fillStyle = '#c99a2a'; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.beginPath(); g.arc(256 + Math.cos(a) * 150, 256 + Math.sin(a) * 150, 62, 0, 7); g.fill(); }
  g.beginPath(); g.arc(256, 256, 40, 0, 7); g.fill();
});

// ---------- shared props ----------
const crown = (s = 1) => {
  const g = new THREE.Group(), gold = toon('#f6c945');
  const band = mesh(new THREE.CylinderGeometry(0.5, 0.45, 0.32, 24, 1, true), gold); band.material.side = THREE.DoubleSide; g.add(band);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const sp = mesh(new THREE.ConeGeometry(0.11, 0.34, 4), gold); sp.position.set(Math.cos(a) * 0.48, 0.32, Math.sin(a) * 0.48); g.add(sp); const gem = mesh(new THREE.SphereGeometry(0.06, 8, 6), toon('#e2453c')); gem.position.set(Math.cos(a) * 0.5, 0.05, Math.sin(a) * 0.5); g.add(gem); }
  g.scale.setScalar(s); return g;
};
const train = (cars = 2) => {
  const g = new THREE.Group(), blk = toon('#23222b'), red = toon('#b8323a'), gold = toon('#e8c45a');
  const loco = new THREE.Group(); g.add(loco);
  const boiler = mesh(new THREE.CylinderGeometry(0.62, 0.62, 3.2, 20), blk); boiler.rotation.x = Math.PI / 2; boiler.position.set(0, 1.55, 0.9); loco.add(boiler);
  const front = mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.12, 20), toon('#3a3946')); front.rotation.x = Math.PI / 2; front.position.set(0, 1.55, 2.52); loco.add(front);
  const lamp = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.18, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe9a0') })); lamp.rotation.x = Math.PI / 2; lamp.position.set(0, 2.05, 2.55); loco.add(lamp);
  const stack = mesh(new THREE.CylinderGeometry(0.26, 0.18, 0.8, 14), blk); stack.position.set(0, 2.45, 1.9); loco.add(stack);
  const dome = mesh(new THREE.SphereGeometry(0.28, 14, 10), gold); dome.position.set(0, 2.15, 1.0); loco.add(dome);
  add(loco, tbox(1.5, 1.6, 1.3, red, 1), 0, 1.85, -1.1);
  add(loco, tbox(1.7, 0.14, 1.5, blk, 1), 0, 2.7, -1.1);
  for (const s of [-1, 1]) { const w = mesh(new THREE.PlaneGeometry(0.5, 0.45), toon('#ffe9a0'), false); add(loco, w, s * 0.76, 2.1, -1.1, s * Math.PI / 2); }
  add(loco, tbox(1.4, 0.3, 4.4, blk, 1), 0, 0.75, 0.3);
  const catcher = mesh(new THREE.ConeGeometry(0.75, 0.7, 4), red); catcher.rotation.x = Math.PI / 2; catcher.rotation.y = Math.PI / 4; catcher.scale.set(1, 1, 0.6); catcher.position.set(0, 0.6, 2.7); loco.add(catcher);
  const wheels = [];
  for (const z of [1.7, 0.6, -0.5, -1.4]) for (const s of [-1, 1]) { const w = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.16, 18), red); w.rotation.z = Math.PI / 2; w.position.set(s * 0.72, 0.45, z); loco.add(w); wheels.push(w); }
  for (let c = 0; c < cars; c++) {
    const car = new THREE.Group(); car.position.z = -4.6 - c * 4.2; g.add(car);
    add(car, tbox(1.7, 1.7, 3.8, toon(['#7a1f2a', '#2a3a5a'][c % 2]), 1), 0, 1.65, 0);
    add(car, tbox(1.85, 0.16, 4.0, blk, 1), 0, 2.55, 0);
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const w = mesh(new THREE.PlaneGeometry(0.55, 0.5), toon('#ffe9a0'), false); add(car, w, s * 0.86, 1.95, -1.35 + i * 0.9, s * Math.PI / 2); }
    for (const z of [1.2, -1.2]) for (const s of [-1, 1]) { const w = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.14, 16), blk); w.rotation.z = Math.PI / 2; w.position.set(s * 0.72, 0.4, z); car.add(w); wheels.push(w); }
  }
  g.userData.wheels = wheels; g.userData.loco = loco; g.userData.cars = g.children.filter((c) => c !== loco);
  return g;
};
const rails = (parent, len, z0 = 0, x = 0, y = 0) => {
  const g = new THREE.Group(); add(parent, g, x, y, z0);
  for (const s of [-1, 1]) add(g, tbox(0.12, 0.14, len, toon('#8a8f99'), 2), s * 0.72, 0.17, -len / 2);
  for (let z = 0; z < len; z += 0.9) add(g, tbox(2.1, 0.12, 0.32, toon('#6a4a34'), 1), 0, 0.06, -z);
  return g;
};
const sky = (parent, top, bot, key) => {
  const t = ctex('sky' + key, 16, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 16, 256); });
  const m = mesh(new THREE.SphereGeometry(400, 24, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false }), false);
  m.userData.noInk = true; parent.add(m); return m;
};
const hills = (parent, cols, z = -150, n = 9, skip = -1) => {
  for (let i = 0; i < n; i++) { if (i === skip) continue; const m = mesh(new THREE.SphereGeometry(30 + (i % 3) * 10, 18, 10), toon(cols[i % cols.length]), false); m.scale.y = 0.4; add(parent, m, -170 + i * 42, -4, z - (i % 2) * 20); }
};
const mountains = (parent, cols, z = -220) => {
  for (let i = 0; i < 8; i++) { const m = mesh(new THREE.ConeGeometry(34 + (i % 3) * 12, 50 + (i % 4) * 12, 7), toon(cols[i % cols.length]), false); add(parent, m, -170 + i * 48, 18, z - (i % 2) * 25); const cap = mesh(new THREE.ConeGeometry(12 + (i % 3) * 4, 16, 7), toon('#f4f4f8'), false); add(parent, cap, -170 + i * 48, 18 + (50 + (i % 4) * 12) / 2 - 8 + 2, z - (i % 2) * 25); }
};

// wisteria tree: trunk + hanging purple flower clusters
const wisteria = (parent, x, z, s = 1, seed = 1) => {
  const g = new THREE.Group(); add(parent, g, x, 0, z); g.scale.setScalar(s);
  const tr = mesh(new THREE.CylinderGeometry(0.18, 0.3, 3.2, 8), toon('#5a3a2a')); tr.position.y = 1.6; tr.rotation.z = 0.08; g.add(tr);
  const can = mesh(new THREE.SphereGeometry(1.7, 14, 10), toon('#4f7a3a')); can.scale.set(1.3, 0.55, 1.3); can.position.y = 3.4; g.add(can);
  const cols = ['#b48ae6', '#9a6ad6', '#cfa8f2'];
  for (let i = 0; i < 16; i++) { const a = i * 2.39 + seed, r = 0.6 + (i % 4) * 0.4; const cl = mesh(new THREE.ConeGeometry(0.22, 1.0 + (i % 3) * 0.35, 7), toon(cols[i % 3])); cl.rotation.x = Math.PI; cl.position.set(Math.cos(a) * r * 1.3, 2.75 - (i % 3) * 0.15, Math.sin(a) * r * 1.3); g.add(cl); }
  return g;
};
const lantern = (parent, x, y, z, s = 1) => {
  const m = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.6, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff6a3a') }), false); m.scale.setScalar(s); add(parent, m, x, y, z);
  add(parent, tbox(0.3 * s, 0.08 * s, 0.3 * s, toon('#2a1a1a'), 1), x, y + 0.34 * s, z); add(parent, tbox(0.3 * s, 0.08 * s, 0.3 * s, toon('#2a1a1a'), 1), x, y - 0.34 * s, z);
};

// ---------- MUSEUM: the record in a glass case ----------
{
  const M = SETS.museum;
  add(M, tbox(14, 0.1, 14, toon('#ffffff', { map: wood('mfloor', '#6a4a3a') }), 2), 0, -0.05, 0);
  add(M, tbox(14, 6, 0.2, toon('#ffffff', { map: plaster('mwall', '#3a2f4a') }), 3), 0, 3, -4);
  for (const x of [-4.5, 4.5]) add(M, tbox(0.6, 6, 0.6, toon('#4a3e5a'), 1), x, 3, -3.6);
  add(M, tbox(1.4, 1.2, 1.4, toon('#e9e2d4'), 1), 0, 0.6, 0);
  const tr = new THREE.Group(); add(M, tr, 0, 1.2, 0); dyn.trophy = tr;
  const gold = toon('#f6c945');
  add(tr, tbox(0.7, 0.25, 0.7, toon('#3a3040'), 1), 0, 0.12, 0);
  add(tr, mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.5, 12), gold), 0, 0.5, 0);
  const cup = mesh(new THREE.CylinderGeometry(0.45, 0.2, 0.7, 20, 1, true), gold); cup.material.side = THREE.DoubleSide; add(tr, cup, 0, 1.1, 0);
  for (const s of [-1, 1]) { const h = mesh(new THREE.TorusGeometry(0.2, 0.05, 8, 16, Math.PI), gold); h.rotation.z = s * Math.PI / 2; add(tr, h, s * 0.45, 1.15, 0); }
  const plaque = mesh(new THREE.PlaneGeometry(0.6, 0.18), toon('#ffffff', { map: textTex('plq', 256, 80, [['Nº 1', 40, 52, '#f6c945']], '#3a3040') }), false); add(tr, plaque, 0, 0.12, 0.36);
  // glass case + crack texture
  const crack = dynTex(512, 512); dyn.crack = crack;
  const glass = new THREE.MeshBasicMaterial({ map: crack.t, transparent: true, depthWrite: false });
  for (const [x, z, ry] of [[0, 0.7, 0], [0.7, 0, Math.PI / 2], [-0.7, 0, -Math.PI / 2]]) { const gp = mesh(new THREE.PlaneGeometry(1.4, 2.2), glass, false); add(M, gp, x, 2.3, z, ry); }
  add(M, tbox(1.5, 0.08, 1.5, toon('#c9c2b4'), 1), 0, 3.42, 0);
  const spot = new THREE.PointLight(0xfff0c8, 8, 8, 1.4); add(M, spot, 0.5, 4.5, 2); dyn.museumSpot = spot;
}
const drawCrack = (d, t) => {
  const k = Math.round(t * 20); if (d.key === k) return; d.key = k;
  const g = d.g; g.clearRect(0, 0, 512, 512); g.fillStyle = 'rgba(200,230,255,0.10)'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 3; g.beginPath(); g.moveTo(40, 40); g.lineTo(90, 30); g.stroke();
  if (t > 0) {
    g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 4; let s = 7;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let b = 0; b < 7; b++) {
      g.beginPath(); let x = 300, y = 220; g.moveTo(x, y); const a0 = b / 7 * Math.PI * 2, len = 260 * t;
      for (let k2 = 0; k2 < 6; k2++) { const a = a0 + (rnd() - 0.5) * 0.8; x += Math.cos(a) * len / 6; y += Math.sin(a) * len / 6; g.lineTo(x, y); }
      g.stroke();
    }
  }
  d.t.needsUpdate = true;
};

// ---------- STREET: the cinema at night ----------
{
  const S = SETS.street;
  add(S, tbox(12, 0.1, 120, toon('#ffffff', { map: asphalt() }), 4), 0, -0.05, -40);
  add(S, tbox(5, 0.2, 120, toon('#b9b2a6'), 2), -8.5, 0.0, -40);
  add(S, tbox(200, 0.1, 200, toon('#4a4a52'), 8), 0, -0.12, -40);
  // cinema facade on the left
  const C = new THREE.Group(); add(S, C, -12.5, 0, -6, Math.PI / 2); dyn.cinema = C;
  add(C, tbox(16, 9, 2, toon('#ffffff', { map: plaster('cin', '#5a2a3a') }), 2), 0, 4.5, 0);
  add(C, tbox(10, 1.6, 1.6, toon('#2a1a24'), 1), 0, 5.2, 1.6);
  const sign = mesh(new THREE.PlaneGeometry(9, 1.3), new THREE.MeshBasicMaterial({ map: textTex('cinsign', 1024, 150, [['CINEMA', 78, 110, '#ffe07a']], '#2a1a24'), fog: false }), false); sign.userData.nd = ndFlat; add(C, sign, 0, 5.2, 2.42);
  dyn.bulbs = [];
  for (let i = 0; i < 22; i++) { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe07a') }); const b = mesh(new THREE.SphereGeometry(0.09, 8, 6), m, false); add(C, b, -4.8 + i * 0.457, 6.05, 2.42); dyn.bulbs.push(m); const m2 = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe07a') }); const b2 = mesh(new THREE.SphereGeometry(0.09, 8, 6), m2, false); add(C, b2, -4.8 + i * 0.457, 4.35, 2.42); dyn.bulbs.push(m2); }
  // posters: original steam-train art
  const posterTex = ctex('poster', 256, 384, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, '#1d1a3a'); gr.addColorStop(1, '#7a2f4a'); g.fillStyle = gr; g.fillRect(0, 0, 256, 384);
    g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(190, 80, 34, 0, 7); g.fill();
    g.fillStyle = '#23222b'; g.fillRect(40, 230, 150, 60); g.fillRect(150, 190, 40, 50); g.fillRect(60, 200, 22, 40);
    g.fillStyle = '#b8323a'; for (const x of [65, 105, 145, 180]) { g.beginPath(); g.arc(x, 295, 18, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(240,240,240,0.8)'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(70 - i * 12, 185 - i * 26, 16 + i * 5, 0, 7); g.fill(); }
    g.fillStyle = '#ffffff'; g.font = 'bold 30px Arial Black, Arial'; g.textAlign = 'center'; g.fillText('O TREM', 128, 350);
  });
  for (const x of [-6, 6]) { const p = mesh(new THREE.PlaneGeometry(2.4, 3.6), new THREE.MeshBasicMaterial({ map: posterTex }), false); p.userData.nd = ndFlat; add(C, p, x, 2.2, 1.02); add(C, tbox(2.7, 3.9, 0.1, toon('#e8c45a'), 1), x, 2.2, 1.0); }
  add(C, tbox(3.6, 3.2, 0.1, toon('#1a1420'), 1), 0, 1.6, 1.02); // doors
  // big LED board (counters) on the building opposite
  const board = dynTex(1024, 512); drawBoard(board, '0'); dyn.board = board;
  const bm = mesh(new THREE.PlaneGeometry(5, 2.5), new THREE.MeshBasicMaterial({ map: board.t, fog: false }), false); bm.userData.nd = ndFlat;
  const BB = new THREE.Group(); add(S, BB, -8.0, 0, -17, 0.45); dyn.boardG = BB;
  add(BB, tbox(5.4, 2.9, 0.4, toon('#2a2a33'), 1), 0, 6.4, -0.25); add(BB, bm, 0, 6.4, 0);
  add(BB, tbox(0.4, 5, 0.4, toon('#3a3a44'), 1), 0, 2.5, -0.3);
  // buildings both sides
  const cols = ['#3a3f5a', '#4a3a52', '#2f4a5a', '#5a4a3a'];
  for (let z = -18; z > -90; z -= 9) for (const s of [-1, 1]) {
    const h = 8 + ((z * 7) % 5 + 5) % 5 * 2; const b = new THREE.Group(); add(S, b, s * 14, 0, z);
    add(b, tbox(8, h, 7, toon('#ffffff', { map: plaster('bd' + cols[(z / 9 + s + 20) % 4 | 0], cols[Math.abs((z / 9 + s) | 0) % 4]) }), 3), 0, h / 2, 0);
    for (let fl = 1; fl < h / 2.5; fl++) for (const wz of [-2, 0, 2]) { const w = mesh(new THREE.PlaneGeometry(1.1, 1.2), new THREE.MeshBasicMaterial({ color: new THREE.Color((fl + wz + z) % 3 ? '#ffd890' : '#2a3050') }), false); w.userData.nd = ndFlat; add(b, w, -s * 4.02, fl * 2.5, wz, -s * Math.PI / 2); }
  }
  for (const z of [4, -32, -44, -56]) { const p = mesh(new THREE.CylinderGeometry(0.08, 0.1, 5, 8), toon('#3a3a44')); add(S, p, -6.4, 2.5, z); const l = mesh(new THREE.SphereGeometry(0.25, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff0c0') }), false); add(S, l, -6.0, 5, z); }
  sky(S, '#0d0f2a', '#3a2a5a', 'night');
  const cl = new THREE.PointLight(0xffd890, 10, 18, 1.3); add(S, cl, -9, 5, -6); dyn.cinemaLight = cl;
  const tr = train(2); add(S, tr, 0, 0, 0); tr.visible = false; dyn.streetTrain = tr;
  wisteria(S, -10.2, 4.5, 1.1, 1); wisteria(S, -10.4, -24, 1.1, 2);
  for (const z of [-2.6, -9.4]) lantern(S, -10.9, 3.4, z, 1.2);
}

// ---------- RAIL: countryside at dusk ----------
{
  const R = SETS.rail;
  add(R, tbox(400, 0.2, 400, toon('#ffffff', { map: (() => { const t = grass(); return t; })() }), 6), 0, -0.1, -100);
  rails(R, 400, 150, 0, 0);
  hills(R, ['#6f8a4a', '#7a9a52', '#5f7a42'], -120, 9, 4); mountains(R, ['#8a7aa8', '#7a6a98'], -230);
  // tunnel mountain: a rock profile with an arched hole, extruded along the track
  {
    const prof = new THREE.Shape(); prof.moveTo(-34, 0); prof.lineTo(-12, 16); prof.lineTo(-4, 22); prof.lineTo(5, 19); prof.lineTo(14, 13); prof.lineTo(34, 0); prof.closePath();
    const hole = new THREE.Path(); hole.moveTo(-2.0, 0); hole.lineTo(-2.0, 3.2); hole.absarc(0, 3.2, 2.0, Math.PI, 0, true); hole.lineTo(2.0, 0); hole.closePath(); prof.holes.push(hole);
    const geo = new THREE.ExtrudeGeometry(prof, { depth: 34, bevelEnabled: false, curveSegments: 16 });
    const rock = mesh(geo, [toon('#6f6a7a'), toon('#5f7a42')]); rock.position.set(0, 0, -70); rock.rotation.y = Math.PI; R.add(rock);
    // dark interior + stone portal ring on the front face
    const inner = mesh(new THREE.BoxGeometry(3.8, 5.0, 33), new THREE.MeshBasicMaterial({ color: new THREE.Color('#0a0a10'), side: THREE.BackSide }), false); inner.position.set(0, 2.5, -86.5); inner.userData.noInk = true; R.add(inner);
    const ring = new THREE.Shape(); ring.moveTo(-3.0, 0); ring.lineTo(-3.0, 3.2); ring.absarc(0, 3.2, 3.0, Math.PI, 0, true); ring.lineTo(3.0, 0); ring.lineTo(2.0, 0); ring.lineTo(2.0, 3.2); ring.absarc(0, 3.2, 2.0, 0, Math.PI, false); ring.lineTo(-2.0, 0); ring.closePath();
    const portal = mesh(new THREE.ExtrudeGeometry(ring, { depth: 0.6, bevelEnabled: false, curveSegments: 16 }), toon('#a8a0a0')); portal.position.set(0, 0, -70.3); R.add(portal);
  }
  for (let i = 0; i < 30; i++) { const z = 140 - i * 9; for (const s of [-1, 1]) { const tr = mesh(new THREE.ConeGeometry(0.9, 2.6, 7), toon('#3f6a3a')); add(R, tr, s * (6 + (i * 7 % 5)), 1.3, z); add(R, mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.6, 6), toon('#5a3a2a')), s * (6 + (i * 7 % 5)), 0.3, z); } }
  for (let z = 140; z > -250; z -= 14) { add(R, mesh(new THREE.CylinderGeometry(0.07, 0.09, 5, 6), toon('#6a4a34')), 3, 2.5, z); }
  sky(R, '#0b0e2a', '#3a3470', 'rnight');
  const moon = mesh(new THREE.CircleGeometry(16, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2c8'), fog: false }), false); moon.userData.noInk = true; add(R, moon, 6, 40, -160); moon.lookAt(0, 0, 0);
  for (let i = 0; i < 6; i++) wisteria(R, (i % 2 ? 1 : -1) * (9 + (i % 3) * 2), 40 - i * 30, 1.2, i);
  const t = train(2); add(R, t, 0, 0, 0); dyn.railTrain = t;
}

// ---------- REELS: the mountain of film reels ----------
{
  const K = SETS.reels;
  add(K, tbox(300, 0.2, 300, toon('#ffffff', { map: grass() }), 6), 0, -0.1, -40);
  hills(K, ['#7a9a52', '#6f8a4a'], -110); mountains(K, ['#8aa0c8', '#7a90b8'], -200);
  sky(K, '#7ab8ff', '#e8f4ff', 'day');
  const rm = new THREE.MeshToonMaterial({ color: 0xffffff, map: reelTex() });
  const side = toon('#4a4e58');
  const layers = [[9, 0], [7.4, 1], [5.8, 2], [4.2, 3], [2.8, 4]];
  for (const [r, i] of layers) {
    const n = Math.max(1, Math.round(r * 1.3));
    for (let k = 0; k < n; k++) {
      const a = k / n * Math.PI * 2 + i, rr = r * 0.55;
      const reel = mesh(new THREE.CylinderGeometry(2.0, 2.0, 1.1, 28), [side, rm, rm]); reel.position.set(Math.cos(a) * rr, i * 1.1 + 0.55, Math.sin(a) * rr - 20); reel.rotation.y = a; K.add(reel);
    }
    const core = mesh(new THREE.CylinderGeometry(r * 0.75, r * 0.8, 1.1, 24), side); core.position.set(0, i * 1.1 + 0.55, -20); K.add(core);
  }
  const top = 5 * 1.1;
  const gm = new THREE.MeshToonMaterial({ color: 0xffffff, map: goldReelTex() });
  const gold = mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.8, 28), [toon('#d9a92e'), gm, gm]); gold.position.set(0, top + 0.4, -20); K.add(gold); dyn.goldReel = gold;
  const cr = crown(2.2); add(K, cr, 0, top + 0.8, -20); dyn.crown = cr;
  const st = new THREE.Group(); add(K, st, -7.5, 0, 3); dyn.star = st; // generic golden award on a plinth
  add(st, tbox(1.2, 1.4, 1.2, toon('#e9e2d4'), 1), 0, 0.7, 0);
  add(st, mesh(new THREE.CylinderGeometry(0.1, 0.16, 0.6, 12), toon('#f6c945')), 0, 1.7, 0);
  const sc = mesh(new THREE.CylinderGeometry(0.5, 0.22, 0.8, 20, 1, true), toon('#f6c945')); sc.material.side = THREE.DoubleSide; add(st, sc, 0, 2.4, 0);
  const strr = mesh(new THREE.OctahedronGeometry(0.28), toon('#fff3b0')); add(st, strr, 0, 3.05, 0);
  // a straight rail bridge climbing to the top layer (floats above the stepped reels, on pillars)
  const RS = [0, 0, 4], RE = [0, top, -16.4];
  const L = Math.hypot(RE[2] - RS[2], RE[1] - RS[1]), ang = Math.atan2(RE[1] - RS[1], RS[2] - RE[2]);
  const rg = new THREE.Group(); rg.position.set(...RS); rg.rotation.x = ang; K.add(rg);
  rails(rg, L, 0, 0, 0);
  add(rg, tbox(2.4, 0.3, L, toon('#6a5a4a'), 2), 0, -0.15, -L / 2);
  for (let k = 1; k < 5; k++) { const t = k / 5, z = RS[2] + (RE[2] - RS[2]) * t, y = top * t; add(K, tbox(0.4, y, 0.4, toon('#5a4a3a'), 1), -0.9, y / 2, z); add(K, tbox(0.4, y, 0.4, toon('#5a4a3a'), 1), 0.9, y / 2, z); }
  dyn.ramp = { RS, RE, L, ang }; dyn.top = top;
  rails(K, 60, 64, 0, 0);
  // ocean pool with an original ocean liner and an iceberg
  const seaT = ctex('sea', 256, 256, (g) => { g.fillStyle = '#2f8fd0'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 4; for (let y = 16; y < 256; y += 32) for (let x = (y / 32 % 2) * 24; x < 256; x += 48) { g.beginPath(); g.arc(x, y, 12, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } }, [3, 3]);
  const pool = mesh(new THREE.CylinderGeometry(4.2, 4.2, 0.12, 36), new THREE.MeshBasicMaterial({ map: seaT }), false); pool.userData.nd = ndFlat; add(K, pool, -9.5, 0.06, -10);
  add(K, mesh(new THREE.TorusGeometry(4.2, 0.25, 8, 40), toon('#b9b2a6')), -9.5, 0.1, -10).rotation.x = Math.PI / 2;
  const ship = new THREE.Group(); add(K, ship, -9.5, 0.1, -10); dyn.ship = ship;
  const liner = new THREE.Group(); ship.add(liner); liner.rotation.y = 0.5;
  const hullShape = new THREE.Shape(); hullShape.moveTo(-1.9, 0); hullShape.lineTo(1.6, 0); hullShape.lineTo(2.2, 0.7); hullShape.lineTo(-2.1, 0.7); hullShape.closePath();
  const hull = mesh(new THREE.ExtrudeGeometry(hullShape, { depth: 0.8, bevelEnabled: false }), [toon('#1d1a22'), toon('#1d1a22')]); hull.position.z = -0.4; liner.add(hull);
  add(liner, tbox(4.2, 0.12, 0.82, toon('#b8323a'), 1), 0.1, 0.05, 0);
  add(liner, tbox(3.0, 0.35, 0.7, toon('#f4f1ea'), 1), -0.1, 0.88, 0);
  add(liner, tbox(2.2, 0.28, 0.6, toon('#f4f1ea'), 1), -0.2, 1.18, 0);
  for (let k = 0; k < 4; k++) { const fx = -1.0 + k * 0.6; add(liner, mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.7, 12), toon('#e8b04a')), fx, 1.65, 0); add(liner, mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.16, 12), toon('#1d1a22')), fx, 2.02, 0); }
  for (let k = 0; k < 9; k++) { const wdw = mesh(new THREE.CircleGeometry(0.06, 10), toon('#ffe9a0'), false); add(liner, wdw, -1.5 + k * 0.38, 0.45, 0.41); }
  const ice = mesh(new THREE.IcosahedronGeometry(1.1, 0), toon('#e8f6ff', { flatShading: true })); ice.scale.set(1, 1.3, 0.9); add(K, ice, -7.0, 0.6, -12.2); dyn.ice = ice;
  const t = train(1); add(K, t, 0, 0, 0); dyn.reelTrain = t;
  for (const [x, z, s] of [[-12, -6, 1.3], [11, -26, 1.4], [-11, -30, 1.3], [16, 12, 1.2], [-16, 8, 1.2]]) wisteria(K, x, z, s, x);
  const fw = []; for (let i = 0; i < 4; i++) { const m = mesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(['#ffd43b', '#ff6a8a', '#6ad0ff', '#a6ff7a'][i]), transparent: true, opacity: 0.9, depthWrite: false }), false); m.visible = false; K.add(m); fw.push(m); } dyn.fireworks = fw;
  const board = dynTex(1024, 512); drawBoard(board, '40 BI'); dyn.board2 = board;
  const bm = mesh(new THREE.PlaneGeometry(7, 3.5), new THREE.MeshBasicMaterial({ map: board.t, fog: false }), false); bm.userData.nd = ndFlat;
  const BB = new THREE.Group(); add(K, BB, 9.5, 0, -15, -0.5); BB.visible = false; dyn.board2G = BB;
  add(BB, tbox(7.4, 3.9, 0.3, toon('#2a2a33'), 1), 0, 9, -0.2); add(BB, bm, 0, 9, 0); add(BB, tbox(0.4, 7.5, 0.4, toon('#3a3a44'), 1), 0, 3.75, -0.3);
}

// ---------- RACE: patience vs speed ----------
{
  const Q = SETS.race;
  add(Q, tbox(300, 0.2, 300, toon('#ffffff', { map: grass() }), 6), 0, -0.1, -40);
  sky(Q, '#7ab8ff', '#e8f4ff', 'day2'); hills(Q, ['#7a9a52', '#6f8a4a'], -90);
  // tortoise lane: calendar pages as floor tiles
  const page = (i) => ctex('pg' + i, 256, 256, (g) => { g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#e2453c'; g.fillRect(0, 0, 256, 60); g.fillStyle = '#241726'; g.font = 'bold 120px Arial Black, Arial'; g.textAlign = 'center'; g.fillText(String(1 + (i * 37) % 30), 128, 200); });
  for (let i = 0; i < 26; i++) { const p = mesh(new THREE.PlaneGeometry(2.6, 2.6), toon('#ffffff', { map: page(i) }), false); p.rotation.x = -Math.PI / 2; p.rotation.z = (i % 3 - 1) * 0.05; add(Q, p, -2.6, 0.02, 10 - i * 2.8); }
  rails(Q, 120, 20, 2.6, 0);
  const signA = mesh(new THREE.PlaneGeometry(3, 1.4), toon('#ffffff', { map: textTex('s253', 512, 240, [['253 DIAS', 120, 110, '#241726']], '#ffd43b') }), false);
  const signB = mesh(new THREE.PlaneGeometry(3, 1.4), toon('#ffffff', { map: textTex('s59', 512, 240, [['59 DIAS', 120, 110, '#ffffff']], '#e2453c') }), false);
  dyn.signA = signA; dyn.signB = signB;
  for (const [x, sg, y, z] of [[-4.6, signA, 6.4, -14.6], [0, signB, 4.0, -17.4]]) { add(Q, mesh(new THREE.CylinderGeometry(0.07, 0.07, y, 8), toon('#3a3a44')), x, y / 2 - 0.4, z - 0.8); const sgg = new THREE.Group(); add(Q, sgg, x, y, z, Math.PI / 2); sgg.add(sg); }
  const fin = mesh(new THREE.PlaneGeometry(9, 0.6), toon('#ffffff', { map: ctex('chk', 256, 32, (g) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#241726' : '#ffffff'; g.fillRect(i * 16, j * 16, 16, 16); } }) }), false);
  fin.rotation.x = -Math.PI / 2; add(Q, fin, 0, 0.03, -16);
  const t = train(1); add(Q, t, 2.6, 0, 0); dyn.raceTrain = t;
  for (let i = 0; i < 5; i++) wisteria(Q, -9, 8 - i * 7, 1.2, i);
}

// ---------- CASTLE: infinite doors and stairs ----------
{
  const X = SETS.castle;
  const wallT = ctex('doors', 512, 512, (g) => {
    g.fillStyle = '#6a2f2a'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const x = i * 256, y = j * 256; g.fillStyle = '#8a4a34'; g.fillRect(x + 20, y + 20, 216, 216);
      g.fillStyle = '#f1e2c4'; g.fillRect(x + 36, y + 36, 88, 184); g.fillRect(x + 132, y + 36, 88, 184);
      g.strokeStyle = '#5a2a1e'; g.lineWidth = 6; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(x + 36, y + 36 + k * 46); g.lineTo(x + 220, y + 36 + k * 46); g.stroke(); }
      g.beginPath(); g.moveTo(x + 80, y + 36); g.lineTo(x + 80, y + 220); g.moveTo(x + 176, y + 36); g.lineTo(x + 176, y + 220); g.stroke();
    }
  });
  for (const [x, ry] of [[-14, Math.PI / 2], [14, -Math.PI / 2]]) { const w = mesh(new THREE.PlaneGeometry(120, 80), toon('#ffffff', { map: (() => { const t = wallT.clone(); t.needsUpdate = true; t.repeat.set(12, 8); return t; })() }), false); add(X, w, x, 30, -30, ry); }
  const back = mesh(new THREE.PlaneGeometry(40, 80), toon('#ffffff', { map: (() => { const t = wallT.clone(); t.needsUpdate = true; t.repeat.set(4, 8); return t; })() }), false); add(X, back, 0, 30, -80);
  for (let i = 0; i < 8; i++) { const pl = tbox(4, 0.4, 3, toon('#8a4a34'), 2); add(X, pl, (i % 2 ? 1 : -1) * (9 + (i % 3)), i * 3.2 - 2, -14 - (i % 4) * 10); pl.rotation.y = (i % 2) * 0.4; }
  for (let i = 0; i < 18; i++) add(X, tbox(3, 0.35, 1, toon('#a8603e'), 1), -11 + i * 0.3, i * 0.6, -18 - i * 0.9);
  for (let i = 0; i < 14; i++) add(X, tbox(3, 0.35, 1, toon('#a8603e'), 1), 11 - i * 0.3, 2 + i * 0.6, -34 + i * 0.6).rotation.y = 0.6;
  const fl = mesh(new THREE.PlaneGeometry(40, 120), toon('#ffffff', { map: wood('cfloor', '#7a4a34') }), false); fl.rotation.x = -Math.PI / 2; add(X, fl, 0, -6, -30);
  add(X, tbox(4.5, 0.4, 3, toon('#8a4a34'), 2), 0, 2.6, -16); dyn.heroPlat = true;
  const ban = mesh(new THREE.PlaneGeometry(4, 2), toon('#ffffff', { map: textTex('y2025', 512, 256, [['2025', 128, 170, '#ffd43b']], '#5a1a20') }), false); add(X, ban, 0, 24, -36); ban.scale.setScalar(1.6); dyn.banner = ban;
  dyn.demonPlats = [[-3.0, 6.2, -21], [3.0, 6.8, -21.5], [-2.4, 10.0, -25], [2.6, 10.4, -25.5]];
  for (const [x, y, z] of dyn.demonPlats) add(X, tbox(2.6, 0.4, 2, toon('#5a2a2a'), 2), x, y - 0.2, z);
  for (let i = 0; i < 10; i++) lantern(X, (i % 2 ? 1 : -1) * (5 + (i % 3) * 2), 5 + (i % 4) * 3, -6 - i * 5, 1.4);
  const lamp = new THREE.PointLight(0xffb070, 30, 60, 1.0); add(X, lamp, 0, 6, 4); const lamp2 = new THREE.PointLight(0xff8a5a, 20, 60, 1.0); add(X, lamp2, 0, 14, -30); dyn.castleLamp = lamp;
}

// ---------- per-frame update ----------
const placeTrain = (t, x, y, z, ry = 0, pitch = 0, f = 0, speed = 0) => {
  t.visible = true; t.position.set(x, y, z); t.rotation.set(pitch, ry, 0, 'YXZ');
  for (const w of t.userData.wheels) w.rotation.x = -f * speed;
};
export const updateWorld = (set, w, f) => {
  for (const [k, g] of Object.entries(SETS)) g.visible = k === set;
  drawCrack(dyn.crack, w.crack ?? 0);
  if (w.board) drawBoard(dyn.board, w.board[0], w.board[1]);
  dyn.bulbs.forEach((m, i) => m.color.set(((i >> 1) + Math.floor(f / 6)) % 3 ? '#ffe07a' : '#8a6a2a'));
  dyn.streetTrain.visible = false;
  if (w.streetTrain) placeTrain(dyn.streetTrain, ...w.streetTrain, f, 0.5);
  if (w.railTrain) placeTrain(dyn.railTrain, ...w.railTrain, f, 0.9);
  dyn.raceTrain.visible = !!w.raceTrain; if (w.raceTrain) placeTrain(dyn.raceTrain, ...w.raceTrain, f, 0.9);
  dyn.railTrain.visible = !!w.railTrain;
  dyn.reelTrain.visible = !!w.reelPose;
  if (w.reelPose) {
    const t = dyn.reelTrain; t.position.set(0, 0, 0); t.rotation.set(0, 0, 0);
    const setP = (o, q) => { o.position.set(q[0], q[1], q[2]); o.rotation.set(q[3], Math.PI, 0, 'YXZ'); };
    setP(t.userData.loco, w.reelPose.loco); t.userData.cars.forEach((c, i) => setP(c, w.reelPose.cars[i]));
    for (const wh of t.userData.wheels) wh.rotation.x = -(w.reelPose.s ?? 0) * 2.4;
  }
  // crown: on the gold reel, or riding the train
  const c = dyn.crown;
  c.scale.setScalar(w.crownScale ?? 2.2);
  if (w.crownAt) { c.position.set(...w.crownAt); c.rotation.set(w.crownRot?.[0] ?? 0, f * 0.02, w.crownRot?.[1] ?? 0); }
  else { c.position.set(0, dyn.top + 0.8, -20); c.rotation.set(0, f * 0.02, 0); }
  dyn.ship.position.y = 0.1 - (w.sink ?? 0) * 1.6; dyn.ship.rotation.z = -(w.sink ?? 0) * 0.55; dyn.ship.position.x = -9.5 + (w.sink ?? 0) * 0.3;
  dyn.star.rotation.y = Math.sin(f * 0.03) * 0.3;
  dyn.board2G.visible = !!w.board2;
  dyn.fireworks.forEach((m, i) => {
    const p = w.fireworks ? ((w.fireworks + i * 0.27) % 1) : -1; m.visible = p >= 0 && p < 0.9;
    if (m.visible) { const a = i * 1.7; m.position.set(Math.cos(a) * 7, dyn.top + 6 + p * 6 + i, -22 + Math.sin(a) * 3); m.scale.setScalar(0.3 + p * 2.2); m.material.opacity = 0.9 * (1 - p); }
  });
};
