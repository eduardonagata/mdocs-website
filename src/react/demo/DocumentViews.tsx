import { memo, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import A4Page from '../a4/A4Page';
import AppIcon from '../AppIcon';
import type { Block } from '../../lib/markdown';
import type { DemoState } from './model';
import { DOC_NAME, MARK_RE, SIGNATURES, readMark } from './document';
import { IconButton } from './controls';
import { LeftIcon, PlusIcon, RightIcon } from './icons';
import s from './Window.module.css';

type MarkState = Pick<DemoState, 'selection' | 'selectionBar' | 'caret' | 'proposal' | 'view' | 'panel'>;

/** Renderiza texto e transforma os trechos endereçáveis em alvos do roteiro. */
function Marked({ text, st }: { text: string; st: MarkState }): ReactNode {
  const justApplied = st.proposal === 'applied' && st.view === 'document' && st.panel === 'chat';
  return text.split(MARK_RE).map((part, i) => {
    const m = readMark(part);
    if (!m) return part;
    return (
      <span
        key={i}
        className={s.mark}
        data-t={`text:${m.id}`}
        data-cursor="text"
        data-selected={st.selection === m.id || undefined}
        data-changed={(m.id === 'frase' && justApplied) || undefined}
      >
        {m.text}
        {st.caret === m.id && <i className={s.caret} />}
        {st.selectionBar && st.selection === m.id && (
          <span className={s.selectionBar}>
            <span>Copiar</span>
            <span data-t="ask-ai">
              <AppIcon size={16} grain={0.1} /> Pedir à IA
            </span>
          </span>
        )}
      </span>
    );
  });
}

/* ── Markdown: a fonte, com a sintaxe suavizada ─────────────────────── */

export function MarkdownEditor({ blocks, st }: { blocks: Block[]; st: MarkState }) {
  return (
    <div className={s.source}>
      {!blocks.length && (
        <p className={s.blank}>
          <i className={s.caret} /> Escreva ou cole um texto
        </p>
      )}
      {blocks.map((b, i) => {
        const line = b.source.join('\n');
        const head = /^(#{1,3}\s)([\s\S]*)$/.exec(line);
        if (head)
          return (
            <p key={i}>
              <i>{head[1]}</i>
              <b>{head[2]}</b>
            </p>
          );
        return (
          <p key={i}>
            {line.split(/(\*\*[^*]+\*\*)/).map((chunk, k) =>
              chunk.startsWith('**') ? (
                <span key={k}>
                  <i>**</i>
                  <b>{chunk.slice(2, -2)}</b>
                  <i>**</i>
                </span>
              ) : (
                <Marked key={k} text={chunk} st={st} />
              ),
            )}
          </p>
        );
      })}
    </div>
  );
}

/* ── Documento: leitura contínua ────────────────────────────────────── */

export function Reader({ blocks, st }: { blocks: Block[]; st: MarkState }) {
  return (
    <div className={s.reader}>
      {blocks.map((b, i) => {
        const body = b.inlines.map((x, k) =>
          x.bold ? <strong key={k}>{x.text}</strong> : <Marked key={k} text={x.text} st={st} />,
        );
        return b.kind === 'h1' ? <h1 key={i}>{body}</h1> : b.kind === 'p' ? <p key={i}>{body}</p> : <h2 key={i}>{body}</h2>;
      })}
    </div>
  );
}

/* ── PDF: a prova paginada ──────────────────────────────────────────── */

export const PdfView = memo(function PdfView({
  blocks,
  style,
  scrolled,
}: {
  blocks: Block[];
  style: DemoState['style'];
  scrolled: boolean;
}) {
  // Quantos blocos couberam na primeira página; o resto segue na segunda.
  const [fit, setFit] = useState(blocks.length);
  const second = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  useLayoutEffect(() => {
    setOffset(scrolled && second.current ? second.current.offsetTop - 150 : 0);
  }, [scrolled]);

  return (
    <div className={s.pdf}>
      <div className={s.pages} style={{ transform: `translateY(${-offset}px)` }}>
        <div className={s.sheet} data-t="page">
          <A4Page style={style} blocks={blocks} pageNumber={1} pageCount={2} onFit={setFit} />
        </div>
        <div className={s.sheet} ref={second}>
          <A4Page
            style={style}
            blocks={blocks.slice(fit)}
            pageNumber={2}
            pageCount={2}
            runningHeader={DOC_NAME}
            signatures={SIGNATURES}
          />
        </div>
      </div>
      <div className={s.pdfHud} data-on={scrolled || undefined}>
        <IconButton>
          <LeftIcon />
        </IconButton>
        <span>{scrolled ? 2 : 1} / 2</span>
        <IconButton>
          <RightIcon />
        </IconButton>
        <i />
        <IconButton>
          <span className={s.minus} />
        </IconButton>
        <span>Ajustar</span>
        <IconButton>
          <PlusIcon />
        </IconButton>
      </div>
    </div>
  );
});
