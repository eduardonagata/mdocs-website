import type { DocStyle } from '../a4/docStyle';
import { INITIAL_TEXT, templateStyle, type DocText, type MarkId, type TemplateId } from './document';

/** O que ocupa a área de trabalho. Documento, Markdown e PDF são vistas do mesmo arquivo. */
export type View = 'library' | 'document' | 'markdown' | 'pdf';

/** Recolhida, sobreposta (o ponteiro passa no botão) ou fixa (clique). */
export type SidebarMode = 'closed' | 'peek' | 'pinned';

export interface DemoState {
  view: View;
  /** PDF ao lado do texto. */
  split: boolean;
  sidebar: SidebarMode;
  /** A janela de outra IA, de onde o texto é copiado. */
  ai: null | 'open' | 'copied';
  /** Documento novo aberto, ainda vazio até colar. */
  hasDoc: boolean;
  pasted: boolean;
  /** Teclas mostradas na tela, como num vídeo de demonstração. */
  keys: string[] | null;
  /** Comandos superiores esmaecidos durante a digitação. */
  quiet: boolean;

  panel: null | 'format' | 'chat';
  tab: 'page' | 'styles' | 'models';
  /** Detalhe do estilo "Título 1" aberto. */
  styleDetail: boolean;

  ask: string;
  askSent: string;
  askThinking: boolean;
  proposal: null | 'review' | 'applied';

  selection: MarkId | null;
  selectionBar: boolean;
  caret: MarkId | null;

  text: DocText;
  style: DocStyle;
  template: TemplateId | null;

  menu: null | 'more' | 'share';
  pdfScroll: boolean;
  toast: string | null;
}

export const INITIAL_STATE: DemoState = {
  view: 'library',
  split: false,
  sidebar: 'pinned',
  ai: 'open',
  hasDoc: false,
  pasted: false,
  keys: null,
  quiet: false,
  panel: null,
  tab: 'page',
  styleDetail: false,
  ask: '',
  askSent: '',
  askThinking: false,
  proposal: null,
  selection: null,
  selectionBar: false,
  caret: null,
  text: INITIAL_TEXT,
  // O modelo da organização é o padrão: todo documento novo já nasce com ele.
  style: templateStyle('office'),
  template: 'office',
  menu: null,
  pdfScroll: false,
  toast: null,
};

/** Estados passageiros, descartados ao pular para um capítulo. */
export const TRANSIENT: Partial<DemoState> = {
  keys: null,
  quiet: false,
  ask: '',
  askThinking: false,
  selection: null,
  selectionBar: false,
  caret: null,
  menu: null,
  pdfScroll: false,
  toast: null,
};

/* ── Medidas editáveis no inspetor ──────────────────────────────────── */

export type MeasureId = 'marginTop' | 'marginBottom' | 'marginLeft' | 'marginRight' | 'h1Size';

export interface Measure {
  label: string;
  unit: 'mm' | 'pt';
  min: number;
  max: number;
  get: (s: DocStyle) => number;
  set: (s: DocStyle, v: number) => DocStyle;
}

const margin = (id: 'marginTop' | 'marginBottom' | 'marginLeft' | 'marginRight', label: string): Measure => ({
  label,
  unit: 'mm',
  min: 10,
  max: 70,
  get: (s) => s[id],
  set: (s, v) => ({ ...s, [id]: v }),
});

export const MEASURES: Record<MeasureId, Measure> = {
  marginTop: margin('marginTop', 'Superior'),
  marginBottom: margin('marginBottom', 'Inferior'),
  marginLeft: margin('marginLeft', 'Esquerda'),
  marginRight: margin('marginRight', 'Direita'),
  h1Size: {
    label: 'Tamanho',
    unit: 'pt',
    min: 10,
    max: 36,
    get: (s) => s.h1.size,
    set: (s, v) => ({ ...s, h1: { ...s.h1, size: v } }),
  },
};
