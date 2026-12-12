// Engine: toon materials, ink (normal/depth edge) + grade composite, canvas cards. 1080x1920.
import * as THREE from './vendor/three.module.js';
import { Pen } from './toonbase.js';
export { THREE };
export const W = 1080, H = 1920;

export const canvas = document.getElementById('c');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, alpha: false });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // we convert in the composite

export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 900);

// ---------- toon materials ----------
const gradTex = (() => {
  const d = new Uint8Array([90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255]);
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
export const glow = (col, intensity = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(intensity), fog: false });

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
  scene.background = new THREE.Color(L.bg ?? L.fog);
};

// ---------- render targets ----------
const rtOpts = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
const rtColor = new THREE.WebGLRenderTarget(W, H, { ...rtOpts, depthBuffer: true });
const rtND = new THREE.WebGLRenderTarget(W, H, { ...rtOpts, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true });

// quarter-res targets for bloom (bright parts) and depth blur (soft background)
const SW = W / 4, SH = H / 4, rtS = () => new THREE.WebGLRenderTarget(SW, SH, rtOpts);
const rtB1 = rtS(), rtB2 = rtS(), rtD1 = rtS(), rtD2 = rtS();
const fsVert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
// bloom prefilter: only very bright pixels; screen titles (closer than 1.4 m) never glow
const preMat = new THREE.ShaderMaterial({ uniforms: { tCol: { value: rtColor.texture }, tND: { value: rtND.texture }, thr: { value: 0.97 }, bright: { value: 1 } }, vertexShader: fsVert,
  fragmentShader: `uniform sampler2D tCol, tND; uniform float thr, bright; varying vec2 vUv;
  void main(){ vec3 c = texture2D(tCol, vUv).rgb; if (bright > 0.5) { float l = max(c.r, max(c.g, c.b)); float d = texture2D(tND, vUv).a; c *= smoothstep(thr, thr + 0.08, l) * step(1.4, d > 0.0 ? d : 1e5); } gl_FragColor = vec4(c, 1.0); }`, depthTest: false, depthWrite: false });
const blurMat = new THREE.ShaderMaterial({ uniforms: { tIn: { value: null }, dir: { value: new THREE.Vector2(1, 0) } }, vertexShader: fsVert,
  fragmentShader: `uniform sampler2D tIn; uniform vec2 dir; varying vec2 vUv;
  void main(){ vec3 c = texture2D(tIn, vUv).rgb * 0.2270; float w[4]; w[0]=0.1946; w[1]=0.1216; w[2]=0.0540; w[3]=0.0162;
    for (int i = 0; i < 4; i++) { vec2 o = dir * float(i + 1); c += (texture2D(tIn, vUv + o).rgb + texture2D(tIn, vUv - o).rgb) * w[i]; } gl_FragColor = vec4(c, 1.0); }`, depthTest: false, depthWrite: false });
const pass = (mat, target) => { fsMesh.material = mat; renderer.setRenderTarget(target); renderer.render(fsScene, fsCam); };
const blur2 = (a, b, rad) => { for (const r of rad) { blurMat.uniforms.tIn.value = a.texture; blurMat.uniforms.dir.value.set(r / SW, 0); pass(blurMat, b); blurMat.uniforms.tIn.value = b.texture; blurMat.uniforms.dir.value.set(0, r / SH); pass(blurMat, a); } };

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
export const ndCard = (map) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map } }, vertexShader: ndVert, side: THREE.DoubleSide,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vZ; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(0.0,0.0,0.0, vZ); }`,
});

const compMat = new THREE.ShaderMaterial({
  uniforms: {
    tCol: { value: rtColor.texture }, tND: { value: rtND.texture }, px: { value: new THREE.Vector2(1 / W, 1 / H) },
    inkR: { value: 2.4 }, inkCol: { value: new THREE.Color(0x1d1420) }, inkFar: { value: new THREE.Vector2(140, 520) },
    sat: { value: 1.12 }, gain: { value: 1.0 }, lift: { value: 0.0 }, vig: { value: 0.28 },
    tint: { value: new THREE.Color(0, 0, 0) }, tintAmt: { value: 0 }, flash: { value: 0 }, fade: { value: 0 },
    inkOn: { value: 1 },
    tBloom: { value: rtB1.texture }, tSoft: { value: rtD1.texture }, bloom: { value: 0 }, dofFocus: { value: 0 }, dofRange: { value: 3.0 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: `
  uniform sampler2D tCol, tND, tBloom, tSoft; uniform vec2 px, inkFar; uniform float inkR, sat, gain, lift, vig, tintAmt, flash, fade, inkOn, bloom, dofFocus, dofRange;
  uniform vec3 inkCol, tint; varying vec2 vUv;
  float L(vec3 c){ return dot(c, vec3(0.2126,0.7152,0.0722)); }
  vec3 toSRGB(vec3 c){ c = max(c, 0.0); return mix(12.92*c, 1.055*pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
  void main(){
    vec3 c = texture2D(tCol, vUv).rgb;
    vec4 nd = texture2D(tND, vUv);
    float d0 = nd.a > 0.0 ? nd.a : 1e5;
    bool card = nd.a > 0.0 && length(nd.rgb) < 0.1;
    float ink = 0.0;
    if (!card && nd.a > 0.0 && inkOn > 0.5) {
      vec3 n0 = nd.rgb*2.0-1.0;
      for (int i = 0; i < 8; i++) {
        float a = float(i) * 0.785398;
        vec2 o = vec2(cos(a), sin(a)) * inkR * px;
        vec4 s = texture2D(tND, vUv + o);
        float ds = s.a > 0.0 ? s.a : 1e5;
        if (ds - d0 > 0.06 * d0 + 0.04) ink = 1.0;
        if (s.a > 0.0 && length(s.rgb) > 0.1) {
          vec3 n1 = s.rgb*2.0-1.0;
          if (dot(n0, n1) < 0.55 && abs(ds - d0) < 0.2 * d0 + 0.3) ink = max(ink, 0.85);
        }
      }
      ink *= 1.0 - smoothstep(inkFar.x, inkFar.y, d0);
    }
    c = mix(c, inkCol * 0.35, ink * 0.92);
    if (dofFocus > 0.0) { float coc = smoothstep(dofFocus * 1.4, dofFocus * (1.4 + dofRange), d0); c = mix(c, texture2D(tSoft, vUv).rgb, coc * 0.5); } // background-only depth blur (ink first, then blur)
    c += texture2D(tBloom, vUv).rgb * bloom; // glow around bright light / effects
    if (bloom > 0.0) c = mix(c, 0.8 + (c - 0.8) / (1.0 + (c - 0.8) * 2.5), step(0.8, c)); // soft highlight roll-off (only with bloom on)
    float l = L(c); c = mix(vec3(l), c, sat);
    c = c * gain + lift;
    c = mix(c, c * (0.55 + 0.9 * tint) + tint * 0.08, tintAmt);
    vec2 q = vUv - 0.5; c *= 1.0 - vig * smoothstep(0.25, 0.85, length(q * vec2(1.0, 0.75)) * 1.6);
    c = mix(c, vec3(1.0), flash);
    c = mix(c, vec3(0.0), fade);
    gl_FragColor = vec4(toSRGB(c), 1.0);
  }`,
  depthTest: false, depthWrite: false,
});
const fsScene = new THREE.Scene(), fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const fsMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), compMat); fsScene.add(fsMesh);
export const grade = compMat.uniforms;

// ---------- cards ----------
export const SU = 0.00225; // metres per design unit (1000 units = 2.25 m)
const CW = 720, CH = 1200; // canvas for a 600x1000 design
const cardGeo = new THREE.PlaneGeometry(1, 1); cardGeo.translate(0, 0.5, 0);
export class Card {
  constructor(dw = 600, dh = 1000, res = 1.2) {
    this.dw = dw; this.dh = dh; this.res = res;
    this.c = document.createElement('canvas'); this.c.width = Math.round(dw * res); this.c.height = Math.round(dh * res);
    this.g = this.c.getContext('2d'); this.pen = new Pen(this.g);
    this.tex = new THREE.CanvasTexture(this.c); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4;
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: 0.04, side: THREE.DoubleSide, fog: true, depthWrite: true });
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.userData.nd = ndCard(this.tex); this.mesh.userData.card = true;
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
// actor: { id, x,y,z, scale, key, draw(pen,g), dw, dh, roll, yawOff, mul:[r,g,b] or color, blob:bool, flat: {rx,ry} }
export const drawActors = (actors) => {
  for (const c of pool.values()) c.mesh.visible = false;
  for (const b of blobs.values()) b.visible = false;
  for (const a of actors) {
    let c = pool.get(a.id);
    if (!c || c.dw !== (a.dw ?? 600) || c.dh !== (a.dh ?? 1000)) { if (c) scene.remove(c.mesh); c = new Card(a.dw ?? 600, a.dh ?? 1000, a.res ?? 1.2); pool.set(a.id, c); }
    c.draw(a.key, a.draw);
    const m = c.mesh; m.visible = true;
    const s = a.scale ?? 1;
    m.scale.set(c.dw * SU * s, c.dh * SU * s, 1);
    m.position.set(a.x, a.y ?? 0, a.z);
    if (a.face) { m.quaternion.copy(camera.quaternion); } // screen titles: always square to the lens, even when the camera tilts
    else if (a.flat) { m.rotation.set(a.flat.rx ?? 0, a.flat.ry ?? 0, a.flat.rz ?? 0, 'XYZ'); }
    else {
      const yaw = Math.atan2(camera.position.x - a.x, camera.position.z - a.z) + (a.yawOff ?? 0);
      m.rotation.set(0, yaw, a.roll ?? 0, 'YXZ');
    }
    m.renderOrder = a.order ?? 0;
    m.material.color.set(a.color ?? 0xffffff);
    m.material.fog = a.fog ?? true;
    if (a.blob) {
      let b = blobs.get(a.id); if (!b) { b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), blobMat); b.rotation.x = -Math.PI / 2; scene.add(b); blobs.set(a.id, b); }
      b.visible = true; const bw = (a.blobW ?? 0.9) * s; b.scale.set(bw, bw * 0.5, 1); b.position.set(a.x, (a.blobY ?? a.y ?? 0) + 0.012, a.z);
    }
  }
};

// ---------- frame ----------
export const renderFrame = (opts = {}) => {
  // colour pass
  renderer.setRenderTarget(rtColor); renderer.setClearColor(scene.background ?? new THREE.Color(0), 1); renderer.clear(); renderer.render(scene, camera);
  // normal + depth pass
  const swapped = [], hidden = [];
  const fog = scene.fog, bg = scene.background; scene.fog = null; scene.background = null;
  scene.traverse((o) => {
    if (!o.isMesh || !o.visible) return;
    if (o.userData.noInk || (o.material && o.material.transparent && !o.userData.card)) { hidden.push(o); o.visible = false; return; }
    swapped.push([o, o.material]); o.material = o.userData.nd ?? ndWorld;
  });
  const sh = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false;
  renderer.setRenderTarget(rtND); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera);
  renderer.shadowMap.enabled = sh;
  for (const [o, m] of swapped) o.material = m; for (const o of hidden) o.visible = true;
  scene.fog = fog; scene.background = bg;
  // bloom + soft background (quarter res)
  if (compMat.uniforms.bloom.value > 0) { preMat.uniforms.bright.value = 1; pass(preMat, rtB1); blur2(rtB1, rtB2, [1.5, 3.5]); }
  else { renderer.setRenderTarget(rtB1); renderer.setClearColor(0x000000, 1); renderer.clear(); }
  if (compMat.uniforms.dofFocus.value > 0) { preMat.uniforms.bright.value = 0; pass(preMat, rtD1); blur2(rtD1, rtD2, [0.7, 1.2]); }
  // composite
  fsMesh.material = compMat; renderer.setRenderTarget(null); renderer.render(fsScene, fsCam);
  return canvas.toDataURL('image/jpeg', 0.93);
};
