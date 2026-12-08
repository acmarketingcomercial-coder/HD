// Contrato HÍBRIDO de arte (v2): masters/poses completas + camadas opcionais só onde há movimento localizado.
// Sem canvas obrigatório: cada arquivo declara seu próprio tamanho e a posição em relação à pose-mãe.
export type Vec = [number, number];

/** Camada opcional sobre uma pose (boca, olhos, sobrancelha, mão, braço que anima...). */
export interface OverlayDef {
  id: string;                       // ex.: "boca", "olhos", "sobrancelhas", "mao_N", "braco_N"
  role: 'mouth' | 'eyes' | 'brows' | 'hand' | 'arm' | 'head' | 'other';
  size: Vec;                        // px do arquivo
  offset: Vec;                      // canto superior esquerdo, em px da pose-mãe
  pivot?: Vec;                      // SÓ se for articulada (px do próprio arquivo); senão omitir
  z: number;                        // ordem relativa à pose (a pose-mãe é z=0)
  file?: string;                    // camada fixa
  variants?: Record<string, string>; // substituição de desenhos: nome -> arquivo (todos do mesmo `size`)
}
/** Pose completa com transparência (ilustração master). */
export interface PoseDef {
  file: string; size: Vec;
  anchor: Vec;                      // ponto de registro na pose (px) -> posição no palco (pés/quadril/centro da cabeça)
  facing: 'left' | 'right' | 'front';
  scenes: string[];                 // cenas do storyboard em que é usada (S01..S08)
  overlays?: OverlayDef[];
  /** cabeça/expressão completa substituível (opcional): nome -> arquivo, mesmo size/offset */
  expressions?: {size: Vec; offset: Vec; z: number; files: Record<string, string>};
  speaks?: boolean;                 // true => precisa de bocas para sync labial
}
export interface ArtManifest {
  character: 'pai' | 'filho' | 'cenario' | 'props';
  version: 2;
  status: 'PENDENTE_ARTE' | 'ARTE_RECEBIDA' | 'ARTE_APROVADA';
  stagePxPerArtPx: number;          // escala arte -> palco (palco 1080×1920)
  poses: Record<string, PoseDef>;
  notes?: string;
}
/** Bocas mínimas recomendadas apenas para poses que falam (PAI em S01, FILHO em S08). */
export const MIN_MOUTHS = ['rest', 'A', 'E', 'O', 'MBP', 'sorriso'] as const;
