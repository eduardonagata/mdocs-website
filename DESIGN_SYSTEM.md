# MarkDocs — Sistema de design do site

Este documento descreve a linguagem visual da landing page do MarkDocs: o conceito, os princípios, as cores, a tipografia, os elementos gráficos, os componentes e as regras de movimento. Ele serve de referência para evoluir o site sem perder coerência.

Os valores citados aqui existem como tokens em [`src/styles/tokens.css`](src/styles/tokens.css). Quando este documento e o código divergirem, o código é a fonte de verdade e este documento deve ser corrigido.

---

## 0. Posicionamento

**O MarkDocs é software feito para usar com IA. Não é um aplicativo de IA.** O que se vende é o software determinístico, que transforma texto puro em documento formal com papel timbrado e formatação padrão. A IA é uma conexão opcional, ligada com a chave de API do próprio usuário, como um aparelho é ligado na tomada.

| | |
|---|---|
| **Categoria** | editor de texto para macOS e iOS |
| **Promessa** | da sua IA preferida ao PDF pronto para assinar |
| **Para quem** | profissionais que usam IA com frequência e precisam entregar o resultado como documento formal, bem apresentado e padronizado |
| **Por que acreditar** | o mesmo texto, com o mesmo modelo, gera sempre o mesmo PDF; nenhuma IA participa da formatação |
| **Papel da IA** | fornecedora do texto (colado de qualquer uma) e, se o usuário quiser, conectada ao editor |

### Regras para textos e imagens

1. **O texto chega de fora.** A história começa com alguém colando o que a IA escreveu, nunca com uma conversa dentro do app.
2. **O software é o sujeito do que é difícil.** Quem formata, compõe, pagina e compara é o MarkDocs. A IA só "escreve" ou "propõe".
3. **Toda menção à IA conectada diz que ela é opcional** e aparece depois do produto estar explicado (capítulo 6 da demonstração, seção 06 da página).
4. **Separar "colar" de "conectar".** Colar funciona com qualquer IA. Conectar, hoje, só com a Anthropic. Não prometer outros fornecedores antes de existirem.
5. **Evitar o vocabulário de app de IA:** agente, assistente, prompt, mágico, inteligente, "powered by".
6. **Nomear os documentos:** contratos, propostas comerciais, ofícios, declarações, relatórios.

---

## 1. Conceito: Papel & Chumbo

O MarkDocs é uma máquina tipográfica: recebe texto puro e devolve uma folha A4 composta com precisão. O site traduz essa ideia em duas matérias que dialogam o tempo todo.

| | **Papel** | **Chumbo** |
|---|---|---|
| Representa | o documento, o resultado, o mundo formal | a máquina, os controles, a precisão |
| Temperatura | quente: bege, marfim | fria: chumbo, grafite, prata, azul aço |
| Tipografia | Libertinus Serif, a voz do documento | Hanken Grotesk e IBM Plex Mono, a voz da máquina |
| Onde aparece | fundo do site, folhas A4, cartões | ícone, painel de markdown, botões primários, faixa “Sua IA”, placa da licença |

O nome vem do próprio ícone, uma placa escovada “de chumbo a prata”. Chumbo também é o metal dos tipos móveis da tipografia tradicional. A tensão entre o calor do papel e o frio do metal é o que dá identidade ao site, e cada decisão visual deve pertencer claramente a uma das duas matérias.

---

## 2. Princípios

1. **Mostrar a transformação, não descrevê-la.** O visitante deve entender o problema e a solução em segundos. Por isso o herói mostra o markdown cru virando uma folha A4, com o mesmo conteúdo dos dois lados.
2. **Precisão visível.** Usamos unidades reais (mm, pt, em), cotas, marcas de corte e rótulos técnicos. A confiança vem de ver que o produto mede as coisas, e não de dizer que ele é confiável.
3. **Uma folha A4 é uma folha A4.** Toda página exibida no site respeita a proporção 210 × 297 e escala fisicamente. As margens são calculadas em milímetros e os corpos em pontos (ver §7.3).
4. **Dois idiomas tipográficos, com uma regra clara.** A sans é a máquina e a serifa é o papel. Nos títulos, a primeira frase (o fato ou o problema) fica em sans, e a segunda (a consequência ou a promessa) fica em serifa itálica.
5. **Um único acento.** O azul aço (`--steel`) é a única cor de destaque. Vermelho e verde aparecem apenas com função semântica (erro ou diferença).
6. **Movimento com propósito.** Toda animação demonstra algo do produto: o markdown sendo composto, um controle recompondo a página, a lateral do app deslizando sobre o texto. Não há animação decorativa.
7. **Silêncio generoso.** Espaços amplos, poucas linhas e pouca cor. O minimalismo aqui é o de um instrumento bem calibrado, sem nada de frio ou vazio.
8. **Solidez sem alarde.** A sensação de um ativo durável vem de materiais (metal escovado, placa gravada), de números concretos e do acabamento, nunca de adjetivos.

---

## 3. Cores

### 3.1 Papel (superfícies)

| Token | Hex | Uso |
|---|---|---|
| `--paper-0` | `#FDFCF9` | cartões elevados, inspetor |
| `--paper-1` | `#F5F3EC` | **fundo do site**, um bege sutil próximo ao do app Claude |
| `--paper-2` | `#ECE9DF` | faixas rebaixadas (demonstração, rodapé) |
| `--paper-3` | `#E1DDD0` | divisórias fortes, barras de esqueleto |
| `--sheet` | `#FFFEFB` | folha A4 renderizada |

### 3.2 Tinta (texto)

| Token | Hex | Uso |
|---|---|---|
| `--ink-1` | `#16181B` | títulos, texto principal (amostrado do PDF do ícone) |
| `--ink-2` | `#4A4F57` | texto corrido, lead |
| `--ink-3` | `#5B616A` | legendas e rótulos (amostrado do PDF do ícone) |
| `--ink-4` | `#8B9098` | marcas de corte, numeração, desativado |
| `--line` | `rgb(22 24 27 / .10)` | linhas finas |
| `--line-strong` | `rgb(22 24 27 / .18)` | linhas de seção |

### 3.3 Chumbo → prata (metal do ícone)

Gradiente a 135°, amostrado diretamente do arquivo de design do ícone:

| Parada | Hex | Token |
|---|---|---|
| 8 % | `#DEE4EB` | `--metal-100` |
| 20 % | `#D0D7E0` | `--metal-200` |
| 35 % | `#A0AAB9` | `--metal-300` |
| 50 % | `#6F7D90` | `--metal-500` |
| 65 % | `#4F5A69` | `--metal-600` |
| 80 % | `#323945` | `--metal-700` |
| 92 % | `#252B35` | `--metal-800` |

O gradiente completo está disponível como `--metal-gradient`. Ele é reservado ao ícone, a pequenos marcadores e à placa da licença; nunca deve ser usado como fundo de grandes áreas de texto.

### 3.4 Acento

| Token | Hex | Uso |
|---|---|---|
| `--steel` | `#3F5F8C` | **acento único**: links, rótulos de destaque, realce do bloco ativo (cor dos sliders do PDF do ícone) |
| `--steel-strong` | `#2F4B75` | estados pressionados; cor do timbre nos documentos de exemplo |
| `--steel-soft` | `rgb(63 95 140 / .10)` | fundos de foco e realce |
| `--steel-on-dark` | `#9FB8DC` | acento sobre superfícies de chumbo |

### 3.5 Cores funcionais (nunca decorativas)

| Token | Hex | Única função |
|---|---|---|
| `--proof` | `#B4442E` | **Vermelho de revisão**: aponta problemas (marcas de revisor na seção “Hoje”) |
| `--diff-add` | `#2F6B4F` | inserções no histórico de versões |
| `--diff-del` | `#9A3B2B` | remoções no histórico de versões |

### 3.6 Modo escuro

O site é sempre claro, porque é papel. A única superfície escura é a faixa de chumbo da seção “Sua IA”, que redefine localmente as variáveis de tinta (`--ink-*`, `--line`). A decisão é deliberada: a página inteira se comporta como um documento impresso.

---

## 4. Tipografia

### 4.1 Famílias

| Família | Papel | Por quê |
|---|---|---|
| **Hanken Grotesk** (variável, 100–900) | Voz da máquina: interface, títulos, texto corrido | Grotesca geométrica e aberta, a mais próxima da sans usada no PDF do ícone (métricas e desenho comparados) |
| **Libertinus Serif** (400, 400 itálico, 600, 700) | Voz do papel: documentos A4, a segunda frase dos títulos, trechos “impressos” | É a fonte padrão dos documentos gerados pelo app via Typst, de modo que o site fala com a voz do produto final |
| **IBM Plex Mono** (400, 500) | Voz do instrumento: rótulos técnicos, medidas, markdown, valores de controles | É a mono usada no PDF do ícone (`A · RECORTE QUADRADO`, `METAL`) |

Todas são servidas localmente via `@fontsource`, apenas nos subconjuntos latinos. Não usamos Google Fonts em tempo de execução, o que evita rastreamento de terceiros e combina com a mensagem de privacidade do produto.

### 4.2 Escala

| Estilo | Tamanho | Peso | Entrelinha | Tracking |
|---|---|---|---|---|
| Display (`.display`) | `clamp(2.5rem → 4.6rem)` | 560 | 0.98 | −0.038em |
| H2 (`.h2`) | `clamp(2rem → 3.4rem)` | 560 | 1.04 | −0.028em |
| H3 (`.h3`) | `clamp(1.15rem → 1.35rem)` | 620 | 1.3 | −0.012em |
| Lead (`.lead`) | `clamp(1.08rem → 1.25rem)` | 400 | 1.55 | — |
| Corpo | `1rem` | 400 | 1.6 | — |
| Rótulo (`.label`) | `0.72rem` mono, CAIXA ALTA | 500 | 1.4 | +0.14em |

### 4.3 Regras

- **Duas vozes nos títulos.** Exemplo: “A IA entrega o texto. *O documento ainda é com você.*” A segunda frase usa `.paper-voice` (Libertinus itálico, 1.06em para compensar o olho menor da serifa).
- **Caixa alta só em rótulos mono.** Nomes próprios com caixa mista (macOS, iOS, iPadOS) usam `.label--plain`, para nunca virar “MACOS”.
- **Numeração de seção** no formato `01 · O problema`, sempre em mono, com um traço de 18 px à esquerda.
- **Números** tabulares em controles e medidas; vírgula decimal (`10,5 pt`), como em pt-BR.
- `text-wrap: balance` em títulos e `pretty` em leads.

---

## 5. Espaço, grade e forma

- **Base de 4 px.** Tokens `--space-1` (4) a `--space-10` (144).
- **Largura máxima** de 1200 px de conteúdo, com calha `clamp(16px, 4vw, 40px)`.
- **Ritmo vertical das seções:** `--section-pad` = `clamp(88px → 168px)`.
- **Raios:** 4 / 8 / 12 / 20 / 28 / pílula. Botões usam pílula, cartões 20–28, a janela do app 26 e os controles 7–9.
- **Grade pontilhada** de diagramação (24 px) atrás do herói, esmaecendo nas bordas.

### Elevação

| Token | Uso |
|---|---|
| `--shadow-sheet` | folhas A4 (sombra curta e próxima, como papel sobre a mesa) |
| `--shadow-window` | janela do app (sombra longa e fria, tingida de chumbo) |
| `--shadow-control` | segmentos e controles selecionados |

---

## 6. Elementos gráficos de assinatura

| Elemento | Onde | Regra |
|---|---|---|
| **Marcas de corte** (`.crop` + `.crop-mark--*`) | em volta de folhas A4 | traço de 14 px com afastamento de 10 px, em `--ink-4`; só envolvem “impressos” |
| **Cotas** | acima da folha do herói (`210 mm`) | linha fina com terminais, rótulo mono sobre fundo de papel |
| **Plugue e tomada** | seção “Sua IA” | o aparelho à esquerda, a tomada brasileira (NBR 14136) à direita; o interruptor desliga só a coluna da IA |
| **Placa escovada** | ícone, placa da licença, painel de markdown | grão anisotrópico sutil (≤ 14 % de opacidade no ícone) |
| **Recorte em contra-grão** | ícone e canto da placa da licença | quadrado com cantos de ~24 %, mesma chapa com o grão girado; sem contorno nem sombra |
| **Marcas de revisor** | seção “Hoje” | círculo e sublinhado ondulado em `--proof`, notas mono inclinadas de ±2–3° |
| **Leitura de regra** | sob a folha do herói | `## título → Título 2 · Libertinus Serif 12 pt · negrito · à esquerda` |

---

## 7. Componentes

### 7.1 Botões

- **Primário (`.btn--primary`)** funciona como uma tecla de chumbo: gradiente `metal-700 → metal-900`, brilho interno de 1 px no topo e sombra tingida. Use **um** por bloco.
- **Fantasma (`.btn--ghost`):** contorno de 1 px em `--line-strong`, sem fundo.
- **Tamanhos:** 48 px (padrão) e 36 px (`.btn--small`, usado na navegação).

### 7.2 Controles em liquid glass (herói e demonstração)

Os controles do app usam um material de vidro definido uma única vez em [`src/react/ui/glass.module.css`](src/react/ui/glass.module.css) e reaproveitado com `composes`. **O vidro fica só nos controles. Texto e papel são sempre opacos.**

| Classe | O que é | Onde aparece |
|---|---|---|
| `.glass` | material translúcido com desfoque, saturação e borda especular | menus, faixa de seleção, campo de mensagem, controle de páginas do PDF, mini-inspetor do herói |
| `.well` | trilho rebaixado onde as peças correm | seletores, interruptores, sliders, busca |
| `.piece` | peça móvel em repouso, quase opaca | botão do slider, do interruptor e do seletor |

- **Slider:** trilho de 5 px, preenchimento grafite (`--metal-700`) e peça em cápsula de 26 × 17 px. Ao arrastar, a peça cresce e vira vidro claro, deixando ver o trilho.
- **Seletor:** cápsula de 30 px. A peça desliza com leve elasticidade e incha no trajeto, como uma lente.
- **Interruptor:** 42 × 20 px, com peça em cápsula; ligado em grafite.
- **Botões de ícone:** soltos, sem contêiner. A bolha de vidro só aparece quando o botão está ativo ou sob o ponteiro.
- **Valores** sempre com unidade (`38 mm`, `22 pt`).

### 7.3 Folha A4 (`src/react/a4/A4Page.tsx`)

- Usa `container-type: inline-size`; **1 mm = `100cqw / 210`** e **1 pt = 0,3528 mm**.
- As margens, os corpos e o timbre são definidos em unidades físicas, então a mesma folha pode ter 250 px ou 900 px de largura sem distorção.
- Pagina por blocos: o que não cabe inteiro na área útil segue para a página seguinte (`onFit` informa quantos couberam), e um título nunca fica sozinho no pé da página. No app, o Typst também quebra parágrafos entre páginas.
- Os parâmetros (`DocStyle`) cobrem margens, corpo, entrelinha, espaço entre parágrafos, justificação, tamanho, caixa e alinhamento de cada título, timbre e filete. O herói e a demonstração só usam os que o inspetor do app oferece: **margens, tamanho, alinhamento, papel timbrado e modelos**.
- Mapeamento de entrelinha: `line-height = 0,68 + leading` e espaço entre parágrafos `= spacing − leading` (aproximação das regras do Typst).

### 7.4 Painel de markdown

Chapa de chumbo (`#2A303A → #1B1F26`) com fibras a 115° quase invisíveis. Os marcadores (`#`, `-`) aparecem em `--steel-on-dark`, os asteriscos de negrito são esmaecidos e o texto em negrito fica claro. A linha ativa ganha uma barra de 2 px à esquerda.

### 7.5 Janela do app (demonstração)

Segue o redesign para macOS (“Guia de interface e implementação em SwiftUI”): uma superfície de escrita sem bordas, no espírito do iA Writer, com as ferramentas à mão mas fora do caminho.

- É desenhada em 1280 × 800 px e escalada com `transform`. Em telas estreitas (< 640 px) entra a **janela compacta** (760 px), que nunca fixa a lateral.
- **Editor:** texto em IBM Plex Mono 17/27 px até 86 caracteres, com `#` e `**` suavizados em `#959AA2`. Ocupa a janela inteira e passa por baixo da barra superior.
- **Barra lateral** de 270 px em três estados: *recolhida*, *sobreposta* (o ponteiro passa no botão; nenhuma linha do texto se move) e *fixa* (o texto cede espaço). O botão nunca muda de lugar. Entrada em 135 ms, saída em 125 ms e recuo do texto em 170 ms.
- **Digitação:** os comandos superiores e o ponteiro somem, e voltam quando a pessoa procura por eles.
- **Inspetor** de 300 px, com uma ferramenta por vez: *Formatação* (Página, Estilos, Modelos) ou *Conversa*. Começa abaixo da barra superior, num painel único e contínuo.
- **Três vistas** do mesmo arquivo (Documento, Markdown, PDF), com o PDF ao lado do texto quando se quer acompanhar.
- **Cores:** fundo `#FFFFFF`, lateral `#F5F6F7`, prova do PDF `#ECEEF1`, controles ativos em grafite. O azul aparece só na seleção de texto.
- A fonte da interface é a do sistema (SF Pro no Mac), com Hanken Grotesk como alternativa. Leitura e PDF usam Libertinus Serif.
- As miniaturas dos modelos são folhas A4 reais, renderizadas com 62 px de largura.

### 7.6 Placa da licença

O preço principal é apresentado como uma chapa de metal escovado clara, com o preço “gravado” (`text-shadow` claro embaixo e escuro em cima) e o recorte em contra-grão no canto. É o único lugar em que o metal claro ocupa uma área grande.

---

## 8. Ícone e logotipo

- **Ícone:** conceito “Recorte em contra-grão”, uma placa escovada de chumbo a prata com um pequeno recorte da mesma chapa girado no canto superior direito (23 % do lado, a 21 % da borda). O encaixe é perfeito e não leva contorno nem sombra: o recorte só aparece porque o grão e a luz correm em outra direção.
  - O componente é `src/react/AppIcon.tsx`, um SVG gerado com superelipse n = 5 e grão por `feTurbulence` anisotrópico. A propriedade `grain` controla a intensidade: use 0,10 em tamanhos pequenos e no máximo 0,14 em tamanhos grandes.
  - O favicon (`public/favicon.svg`) é estático, sem grão, com o recorte ampliado para 29 % por legibilidade.
- **Logotipo:** ícone + “**Mark**Docs”, com “Mark” em peso 720 e “Docs” em 380, tracking −0,03em. Segue a lógica do wordmark “**M**Docs” do arquivo de design: o negrito marca o *markdown*, o leve marca os *documentos*. O afastamento entre ícone e texto é 0,36 × a altura do ícone.
- **Abreviação:** “MDocs” pode ser usado em contextos de espaço reduzido, mantendo a mesma regra de pesos (**M**Docs).

---

## 9. Movimento

| Token | Valor | Uso |
|---|---|---|
| `--ease-out` | `cubic-bezier(.22, 1, .36, 1)` | entradas, revelações |
| `--ease-in-out` | `cubic-bezier(.65, 0, .35, 1)` | rolagem do PDF, percursos |
| `--dur-fast` | 160 ms | hover, pressão |
| `--dur-base` | 320 ms | estados |
| `--dur-slow` | 700 ms | trocas de superfície |

- **Revelação ao rolar:** somente opacidade e 14 px de deslocamento, uma vez por elemento.
- **Herói:** o realce percorre os blocos a cada 2,6 s, pausa ao passar o mouse e para quando sai da tela.
- **Demonstração:** só roda quando está visível; tem pausa e capítulos navegáveis.
- **`prefers-reduced-motion`:** nada se move sozinho. O herói fica estático e a demonstração mostra o estado final de cada capítulo ao clicar.

---

## 10. Voz e conteúdo

- Português do Brasil, com frases curtas e verbos no imperativo nos CTAs (“Baixar para Mac”, “Ver demonstração”).
- Mostre números concretos (mm, pt, dias, preço) em vez de adjetivos.
- Nunca diga explicitamente que o produto é “seguro”, “um investimento” ou “confiável”. Mostre isso com precisão, materiais e transparência.
- Use o vocabulário tipográfico certo: *versais* (caixa alta), *versaletes* (small caps), *entrelinha*, *corpo*, *timbre*, *fólio*.

---

## 11. Acessibilidade

- O contraste de texto corrido é ≥ 7:1 (`--ink-2` sobre `--paper-1`: 7,4:1). Os rótulos em `--ink-3` ficam em 5,6:1 e o acento `--steel` em 5,9:1. `--ink-4` (2,9:1) é reservado a elementos não essenciais, como marcas de corte e numeração redundante, e nunca deve carregar informação sozinho.
- Toda animação demonstrativa tem `aria-hidden` e uma descrição textual equivalente (`.visually-hidden`).
- Os controles do herói são elementos nativos (`input[type=range]`, `checkbox`, `radiogroup`) navegáveis por teclado.
- O foco visível é um contorno de 2 px em `--steel`, com afastamento de 3 px.
- Há um link “Pular para o conteúdo”.

---

## 12. Como evoluir a demonstração

A animação é **declarativa**. O roteiro inteiro fica em [`src/react/demo/timeline.ts`](src/react/demo/timeline.ts), como uma lista de capítulos com ações: `move`, `click`, `type`, `select`, `slide`, `step`, `set` e `wait`. Os alvos do ponteiro são os atributos `data-t` da janela.

| Arquivo em `src/react/demo/` | Responsabilidade |
|---|---|
| `timeline.ts` | o que acontece, em que ordem, e as legendas dos capítulos |
| `model.ts` | o estado da janela e as medidas editáveis |
| `document.ts` | o contrato de exemplo e os modelos de PDF |
| `AppDemo.tsx` | o motor: cursor, reprodução, capítulos |
| `AppWindow.tsx` | a composição da janela, da barra e dos menus |
| `AiWindow.tsx` | a janela de uma IA genérica, de onde o texto é copiado; não imita nenhum produto |
| `Sidebar`, `Library`, `DocumentViews`, `Conversation`, `FormatPanel`, `controls` | as peças da interface |

- **Para mudar o que acontece**, edite os capítulos. O motor não precisa mudar.
- **Para tornar um trecho do contrato editável**, marque-o com `m('nome', …)` em `document.ts`. A fonte, a leitura e o PDF saem do mesmo texto.
- **Para trocar a demo por um vídeo** gravado do app real, substitua `<AppDemo client:visible />` em `src/components/Demo.astro` por um `<video autoplay muted loop playsinline>`. Mantenha os capítulos como legendas, se fizer sentido.

## 13. Itens provisórios (revisar antes de publicar)

- **Preços e políticas** em `src/data/site.ts`: R$ 349 (individual), R$ 299 por licença a partir de 5, renovação de R$ 129 e teste de 14 dias.
- **Links:** `downloadUrl`, `appStoreUrl`, `supportEmail`, domínio `markdocs.app` e as páginas de Privacidade e Termos.
- **Ícone e nome:** o redesign do app usa um ícone prata e a grafia “Markdocs”; o site mantém o ícone em aço azulado e “MarkDocs”. Convém unificar antes do lançamento.
- **Timbre de exemplo** “Ferraz Lima — Advocacia imobiliária”: é fictício e usa domínios `.example`.
- **Afirmações sobre o produto** que convém confirmar: funcionamento offline da composição, licença valendo para Mac, iPad e iPhone, versões fixadas no `.mdoc` (descritas no documento de arquitetura como direção do produto), modelo padrão aplicado automaticamente a documentos novos e colagem do texto de qualquer IA sem limpeza prévia.
