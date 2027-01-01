/**
 * Documentos curtos usados na seção "Para quem". São tipos diferentes com o
 * mesmo modelo, para mostrar o que é padronizar.
 */
export interface SampleDocument {
  type: string;
  markdown: string;
  signature?: [string, string];
}

export const DOCUMENTS: SampleDocument[] = [
  {
    type: 'Contrato',
    markdown: `# Contrato de prestação de serviços

**Contratante:** Aurora Imóveis Ltda.

**Contratada:** Ferraz Lima Advocacia Imobiliária.

## Cláusula 1ª — Objeto

Assessoria jurídica mensal nas locações residenciais administradas pela contratante.

## Cláusula 2ª — Honorários

R$ 4.200,00 por mês, com vencimento no dia 5.

## Cláusula 3ª — Prazo

Doze meses, renováveis por acordo entre as partes.`,
  },
  {
    type: 'Proposta comercial',
    markdown: `# Proposta de honorários

À **Construtora Horizonte**.

Apresentamos nossa proposta para a regularização do empreendimento Jardim das Flores.

## Escopo

- Análise da matrícula e da incorporação
- Registro da convenção de condomínio
- Acompanhamento até a averbação

## Investimento

R$ 28.000,00, em quatro parcelas mensais.

## Validade

Esta proposta vale por trinta dias.`,
  },
  {
    type: 'Ofício',
    markdown: `# Ofício nº 12/2027

São Paulo, 8 de janeiro de 2027.

Ao **2º Oficial de Registro de Imóveis**.

**Assunto:** certidão de matrícula atualizada.

Prezado Senhor Oficial,

Solicitamos a emissão da certidão de inteiro teor da matrícula nº 48.213, para instruir processo de compra e venda.

Permanecemos à disposição para quaisquer esclarecimentos.

Atenciosamente,`,
    signature: ['', 'Helena Ferraz Lima'],
  },
  {
    type: 'Declaração',
    markdown: `# Declaração

Declaramos, para os devidos fins, que **João Carlos Almeida** é locador do imóvel situado na Rua dos Ipês, 150, apartamento 802, em São Paulo.

Declaramos ainda que o contrato está vigente desde 1º de março de 2027 e que não há débitos em aberto nesta data.

São Paulo, 15 de abril de 2027.`,
    signature: ['', 'Helena Ferraz Lima'],
  },
  {
    type: 'Relatório',
    markdown: `# Relatório de vistoria

**Imóvel:** Rua dos Ipês, 150, apartamento 802.

## Resumo

O imóvel está em bom estado de conservação. Foram encontrados dois pontos que exigem reparo.

## Apontamentos

- Infiltração no teto do banheiro
- Fechadura da varanda com folga

## Recomendação

Concluir os reparos antes da entrega das chaves e repetir a vistoria.`,
  },
];
