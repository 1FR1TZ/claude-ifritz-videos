// Poses de ação de perfil (desenho 1000×1000, chão em y 955, personagem virado para +x; o: { lado: -1 } espelha).
// Base: as figuras de exercício do vídeo do treino em casa (aprovadas), generalizadas para qualquer roupa de O, mais
// as poses de luta pedidas pelos vídeos de golpe: carga com as duas mãos na cintura, disparo com as duas mãos para a
// frente, soco, chute, defesa e salto. Todo membro é registrado em EXJ para o tools/pose_check.mjs (família C).
//   exFig(tipo, t, { roupa, expr, blink, lado, shake, energia })   tipos: carga, disparo, soco (punch), chute, defesa,
//         salto, corrida (run), flexao (push), abdominal (sit), agachamento (squat), deitado (lie)
//         energia: { s (segundos), forca, cor, suga } desenha a energia do golpe exatamente entre as mãos (carga e
//         disparo), dentro do próprio cartão: nunca descola da mão, nem com a câmera andando
//   maosDe(tipo, t, o)  -> [x, y] do ponto entre as mãos no cartão (para encostar o raio: fx.noPonto com ANCORA.raio)
//   Carga e disparo têm cartão mais largo (1300) para caber a energia; a base continua no meio do personagem.
import { O } from './cast.js';
import { faceSide, mul } from './toonbase.js';
import { drawEnergia } from './fx.js';

const lerpN = (a, b, t) => a + (b - a) * t;
const D2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ease = (t) => t * t * (3 - 2 * t);
// junta do meio de um membro de dois ossos. Personagem virado para +x: BRAÇO usa dir = 1 (a ponta do cotovelo fica atrás
// e embaixo da linha ombro-mão; o antebraço fecha para a frente) e PERNA usa dir = -1 (o joelho aponta para a frente).
export const ik = (a, c, l1, l2, dir = 1) => {
  const dd = D2(a, c) || 1, d = Math.min(dd, l1 + l2 - 0.01), ux = (c[0] - a[0]) / dd, uy = (c[1] - a[1]) / dd;
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  return [a[0] + ux * x - uy * h * dir, a[1] + uy * x + ux * h * dir];
};
const FL = 955, HR = 92, NECK = 62 + 0.86 * HR;
const along = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const headAt = (hip, sh, fwd = 0.18) => { const L = Math.hypot(sh[0] - hip[0], sh[1] - hip[1]), ux = (sh[0] - hip[0]) / L, uy = (sh[1] - hip[1]) / L; return [sh[0] + ux * NECK + fwd * HR, sh[1] + uy * NECK]; };
export const EXJ = { segs: [] };
const ALIAS = { soco: 'punch', corrida: 'run', flexao: 'push', abdominal: 'sit', agachamento: 'squat', deitado: 'lie' };

// ---- geometria de cada pose (sem desenhar): pontos das juntas, usados pelo desenho e por maosDe ----
const geo = (kind, t) => {
  if (kind === 'carga' || kind === 'disparo') {
    // base larga: pé da frente adiante, pé de trás atrás, joelhos dobrados; na carga o tronco gira para trás e as
    // mãos se juntam em concha AO LADO do quadril (como no golpe real, não atrás); no disparo as mãos vão juntas para a frente, na altura do peito
    // t do disparo pode sair de 0..1 (anim.js golpeT): abaixo de 0 é a PREPARAÇÃO (as mãos recuam mais) e acima de 1 é o
    // EXAGERO (o corpo passa do ponto e volta; as mãos ficam no alcance do braço)
    const c = kind === 'carga' ? ease(Math.max(0, Math.min(1, t))) : 1, kr = kind === 'disparo' ? t : 0;
    const k = kr < 0 || kr > 1 ? kr : ease(kr), kh = Math.min(1, k);
    // referência (figura enviada pelo usuário em 19/12): base bem larga e baixa, coxas quase na horizontal, tronco
    // inclinado para a frente, mãos em concha AO LADO do quadril de trás, palmas uma de frente para a outra
    // base MUITO larga (perna de trás quase esticada, joelho da frente dobrado), quadril baixo, tronco curvado ~30° para
    // a frente; mãos em concha ao lado do quadril, na altura da cintura, cotovelos para trás e para cima
    // agachamento largo com os DOIS joelhos dobrados (perna de trás virada para fora, joelho para cima), quadril baixo,
    // tronco curvado ~28° para a frente; mãos em concha (garras abertas, palmas frente a frente) ao lado da cintura,
    // à vista, com os cotovelos para trás e para cima
    const hip = [460 + 30 * k, FL - 395 + 150 * c - 20 * kh], lean = ((2 + 26 * c) * (1 - k) + 16 * k) * Math.PI / 180;
    const sh = [hip[0] + 250 * Math.sin(lean), hip[1] - 250 * Math.cos(lean)];
    const back = [hip[0] + 62, hip[1] - 82], front = [sh[0] + 285, sh[1] + 45];
    const M = [lerpN(back[0], front[0], kh), lerpN(back[1], front[1], kh)];
    return { hip, sh, ft1: [660 + 100 * c, FL - 22], ft2: [270 - 110 * c, FL - 22], M, k: kh, aberta: c > 0.3 }; // os pés abrem junto com o agachamento
  }
  return null;
};
const padDe = (kind, o) => o.pad ?? (kind === 'carga' || kind === 'disparo' ? 150 : 0);
const centroEnergia = (kind, G, R) => (kind === 'disparo' && G.k > 0.6 ? [G.M[0] + 30 + R * 0.8, G.M[1]] : [G.M[0], G.M[1]]); // à frente das palmas abertas
export const maosDe = (tipo, t, o = {}) => {
  const kind = ALIAS[tipo] ?? tipo, G = geo(kind, t);
  if (!G) return null;
  const [x, y] = centroEnergia(kind, G, 75 * (o.energia?.forca ?? 1)), pad = padDe(kind, o);
  return [pad + (o.lado === -1 ? 1000 - x : x), y];
};

export const exFig = (tipo, t, o = {}) => {
  const kind = ALIAS[tipo] ?? tipo, PAD = padDe(kind, o);
  return {
    key: `ac|${kind}|${Math.round(t * 60)}|${JSON.stringify(o)}`, dw: 1000 + 2 * PAD, dh: 1000, res: 0.9,
    draw: (p, g) => {
      p.ol = 9;
      g.save(); g.translate(PAD + (o.lado === -1 ? 1000 : 0), 0); if (o.lado === -1) g.scale(-1, 1);
      const C = O[o.roupa ?? o.outfit] ?? Object.values(O)[0], shirt = C.jacket, pants = C.pants, shoe = C.boots, skin = C.skin ?? '#ffe2c2';
      const bd = C.build ?? 'adult', TW = { fighter: 150, kid: 104, elder: 126, stout: 132 }[bd] ?? 120, LW = bd === 'fighter' ? 78 : 62, AW = bd === 'fighter' ? 54 : 42;
      const sleeveCol = C.tee ?? null, stripe = C.stripe ?? null, dk = (c) => mul(c, [0.75, 0.75, 0.75]);
      const hair = C.hat === 'hair' ? 1 : 0, expr = o.expr ?? 'stern', shake = o.shake ?? 0;
      const sash = C.sash ?? (C.gi ? (C.gi.faixa ?? '#2b2b33') : null);
      const d = 0.5 - 0.5 * Math.cos(t * Math.PI * 2); // 0 em cima .. 1 embaixo (exercícios)
      const jit = (k) => shake * 9 * Math.sin(t * 90 + k * 1.7);
      EXJ.segs = []; EXJ.kind = kind; EXJ.t = t;
      const legC = C.skirt ? (C.legCol ?? skin) : pants, LWk = C.skirt ? LW * 0.7 : LW;
      const leg = (pts, far = false, fora = false) => { EXJ.segs.push({ type: 'leg', far, fora, pts: pts.map((q) => [...q]) }); p.line(pts, far ? dk(legC) : legC, LWk); if (stripe && !far) p.stroke(pts, 7, stripe); };
      const foot = (a, far = false) => p.ell(a[0] + 22, a[1] + 4, 42 * (LW / 62), 20, far ? dk(shoe) : shoe, 8);
      const hand = (pts, far, kindH = 'mao') => { // mao (fechada), concha (em concha) ou palma (aberta para a frente)
        const [x, y] = pts[2], sk = far ? dk(skin) : skin, s = (AW / 42) * (kindH.startsWith('concha') ? 1.35 : 1);
        if (kindH === 'palma') { p.poly([[x - 14 * s, y + 26 * s], [x + 16 * s, y + 22 * s], [x + 20 * s, y - 34 * s], [x + 6 * s, y - 44 * s], [x - 8 * s, y - 40 * s], [x - 16 * s, y - 10 * s]], sk, 7); p.ell(x - 18 * s, y + 4 * s, 9 * s, 16 * s, sk, 6); }
        else if (kindH === 'concha' || kindH === 'concha_cima' || kindH === 'concha_baixo') { // garra aberta em concha
          const v = kindH === 'concha_baixo' ? -1 : 1; // cima: dedos curvam para baixo; baixo: para cima
          for (let f = 0; f < 4; f++) { const fx = x + (14 - f * 9) * s, fy = y + v * 8 * s;
            p.line([[fx, fy - v * 4 * s], [fx + 10 * s, fy + v * 14 * s], [fx + 4 * s, fy + v * 26 * s]], sk, 9 * s); }
          p.ell(x - 4 * s, y, 26 * s, 19 * s, sk, 7);
          p.line([[x - 22 * s, y + v * 6 * s], [x - 26 * s, y + v * 22 * s]], sk, 9 * s); }
        else p.ell(x + 4, y - 2, 26 * s, 20 * s, sk, 7);
      };
      const arm = (pts, far = false, kindH = 'mao') => { EXJ.segs.push({ type: 'arm', far, pts: pts.map((q) => [...q]) });
        const sc = far ? dk(sleeveCol ?? shirt) : (sleeveCol ?? shirt), sk = far ? dk(skin) : skin;
        if (sleeveCol) { const e = along(pts[0], pts[1], 0.55); p.line([pts[0], pts[1], pts[2]], sk, AW * 0.8); p.line([pts[0], e], sc, AW * 1.1); }
        else { p.line(pts, far ? dk(shirt) : shirt, AW); if (C.armStripe && !far) p.stroke(pts, 6, C.stripe); }
        if (C.cuff && !sleeveCol) p.line([along(pts[1], pts[2], 0.74), along(pts[1], pts[2], 0.88)], far ? dk(C.cuff) : C.cuff, AW + 6);
        hand(pts, far, kindH);
      };
      const torso = (hip, sh) => { EXJ.segs.push({ type: 'torso', pts: [[...hip], [...sh]], w: TW }); p.line([hip, sh], shirt, TW);
        if (C.gi) p.stroke([along(sh, hip, 0.02).map((v, i) => v + (i ? -6 : TW * 0.32)), along(sh, hip, 0.7).map((v, i) => v + (i ? 0 : TW * 0.18))], 12, C.gi.gola ?? dk(shirt));
        if (C.skirt) { const a = along(hip, sh, 0.06); p.poly([[a[0] - TW * 0.5, a[1] - 14], [a[0] + TW * 0.52, a[1] - 18], [a[0] + TW * 0.95, a[1] + 175], [a[0] - TW * 0.8, a[1] + 182]], C.skirt, 8);
          for (const f of [-0.3, 0.2]) p.stroke([[a[0] + f * TW, a[1]], [a[0] + f * TW * 1.6, a[1] + 170]], 3, mul(C.skirt, [0.7, 0.7, 0.7])); }
        if (sash) { const a = along(hip, sh, 0.1); p.line([[a[0] - TW * 0.46, a[1] - 4], [a[0] + TW * 0.48, a[1] - 8]], sash, 26); p.poly([[a[0] - TW * 0.36, a[1]], [a[0] - TW * 0.52, a[1] + 60], [a[0] - TW * 0.28, a[1] + 54]], sash, 6); } };
      const scarf = (sh, hc) => { if (!C.scarf) return; const n = along(sh, hc, 0.42); p.ell(n[0], n[1], 70, 28, C.scarf, 8); p.poly([[n[0] - 40, n[1] + 6], [n[0] - 150, n[1] + 40 + 10 * Math.sin(t * 9)], [n[0] - 140, n[1] + 76], [n[0] - 30, n[1] + 30]], C.scarf, 8); };
      const head = (c, rot = 0) => {
        EXJ.segs.push({ type: 'head', c: [...c], r: HR });
        g.save(); g.translate(c[0], c[1]); g.rotate(rot); g.translate(-c[0], -c[1]);
        const pt = (a, k = 1) => [c[0] + HR * k * Math.cos(a), c[1] + HR * 1.05 * k * Math.sin(a)];
        const pts = []; for (let i = 0; i <= 48; i++) pts.push(pt(i / 48 * Math.PI * 2));
        if (hair > 0 && C.longHair) p.poly([pt(Math.PI * 1.15, 1.08), pt(Math.PI * 0.85, 1.1), [c[0] - 0.95 * HR, c[1] + 1.25 * HR], [c[0] - 0.35 * HR, c[1] + 1.3 * HR], [c[0] - 0.2 * HR, c[1] + 0.5 * HR]], C.hair ?? '#1c1824', 8);
        if (hair > 0 && C.ponytail) { const b = pt(Math.PI * 1.08, 1.02); p.poly([[b[0] + 10, b[1] - 18], [b[0] - 0.75 * HR, b[1] + 0.1 * HR], [b[0] - 0.95 * HR, b[1] + 0.75 * HR], [b[0] - 0.55 * HR, b[1] + 0.95 * HR], [b[0] - 0.25 * HR, b[1] + 0.35 * HR], [b[0] + 8, b[1] + 22]], C.hair ?? '#1c1824', 8);
          p.ell(b[0] - 4, b[1] + 2, 12, 16, C.hairTie ?? '#e84a7a', 5); }
        p.poly(pts, skin, 10);
        if (hair > 0) {
          const cap = []; for (let i = 0; i <= 30; i++) cap.push(pt(Math.PI * (0.9 + 0.82 * i / 30), 1.05));
          const f0 = pt(Math.PI * 1.72, 1.05), b0 = pt(Math.PI * 0.9, 1.05);
          cap.push([f0[0] - 0.1 * HR, f0[1] + 0.22 * HR], [c[0] + 0.15 * HR, c[1] - 0.48 * HR], [c[0] - 0.35 * HR, c[1] - 0.3 * HR], [c[0] - 0.62 * HR, c[1] + 0.05 * HR], [b0[0] + 0.12 * HR, b0[1] + 0.05 * HR]);
          p.poly(cap, C.hair ?? '#1c1824', 8);
        } else p.arc(c[0] - 0.25 * HR, c[1] - 0.6 * HR, 0.25 * HR, 0.12 * HR, 200, 320, 7, '#ffffff');
        if (C.band) p.poly([[c[0] - HR * 0.98, c[1] - HR * 0.42], [c[0] + HR * 0.9, c[1] - HR * 0.55], [c[0] + HR * 0.94, c[1] - HR * 0.28], [c[0] - HR, c[1] - HR * 0.14]], C.band, 7);
        if (C.beard) p.poly([[c[0] + 0.05 * HR, c[1] + 0.55 * HR], [c[0] + 0.85 * HR, c[1] + 0.62 * HR], [c[0] + 0.62 * HR, c[1] + (0.9 + (C.beardLen ?? 0.7)) * HR], [c[0] + 0.15 * HR, c[1] + 1.1 * HR]], C.beard, 7);
        faceSide(p, c[0] - 0.12 * HR, c[1] + 0.05 * HR, 2 * HR, expr, o.blink ? 1 : 0, false, skin, C.moustache ?? null, false);
        g.restore();
      };
      const twoLegs = (hip, ft2, ft1, abre = false) => { // pé de trás (longe) e pé da frente (perto), joelhos para a frente;
        // abre = base larga com a perna de trás virada para fora: de perfil, o joelho de trás sobe e aponta para trás
        const kn2 = ik(hip, ft2, 210, 200, abre ? 1 : -1), kn1 = ik(hip, ft1, 210, 200, -1);
        leg([hip, kn2, ft2], true, abre); foot(ft2, true); leg([hip, kn1, ft1]); foot(ft1); };

      if (kind === 'carga' || kind === 'disparo') {
        const G = geo(kind, t), { hip, sh, M } = G, aberta = kind === 'disparo' && G.k > 0.6;
        twoLegs(hip, G.ft2, G.ft1, G.aberta);
        const sh2 = [sh[0] - 14, sh[1] - 6], h1 = aberta ? [M[0], M[1] - 26] : [M[0] - 6, M[1] + 30], h2 = aberta ? [M[0] - 6, M[1] + 30] : [M[0] - 2, M[1] - 30];
        const el2 = ik(sh2, h2, 150, 150, 1); // cotovelo sempre para trás (ik com 1 nos braços, -1 nas pernas)
        arm([sh2, el2, h2], true, aberta ? 'palma' : 'concha_cima');
        torso(hip, sh);
        const hc = headAt(hip, sh, 0.12); scarf(sh, hc); head(hc);
        const el1 = ik(sh, h1, 150, 150, 1);
        arm([sh, [el1[0] + jit(2), el1[1]], h1], false, aberta ? 'palma' : 'concha_baixo');
        if (!aberta) hand([sh2, el2, h2], true, 'concha_cima'); // as duas mãos à vista, uma sobre a outra, na frente da cintura
      } else if (kind === 'chute') { // t 0 = joelho erguido, 1 = perna esticada na altura do quadril
        const k = ease(Math.min(1, t)), hip = [430, FL - 410], sh = [hip[0] - 20, hip[1] - 248], ftS = [400, FL - 22];
        leg([hip, ik(hip, ftS, 210, 200, -1), ftS], true); foot(ftS, true);
        const ftK = [lerpN(hip[0] + 170, hip[0] + 405, k), lerpN(hip[1] + 120, hip[1] - 20, k)], knK = ik(hip, ftK, 210, 200, -1);
        torso(hip, sh);
        leg([hip, knK, ftK]); p.ell(ftK[0] + 26, ftK[1], 46 * (LW / 62), 22, shoe, 8);
        const hc = headAt(hip, sh, 0.1); scarf(sh, hc); head(hc);
        arm([sh, [sh[0] + 60, sh[1] + 120], [sh[0] + 120, sh[1] + 30]]); arm([[sh[0] - 12, sh[1]], [sh[0] - 70, sh[1] + 110], [sh[0] - 20, sh[1] + 205]], true);
      } else if (kind === 'defesa') { // guarda: punhos na frente do rosto, base firme
        const hip = [460, FL - 400], sh = [hip[0] + 24, hip[1] - 248];
        twoLegs(hip, [300, FL - 22], [610, FL - 22]);
        arm([[sh[0] - 12, sh[1] - 4], [sh[0] + 30, sh[1] + 120], [sh[0] + 70, sh[1] - 20]], true);
        torso(hip, sh);
        const hc = headAt(hip, sh, 0.06); scarf(sh, hc); head(hc);
        arm([sh, [sh[0] + 70, sh[1] + 110], [sh[0] + 112, sh[1] - 34 + 6 * Math.sin(t * Math.PI * 2)]]);
      } else if (kind === 'salto') { // t 0..1: pose do pulo (joelhos dobrados no alto, braços para cima). A ALTURA do pulo é o y do
        // cartão na cena (o desenho fica dentro do cartão); use o mesmo t para subir o cartão: y = altura × sin(π·t)
        const h = Math.sin(Math.PI * Math.min(1, t)), hip = [470, FL - 410 + 40 * h], sh = [hip[0] + 30, hip[1] - 248];
        const ft2 = [hip[0] - 60 - 60 * h, hip[1] + 380 - 170 * h], ft1 = [hip[0] + 40 - 40 * h, hip[1] + 400 - 150 * h];
        leg([hip, ik(hip, ft2, 210, 200, -1), ft2], true); foot(ft2, true); leg([hip, ik(hip, ft1, 210, 200, -1), ft1]); foot(ft1);
        const sh2 = [sh[0] - 12, sh[1] - 4], hdB = [sh2[0] - 170 - 30 * h, sh2[1] + 150 - 60 * h]; arm([sh2, ik(sh2, hdB, 135, 120, 1), hdB], true); // braço de trás para trás
        torso(hip, sh);
        const hc = headAt(hip, sh, 0.1); scarf(sh, hc); head(hc);
        const hdJ = [sh[0] + 245, sh[1] - 60 - 40 * h]; arm([sh, ik(sh, hdJ, 135, 120, 1), hdJ]); // braço da frente esticado para a frente, abaixo do rosto
      } else if (kind === 'push') {
        const feet = [160, FL - 12], L = 560, hh = 300 - 160 * d, th = Math.asin(hh / L);
        const dir = [Math.cos(th), -Math.sin(th)], hip = [feet[0] + dir[0] * 290, feet[1] + dir[1] * 290];
        const sh = [feet[0] + dir[0] * L, feet[1] + dir[1] * L + jit(1)], hd = [sh[0] + 10, FL - 6];
        const el = ik(sh, hd, 150, 150, 1), hd2 = [hd[0] - 26, hd[1]], sh2 = [sh[0] - 14, sh[1] - 6];
        arm([sh2, ik(sh2, hd2, 150, 150, 1), hd2], true);
        leg([feet, hip]); p.ell(feet[0] - 8, feet[1] + 2, 34, 18, shoe, 8);
        torso(hip, sh);
        const hc = [sh[0] + dir[0] * 115 + 18, sh[1] + dir[1] * 115 - 30];
        scarf(sh, hc); head(hc);
        arm([sh, [el[0] + jit(2), el[1]], hd]);
      } else if (kind === 'sit') {
        const butt = [470, FL - 40], foot0 = [740, FL - 18], knee = ik(butt, foot0, 210, 200, -1);
        const a = (14 + 62 * (1 - d)) * Math.PI / 180, sh = [butt[0] - 250 * Math.cos(a), butt[1] - 250 * Math.sin(a) + jit(1)];
        leg([butt, knee, foot0]); foot(foot0);
        torso(butt, sh);
        const hc = [sh[0] - NECK * Math.cos(a), sh[1] - NECK * Math.sin(a)];
        scarf(sh, hc); head(hc, -(Math.PI / 2 - a) * 0.6);
        const kx = knee[0] - sh[0], ky = knee[1] - sh[1], kl = Math.hypot(kx, ky), ux = kx / kl, uy = ky / kl, s0 = [sh[0] + ux * 20 - uy * 10, sh[1] + uy * 20 + ux * 10];
        const el = [s0[0] + ux * 135 - uy * 14, s0[1] + uy * 135 + ux * 14], hd = [el[0] + ux * 120 - uy * 6, el[1] + uy * 120 + ux * 6];
        arm([s0, el, hd]);
      } else if (kind === 'squat') {
        const ank = [560, FL - 34], hip = [lerpN(500, 400, d), lerpN(FL - 400, FL - 230, d) + jit(1)], kn = ik(hip, ank, 210, 200, -1);
        const lean = (6 + 28 * d) * Math.PI / 180, sh = [hip[0] + 250 * Math.sin(lean), hip[1] - 250 * Math.cos(lean)];
        leg([hip, kn, ank]); foot(ank);
        torso(hip, sh);
        const hc = headAt(hip, sh, 0.12); scarf(sh, hc); head(hc);
        const hd = [sh[0] + 262, sh[1] + 12 + jit(3)]; arm([sh, [sh[0] + 135, sh[1] + 8], hd]);
      } else if (kind === 'run') {
        const ph = t * Math.PI * 2, bob = 18 * Math.abs(Math.cos(ph)), hip = [460, FL - 410 - bob];
        const lean = 12 * Math.PI / 180, sh = [hip[0] + 250 * Math.sin(lean), hip[1] - 250 * Math.cos(lean)];
        const legAt = (q, far) => { const th = 0.7 * Math.sin(q), kn = [hip[0] + 210 * Math.sin(th), hip[1] + 210 * Math.cos(th)];
          const bend = 0.2 + 1.3 * Math.max(0, -Math.cos(q)), sa = th - bend, ft = [kn[0] + 200 * Math.sin(sa), kn[1] + 200 * Math.cos(sa)];
          leg([hip, kn, ft], far); foot(ft, far); };
        const armAt = (q, far) => { const a1 = -0.75 * Math.sin(q), el = [sh[0] + 135 * Math.sin(a1), sh[1] + 135 * Math.cos(a1)], a2 = a1 + 1.7, hd = [el[0] + 120 * Math.sin(a2), el[1] + 120 * Math.cos(a2)];
          arm([sh, el, hd], far); };
        armAt(ph + Math.PI, true); legAt(ph + Math.PI, true);
        legAt(ph, false); torso(hip, sh);
        const hc = headAt(hip, sh, 0.15); scarf(sh, hc); head(hc);
        armAt(ph, false);
      } else if (kind === 'punch') {
        const k = Math.min(1, t), hip = [400, FL - 410], sh = [hip[0] + 30 + 40 * k, hip[1] - 250];
        for (const [ft, far] of [[[300, FL - 22], true], [[560, FL - 22], false]]) { const kn = ik(hip, ft, 210, 200, -1); leg([hip, kn, ft], far); foot(ft, far); }
        arm([[sh[0] - 10, sh[1]], [sh[0] - 30, sh[1] + 130], [sh[0] + 70, sh[1] + 50]], true);
        torso(hip, sh);
        const hc = headAt(hip, sh, 0.1); scarf(sh, hc); head(hc);
        const hd = [lerpN(sh[0] + 90, sh[0] + 300, k), lerpN(sh[1] + 40, sh[1] - 6, k)], el = [lerpN(sh[0] + 40, sh[0] + 150, k), lerpN(sh[1] + 130, sh[1] + 10, k)];
        arm([sh, el, hd]);
      } else if (kind === 'lie') {
        const hip = [420, FL - 62], sh = [670, FL - 62];
        const ft = [190, FL - 22], ft2 = [215, FL - 22], kn = ik(hip, ft, 210, 200, 1), kn2 = ik(hip, ft2, 210, 200, 1);
        leg([hip, kn2, ft2], true); foot(ft2, true);
        leg([hip, kn, ft]); foot(ft);
        torso(hip, sh);
        const hc = [sh[0] + NECK, FL - 98];
        scarf(sh, hc); head(hc, -Math.PI / 2);
        arm([sh, [sh[0] - 128, FL - 16], [sh[0] - 245, FL - 20]]);
      } else throw new Error(`pose desconhecida: "${tipo}" (existem: carga, disparo, soco, chute, defesa, salto, corrida, flexao, abdominal, agachamento, deitado)`);
      if (o.energia && (kind === 'carga' || kind === 'disparo')) { const G = geo(kind, t), R = 75 * (o.energia.forca ?? 1) * (kind === 'carga' ? 0.55 : 1), [ex, ey] = centroEnergia(kind, G, R);
        drawEnergia(g, ex, ey, R, o.energia.s ?? 0, { suga: kind === 'carga', ...o.energia }); }
      g.restore();
    },
  };
};
