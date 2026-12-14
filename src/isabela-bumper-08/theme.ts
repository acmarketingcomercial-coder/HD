// Tema — ISABELA-BUMPER-08
// Paleta do sistema da marca (extraída das logos oficiais, PRODUCAO.md §3).
// Esta paleta PREVALECE sobre a legenda de cores do storyboard conceitual.
export const theme = {
  iconRed: '#E41D22', // vermelho ícone/contorno
  bgRed: '#FF1817', // vermelho de fundo social
  yellow: '#FEE202',
  white: '#FFFFFF',
  darkOutline: '#282422',
} as const;

// Fontes auto-hospedadas e licenciadas (OFL), registradas em Root.tsx via @fontsource.
export const fonts = {
  slogan: '"Barlow Condensed", Arial, sans-serif', // ExtraBold Italic — sans condensada pesada
  handle: '"Inter", Arial, sans-serif', // sans sem condensação extrema
} as const;

// PENDÊNCIA (não inventar): cor do próximo cliente da montagem mestre não foi
// informada. Neutro provisório, claramente marcado — NÃO homologar o raccord
// final com este valor. Ver docs/isabela-bumper-08/PRODUCAO.md §4.
export const NEXT_CLIENT_COLOR_PLACEHOLDER = '#3A3A3A';

// PENDÊNCIA CONFIRMADA NO PREFLIGHT: a logo oficial da AC Marketing
// (assets/brand/logo/ac-marketing-oficial.webp, do pacote AC_EP01_HD_assets_v2.zip)
// não está disponível neste clone. Por instrução do briefing ("não simular a
// assinatura"), a assinatura AC fica OMITIDA e a lacuna é marcada no preview —
// nunca substituída por uma logo gerada ou aproximada. Atualize este flag para
// `true` somente depois que o arquivo original for conferido por hash neste
// repositório.
export const AC_LOGO_AVAILABLE = false;
// Caminho esperado (public/) quando o arquivo for conferido e copiado — ainda não existe.
export const AC_LOGO_PUBLIC_PATH = 'isabela-bumper-08/brand/ac-marketing-oficial.webp';
// Bounds do conteúdo alfa conforme docs/07_BRAND_KIT_AC_MARKETING.md (x2,y2 exclusivos).
export const AC_LOGO_ALPHA_BOUNDS = {x1: 128, y1: 369, x2: 943, y2: 722};
export const AC_LOGO_SIZE = {width: 1080, height: 1080};

export const ISABELA_LOGO_PATH = 'isabela-bumper-08/brand/AST-003_logo_fundo_transparente.webp';
// Bounds do conteúdo alfa dentro da tela quadrada 1080x1080 (x2,y2 exclusivos) —
// usado para posicionar/animar pelo lockup real, não pelo frame inteiro.
export const ISABELA_LOGO_ALPHA_BOUNDS = {x1: 115, y1: 390, x2: 987, y2: 681};
export const ISABELA_LOGO_SIZE = {width: 1080, height: 1080};

export const COPY = {
  sloganLine1: 'SERVINDO BEM',
  sloganLine2: 'PARA SERVIR SEMPRE',
  instagram: '@supermerceariaisabelaoficial',
} as const;
