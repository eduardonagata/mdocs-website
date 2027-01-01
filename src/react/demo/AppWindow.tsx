/**
 * A janela do MarkDocs, segundo o redesign para macOS: uma superfície de
 * escrita que ocupa tudo, a lateral que desliza por cima ou se fixa, e um
 * inspetor com uma ferramenta por vez. Medidas vindas do guia de interface.
 */
import { useMemo } from 'react';
import { parseBlocks } from '../../lib/markdown';
import type { DemoState } from './model';
import { DOC_NAME, contractMarkdown } from './document';
import { IconButton, Segmented } from './controls';
import Sidebar from './Sidebar';
import FormatPanel from './FormatPanel';
import { ChatPanel } from './Conversation';
import Library from './Library';
import { MarkdownEditor, PdfView, Reader } from './DocumentViews';
import {
  ChatIcon,
  CheckIcon,
  ComposeIcon,
  CopyIcon,
  DotsIcon,
  DownIcon,
  DownloadIcon,
  FocusIcon,
  GearIcon,
  HistoryIcon,
  InfoIcon,
  PencilIcon,
  PinIcon,
  PrintIcon,
  ShareIcon,
  SidebarIcon,
  SlidersIcon,
  SplitIcon,
} from './icons';
import s from './Window.module.css';

const MODES = [
  { id: 'document', label: 'Documento' },
  { id: 'markdown', label: 'Markdown' },
  { id: 'pdf', label: 'PDF' },
] as const;

export default function AppWindow({ state, compact }: { state: DemoState; compact: boolean }) {
  const marked = useMemo(() => parseBlocks(contractMarkdown(state.text, true)), [state.text]);
  const blocks = useMemo(() => parseBlocks(contractMarkdown(state.text)), [state.text]);

  const { view, split, panel } = state;
  const inDoc = view !== 'library';
  const title = state.pasted ? DOC_NAME : 'Sem título';
  const showPdf = view === 'pdf' || split;
  // A janela compacta nunca fixa a lateral: o espaço é do documento.
  const sidebar = compact && state.sidebar === 'pinned' ? 'closed' : state.sidebar;

  return (
    <div
      className={s.window}
      data-sidebar={sidebar}
      data-view={view}
      data-split={split || undefined}
      data-panel={panel ?? undefined}
      data-quiet={state.quiet || undefined}
      data-compact={compact || undefined}
    >
      <div className={s.workspace}>
        <div className={s.content}>
          {view === 'library' && <Library />}
          {inDoc && view !== 'pdf' && (
            <div className={s.textPane} key={view}>
              {view === 'markdown' ? (
                <MarkdownEditor blocks={state.pasted ? marked : []} st={state} />
              ) : (
                <Reader blocks={marked} st={state} />
              )}
            </div>
          )}
          {showPdf && (
            <div className={s.pdfPane}>
              <PdfView blocks={blocks} style={state.style} scrolled={state.pdfScroll} />
            </div>
          )}
        </div>

        <header className={s.bar}>
          <div className={s.title}>
            <span>{inDoc ? title : 'Documentos'}</span>
            {inDoc && <DownIcon />}
          </div>
          {view !== 'library' && (
            <Segmented
              target="mode"
              value={view}
              items={[...MODES]}
              className={s.segMode}
            />
          )}
          <div className={s.tools}>
            {!inDoc && compact && (
              <IconButton target="new">
                <ComposeIcon />
              </IconButton>
            )}
            {inDoc && (
              <IconButton on={panel === 'chat'}>
                <ChatIcon />
              </IconButton>
            )}
            {showPdf && (
              <IconButton target="format" on={panel === 'format'}>
                <SlidersIcon />
              </IconButton>
            )}
            <IconButton target="more" on={state.menu !== null}>
              <DotsIcon />
            </IconButton>
          </div>
        </header>

        <aside className={s.panel} data-open={panel !== null || undefined}>
          {panel === 'chat' && <ChatPanel state={state} />}
          {panel === 'format' && <FormatPanel state={state} blocks={blocks} />}
        </aside>

        {state.toast && (
          <div className={s.toast}>
            <CheckIcon /> {state.toast}
          </div>
        )}
      </div>

      <Sidebar
        mode={sidebar}
        view={view}
        title={state.hasDoc ? title : null}
        newTarget={compact ? undefined : 'new'}
      />

      <div className={s.corner}>
        <span className={s.lights}>
          <i />
          <i />
          <i />
        </span>
        <IconButton target="sidebar" on={sidebar === 'peek'}>
          <SidebarIcon />
        </IconButton>
      </div>

      {state.menu === 'more' && (
        <div className={s.menu} key="more">
          <div data-t="item:share">
            <ShareIcon width="15" height="15" /> Compartilhar…
          </div>
          <div>
            <HistoryIcon width="15" height="15" /> Versões fixadas <kbd>⇧⌘H</kbd>
          </div>
          <div>
            <PinIcon /> Fixar versão…
          </div>
          <hr />
          <div data-t="item:split">
            <SplitIcon /> Texto e PDF lado a lado <kbd>⇧⌘P</kbd>
          </div>
          <div>
            <FocusIcon /> Modo foco <kbd>⇧⌘F</kbd>
          </div>
          <div>
            <PencilIcon /> Formatar texto…
          </div>
          <div>
            <InfoIcon /> Estatísticas do documento
          </div>
          <hr />
          <div>
            <GearIcon width="15" height="15" /> Ajustes… <kbd>⌘,</kbd>
          </div>
        </div>
      )}
      {state.menu === 'share' && (
        <div className={s.menu} key="share">
          <h5>Compartilhar</h5>
          <div data-t="item:print">
            <PrintIcon /> Imprimir ou salvar PDF… <kbd>⌘P</kbd>
          </div>
          <div>
            <DownloadIcon /> Salvar Markdown…
          </div>
          <div>
            <CopyIcon /> Copiar texto Markdown
          </div>
        </div>
      )}
    </div>
  );
}
