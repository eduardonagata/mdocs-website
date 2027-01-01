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

export type TypeTarget = 'composer' | 'ask' | 'valor' | 'reajuste';

export type Action = (
  | { t: 'wait'; ms: number }
  | { t: 'move'; to: string; ms?: number }
  | { t: 'click'; to?: string; ms?: number }
  | { t: 'set'; patch: (s: DemoState) => Partial<DemoState> }
  | { t: 'type'; into: TypeTarget; text: string; cps?: number }
  | { t: 'stream'; text: string; cps?: number }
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

const PROMPT = 'Prepare um contrato de locação residencial por 12 meses, a partir de 1º de março de 2027.';
const REPLY =
  'Preparei a minuta. A locação começa em 1º de março de 2027. Confira o prazo na segunda cláusula.';

export const CHAPTERS: Chapter[] = [
  {
    id: 'converse',
    title: 'Converse',
    caption:
      'Peça o documento ao agente. Ele redige em markdown, o formato nativo da IA, com o modelo e a chave de API que você escolheu.',
    actions: [
      { t: 'click', to: 'composer', ms: 700 },
      { t: 'type', into: 'composer', text: PROMPT, cps: 46 },
      { t: 'click', to: 'send', ms: 420 },
      { t: 'set', patch: (s) => ({ view: 'chat', userText: s.composer, composer: '', thinking: true }) },
      { t: 'wait', ms: 1000 },
      { t: 'set', patch: () => ({ thinking: false }) },
      { t: 'stream', text: REPLY, cps: 80 },
      { t: 'set', patch: () => ({ agentDone: true, hasDoc: true }) },
      { t: 'wait', ms: 1300 },
    ],
  },
  {
    id: 'write',
    title: 'Escreva',
    caption:
      'Um editor sem bordas, que ocupa a janela inteira. A lateral desliza sobre o texto quando você precisa dela, e os comandos somem enquanto você digita.',
    actions: [
      { t: 'click', to: 'doc-card', ms: 600 },
      { t: 'set', patch: () => ({ view: 'markdown' }) },
      { t: 'wait', ms: 900 },
      { t: 'click', to: 'sidebar', ms: 700, wide: true },
      { t: 'set', patch: () => ({ sidebar: 'closed' }) },
      { t: 'wait', ms: 500 },
      { t: 'move', to: 'text:frase', ms: 650 },
      { t: 'wait', ms: 350 },
      { t: 'move', to: 'sidebar', ms: 700 },
      { t: 'set', patch: () => ({ sidebar: 'peek' }) },
      { t: 'wait', ms: 350 },
      { t: 'move', to: 'recent:1', ms: 480 },
      { t: 'move', to: 'recent:3', ms: 420 },
      { t: 'wait', ms: 350 },
      { t: 'set', patch: () => ({ sidebar: 'closed' }) },
      { t: 'click', to: 'text:reajuste', ms: 750 },
      { t: 'set', patch: () => ({ caret: 'reajuste', quiet: true }) },
      { t: 'wait', ms: 350 },
      { t: 'type', into: 'reajuste', text: ' O reajuste será anual, pelo IPCA.', cps: 17 },
      { t: 'wait', ms: 1100 },
    ],
  },
  {
    id: 'revise',
    title: 'Revise',
    caption:
      'Selecione um trecho e peça a mudança. O agente propõe, você vê exatamente o que muda e decide se aplica.',
    actions: [
      { t: 'set', patch: () => ({ quiet: false }) },
      { t: 'click', to: 'mode:document', ms: 750 },
      { t: 'set', patch: () => ({ view: 'document', caret: null }) },
      { t: 'wait', ms: 550 },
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
      { t: 'wait', ms: 950 },
      { t: 'set', patch: () => ({ askThinking: false, proposal: 'review' }) },
      { t: 'wait', ms: 1500 },
      { t: 'click', to: 'apply', ms: 600 },
      {
        t: 'set',
        patch: (s) => ({ proposal: 'applied', selection: null, text: { ...s.text, prazo: '24' } }),
      },
      { t: 'wait', ms: 1600 },
    ],
  },
  {
    id: 'compose',
    title: 'Componha',
    caption:
      'Abra o PDF ao lado. O que você muda no texto aparece composto na folha A4, com hifenização, justificação e paginação do motor Typst.',
    actions: [
      { t: 'click', to: 'panel-close', ms: 600 },
      { t: 'set', patch: () => ({ panel: null }) },
      { t: 'click', to: 'mode:markdown', ms: 600 },
      { t: 'set', patch: () => ({ view: 'markdown' }) },
      { t: 'click', to: 'more', ms: 650 },
      { t: 'set', patch: () => ({ menu: 'more' }) },
      { t: 'wait', ms: 250 },
      { t: 'click', to: 'item:split', ms: 480 },
      { t: 'set', patch: () => ({ menu: null, split: true }) },
      { t: 'wait', ms: 900 },
      { t: 'select', mark: 'valor', ms: 380 },
      { t: 'wait', ms: 300 },
      { t: 'type', into: 'valor', text: '3.800,00', cps: 7 },
      { t: 'wait', ms: 900 },
      { t: 'set', patch: () => ({ caret: null }) },
      { t: 'move', to: 'page', ms: 650 },
      { t: 'set', patch: () => ({ pdfScroll: true }) },
      { t: 'wait', ms: 1900 },
      { t: 'set', patch: () => ({ pdfScroll: false }) },
      { t: 'wait', ms: 800 },
    ],
  },
  {
    id: 'adjust',
    title: 'Ajuste',
    caption:
      'Papel timbrado e margens em milímetros. Cada controle recompõe a página no mesmo instante, no seu Mac, sem servidor no meio.',
    actions: [
      { t: 'click', to: 'mode:pdf', ms: 700 },
      { t: 'set', patch: () => ({ view: 'pdf', split: false }) },
      { t: 'wait', ms: 500 },
      { t: 'click', to: 'format', ms: 650 },
      { t: 'set', patch: () => ({ panel: 'format', tab: 'page', styleDetail: false }) },
      { t: 'wait', ms: 500 },
      { t: 'click', to: 'letterhead', ms: 600 },
      { t: 'set', patch: (s) => ({ style: { ...s.style, letterhead: true } }) },
      { t: 'wait', ms: 750 },
      { t: 'slide', control: 'marginTop', to: 38, ms: 1400 },
      { t: 'step', control: 'marginLeft', to: 20 },
      { t: 'set', patch: () => ({ template: 'office' }) },
      { t: 'wait', ms: 900 },
    ],
  },
  {
    id: 'styles',
    title: 'Estilos',
    caption:
      'Cada tipo de elemento markdown tem a sua regra de fonte, tamanho e alinhamento. Guarde o conjunto como modelo e troque com um clique.',
    actions: [
      { t: 'click', to: 'tab:styles', ms: 650 },
      { t: 'set', patch: () => ({ tab: 'styles' }) },
      { t: 'wait', ms: 450 },
      { t: 'click', to: 'style:h1', ms: 480 },
      { t: 'set', patch: () => ({ styleDetail: true }) },
      { t: 'wait', ms: 350 },
      { t: 'click', to: 'align:center', ms: 600 },
      { t: 'set', patch: (s) => ({ style: { ...s.style, h1: { ...s.style.h1, align: 'center' } } }) },
      { t: 'wait', ms: 700 },
      { t: 'step', control: 'h1Size', to: 26 },
      { t: 'wait', ms: 500 },
      { t: 'click', to: 'tab:models', ms: 600 },
      { t: 'set', patch: () => ({ tab: 'models', styleDetail: false }) },
      { t: 'wait', ms: 600 },
      { t: 'click', to: 'model:fine', ms: 600 },
      { t: 'set', patch: () => ({ template: 'fine', style: templateStyle('fine') }) },
      { t: 'wait', ms: 1100 },
      { t: 'click', to: 'model:office', ms: 550 },
      { t: 'set', patch: () => ({ template: 'office', style: templateStyle('office') }) },
      { t: 'wait', ms: 1000 },
    ],
  },
  {
    id: 'export',
    title: 'Exporte',
    caption: 'Exporte o PDF pronto para assinar: em A4, idêntico ao que você vê, quantas vezes precisar.',
    actions: [
      { t: 'click', to: 'more', ms: 700 },
      { t: 'set', patch: () => ({ menu: 'more' }) },
      { t: 'wait', ms: 250 },
      { t: 'click', to: 'item:share', ms: 450 },
      { t: 'set', patch: () => ({ menu: 'share' }) },
      { t: 'wait', ms: 350 },
      { t: 'click', to: 'item:print', ms: 450 },
      { t: 'set', patch: () => ({ menu: null, toast: 'PDF salvo · A4 · 2 páginas' }) },
      { t: 'move', to: 'page', ms: 900 },
      { t: 'wait', ms: 2500 },
      { t: 'set', patch: () => ({ toast: null }) },
      { t: 'wait', ms: 600 },
    ],
  },
];

/** Grava um texto digitado no campo certo. */
export function typeInto(s: DemoState, into: TypeTarget, value: string): Partial<DemoState> {
  return into === 'composer' || into === 'ask' ? { [into]: value } : { text: { ...s.text, [into]: value } };
}

/** Aplica uma ação sem animação, para pular entre capítulos. */
export function applyInstant(s: DemoState, a: Action): DemoState {
  switch (a.t) {
    case 'set':
      return { ...s, ...a.patch(s) };
    case 'type':
      return { ...s, ...typeInto(s, a.into, a.text) };
    case 'stream':
      return { ...s, agentText: a.text };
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
      case 'stream':
        ms += (a.text.length / (a.cps ?? 90)) * 1000;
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
