// Animação secundária (padrão de qualidade, família F): preparação, exagero, achatar/esticar, balanço depois do
// movimento e tremor de impacto. Tudo é função pura do quadro f, como o resto do motor.
//   import { golpeT, achata, balanco, tremor, entra } from './anim.js';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

/** progresso de uma ação que começa no quadro a e dura dur quadros, com PREPARAÇÃO (nos prep quadros antes de a o valor
 *  fica negativo: o corpo recua) e EXAGERO (passa de 1 e volta). exagero = 1.7 dá ~10% (1.2 ≈ 5%, 2.5 ≈ 19%).
 *  Use direto no t das poses: exFig('disparo', golpeT(f, 1180, 18), …). Fora da ação: 0 antes, 1 depois. */
export const golpeT = (f, a, dur = 16, prep = 8, recuo = 0.12, exagero = 1.7) => {
  if (f < a - prep) return 0;
  if (f < a) { const u = (f - (a - prep)) / prep; return -recuo * Math.sin(u * Math.PI / 2); }          // recua
  const u = cl((f - a) / dur), c = exagero;
  return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2;                                                   // back-out
};

/** achatar e esticar no impacto: devolve [sx, sy] para o campo stretch do cartão. No quadro f0 achata (mais largo,
 *  mais baixo), depois estica um pouco e assenta com mola em ~10 quadros. A base do cartão continua no chão. */
export const achata = (f, f0, forca = 0.14) => {
  const d = f - f0;
  if (d < 0 || d > 14) return [1, 1];
  const k = forca * Math.exp(-d / 4) * Math.cos(d * 0.75);
  return [1 + k, 1 - k];
};

/** balanço que continua depois que o movimento para (cabelo, capa, saia): oscilação amortecida a partir de f0.
 *  Devolve um valor -1..1 para usar como vento/inclinação (ex.: opts.vento do bodyFront). */
export const balanco = (f, f0, forca = 1, freq = 0.35, amort = 9) => {
  const d = f - f0;
  if (d < 0) return 0;
  return forca * Math.exp(-d / amort) * Math.sin(d * freq);
};

/** tremor de impacto num ator (não na câmera): deslocamento [dx, dy] em metros que troca de lado a cada quadro e
 *  some em dur quadros. Só em impacto forte (padrão 1.3). */
export const tremor = (f, f0, dur = 7, amp = 0.03) => {
  const d = f - f0;
  if (d < 0 || d >= dur) return [0, 0];
  const k = amp * (1 - d / dur), s = d % 2 ? -1 : 1;
  return [s * k, (d % 3 === 0 ? 1 : -1) * k * 0.5];
};

/** entrada com exagero (pop): escala 0..1 que passa de 1 e volta, em dur quadros (~0,5 s = 14 quadros) */
export const entra = (f, a, dur = 14) => {
  const u = cl((f - a) / dur), c = 1.9;
  return u <= 0 ? 0 : u >= 1 ? 1 : 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2;
};
