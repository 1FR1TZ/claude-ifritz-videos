// Engine v2: toon materials, ink (normal/depth edge) + grade composite, lit canvas cards, camera motion blur.
// Look calibrated against the reference-channel study (Animated-23D-Xavier reports, MIT): brighter mids, neutral
// tone map, warm lifted blacks, ink thicker near / thinner far, bloom only on emissive sources, thin-lens depth blur,
// cards that take the scene light. Resolution: 1080x1920 x window.SCALE (default 1 = 1080x1920; 2K was rolled back: 2.6x slower, no visible gain). No MSAA: the ink pass hides aliasing.
import * as THREE from './vendor/three.module.js';
import { Pen } from './toonbase.js';
export { THREE };
export const S = window.SCALE ?? 1;
export const W = Math.round(1080 * S), H = Math.round(1920 * S);

export const canvas = document.getElementById('c');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, alpha: false });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // we convert in the composite

export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 900);

// ---------- toon materials ----------
const gradTex = (() => {
  const d = new Uint8Array([110, 110, 110, 255, 185, 185, 185, 255, 255, 255, 255, 255]); // shadow ~0.5 x lit (measured), not darker
  const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
})();
const matCache = new Map();
export const toon = (col, opts = {}) => {
  const k = col + JSON.stringify(opts);
  if (!opts.map && matCache.has(k)) return matCache.get(k);
  const m = new THREE.MeshToonMaterial({ color: new THREE.Color(col), gradientMap: gradTex, ...opts });
  if (!opts.map) matCache.set(k, m);
  return m;
};
// emissive: lamps, moon, sun disc, fire, screens. Marked so the bloom pass glows them (and nothing else).
export const glow = (col, intensity = 1) => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(intensity), fog: false }); m.userData.glow = true; return m; };

// ---------- painted canvas textures ----------
export const rng = (seed) => { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const texCache = new Map();
export const ctex = (key, w, h, draw, rep = [1, 1]) => {
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, rng(key.length * 7919 + w), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 4;
  texCache.set(key, t); return t;
};

// box with world-scaled UVs (constant texel density: `tile` metres per texture repeat)
export const tbox = (w, h, d, mat, tile = 2) => {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv, n = g.attributes.normal;
  for (let i = 0; i < uv.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
    const sx = ax > 0.5 ? d : w, sy = ay > 0.5 ? d : h;
    uv.setXY(i, uv.getX(i) * sx / tile, uv.getY(i) * sy / tile);
  }
  const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m;
};
export const add = (parent, obj, x = 0, y = 0, z = 0, ry = 0) => { obj.position.set(x, y, z); obj.rotation.y = ry; parent.add(obj); return obj; };
export const mesh = (geo, mat, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = shadow; return m; };

// ---------- lights ----------
export const hemi = new THREE.HemisphereLight(0xffffff, 0x444466, 1); scene.add(hemi);
export const sun = new THREE.DirectionalLight(0xffffff, 2); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
scene.add(sun, sun.target);
// vertical sky gradient behind everything (upper sky -> horizon, horizon = fog colour so far geometry melts into it)
const skyCache = new Map();
const skyGrad = (top, hor) => { const k = top + hor; if (skyCache.has(k)) return skyCache.get(k);
  const c = document.createElement('canvas'); c.width = 2; c.height = 256; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, top); gr.addColorStop(0.55, hor); gr.addColorStop(1, hor); g.fillStyle = gr; g.fillRect(0, 0, 2, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; skyCache.set(k, t); return t; };
// measured light presets (reference study): use as LIGHTS entries, e.g. { ...LOOKS.day, shadowSize: 12 }
export const LOOKS = {
  day:    { sky: '#d6e4ff', ground: '#9a8a70', hemi: 1.35, sun: '#fff2dc', sunI: 1.65, az: 75, el: 48, skyTop: '#5e93d9', horizon: '#b8d0ec', fog: '#b8d0ec', fogNear: 40, fogFar: 300 },
  golden: { sky: '#9a8ad8', ground: '#7a5a6a', hemi: 1.25, sun: '#ffbf80', sunI: 1.7, az: 6, el: 9, skyTop: '#9a7e9a', horizon: '#ffd18a', fog: '#f4c890', fogNear: 50, fogFar: 260, noShadow: false },
  night:  { sky: '#8a9ae8', ground: '#2c3060', hemi: 1.15, sun: '#c4ceff', sunI: 1.0, az: 210, el: 40, skyTop: '#16307a', horizon: '#3f5fb8', fog: '#34509e', fogNear: 30, fogFar: 180 },
  interiorWarm:  { sky: '#fff0dc', ground: '#7a5a40', hemi: 1.1, sun: '#ffe2b8', sunI: 1.3, az: 30, el: 55, fog: '#c9a88a', bg: '#c9a88a', fogNear: 25, fogFar: 80 },
  interiorNight: { sky: '#9aa8ff', ground: '#403a6a', hemi: 1.05, sun: '#ffd8a0', sunI: 1.1, az: 30, el: 55, fog: '#3a3f7a', bg: '#3a3f7a', fogNear: 20, fogFar: 60 },
};
// scene light that the character cards take (cardShade): colour tint, side the sun is on, warm rim at golden hour
export const CHAR = { uTint: { value: new THREE.Color(1, 1, 1) }, uSide: { value: 0.5 }, uGrad: { value: 0.12 }, uRim: { value: 0 }, uSideTint: { value: new THREE.Color(0.78, 0.8, 1.0) } };
export const applyLight = (L, center) => {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  sun.castShadow = !L.noShadow; // big low-sun sets (walls, rooftops): no shadow map at all, so nothing can shimmer
  const az = THREE.MathUtils.degToRad(L.az), el = THREE.MathUtils.degToRad(L.el);
  const c = new THREE.Vector3(...center);
  sun.target.position.copy(c);
  sun.position.set(c.x + Math.cos(el) * Math.sin(az) * 40, c.y + Math.sin(el) * 40, c.z + Math.cos(el) * Math.cos(az) * 40);
  const s = L.shadowSize ?? 14, sc = sun.shadow.camera;
  sc.left = -s; sc.right = s; sc.top = s; sc.bottom = -s; sc.near = 1; sc.far = 100; sc.updateProjectionMatrix();
  scene.fog = new THREE.Fog(new THREE.Color(L.fog), L.fogNear ?? 30, L.fogFar ?? 220);
  scene.background = L.skyTop ? skyGrad(L.skyTop, L.horizon ?? L.fog) : new THREE.Color(L.bg ?? L.fog);
  // card tint: 60 % sun colour + 40 % sky colour, normalised to luminance 1 (faces stay the same brightness day/golden)
  const t = new THREE.Color(L.sun).multiplyScalar(0.6).add(new THREE.Color(L.sky).multiplyScalar(0.4));
  const lum = 0.2126 * t.r + 0.7152 * t.g + 0.0722 * t.b; CHAR.uTint.value.copy(t).multiplyScalar(1 / Math.max(lum, 0.05));
  CHAR.uGrad.value = L.charGrad ?? 0.12;
  CHAR.uRim.value = L.rim ?? ((L.el < 22 && t.b < t.r * 0.8) ? 0.55 : 0); // golden: warm rim on the sun-facing edge
};
const updateCharSide = () => { // which screen side the sun is on, -1..1
  const d = new THREE.Vector3().subVectors(sun.position, sun.target.position).normalize().transformDirection(camera.matrixWorldInverse);
  CHAR.uSide.value = Math.max(-1, Math.min(1, d.x / 0.35));
};

// ---------- render targets ----------
const rtOpts = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
const rtColor = new THREE.WebGLRenderTarget(W, H, { ...rtOpts, depthBuffer: true });
const rtND = new THREE.WebGLRenderTarget(W, H, { ...rtOpts, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true });
const rtComp = new THREE.WebGLRenderTarget(W, H, { ...rtOpts });

// quarter-res targets for bloom (emissive only) and depth blur (soft background / foreground)
const SW = Math.round(W / 4), SH = Math.round(H / 4), rtS = () => new THREE.WebGLRenderTarget(SW, SH, rtOpts);
const rtB1 = rtS(), rtB2 = rtS(), rtD1 = rtS(), rtD2 = rtS();
const fsVert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
// prefilter: bloom = only pixels of glow materials/cards (normal pass writes magenta there); dof = plain copy
const preMat = new THREE.ShaderMaterial({ uniforms: { tCol: { value: rtColor.texture }, tND: { value: rtND.texture }, bright: { value: 1 } }, vertexShader: fsVert,
  fragmentShader: `uniform sampler2D tCol, tND; uniform float bright; varying vec2 vUv;
  void main(){ vec3 c = texture2D(tCol, vUv).rgb; if (bright > 0.5) { vec4 n = texture2D(tND, vUv); float g = step(0.9, n.r) * step(n.g, 0.1) * step(0.9, n.b); c *= g; } gl_FragColor = vec4(c, 1.0); }`, depthTest: false, depthWrite: false });
const blurMat = new THREE.ShaderMaterial({ uniforms: { tIn: { value: null }, dir: { value: new THREE.Vector2(1, 0) } }, vertexShader: fsVert,
  fragmentShader: `uniform sampler2D tIn; uniform vec2 dir; varying vec2 vUv;
  void main(){ vec3 c = texture2D(tIn, vUv).rgb * 0.2270; float w[4]; w[0]=0.1946; w[1]=0.1216; w[2]=0.0540; w[3]=0.0162;
    for (int i = 0; i < 4; i++) { vec2 o = dir * float(i + 1); c += (texture2D(tIn, vUv + o).rgb + texture2D(tIn, vUv - o).rgb) * w[i]; } gl_FragColor = vec4(c, 1.0); }`, depthTest: false, depthWrite: false });
const pass = (mat, target) => { fsMesh.material = mat; renderer.setRenderTarget(target); renderer.render(fsScene, fsCam); };
const blur2 = (a, b, rad) => { for (const r0 of rad) { const r = r0 * S; blurMat.uniforms.tIn.value = a.texture; blurMat.uniforms.dir.value.set(r / SW, 0); pass(blurMat, b); blurMat.uniforms.tIn.value = b.texture; blurMat.uniforms.dir.value.set(0, r / SH); pass(blurMat, a); } };

const ndVert = `varying vec3 vN; varying float vZ; varying vec2 vUv;
#include <common>
#include <skinning_pars_vertex>
void main(){ vUv = uv; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.0); vZ = -mv.z; gl_Position = projectionMatrix * mv; }`;
export const ndWorld = new THREE.ShaderMaterial({
  vertexShader: ndVert,
  fragmentShader: `varying vec3 vN; varying float vZ; void main(){ gl_FragColor = vec4(normalize(vN)*0.5+0.5, vZ); }`,
  side: THREE.DoubleSide,
});
export const ndFlat = new THREE.ShaderMaterial({ // water / screens: flat normal, no creases
  vertexShader: ndVert,
  fragmentShader: `varying float vZ; void main(){ gl_FragColor = vec4(0.5,1.0,0.5, vZ); }`,
});
const ndGlow = new THREE.ShaderMaterial({ vertexShader: ndVert, fragmentShader: `varying float vZ; void main(){ gl_FragColor = vec4(1.0,0.0,1.0, vZ); }`, side: THREE.DoubleSide });
export const ndCard = (map, glowing = false) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map }, gl: { value: glowing ? 1 : 0 } }, vertexShader: ndVert, side: THREE.DoubleSide,
  fragmentShader: `uniform sampler2D map; uniform float gl; varying vec2 vUv; varying float vZ; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = gl > 0.5 ? vec4(1.0,0.0,1.0, vZ) : vec4(0.0,0.0,0.0, vZ); }`,
});

const compMat = new THREE.ShaderMaterial({
  uniforms: {
    tCol: { value: rtColor.texture }, tND: { value: rtND.texture }, px: { value: new THREE.Vector2(1 / W, 1 / H) },
    inkR: { value: 2.6 * S }, inkCol: { value: new THREE.Color(0x1d1420) }, inkFar: { value: new THREE.Vector2(140, 520) },
    sat: { value: 1.25 }, gain: { value: 1.0 }, lift: { value: 0.0 }, vig: { value: 0.22 }, gam: { value: 1.12 }, expo: { value: 1.15 },
    blackLift: { value: new THREE.Color(35 / 255, 19 / 255, 20 / 255) }, blackAmt: { value: 0.3 },
    tint: { value: new THREE.Color(0, 0, 0) }, tintAmt: { value: 0 }, flash: { value: 0 }, fade: { value: 0 },
    impact: { value: 0 }, impactCol: { value: new THREE.Color(0.08, 0.03, 0.05) }, // quadro de impacto (imagem em duas cores, invertida)
    inkOn: { value: 1 },
    tBloom: { value: rtB1.texture }, tSoft: { value: rtD1.texture }, bloom: { value: 0.5 }, dofFocus: { value: 0 }, dofAmt: { value: 0.55 }, dofK: { value: 1.3 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: `
  uniform sampler2D tCol, tND, tBloom, tSoft; uniform vec2 px, inkFar; uniform float inkR, sat, gain, lift, vig, gam, expo, blackAmt, tintAmt, flash, fade, inkOn, bloom, dofFocus, dofAmt, dofK, impact; uniform vec3 impactCol;
  uniform vec3 inkCol, tint, blackLift; varying vec2 vUv;
  float L(vec3 c){ return dot(c, vec3(0.2126,0.7152,0.0722)); }
  vec3 toSRGB(vec3 c){ c = max(c, 0.0); return mix(12.92*c, 1.055*pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
  vec3 neutral(vec3 c){ // Khronos PBR Neutral tone map: keeps hue and saturation, rolls off only the top
    const float start = 0.76, desat = 0.15; float x = min(c.r, min(c.g, c.b)); float off = x < 0.08 ? x - 6.25 * x * x : 0.04; c -= off;
    float peak = max(c.r, max(c.g, c.b)); if (peak < start) return c; float d = 1.0 - start; float np = 1.0 - d * d / (peak + d - start);
    c *= np / peak; float g = 1.0 - 1.0 / (desat * (peak - np) + 1.0); return mix(c, vec3(np), g); }
  void main(){
    vec3 c = texture2D(tCol, vUv).rgb;
    vec4 nd = texture2D(tND, vUv);
    float d0 = nd.a > 0.0 ? nd.a : 1e5;
    bool card = nd.a > 0.0 && length(nd.rgb) < 0.1;
    bool glowPx = nd.r > 0.9 && nd.g < 0.1 && nd.b > 0.9;
    float ink = 0.0;
    if (!card && !glowPx && nd.a > 0.0 && inkOn > 0.5) {
      vec3 n0 = nd.rgb*2.0-1.0;
      float r = inkR * mix(1.25, 0.8, smoothstep(6.0, 90.0, d0)); // ~5 px near, ~3 px far at 1080 (measured)
      for (int i = 0; i < 8; i++) {
        float a = float(i) * 0.785398;
        vec2 o = vec2(cos(a), sin(a)) * r * px;
        vec4 s = texture2D(tND, vUv + o);
        float ds = s.a > 0.0 ? s.a : 1e5;
        if (ds - d0 > 0.04 * d0 + 0.04) ink = 1.0;
        if (s.a > 0.0 && length(s.rgb) > 0.1) {
          vec3 n1 = s.rgb*2.0-1.0;
          if (dot(n0, n1) < 0.8 && abs(ds - d0) < 0.2 * d0 + 0.3) ink = max(ink, 0.8); // creases from ~35 deg
        }
      }
      ink *= 1.0 - smoothstep(inkFar.x, inkFar.y, d0);
    }
    c = mix(c, inkCol * 0.3, ink * 0.94);
    if (dofFocus > 0.0 && d0 > 1.4) { float coc = clamp(dofK * abs(1.0 - dofFocus / d0), 0.0, 1.0);
      if (d0 < dofFocus) coc = card ? 0.0 : coc * smoothstep(0.75, 0.45, d0 / dofFocus); // foreground blur only on props/world well in front
      else coc *= smoothstep(1.12, 1.45, d0 / dofFocus);                                   // subject plane stays sharp
      if (coc > 0.0) { float near = 0.0; for (int k = 0; k < 16; k++) { float a = float(k) * 0.785398; float rr = (k < 8 ? 10.0 : 22.0) * inkR / 2.6;
        vec4 q = texture2D(tND, vUv + vec2(cos(a), sin(a)) * px * rr); if (q.a > 0.0 && q.a < d0 * 0.8) near = max(near, k < 8 ? 1.0 : 0.6); } coc *= 1.0 - 0.9 * near; } // no halo of a sharp near object bleeding into the blurred background
      c = mix(c, texture2D(tSoft, vUv).rgb, coc * dofAmt); } // thin-lens: background AND near foreground, saturating
    c += texture2D(tBloom, vUv).rgb * bloom; // glow around emissive sources only
    c = neutral(c * expo);
    float l = L(c); c = mix(vec3(l), c, sat);
    c = c * gain + lift;
    c = mix(c, c * (0.55 + 0.9 * tint) + tint * 0.08, tintAmt);
    vec2 q = vUv - 0.5; c *= 1.0 - vig * smoothstep(0.25, 0.85, length(q * vec2(1.0, 0.75)) * 1.6);
    // quadro de impacto (anime): o que é claro vira tinta escura e o que é escuro vira papel branco, em duas cores só
    if (impact > 0.0) { float m = smoothstep(0.3, 0.38, L(c)); c = mix(c, mix(vec3(1.0), impactCol, m), impact); }
    c = mix(c, vec3(1.0), flash);
    c = mix(c, vec3(0.0), fade);
    vec3 o = pow(toSRGB(c), vec3(1.0 / gam));          // gamma lifts the mids without washing the top (not exposure)
    o = o + blackLift * blackAmt * (1.0 - o);           // warm lifted blacks (measured black point ~ 35,19,20)
    gl_FragColor = vec4(o, 1.0);
  }`,
  depthTest: false, depthWrite: false,
});
// camera motion blur (shutter 180 deg): reproject each pixel with the previous frame's camera, blur along the motion
const mbMat = new THREE.ShaderMaterial({
  uniforms: { tIn: { value: rtComp.texture }, tND: { value: rtND.texture }, invProj: { value: new THREE.Matrix4() }, camWorld: { value: new THREE.Matrix4() },
    prevVP: { value: new THREE.Matrix4() }, on: { value: 0 }, shutter: { value: 0.35 }, maxPx: { value: 22 * S }, px: { value: new THREE.Vector2(1 / W, 1 / H) } },
  vertexShader: fsVert,
  fragmentShader: `uniform sampler2D tIn, tND; uniform mat4 invProj, camWorld, prevVP; uniform float on, shutter, maxPx; uniform vec2 px; varying vec2 vUv;
  void main(){ vec3 c = texture2D(tIn, vUv).rgb; if (on < 0.5) { gl_FragColor = vec4(c, 1.0); return; }
    float z = texture2D(tND, vUv).a; if (z > 0.0 && z < 1.4) { gl_FragColor = vec4(c, 1.0); return; } z = z > 0.0 ? z : 2000.0; // screen titles ride with the camera: never blurred
    vec4 v = invProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0); v.xyz /= v.w; vec3 vp = v.xyz * (z / -v.z);
    vec4 wp = camWorld * vec4(vp, 1.0); vec4 pp = prevVP * wp; vec2 puv = pp.xy / pp.w * 0.5 + 0.5;
    vec2 vel = (vUv - puv) * shutter; float len = length(vel / px);
    if (len < 1.5) { gl_FragColor = vec4(c, 1.0); return; }
    vel *= min(1.0, maxPx / len); vec3 acc = vec3(0.0);
    for (int i = 0; i < 12; i++) { float t = float(i) / 11.0 - 0.5; acc += texture2D(tIn, vUv + vel * t).rgb; }
    gl_FragColor = vec4(acc / 12.0, 1.0); }`, depthTest: false, depthWrite: false,
});
const fsScene = new THREE.Scene(), fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const fsMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), compMat); fsScene.add(fsMesh);
export const grade = compMat.uniforms;
export const motion = mbMat.uniforms;
/** previous-frame camera for motion blur: call with {pos, look, fov, roll} of frame f-1 (or null to switch it off) */
export const setPrevCam = (c) => {
  if (!c || window.NOMB) { mbMat.uniforms.on.value = 0; return; }
  const pc = camera.clone(); pc.fov = c.fov; pc.updateProjectionMatrix(); pc.position.set(...c.pos); pc.up.set(0, 1, 0); pc.lookAt(...c.look); pc.rotateZ(c.roll ?? 0); pc.updateMatrixWorld();
  mbMat.uniforms.prevVP.value.multiplyMatrices(pc.projectionMatrix, pc.matrixWorldInverse); mbMat.uniforms.on.value = 1;
};

// ---------- cards ----------
export const SU = 0.00225; // metres per design unit (1000 units = 2.25 m)
const cardGeo = new THREE.PlaneGeometry(1, 1); cardGeo.translate(0, 0.5, 0);
// lit card (characters): scene tint, soft shade on the side away from the sun, warm inner rim at golden hour.
// Ported from cardshade.ts of Animated-23D-Xavier (MIT), simplified for MeshBasicMaterial.
const CARD_FRAG = `
#ifdef USE_MAP
if (uLit > 0.5) {
  vec3 tk = mix(vec3(1.0), uTint, 0.4); tk /= pow(max(dot(tk, vec3(0.2126,0.7152,0.0722)), 0.2), 0.7);
  float head = smoothstep(0.565, 0.6, vMapUv.y);
  float hw = mix(0.15, 0.2, head) * uCardW;
  float uu = clamp((vMapUv.x - 0.5) / hw, -1.0, 1.0);
  float side = sign(uSide) * smoothstep(0.0, 0.35, abs(uSide));
  float t = uu * side;
  float g = mix(uGrad * 1.2, min(uGrad * 3.0, 0.35), head);
  float dark = smoothstep(-0.15, 0.9, -t);
  vec3 sk = mix(vec3(1.0), uSideTint, dark * 0.5 * step(0.001, g));
  diffuseColor.rgb *= tk * (1.0 - g * dark) * sk * (1.0 + 0.04 * smoothstep(0.0, 0.9, t)) * 1.03;
  if (uRim > 0.0) {
    vec2 du = vec2(sign(uSide) * 2.5 / uTexW, 0.0);
    float edge = step(texture2D(map, vMapUv + du).a, 0.5);
    vec4 c1 = texture2D(map, vMapUv - du * 5.0);
    float inner = step(0.5, c1.a) * step(0.25, max(c1.r, max(c1.g, c1.b)));
    diffuseColor.rgb += vec3(0.95, 0.52, 0.16) * uRim * edge * inner * smoothstep(0.1, 0.4, abs(uSide)) * step(0.27, vMapUv.y);
  }
}
#endif
`;
const cardShade = (m, card) => {
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, CHAR, { uLit: card.uLit, uCardW: card.uCardW, uTexW: card.uTexW });
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uTint, uSideTint; uniform float uSide, uGrad, uRim, uLit, uCardW, uTexW;')
      .replace('#include <map_fragment>', '#include <map_fragment>\n' + CARD_FRAG);
  };
  m.customProgramCacheKey = () => 'card-lit-2';
};
export class Card {
  constructor(dw = 600, dh = 1000, res = 1.2) {
    this.dw = dw; this.dh = dh; this.res = res * Math.min(S, 1.5);
    this.c = document.createElement('canvas'); this.c.width = Math.round(dw * this.res); this.c.height = Math.round(dh * this.res);
    this.g = this.c.getContext('2d'); this.pen = new Pen(this.g);
    this.tex = new THREE.CanvasTexture(this.c); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4;
    this.uLit = { value: 0 }; this.uCardW = { value: 600 / dw }; this.uTexW = { value: this.c.width };
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: 0.04, side: THREE.DoubleSide, fog: true, depthWrite: true });
    cardShade(this.mat, this);
    this.nd = ndCard(this.tex); this.ndGlow = ndCard(this.tex, true);
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.userData.nd = this.nd; this.mesh.userData.card = true;
    this.mesh.scale.set(dw * SU, dh * SU, 1);
    this.key = null; scene.add(this.mesh);
  }
  draw(key, fn) {
    if (key === this.key) return; this.key = key;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.c.width, this.c.height);
    g.setTransform(this.res, 0, 0, this.res, 0, 0); this.pen.rot = null; fn(this.pen, g); this.tex.needsUpdate = true;
  }
}
const blobTex = ctex('blob', 128, 128, (g) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(0,0,0,0.75)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const blobMat = new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, opacity: 0.5 });
const pool = new Map(); const blobs = new Map();
// actor: { id, x,y,z, scale, stretch:[sx,sy], key, draw(pen,g), dw, dh, roll, yawOff, color, blob:bool, flat:{rx,ry,rz}, face, lit, glow }
// lit: take the scene light (characters; default for person-sized cards). glow: emissive (fire, magic) -> bloom.
export const drawActors = (actors) => {
  for (const c of pool.values()) c.mesh.visible = false;
  for (const b of blobs.values()) b.visible = false;
  for (const a of actors) {
    let c = pool.get(a.id);
    if (!c || c.dw !== (a.dw ?? 600) || c.dh !== (a.dh ?? 1000)) { if (c) scene.remove(c.mesh); c = new Card(a.dw ?? 600, a.dh ?? 1000, a.res ?? 1.2); pool.set(a.id, c); }
    c.draw(a.key, a.draw);
    const m = c.mesh; m.visible = true;
    const s = a.scale ?? 1;
    m.scale.set(c.dw * SU * s * (a.stretch?.[0] ?? 1), c.dh * SU * s * (a.stretch?.[1] ?? 1), 1); // stretch: [sx, sy] achatar/esticar (a base fica no chão)
    m.position.set(a.x, a.y ?? 0, a.z);
    if (a.face) { m.quaternion.copy(camera.quaternion); } // screen titles: always square to the lens, even when the camera tilts
    else if (a.flat) { m.rotation.set(a.flat.rx ?? 0, a.flat.ry ?? 0, a.flat.rz ?? 0, 'XYZ'); }
    else {
      const yaw = Math.atan2(camera.position.x - a.x, camera.position.z - a.z) + (a.yawOff ?? 0);
      m.rotation.set(0, yaw, a.roll ?? 0, 'YXZ');
    }
    m.renderOrder = a.order ?? 0;
    m.material.color.set(a.color ?? 0xffffff);
    if (a.glow) m.material.color.multiplyScalar(a.glow === true ? 1.6 : a.glow);
    m.material.fog = a.fog ?? true;
    c.uLit.value = (a.lit ?? (!a.face && !a.flat && !a.glow && (a.dw ?? 600) <= 900 && (a.dh ?? 1000) === 1000)) ? 1 : 0;
    m.userData.nd = a.glow ? c.ndGlow : c.nd;
    if (a.blob) {
      let b = blobs.get(a.id); if (!b) { b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), blobMat); b.rotation.x = -Math.PI / 2; scene.add(b); blobs.set(a.id, b); }
      b.visible = true; const bw = (a.blobW ?? 0.9) * s; b.scale.set(bw, bw * 0.5, 1); b.position.set(a.x, (a.blobY ?? a.y ?? 0) + 0.012, a.z);
    }
  }
};

// ---------- frame ----------
export const renderFrame = (opts = {}) => {
  updateCharSide();
  // colour pass (MSAA 4)
  renderer.setRenderTarget(rtColor); renderer.setClearColor(scene.background ?? new THREE.Color(0), 1); renderer.clear(); renderer.render(scene, camera);
  // normal + depth pass
  const swapped = [], hidden = [];
  const fog = scene.fog, bg = scene.background; scene.fog = null; scene.background = null;
  scene.traverse((o) => {
    if (!o.isMesh || !o.visible) return;
    if (o.userData.noInk || (o.material && o.material.transparent && !o.userData.card)) { hidden.push(o); o.visible = false; return; }
    swapped.push([o, o.material]); o.material = o.userData.nd ?? (o.material?.userData?.glow ? ndGlow : ndWorld);
  });
  const sh = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false;
  renderer.setRenderTarget(rtND); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera);
  renderer.shadowMap.enabled = sh;
  for (const [o, m] of swapped) o.material = m; for (const o of hidden) o.visible = true;
  scene.fog = fog; scene.background = bg;
  // bloom (emissive only) + soft image for depth blur (quarter res)
  if (compMat.uniforms.bloom.value > 0) { preMat.uniforms.bright.value = 1; pass(preMat, rtB1); blur2(rtB1, rtB2, [1.5, 3.5, 6]); }
  else { renderer.setRenderTarget(rtB1); renderer.setClearColor(0x000000, 1); renderer.clear(); }
  if (compMat.uniforms.dofFocus.value > 0) { preMat.uniforms.bright.value = 0; pass(preMat, rtD1); blur2(rtD1, rtD2, [0.8, 1.4]); }
  // composite -> motion blur -> screen
  pass(compMat, rtComp);
  mbMat.uniforms.invProj.value.copy(camera.projectionMatrixInverse); mbMat.uniforms.camWorld.value.copy(camera.matrixWorld);
  fsMesh.material = mbMat; renderer.setRenderTarget(null); renderer.render(fsScene, fsCam);
  return canvas.toDataURL('image/jpeg', 0.93);
};
