/** Controles do app em liquid glass. São só exibição: quem os move é o roteiro. */
import type { ReactNode } from 'react';
import { fmt, type DocStyle } from '../a4/docStyle';
import { MEASURES, type MeasureId } from './model';
import { ChevronsIcon, DownIcon } from './icons';
import s from './Window.module.css';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

export function Segmented<T extends string>({
  items,
  value,
  target,
  className,
}: {
  items: { id: T; label: ReactNode }[];
  value: T;
  target: string;
  className?: string;
}) {
  const i = items.findIndex((x) => x.id === value);
  return (
    <div className={cx(s.segmented, className)} style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
      <span
        className={s.segThumb}
        style={{ width: `calc((100% - 6px) / ${items.length})`, transform: `translateX(${i * 100}%)` }}
      >
        {/* a chave nova reinicia o efeito de lente a cada troca */}
        <i key={value} className={s.segPiece} />
      </span>
      {items.map((x) => (
        <span key={x.id} className={s.segItem} data-t={`${target}:${x.id}`} data-on={x.id === value || undefined}>
          {x.label}
        </span>
      ))}
    </div>
  );
}

export function Switch({ on, target }: { on: boolean; target?: string }) {
  return (
    <span className={s.switch} data-t={target} data-on={on || undefined}>
      <i className={s.switchPiece} />
    </span>
  );
}

export function Slider({ id, style }: { id: MeasureId; style: DocStyle }) {
  const m = MEASURES[id];
  const p = ((m.get(style) - m.min) / (m.max - m.min)) * 100;
  return (
    <div className={s.slider} data-t={`slider:${id}`}>
      <span className={s.sliderFill} style={{ width: `${p}%` }} />
      <span className={s.sliderKnob} style={{ left: `${p}%` }} />
    </div>
  );
}

export function Stepper({ id, style }: { id: MeasureId; style: DocStyle }) {
  const m = MEASURES[id];
  return (
    <span className={s.stepper}>
      <b>{fmt(Math.round(m.get(style)))}</b> {m.unit}
      <span className={s.stepBtns}>
        <span data-t={`step:${id}:up`}>
          <DownIcon style={{ transform: 'rotate(180deg)' }} />
        </span>
        <span data-t={`step:${id}:down`}>
          <DownIcon />
        </span>
      </span>
    </span>
  );
}

export function Select({ label }: { label: string }) {
  return (
    <span className={s.select}>
      {label}
      <ChevronsIcon />
    </span>
  );
}

export function IconButton({
  target,
  on,
  children,
  className,
}: {
  target?: string;
  on?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cx(s.iconBtn, className)} data-t={target} data-on={on || undefined}>
      {children}
    </span>
  );
}

/** Miniatura genérica de um documento. */
export const Paper = () => (
  <span className={s.paper}>
    <i />
    <i />
    <i />
    <i />
    <i />
  </span>
);
