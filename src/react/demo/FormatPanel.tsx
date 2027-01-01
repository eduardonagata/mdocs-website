import { memo } from 'react';
import A4Page from '../a4/A4Page';
import { ALIGN_LABEL, fmt, type Align, type DocStyle } from '../a4/docStyle';
import type { Block } from '../../lib/markdown';
import type { DemoState } from './model';
import { TEMPLATES, templateStyle } from './document';
import { Segmented, Select, Slider, Stepper, Switch } from './controls';
import { AlignIcon, CheckIcon, CloseIcon, LeftIcon, PlusIcon, RightIcon } from './icons';
import s from './Window.module.css';

/** Miniatura real: a mesma folha A4, com poucos pixels de largura. */
const Mini = memo(function Mini({ style, blocks, width }: { style: DocStyle; blocks: Block[]; width: number }) {
  return (
    <span className={s.mini} style={{ width }}>
      <A4Page style={style} blocks={blocks} pageCount={2} ariaHidden />
    </span>
  );
});

const OFFICE = templateStyle('office');

function PageTab({ state, blocks }: { state: DemoState; blocks: Block[] }) {
  const st = state.style;
  return (
    <>
      <section>
        <h4>
          Papel timbrado <Switch on={st.letterhead} target="letterhead" />
        </h4>
        <div className={s.stationery} data-off={!st.letterhead || undefined}>
          <Mini style={OFFICE} blocks={blocks} width={48} />
          <span>
            <strong>Ferraz Lima</strong>
            <small>Timbre FL.png</small>
            <small>Substituir…</small>
          </span>
        </div>
        <div className={s.field}>
          Exibir em <Select label="Todas as páginas" />
        </div>
      </section>
      <section>
        <h4>Papel</h4>
        <div className={s.field}>
          Tamanho <Select label="A4" />
        </div>
        <small className={s.dims}>210 × 297 mm</small>
      </section>
      <section>
        <h4>
          Margens <small>Redefinir</small>
        </h4>
        <div className={s.margins}>
          <div className={s.diagram}>
            <i
              style={{
                top: `${(st.marginTop / 297) * 100}%`,
                bottom: `${(st.marginBottom / 297) * 100}%`,
                left: `${(st.marginLeft / 210) * 100}%`,
                right: `${(st.marginRight / 210) * 100}%`,
              }}
            />
          </div>
          <div>
            <div className={s.field}>
              Superior <Stepper id="marginTop" style={st} />
            </div>
            <div className={s.field}>
              Inferior <Stepper id="marginBottom" style={st} />
            </div>
            <div className={s.field}>
              Esquerda <Stepper id="marginLeft" style={st} />
            </div>
            <div className={s.field}>
              Direita <Stepper id="marginRight" style={st} />
            </div>
          </div>
        </div>
        <div className={s.rangeLabel}>
          Margem superior <small>{fmt(Math.round(st.marginTop))} mm</small>
        </div>
        <Slider id="marginTop" style={st} />
      </section>
    </>
  );
}

const ALIGNS: Align[] = ['left', 'center', 'right', 'justify'];

function StylesTab({ state }: { state: DemoState }) {
  const st = state.style;
  if (state.styleDetail)
    return (
      <section>
        <div className={s.back}>
          <LeftIcon /> Todos os estilos
        </div>
        <h2 className={s.styleName}>Título 1</h2>
        <div className={s.field}>
          Fonte <Select label="Serifada" />
        </div>
        <div className={s.field}>
          Tamanho <Stepper id="h1Size" style={st} />
        </div>
        <div className={s.field}>
          Negrito <Switch on />
        </div>
        <div className={s.field}>
          Itálico <Switch on={false} />
        </div>
        <h4 className={s.alignHead}>
          Alinhamento <small>{ALIGN_LABEL[st.h1.align]}</small>
        </h4>
        <Segmented
          target="align"
          value={st.h1.align}
          items={ALIGNS.map((a) => ({ id: a, label: <AlignIcon kind={a} /> }))}
          className={s.segTall}
        />
        <small className={s.tip}>Vale para todos os blocos deste estilo no PDF.</small>
      </section>
    );
  const rows: [string, string, string | undefined, string][] = [
    ['Título 1', `${fmt(st.h1.size)} pt`, 'style:h1', s.sampleH1!],
    ['Título 2', `${fmt(st.h2.size)} pt`, undefined, s.sampleH2!],
    ['Parágrafo', `${fmt(st.bodySize)} pt`, undefined, ''],
    ['Citação', '10 pt', undefined, s.sampleIt!],
    ['Lista', '11 pt', undefined, ''],
  ];
  return (
    <>
      <section>
        <h4>Estilos de bloco</h4>
        {rows.map(([name, size, target, cls]) => (
          <div key={name} className={s.styleRow} data-t={target}>
            <span className={cls}>{name}</span>
            <small>{size}</small>
            <RightIcon />
          </div>
        ))}
      </section>
      <section>
        <h4>Estilos de trecho</h4>
        <div className={s.styleRow}>
          <span className={s.sampleB}>Negrito</span>
          <RightIcon />
        </div>
        <div className={s.styleRow}>
          <span className={s.sampleIt}>Itálico</span>
          <RightIcon />
        </div>
      </section>
    </>
  );
}

function ModelsTab({ state, blocks }: { state: DemoState; blocks: Block[] }) {
  return (
    <section>
      <h4>Modelos de PDF</h4>
      {TEMPLATES.map((t) => (
        <div key={t.id} className={s.template} data-t={`model:${t.id}`} data-on={state.template === t.id || undefined}>
          <Mini style={t.style} blocks={blocks} width={62} />
          <span>
            <strong>{t.name}</strong>
            <small>{t.note}</small>
          </span>
          {state.template === t.id && <CheckIcon width="15" height="15" />}
        </div>
      ))}
      <div className={s.saveModel}>
        <PlusIcon /> Salvar formatação atual como modelo
      </div>
    </section>
  );
}

export default function FormatPanel({ state, blocks }: { state: DemoState; blocks: Block[] }) {
  return (
    <>
      <div className={s.panelHead}>
        <h3>Formatação</h3>
        <span className={s.close} data-t="panel-close">
          <CloseIcon />
        </span>
      </div>
      <Segmented
        target="tab"
        value={state.tab}
        items={[
          { id: 'page', label: 'Página' },
          { id: 'styles', label: 'Estilos' },
          { id: 'models', label: 'Modelos' },
        ]}
        className={s.segPanel}
      />
      <div className={s.panelBody} key={`${state.tab}${state.styleDetail}`}>
        {state.tab === 'page' && <PageTab state={state} blocks={blocks} />}
        {state.tab === 'styles' && <StylesTab state={state} />}
        {state.tab === 'models' && <ModelsTab state={state} blocks={blocks} />}
      </div>
    </>
  );
}
