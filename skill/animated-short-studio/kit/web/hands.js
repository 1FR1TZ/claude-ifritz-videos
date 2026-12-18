// Hand and arm sprites from the user's reference sheets (cut out, 4x upscaled), loaded once before any card draws.
// They live in web/sprites/ of each project and are NOT published on GitHub (the user's library): copy the folder
// from the last project. Missing files are skipped: spr() then returns false and the caller draws a fallback.
const NAMES = ['xray_base', 'xray_crack', 'hands_00', 'hands_01', 'hands_02', 'hands_12', 'hands_15', 'hands_16', 'arms_55', 'arms_56', 'arms_49', 'arms_50'];
export const SP = {};
await Promise.all(NAMES.map((n) => new Promise((res) => { const im = new Image(); im.onload = () => { SP[n] = im; res(); }; im.onerror = () => res(); im.src = n.startsWith('xray') ? './sprites/' + n + (n === 'xray_base' ? '.jpg' : '.png') : './sprites/hi_' + n + '.png'; })));
// draw sprite n with its height = h px, centred at (cx, cy), rotated (rad), optionally mirrored; false if not loaded
export const spr = (g, n, cx, cy, h, rot = 0, flipX = false, flipY = false) => {
  const im = SP[n]; if (!im) return false; const w = h * im.width / im.height;
  g.save(); g.translate(cx, cy); g.rotate(rot); g.scale(flipX ? -1 : 1, flipY ? -1 : 1); g.drawImage(im, -w / 2, -h / 2, w, h); g.restore();
  return true;
};
