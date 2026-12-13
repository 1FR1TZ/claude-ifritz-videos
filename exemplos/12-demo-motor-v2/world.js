// Demo set for the engine v2 look test: a sunny shopping street (Kenney City/Nature/Roads kits, CC0), saturated and full.
import { THREE, scene, toon, tbox, add, mesh, ctex, glow } from './engine.js';
import { loadKit, place } from './kit.js';

const NAT = await loadKit(['tree_default', 'tree_oak', 'plant_bushLarge', 'plant_bush', 'flower_redA', 'flower_yellowA', 'flower_purpleA', 'pot_large']);
const CITY = await loadKit(['building-a', 'building-b', 'building-c', 'building-d', 'building-e', 'building-f', 'building-g', 'building-h', 'detail-awning-wide', 'detail-parasol-a', 'building-skyscraper-a', 'building-skyscraper-c'], './assets/kenney-city/', { nearest: true, bright: 1.05 });
const ROAD = await loadKit(['road-straight', 'light-square', 'traffic-light', 'construction-cone'], './assets/kenney-roads/', { nearest: true, bright: 1.05 });

export const SETS = { rua: new THREE.Group() };
for (const g of Object.values(SETS)) scene.add(g);
const R = SETS.rua;
// painted ground: warm cobbles with dark seams (the reference paints its seams as dark tones, not lines)
const cobble = ctex('cobble', 256, 256, (g, r, w, h) => {
  g.fillStyle = '#c9a27a'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const o = (y % 2) * 16; g.fillStyle = ['#c49a70', '#d2ab84', '#bd9268', '#cfa47c'][Math.floor(r() * 4)]; g.fillRect(x * 32 + o + 2, y * 32 + 2, 28, 28); }
  g.strokeStyle = 'rgba(70,40,30,0.55)'; g.lineWidth = 3; for (let y = 0; y <= 8; y++) { g.beginPath(); g.moveTo(0, y * 32); g.lineTo(w, y * 32); g.stroke(); }
}, [1, 1]);
add(R, tbox(80, 0.1, 30, toon('#ffffff', { map: cobble }), 2), 0, -0.05, -6);
for (let i = -7; i <= 7; i++) place(R, ROAD, 'road-straight', i * 4, 0.01, 4.2, 4, Math.PI / 2);
add(R, tbox(60, 0.14, 0.25, toon('#e8e2d0'), 2), 0, 0.07, 2.2);           // kerb
// shop fronts: colourful, close together, awnings and parasols
const shops = ['building-a', 'building-c', 'building-e', 'building-g', 'building-b', 'building-d', 'building-f', 'building-h'];
const PAL = ['#f2a07a', '#f6d48a', '#9cc8e8', '#e88a8a', '#b8d890', '#f0b8d0', '#f4c27a', '#a8b8f0']; // brick, cream, sky, rose, mint, pink, ochre, lilac
const tint = (o, col) => o.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.lerp(new THREE.Color(col), 0.55); } });
shops.forEach((n, i) => { tint(place(R, CITY, n, -15 + i * 4.3, 0, -6.2, 4.2, 0), PAL[i]); if (i % 2 === 0) place(R, CITY, 'detail-awning-wide', -15 + i * 4.3, 2.3, -4.0, 4.2, 0); });
place(R, CITY, 'building-skyscraper-a', -8, 0, -22, 6, 0); place(R, CITY, 'building-skyscraper-c', 9, 0, -26, 6, 0);
for (const x of [-9, 3.5]) place(R, CITY, 'detail-parasol-a', x, 0, -2.6, 2.6, 0);
// trees, bushes, flower pots along the pavement (dressing: no empty wall)
for (const [x, z, n, s] of [[-12, -2.4, 'tree_oak', 2.4], [-4.5, -2.6, 'tree_default', 2.3], [7.5, -2.4, 'tree_oak', 2.5], [13, -2.6, 'tree_default', 2.2]]) place(R, NAT, n, x, 0, z, s, x);
for (const [x, z] of [[-6.5, -3.2], [-1.2, -3.3], [5.2, -3.2], [10.5, -3.3]]) { place(R, NAT, 'pot_large', x, 0, z, 1.6, 0); place(R, NAT, ['flower_redA', 'flower_yellowA', 'flower_purpleA'][Math.abs(Math.round(x)) % 3], x, 0.55, z, 1.6, 0); }
for (const x of [-10.5, 0.5, 11.5]) place(R, NAT, 'plant_bushLarge', x, 0, -3.6, 1.8, 0);
for (const x of [-7, 8]) place(R, ROAD, 'light-square', x, 0, 1.6, 5.5, 0);
place(R, ROAD, 'traffic-light', 15, 0, 1.8, 5.5, -Math.PI / 2);
// distant hills melting into the haze
for (const [x, z, r] of [[-40, -90, 30], [10, -110, 40], [50, -95, 28]]) add(R, mesh(new THREE.SphereGeometry(r, 24, 12), toon('#7fae6a'), false), x, -r * 0.55, z);
export const updateWorld = (set, w, f) => { for (const [k, g] of Object.entries(SETS)) g.visible = k === set; };
