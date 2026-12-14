// PNG sprites as cards (props, stickers, background extras) from an image library, e.g. assets/biblioteca-2d/.
// usage (top of story.js or cast.js):
//   import { loadSprites, sprite } from './sprites.js';
//   await loadSprites('./assets/biblioteca-2d/03_Props_e_Adesivos/Individuais_PNG_Transparente/', ['04_lampada_ideia', '05_carimbo_recusado']);
//   A.push({ id: 'lamp', x, y, z, scale: 1, ...sprite('04_lampada_ideia', { h: 0.6 }) });   // h = height in metres
// Sprites are flat pictures: no blink, walk or mouth. Use them for props, stickers and far-away extras; main characters
// stay code-drawn (person() in cast.js) so they can act. Low-res PNGs (~570 px tall) only hold up small on screen.
import { SU } from './engine.js';
const IMG = new Map();
export const loadSprites = async (base, names) => {
  await Promise.all(names.map((n) => new Promise((ok, bad) => {
    if (IMG.has(n)) return ok();
    const im = new Image(); im.onload = () => { IMG.set(n, im); ok(); }; im.onerror = () => bad(new Error('sprite not found: ' + base + n)); im.src = base + n + '.png';
  })));
};
/** card for a loaded sprite. opts: h (metres, default 1), lit (take scene light; default true for people), trim (alpha bbox crop, default true) */
export const sprite = (name, opts = {}) => {
  const im = IMG.get(name); if (!im) throw new Error('sprite not loaded: ' + name);
  const h = opts.h ?? 1, dh = Math.round(h / SU), dw = Math.round(dh * im.width / im.height);
  return { key: 'spr|' + name, dw, dh, res: Math.min(1.2, im.height / dh * 1.1), lit: opts.lit ?? false, flat: opts.flat,
    draw: (p, g) => { g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, dw, dh); } };
};
