// Timing — ISABELA-BUMPER-08
// Fonte: docs/isabela-bumper-08/PRODUCAO.md §4-5 (intervalos semiabertos, 30fps).
// Os tempos do documento são direção, não sincronização medida; os cues de áudio
// em audio.ts são derivados destas MESMAS constantes para garantir alinhamento
// real entre imagem e som (nunca copiados cegamente dos segundos do briefing).

export const FPS = 30;
export const TOTAL_FRAMES = 240; // 8,000 s exatos

export const SCENES = {
  c1: {start: 0, end: 29, label: 'Largada'},
  c2: {start: 30, end: 74, label: 'Abastecimento e freada'},
  c3: {start: 75, end: 134, label: 'Slogan'},
  c4: {start: 135, end: 209, label: 'Cartão final'},
  c5: {start: 210, end: 239, label: 'Handoff'},
} as const;

// C1 — Largada (f0-29)
export const C1 = {
  bgAndStripeIn: {start: 0, end: 5},
  cartEntry: {start: 3, end: 20},
  cameraStabilize: {start: 20, end: 29},
};

// C2 — Abastecimento e freada (f30-74)
export const C2 = {
  productsIn: {start: 30, end: 42},
  deceleration: {start: 42, end: 58},
  brake: {start: 57, end: 65},
  logoReveal: {start: 65, end: 74},
};

// C3 — Slogan (f75-134)
export const C3 = {
  line1In: {start: 75, end: 87}, // SERVINDO BEM
  line2In: {start: 88, end: 103}, // PARA SERVIR SEMPRE
  settled: {start: 104, end: 134},
};

// C4 — Cartão final (f135-209)
export const C4 = {
  layoutTransition: {start: 135, end: 146},
  handleIn: {start: 135, end: 149},
  stableRead: {start: 150, end: 209},
};

// C5 — Handoff (f210-239)
export const C5 = {
  stripeEntersDiagonal: {start: 210, end: 216},
  stripeSweepReveal: {start: 217, end: 233},
  nextColorFill: {start: 234, end: 239},
};

export const clampFrame = (frame: number, min: number, max: number) =>
  Math.min(Math.max(frame, min), max);
