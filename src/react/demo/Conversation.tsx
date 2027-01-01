import AppIcon from '../AppIcon';
import type { DemoState } from './model';
import { DOC_NAME } from './document';
import { IconButton, cx } from './controls';
import {
  ArrowUpIcon,
  ChatIcon,
  CheckIcon,
  CloseIcon,
  ComposeIcon,
  DownIcon,
  HistoryIcon,
  PlusIcon,
  QuoteIcon,
  RightIcon,
} from './icons';
import s from './Window.module.css';

/** O mesmo compositor em Início, nas conversas e no painel do documento. */
function Composer({
  text,
  placeholder,
  target,
  sendTarget,
  className,
}: {
  text: string;
  placeholder: string;
  target: string;
  sendTarget: string;
  className?: string;
}) {
  return (
    <div className={cx(s.composer, className)} data-active={text ? '' : undefined}>
      <div className={s.composerText} data-t={target} data-cursor="text">
        {text ? (
          <>
            {text}
            <i className={s.caret} />
          </>
        ) : (
          <span>{placeholder}</span>
        )}
      </div>
      <div className={s.composerRow}>
        <span className={s.round}>
          <PlusIcon />
        </span>
        <span className={s.model}>
          Claude <DownIcon />
        </span>
        <span className={s.send} data-t={sendTarget} data-on={text ? '' : undefined}>
          <ArrowUpIcon />
        </span>
      </div>
    </div>
  );
}

const Thinking = () => (
  <div className={s.thinking}>
    <i />
    <i />
    <i />
  </div>
);

const Author = () => (
  <div className={s.author}>
    <AppIcon size={18} grain={0.1} /> MarkDocs
  </div>
);

const Paper = () => (
  <span className={s.paper}>
    <i />
    <i />
    <i />
    <i />
    <i />
  </span>
);

/* ── Início ─────────────────────────────────────────────────────────── */

const RECENT = [
  ['Proposta de honorários', 'Propostas', 'ontem'],
  ['Ata de reunião', 'Sem pasta', '10 dez.'],
  ['Laudo de vistoria', 'Vistorias', '9 dez.'],
];

export function HomeView({ state }: { state: DemoState }) {
  return (
    <div className={s.home}>
      <div className={s.column}>
        <AppIcon size={46} grain={0.13} />
        <h1>Bom dia</h1>
        <h3>
          Documentos recentes{' '}
          <small>
            Ver todos <RightIcon />
          </small>
        </h3>
        {RECENT.map(([name, folder, when]) => (
          <div key={name} className={s.listRow}>
            <Paper />
            <span>
              <strong>{name}</strong>
              <small>{folder}</small>
            </span>
            <small>{when}</small>
          </div>
        ))}
        <h3>
          Conversas{' '}
          <small>
            Histórico <RightIcon />
          </small>
        </h3>
        <div className={cx(s.listRow, s.listRowSlim)}>
          <ChatIcon />
          <span>Revisar os honorários</span>
          <small>ontem</small>
        </div>
      </div>
      <Composer text={state.composer} placeholder="Pergunte ou crie um documento" target="composer" sendTarget="send" />
    </div>
  );
}

/* ── Conversa ativa ─────────────────────────────────────────────────── */

export function ChatView({ state }: { state: DemoState }) {
  return (
    <div className={s.home}>
      <div className={cx(s.column, s.chat)}>
        <div className={s.bubble}>{state.userText}</div>
        {state.thinking && <Thinking />}
        {state.agentText && (
          <div className={s.answer}>
            <Author />
            <p>{state.agentText}</p>
            {state.agentDone && (
              <div className={s.docCard} data-t="doc-card">
                <Paper />
                <span>
                  <strong>{DOC_NAME}</strong>
                  <small>Contratos</small>
                </span>
                <small>agora</small>
              </div>
            )}
          </div>
        )}
      </div>
      <Composer text={state.composer} placeholder="Continue a conversa" target="composer" sendTarget="send" />
    </div>
  );
}

/* ── Conversa sobre o documento, no inspetor ────────────────────────── */

export function ChatPanel({ state }: { state: DemoState }) {
  const applied = state.proposal === 'applied';
  return (
    <>
      <div className={s.panelHead}>
        <h3>Conversa</h3>
        <IconButton>
          <HistoryIcon />
        </IconButton>
        <IconButton>
          <ComposeIcon />
        </IconButton>
        <span className={s.close} data-t="panel-close">
          <CloseIcon />
        </span>
      </div>
      <div className={s.scope}>
        <div>
          <QuoteIcon /> Somente a seleção
        </div>
        <p>A locação terá duração de {applied ? '24' : '12'} meses, a partir de 1º de março de 2027.</p>
      </div>
      <div className={s.messages}>
        {state.askSent && <div className={s.bubble}>{state.askSent}</div>}
        {state.askThinking && <Thinking />}
        {state.proposal && (
          <div className={s.answer}>
            <Author />
            <p>Preparei uma alteração para você revisar.</p>
            <div className={s.proposal}>
              <strong>{applied ? 'Alteração aplicada' : 'Revisar alteração'}</strong>
              <p>
                A locação terá duração de <del>12</del> <ins>24</ins> meses, a partir de 1º de março de 2027.
              </p>
              {applied ? (
                <div className={s.applied}>
                  <CheckIcon /> No documento <u>Desfazer</u>
                </div>
              ) : (
                <div className={s.actions}>
                  <span className={s.btn}>Descartar</span>
                  <span className={cx(s.btn, s.btnPrimary)} data-t="apply">
                    Aplicar
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <Composer
        text={state.ask}
        placeholder="O que deseja fazer com o trecho?"
        target="ask"
        sendTarget="ask-send"
        className={s.composerPanel}
      />
    </>
  );
}
