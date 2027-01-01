/**
 * Roteiro da demonstração.
 *
 * A animação é inteiramente declarativa: cada capítulo é uma lista de ações
 * (mover o cursor, clicar, digitar, selecionar, arrastar…). Para trocar ou
 * estender a demonstração quando o app evoluir, basta editar este arquivo;
 * o motor (AppDemo.tsx) não precisa mudar.
 */
import { MEASURES, type DemoState, type MeasureId } from './model';
import { templateStyle, type MarkId } from './document';

export type TypeTarget = 'ask' | 'valor' | 'reajuste';

export type Action = (
  | { t: 'wait'; ms: number }
  | { t: 'move'; to: string; ms?: number }
  | { t: 'click'; to?: string; ms?: number }
  | { t: 'set'; patch: (s: DemoState) => Partial<DemoState> }
  | { t: 'type'; into: TypeTarget; text: string; cps?: number }
  | { t: 'select'; mark: MarkId; ms?: number }
  | { t: 'slide'; control: MeasureId; to: number; ms?: number }
  | { t: 'step'; control: MeasureId; to: number }
) & {
  /** Só em janela ampla (na compacta a lateral já está recolhida). */
  wide?: boolean;
};

export interface Chapter {
  id: string;
  title: string;
  caption: string;
  actions: Action[];
}

/*
 * A ordem conta a história do produto: o texto chega de fora, o software faz o
 * documento, e a IA conectada é um capítulo opcional perto do fim.
 */
export const CHAPTERS: Chapter[] = [
  {
    id: 'paste',
    title: 'Cole',
    caption: 'Copie o texto da sua IA preferida e cole num documento novo. Os símbolos podem vir junto: o MarkDocs sabe lê-los.',
    actions: [
      { t: 'wait', ms: 500 },
      { t: 'click', to: 'ai-copy', ms: 800 },
      { t: 'set', patch: () => ({ ai: 'copied' }) },
      { t: 'wait', ms: 700 },
      { t: 'set', patch: () => ({ ai: null }) },
      { t: 'wait', ms: 350 },
      { t: 'click', to: 'new', ms: 750 },
      { t: 'set', patch: () => ({ view: 'markdown', hasDoc: true }) },
      { t: 'wait', ms: 650 },
      { t: 'set', patch: () => ({ keys: ['⌘', 'V'] }) },
      { t: 'wait', ms: 450 },
      { t: 'set', patch: () => ({ pasted: true }) },
      { t: 'wait', ms: 600 },
      { t: 'set', patch: () => ({ keys: null }) },
      { t: 'wait', ms: 1100 },
    ],
  },
  {
    id: 'compose',
    title: 'Componha',
    caption:
      'Um clique e o texto vira um A4 com o papel timbrado e a formatação da sua organização, aplicados automaticamente. Nenhuma IA participa desta etapa.',
    actions: [
      { t: 'click', to: 'mode:pdf', ms: 750 },
      { t: 'set', patch: () => ({ view: 'pdf' }) },
      { t: 'wait', ms: 1900 },
      { t: 'move', to: 'page', ms: 600 },
      { t: 'set', patch: () => ({ pdfScroll: true }) },
      { t: 'wait', ms: 1900 },
      { t: 'set', patch: () => ({ pdfScroll: false }) },
      { t: 'wait', ms: 1000 },
    ],
  },
  {
    id: 'edit',
    title: 'Edite',
    caption:
      'Texto puro, num editor sem bordas, para pensar só no conteúdo. Abra o PDF ao lado e veja cada mudança composta na página.',
    actions: [
      { t: 'click', to: 'mode:markdown', ms: 650 },
      { t: 'set', patch: () => ({ view: 'markdown' }) },
      { t: 'wait', ms: 400 },
      { t: 'click', to: 'sidebar', ms: 650, wide: true },
      { t: 'set', patch: () => ({ sidebar: 'closed' }) },
      { t: 'wait', ms: 350 },
      { t: 'click', to: 'text:reajuste', ms: 800 },
      { t: 'set', patch: () => ({ caret: 'reajuste', quiet: true }) },
      { t: 'wait', ms: 300 },
      { t: 'type', into: 'reajuste', text: ' O reajuste será anual, pelo IPCA.', cps: 18 },
      { t: 'wait', ms: 700 },
      { t: 'set', patch: () => ({ quiet: false, caret: null }) },
      // a lateral desliza por cima do texto, sem mover nenhuma linha
      { t: 'move', to: 'sidebar', ms: 700 },
      { t: 'set', patch: () => ({ sidebar: 'peek' }) },
      { t: 'wait', ms: 300 },
      { t: 'move', to: 'recent:2', ms: 480 },
      { t: 'wait', ms: 450 },
      { t: 'set', patch: () => ({ sidebar: 'closed' }) },
      { t: 'click', to: 'more', ms: 800 },
      { t: 'set', patch: () => ({ menu: 'more' }) },
      { t: 'wait', ms: 250 },
      { t: 'click', to: 'item:split', ms: 480 },
      { t: 'set', patch: () => ({ menu: null, split: true }) },
      { t: 'wait', ms: 800 },
      { t: 'select', mark: 'valor', ms: 380 },
      { t: 'wait', ms: 250 },
      { t: 'type', into: 'valor', text: '3.800,00', cps: 7 },
      { t: 'wait', ms: 1300 },
    ],
  },
  {
    id: 'adjust',
    title: 'Ajuste',
    caption:
      'Margens em milímetros, tamanho e alinhamento de cada tipo de texto. A página se recompõe enquanto você mexe no controle.',
    actions: [
      { t: 'set', patch: () => ({ caret: null }) },
      { t: 'click', to: 'mode:pdf', ms: 700 },
      { t: 'set', patch: () => ({ view: 'pdf', split: false }) },
      { t: 'wait', ms: 400 },
      { t: 'click', to: 'format', ms: 650 },
      { t: 'set', patch: () => ({ panel: 'format', tab: 'page', styleDetail: false, template: null }) },
      { t: 'wait', ms: 500 },
      { t: 'slide', control: 'marginTop', to: 52, ms: 1300 },
      { t: 'step', control: 'marginLeft', to: 27 },
      { t: 'wait', ms: 350 },
      { t: 'click', to: 'tab:styles', ms: 650 },
      { t: 'set', patch: () => ({ tab: 'styles' }) },
      { t: 'wait', ms: 350 },
      { t: 'click', to: 'style:h1', ms: 450 },
      { t: 'set', patch: () => ({ styleDetail: true }) },
      { t: 'wait', ms: 300 },
      { t: 'click', to: 'align:center', ms: 600 },
      { t: 'set', patch: (s) => ({ style: { ...s.style, h1: { ...s.style.h1, align: 'center' } } }) },
      { t: 'wait', ms: 1100 },
    ],
  },
  {
    id: 'standard',
    title: 'Padronize',
    caption:
      'Guarde a formatação da casa como modelo. Todo documento novo já nasce com o timbre, as margens e os estilos certos.',
    actions: [
      { t: 'click', to: 'tab:models', ms: 600 },
      { t: 'set', patch: () => ({ tab: 'models', styleDetail: false }) },
      { t: 'wait', ms: 700 },
      { t: 'click', to: 'model:fine', ms: 600 },
      { t: 'set', patch: () => ({ template: 'fine', style: templateStyle('fine') }) },
      { t: 'wait', ms: 1200 },
      { t: 'click', to: 'model:essential', ms: 500 },
      { t: 'set', patch: () => ({ template: 'essential', style: templateStyle('essential') }) },
      { t: 'wait', ms: 1100 },
      { t: 'click', to: 'model:office', ms: 500 },
      { t: 'set', patch: () => ({ template: 'office', style: templateStyle('office') }) },
      { t: 'wait', ms: 1400 },
    ],
  },
  {
    id: 'connect',
    title: 'Conecte',
    caption:
      'Opcional: ligue uma IA com a sua chave de API e peça mudanças no próprio documento. Ela propõe, você decide.',
    actions: [
      { t: 'click', to: 'panel-close', ms: 600 },
      { t: 'set', patch: () => ({ panel: null }) },
      { t: 'click', to: 'mode:document', ms: 650 },
      { t: 'set', patch: () => ({ view: 'document' }) },
      { t: 'wait', ms: 500 },
      { t: 'select', mark: 'frase', ms: 850 },
      { t: 'set', patch: () => ({ selectionBar: true }) },
      { t: 'wait', ms: 350 },
      { t: 'click', to: 'ask-ai', ms: 480 },
      { t: 'set', patch: () => ({ selectionBar: false, panel: 'chat' }) },
      { t: 'wait', ms: 450 },
      { t: 'click', to: 'ask', ms: 600 },
      { t: 'type', into: 'ask', text: 'Altere o prazo para 24 meses.', cps: 24 },
      { t: 'click', to: 'ask-send', ms: 360 },
      { t: 'set', patch: (s) => ({ askSent: s.ask, ask: '', askThinking: true }) },
      { t: 'wait', ms: 900 },
      { t: 'set', patch: () => ({ askThinking: false, proposal: 'review' }) },
      { t: 'wait', ms: 1400 },
      { t: 'click', to: 'apply', ms: 600 },
      {
        t: 'set',
        patch: (s) => ({ proposal: 'applied', selection: null, text: { ...s.text, prazo: '24' } }),
      },
      { t: 'wait', ms: 1500 },
    ],
  },
  {
    id: 'export',
    title: 'Exporte',
    caption: 'PDF em A4, com o seu timbre, pronto para imprimir, assinar e enviar. Idêntico ao que você viu na tela.',
    actions: [
      { t: 'click', to: 'panel-close', ms: 600 },
      { t: 'set', patch: () => ({ panel: null }) },
      { t: 'click', to: 'mode:pdf', ms: 600 },
      { t: 'set', patch: () => ({ view: 'pdf' }) },
      { t: 'click', to: 'more', ms: 750 },
      { t: 'set', patch: () => ({ menu: 'more' }) },
      { t: 'wait', ms: 250 },
      { t: 'click', to: 'item:share', ms: 450 },
      { t: 'set', patch: () => ({ menu: 'share' }) },
      { t: 'wait', ms: 350 },
      { t: 'click', to: 'item:print', ms: 450 },
      { t: 'set', patch: () => ({ menu: null, toast: 'PDF salvo · A4 · 2 páginas' }) },
      { t: 'move', to: 'page', ms: 800 },
      { t: 'wait', ms: 2500 },
      { t: 'set', patch: () => ({ toast: null }) },
      { t: 'wait', ms: 600 },
    ],
  },
];

/** Grava um texto digitado no campo certo. */
export function typeInto(s: DemoState, into: TypeTarget, value: string): Partial<DemoState> {
  return into === 'ask' ? { ask: value } : { text: { ...s.text, [into]: value } };
}

/** Aplica uma ação sem animação, para pular entre capítulos. */
export function applyInstant(s: DemoState, a: Action): DemoState {
  switch (a.t) {
    case 'set':
      return { ...s, ...a.patch(s) };
    case 'type':
      return { ...s, ...typeInto(s, a.into, a.text) };
    case 'select':
      return { ...s, selection: a.mark };
    case 'slide':
    case 'step':
      return { ...s, style: MEASURES[a.control].set(s.style, a.to) };
    default:
      return s;
  }
}

export const TIMING = { move: 600, press: 180, settle: 120, stepEvery: 130 };

/** Duração aproximada de um capítulo (para a barra de progresso). */
export function estimate(ch: Chapter, compact: boolean): number {
  let ms = 0;
  for (const a of ch.actions) {
    if (a.wide && compact) continue;
    switch (a.t) {
      case 'wait':
        ms += a.ms;
        break;
      case 'move':
        ms += a.ms ?? TIMING.move;
        break;
      case 'click':
        ms += (a.to ? (a.ms ?? TIMING.move) : 0) + TIMING.press;
        break;
      case 'type':
        ms += (a.text.length / (a.cps ?? 40)) * 1000;
        break;
      case 'select':
        ms += TIMING.move + (a.ms ?? 700) + TIMING.press;
        break;
      case 'slide':
        ms += TIMING.move + TIMING.press + (a.ms ?? 900) + TIMING.settle;
        break;
      case 'step':
        ms += TIMING.move + TIMING.settle + 6 * TIMING.stepEvery;
        break;
      case 'set':
        ms += 40;
        break;
    }
  }
  return ms;
}
