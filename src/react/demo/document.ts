import { HERO_STYLE, type DocStyle } from '../a4/docStyle';

/** Trechos do contrato que a demonstração edita ao vivo. */
export interface DocText {
  prazo: string;
  valor: string;
  reajuste: string;
}

export const INITIAL_TEXT: DocText = { prazo: '12', valor: '3.500,00', reajuste: '' };

/** Trechos endereçáveis: o cursor pode apontar, selecionar ou digitar neles. */
export type MarkId = 'frase' | 'valor' | 'reajuste';

export const DOC_NAME = 'Contrato de locação residencial';

/*
 * Os trechos endereçáveis viajam dentro do próprio markdown, entre caracteres
 * de uso privado. Assim a fonte, a leitura e o PDF saem do mesmo texto.
 */
const mark = (id: MarkId, text: string, on: boolean) => (on ? `\uE000${id}\uE001${text}\uE002` : text);
export const MARK_RE = /(\uE000\w+\uE001[^\uE002]*\uE002)/;

export function readMark(part: string): { id: MarkId; text: string } | null {
  const m = /^\uE000(\w+)\uE001([^\uE002]*)\uE002$/.exec(part);
  return m ? { id: m[1] as MarkId, text: m[2]! } : null;
}

export function contractMarkdown(t: DocText, marked = false): string {
  const m = (id: MarkId, text: string) => mark(id, text, marked);
  return `# ${DOC_NAME}

**Locador:** João Carlos Almeida, residente em São Paulo, SP.

**Locatária:** Maria Fernanda Souza, residente em São Paulo, SP.

## Cláusula 1ª — Objeto

O locador entrega à locatária o apartamento 802, situado na Rua dos Ipês, 150, em São Paulo, para uso residencial.

## Cláusula 2ª — Prazo

${m('frase', `A locação terá duração de ${t.prazo} meses, a partir de 1º de março de 2027.`)}

## Cláusula 3ª — Aluguel

O aluguel mensal será de R$ ${m('valor', t.valor)}, com vencimento no dia 10 de cada mês.${m('reajuste', t.reajuste)}

## Cláusula 4ª — Vistoria

As condições do imóvel constam do laudo de vistoria anexo, que as partes conferiram na entrega das chaves.

## Cláusula 5ª — Conservação

A locatária deverá comunicar ao locador qualquer necessidade de reparo assim que a identificar.

## Cláusula 6ª — Entrega das chaves

Na devolução do imóvel, as partes realizarão uma nova vistoria e assinarão o termo de entrega das chaves.

## Cláusula 7ª — Comunicação

Os avisos referentes ao imóvel serão encaminhados pelos endereços de contato informados pelas partes.

## Cláusula 8ª — Foro

Fica eleito o foro da Comarca de São Paulo para resolver as questões deste contrato.`;
}

export const SIGNATURES: [string, string][] = [
  ['Locador', 'João Carlos Almeida'],
  ['Locatária', 'Maria Fernanda Souza'],
];

/* ── Modelos de PDF ─────────────────────────────────────────────────── */

/** Formatação inicial da minuta, antes de qualquer ajuste. */
export const DRAFT_STYLE: DocStyle = {
  ...HERO_STYLE,
  marginTop: 25,
  marginBottom: 24,
  marginLeft: 28,
  marginRight: 20,
  bodySize: 12,
  leading: 0.76,
  spacing: 1.5,
  justify: true,
  h1: { size: 22, align: 'left', caps: 'normal' },
  h2: { size: 14, align: 'left', caps: 'normal' },
  letterhead: false,
  letterheadInset: 20,
};

const MODEL: DocStyle = { ...DRAFT_STYLE, marginLeft: 20 };

export type TemplateId = 'office' | 'essential' | 'fine';

export const TEMPLATES: { id: TemplateId; name: string; note: string; style: DocStyle }[] = [
  {
    id: 'office',
    name: 'Ferraz Lima',
    note: 'A4 · Com timbre',
    style: { ...MODEL, letterhead: true, marginTop: 38 },
  },
  {
    id: 'essential',
    name: 'Essencial',
    note: 'A4 · Sem timbre',
    style: { ...MODEL, marginTop: 30, h1: { size: 20, align: 'center', caps: 'normal' } },
  },
  {
    id: 'fine',
    name: 'Linha fina',
    note: 'A4 · Com filete',
    style: { ...MODEL, marginTop: 30, rule: true, h1: { size: 20, align: 'right', caps: 'normal' } },
  },
];

export const templateStyle = (id: TemplateId) => TEMPLATES.find((t) => t.id === id)!.style;
