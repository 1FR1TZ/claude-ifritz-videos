// Original cast for "Como funciona o Rasengan": apprentice, master, creator, village ninjas, stone toad. All our own designs.
import { bodyFront, INK, SKINS, mul, shade, fxStars, fxBurst, fxPuff, fxSplash } from './toonbase.js';
export { bodyFront };

export const O = {
  // apprentice: dark-blue hair, black jacket with teal trim, headband (no orange jumpsuit, no blond hair)
  appKid: { jacket: '#1f2430', pants: '#2a3a44', boots: '#3a3f4a', hat: 'hair', hair: '#25306a', skin: SKINS[1], sash: '#2fb3a8', band: '#2b3442', build: 'kid' },
  appAdult: { jacket: '#1f2430', pants: '#2a3a44', boots: '#3a3f4a', hat: 'hair', hair: '#25306a', skin: SKINS[1], sash: '#2fb3a8', band: '#2b3442', haori: { base: '#2a4a5a', accent: '#8fe3ff', kind: 'waves' } },
  // master: bald, grey moustache, brown striped haori
  master: { jacket: '#5a3e2a', pants: '#3a2e26', boots: '#2a2018', hat: null, skin: SKINS[2], moustache: '#b8bcc4', build: 'stout', haori: { base: '#7a5a3a', accent: '#c9a878', kind: 'stripes' } },
  // creator: wine-red hair, dark cloak with zig-zag trim (no white flame cloak, no blond hair)
  creator: { jacket: '#2a2f3d', pants: '#22283a', boots: '#2a2a33', hat: 'hair', hair: '#7a2a3a', skin: SKINS[0], band: '#2b3442', haori: { base: '#1f2430', accent: '#7ad0ff', kind: 'zigzag', hem: '#2a3a5a' } },
  ninjaA: { jacket: '#4a5a3a', pants: '#2a3a2a', boots: '#2a2a22', hat: 'hair', hair: '#2a1a14', skin: SKINS[2], band: '#2b3442', belt: '#6a5a3a' },
  ninjaB: { jacket: '#5a3a4a', pants: '#2a2a3a', boots: '#2a2a22', hat: 'hair', hair: '#4a3a2a', skin: SKINS[0], band: '#2b3442', belt: '#3a2a34' },
  ninjaC: { jacket: '#3a4a5a', pants: '#2a2f3d', boots: '#2a2a22', hat: 'cap', cap: '#3a4a5a', skin: SKINS[3], band: '#2b3442', build: 'stout' },
};
export const person = (k, o = {}) => ({ key: `${k}|${JSON.stringify(o)}`, draw: (p) => bodyFront(p, O[k], { mode: 'stand', seed: k.length * 5 + k.charCodeAt(2), ...o }) });

// stone toad statue (original)
export const toad = (o = {}) => ({
  key: 'toad|' + JSON.stringify(o), dw: 600, dh: 500, res: 1,
  draw: (p) => {
    const st = '#8a8f8a', dk = mul(st, [0.75, 0.75, 0.75]); p.ol = 10;
    p.ell(300, 470, 230, 30, dk);
    p.ell(300, 350, 210, 130, st);
    p.ell(180, 440, 70, 40, st); p.ell(420, 440, 70, 40, st);
    for (const s of [-1, 1]) { p.ell(300 + s * 95, 225, 58, 55, st); p.ell(300 + s * 95, 225, 30, 30, '#f6e7b0', 6); p.dot(300 + s * 95 + (o.look ?? 0) * 8, 228, 12); }
    p.arc(300, 340, 120, 40, 15, 165, 8);
    for (const [x, y] of [[230, 330], [370, 310], [300, 400], [420, 380], [200, 390]]) p.ell(x, y, 14, 10, dk, 0);
  },
});

// effects
export const fxQ = () => ({
  key: 'q', dw: 400, dh: 600, res: 1,
  draw: (p, g) => { g.font = 'bold 520px Arial Black, Arial, sans-serif'; g.textAlign = 'center'; g.lineWidth = 30; g.strokeStyle = INK; g.lineJoin = 'round'; g.strokeText('?', 200, 560); g.fillStyle = '#ffe066'; g.fillText('?', 200, 560); },
});
export const fxSplashCard = (t) => ({ key: 'spl|' + Math.round(t * 30), dw: 800, dh: 800, res: 0.6, draw: (p) => fxSplash(p, t) });
export const fxPuffCard = (t) => ({ key: 'puff|' + Math.round(t * 30), dw: 300, dh: 300, res: 0.9, draw: (p) => fxPuff(p, t) });
export const fxBurstCard = (t, col = '#bfe6ff') => ({ key: 'burst|' + Math.round(t * 30) + col, dw: 500, dh: 500, res: 0.7, draw: (p) => fxBurst(p, t, col, 12, 40, 240) });
export const fxStarsCard = (t) => ({ key: 'stars|' + Math.round((t % 1) * 24), dw: 420, dh: 210, res: 0.8, draw: (p) => fxStars(p, t % 1) });
export const fxSmoke = (t) => ({ // big clone smoke puff
  key: 'smk|' + Math.round(t * 24), dw: 700, dh: 700, res: 0.6,
  draw: (p) => {
    const a = Math.max(0, 1 - t);
    for (let i = 0; i < 9; i++) { const an = i * 0.7, r = (70 + 40 * (i % 3)) * (0.5 + t * 0.9); p.ell(350 + Math.cos(an) * 140 * (0.4 + t), 420 - t * 60 + Math.sin(an) * 90 * (0.4 + t), r, r * 0.85, `rgba(240,240,236,${a.toFixed(2)})`, 0); }
  },
});
export const fxSweat = () => ({ key: 'sw', dw: 200, dh: 200, res: 1, draw: (p) => { p.poly([[100, 40], [140, 120], [100, 160], [60, 120]], '#bfe6ff', 6); } });
