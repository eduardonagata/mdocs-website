/**
 * Parâmetros de formatação de um documento — espelham os eixos que o
 * inspetor do app expõe para o gerador "Documento de negócio".
 * Unidades físicas: margens em mm, corpos em pt, entrelinha em em.
 */

export type Caps = 'normal' | 'versais' | 'versaletes';
export type Align = 'left' | 'center' | 'right' | 'justify';

export interface HeadingStyle {
  size: number; // pt
  align: Align;
  caps: Caps;
}

export interface DocStyle {
  marginTop: number; // mm
  marginBottom: number;
  marginLeft: number;
  marginRight: number;
  bodySize: number; // pt
  leading: number; // em (espaço entre linhas, como no Typst)
  spacing: number; // em (espaço entre parágrafos)
  justify: boolean;
  textColor: string;
  headingColor: string;
  h1: HeadingStyle;
  h2: HeadingStyle;
  letterhead: boolean;
  /** Cor do timbre; por padrão acompanha a cor dos títulos. */
  letterheadColor?: string;
  /** Recuo lateral do timbre em mm (padrão 18). */
  letterheadInset?: number;
  /** Filete duplo no topo, usado pelo modelo "Linha fina". */
  rule?: boolean;
}

/** Estilo "acabado" usado na seção "O problema". */
export const REFINED_STYLE: DocStyle = {
  marginTop: 34,
  marginBottom: 24,
  marginLeft: 25,
  marginRight: 23,
  bodySize: 12,
  leading: 0.72,
  spacing: 1,
  justify: true,
  textColor: '#16181b',
  headingColor: '#2f4b75',
  h1: { size: 17, align: 'center', caps: 'versais' },
  h2: { size: 11.5, align: 'left', caps: 'versais' },
  letterhead: true,
};

/**
 * Estilo do herói: só usa propriedades que o inspetor do app oferece
 * (margens, tamanho, alinhamento e papel timbrado).
 */
export const HERO_STYLE: DocStyle = {
  ...REFINED_STYLE,
  leading: 0.68,
  headingColor: '#16181b',
  letterheadColor: '#2f4b75',
  h1: { size: 18, align: 'center', caps: 'normal' },
  h2: { size: 12, align: 'left', caps: 'normal' },
};

const nf = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });
export const fmt = (n: number) => nf.format(n);

export const CAPS_LABEL: Record<Caps, string> = {
  normal: 'Normal',
  versais: 'Versais',
  versaletes: 'Versaletes',
};

export const ALIGN_LABEL: Record<Align, string> = {
  left: 'À esquerda',
  center: 'Centralizado',
  right: 'À direita',
  justify: 'Justificado',
};
