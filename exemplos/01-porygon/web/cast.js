// Original cast for "O episódio proibido": 90s Japanese family, kids, paramedics, an official,
// and an original electric critter ("Faísca", a round lime puff with spark antennae). All our own designs.
import { bodyFront, INK, SKINS, mul, shade, fxStars, fxBurst, fxPuff, fxRing } from './toonbase.js';
export { bodyFront, fxStars, fxBurst, fxPuff, fxRing };

export const O = {
  kenta: { jacket: '#7fb3e6', pants: '#6f9fd6', boots: '#f4f1ea', hat: 'hair', hair: '#2a2230', buttons: '#ffffff', build: 'kid', skin: SKINS[1] },
  yumi: { jacket: '#f39ab8', pants: '#5a4a7a', boots: '#f4f1ea', hat: 'hair', hair: '#4a2c22', build: 'kid', skin: SKINS[0] },
  mom: { jacket: '#c9a24a', pants: '#4a4f6a', boots: '#5a3b2a', hat: 'hair', hair: '#2e2026', skin: SKINS[1] },
  dad: { jacket: '#5d7a3a', pants: '#3b3f52', boots: '#3a2a22', hat: 'hair', hair: '#1f1a20', skin: SKINS[2] },
  kidA: { jacket: '#f2c14a', pants: '#3b5b9a', boots: '#f4f1ea', hat: 'cap', cap: '#3f7fd0', build: 'kid', skin: SKINS[2] },
  kidB: { jacket: '#6cc4a4', pants: '#3b3f52', boots: '#f4f1ea', hat: 'hair', hair: '#3a2420', build: 'kid', skin: SKINS[0] },
  kidC: { jacket: '#e2453c', pants: '#2f3550', boots: '#f4f1ea', hat: 'hair', hair: '#1c1820', build: 'kid', skin: SKINS[3] },
  kidD: { jacket: '#9a7ad6', pants: '#4a4f6a', boots: '#f4f1ea', hat: 'cap', cap: '#f08a2c', build: 'kid', skin: SKINS[1] },
  medic: { jacket: '#f1f3f5', pants: '#2f5f8a', boots: '#2a2a33', hat: 'cap', cap: '#2f5f8a', skin: SKINS[2] },
  medic2: { jacket: '#f1f3f5', pants: '#2f5f8a', boots: '#2a2a33', hat: 'cap', cap: '#2f5f8a', skin: SKINS[0] },
  official: { jacket: '#2f3a4f', pants: '#2a2f3d', boots: '#1a1a22', hat: 'hair', hair: '#3a3a3a', buttons: '#d9dde0', build: 'stout', moustache: '#2a2a2a', skin: SKINS[0] },
};

/** generic person: k = outfit key, o = FrontOpts */
export const person = (k, o = {}) => ({ key: `${k}|${JSON.stringify(o)}`, draw: (p) => bodyFront(p, O[k], { mode: 'stand', seed: k.length * 3 + 1, ...o }) });

// ---------- original critter: "Faísca" ----------
// design space 600x1000, feet at y=975. expr: 'happy' | 'charge' | 'whistle' | 'shock'
export const critter = (o = {}) => ({
  key: 'crit|' + JSON.stringify(o),
  draw: (p) => {
    const { expr = 'happy', spark = 0, blink = 0, squash = 0 } = o;
    const body = '#ffd43b', belly = '#fff6d6', dark = mul(body, [0.72, 0.66, 0.5]);
    const cx = 300, by = 975, R = 175 * (1 + squash * 0.08), Ry = 165 * (1 - squash * 0.1), cy = by - Ry - 20;
    p.ol = 12;
    // feet
    p.ell(cx - 75, by - 18, 48, 24, shade(body, 0.85)); p.ell(cx + 75, by - 18, 48, 24, shade(body, 0.85));
    // antennae with spark orbs
    for (const s of [-1, 1]) {
      const base = [cx + s * 70, cy - Ry * 0.85], tip = [cx + s * 150, cy - Ry - 150];
      p.line([base, [cx + s * 120, cy - Ry - 60], tip], dark, 14);
      p.ell(tip[0], tip[1], 34, 34, '#8fe3ff');
      if (spark > 0) {
        for (let i = 0; i < 6; i++) {
          const a = i * 1.047 + spark * 3, r0 = 44, r1 = 44 + 36 * spark;
          p.stroke([[tip[0] + r0 * Math.cos(a), tip[1] + r0 * Math.sin(a)], [tip[0] + (r0 + r1) / 2 * Math.cos(a + 0.25), tip[1] + (r0 + r1) / 2 * Math.sin(a + 0.25)], [tip[0] + r1 * Math.cos(a), tip[1] + r1 * Math.sin(a)]], 9, '#d8f6ff');
        }
      }
    }
    // body
    p.ell(cx, cy, R, Ry, body);
    p.ell(cx + 10, cy + Ry * 0.35, R * 0.62, Ry * 0.5, belly, 0);
    // stubby arms
    if (expr === 'whistle') { p.ell(cx - R + 10, cy + 30, 34, 26, body); p.ell(cx + R - 10, cy + 30, 34, 26, body); }
    else if (expr === 'charge') { p.ell(cx - R - 10, cy - 20, 36, 26, body); p.ell(cx + R + 10, cy - 20, 36, 26, body); }
    else { p.ell(cx - R + 5, cy + 50, 34, 26, body); p.ell(cx + R - 5, cy + 50, 34, 26, body); }
    // cheeks: blue spark patches (original marking)
    p.ell(cx - 105, cy + 20, 30, 20, '#5ec8f0', 0); p.ell(cx + 105, cy + 20, 30, 20, '#5ec8f0', 0);
    // eyes
    const ey = cy - 30;
    if (expr === 'whistle') { p.arc(cx - 55, ey, 22, 14, 200, 340, 10); p.arc(cx + 55, ey, 22, 14, 200, 340, 10); }
    else if (expr === 'charge') { p.stroke([[cx - 85, ey - 30], [cx - 35, ey - 12]], 11); p.stroke([[cx + 85, ey - 30], [cx + 35, ey - 12]], 11); p.ell(cx - 55, ey + 8, 16, 18, INK, 0); p.ell(cx + 55, ey + 8, 16, 18, INK, 0); }
    else if (expr === 'shock') { p.ell(cx - 55, ey, 30, 36, '#fff'); p.ell(cx + 55, ey, 30, 36, '#fff'); p.dot(cx - 55, ey + 4, 10); p.dot(cx + 55, ey + 4, 10); }
    else if (blink > 0.5) { p.stroke([[cx - 75, ey], [cx - 35, ey]], 10); p.stroke([[cx + 35, ey], [cx + 75, ey]], 10); }
    else { p.ell(cx - 55, ey, 20, 26, INK, 0); p.ell(cx + 55, ey, 20, 26, INK, 0); p.dot(cx - 49, ey - 9, 7, '#fff'); p.dot(cx + 61, ey - 9, 7, '#fff'); }
    // mouth
    const my = cy + 45;
    if (expr === 'whistle') { p.ell(cx + 20, my, 16, 16, '#5a1e28', 8); }
    else if (expr === 'shock') { p.ell(cx, my + 5, 26, 32, '#5a1e28', 9); }
    else if (expr === 'charge') { p.poly([[cx - 40, my - 5], [cx + 40, my - 5], [cx + 30, my + 20], [cx - 30, my + 20]], '#fff', 8); }
    else { p.arc(cx, my - 10, 38, 26, 20, 160, 10); }
  },
});

// ---------- effects ----------
export const fxBolt = (t, seed = 1) => ({
  key: `bolt|${Math.round(t * 20)}|${seed}`, dw: 1400, dh: 300, res: 0.7,
  draw: (p) => {
    const pts = []; let s = seed * 9.1;
    const n = 12;
    for (let i = 0; i <= n; i++) { s = (s * 16807) % 2147483647 || 7; const j = ((s % 1000) / 1000 - 0.5) * 160 * (i > 0 && i < n ? 1 : 0); pts.push([60 + i * (1280 / n), 150 + j]); }
    const k = Math.max(2, Math.ceil(pts.length * Math.min(1, t * 2)));
    const vis = pts.slice(0, k);
    p.line(vis, '#fff7b0', 34); p.stroke(vis, 12, '#ffffff');
  },
});
export const fxQ = (s = 1) => ({
  key: 'q', dw: 400, dh: 600, res: 1,
  draw: (p, g) => {
    g.font = 'bold 520px Arial Black, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.lineWidth = 30; g.strokeStyle = INK; g.lineJoin = 'round'; g.strokeText('?', 200, 560); g.fillStyle = '#ffe066'; g.fillText('?', 200, 560);
  },
});
export const fxStarsCard = (t) => ({ key: 'stars|' + Math.round((t % 1) * 24), dw: 420, dh: 210, res: 0.8, draw: (p) => fxStars(p, t % 1) });
export const fxRingCard = (t) => ({ key: 'ring|' + Math.round(t * 30), dw: 600, dh: 600, res: 0.8, draw: (p) => fxRing(p, t) });
export const fxBurstCard = (t, col = '#fff3b0') => ({ key: 'burst|' + Math.round(t * 30) + col, dw: 500, dh: 500, res: 0.8, draw: (p) => fxBurst(p, t, col) });
export const fxPuffCard = (t) => ({ key: 'puff|' + Math.round(t * 30), dw: 300, dh: 300, res: 0.8, draw: (p) => fxPuff(p, t) });
