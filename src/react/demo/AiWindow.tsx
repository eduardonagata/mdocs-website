/**
 * Uma IA qualquer, numa janela à parte. Serve para deixar claro de onde vem o
 * texto: de fora. Não imita nenhum produto existente, de propósito.
 */
import { contractMarkdown, INITIAL_TEXT } from './document';
import type { DemoState } from './model';
import { CheckIcon, CopyIcon } from './icons';
import { cx } from './controls';
import s from './Window.module.css';

const EXCERPT = contractMarkdown(INITIAL_TEXT).split('\n').slice(0, 13);

export default function AiWindow({ status }: { status: DemoState['ai'] }) {
  return (
    <div className={s.aiWindow} data-gone={!status || undefined}>
      <div className={s.aiHead}>
        <span className={cx(s.lights, s.aiLights)}>
          <i />
          <i />
          <i />
        </span>
        Sua IA preferida
      </div>
      <div className={s.aiBody}>
        <div className={s.bubble}>Redija um contrato de locação residencial por 12 meses.</div>
        <div className={s.aiAnswer}>
          {EXCERPT.map((l, i) => (
            <p key={i}>{l || '\u00a0'}</p>
          ))}
        </div>
      </div>
      <div className={s.aiFoot}>
        <span className={cx(s.btn, s.btnPrimary)} data-t="ai-copy">
          {status === 'open' ? <CopyIcon /> : <CheckIcon />}
          {status === 'open' ? 'Copiar' : 'Copiado'}
        </span>
      </div>
    </div>
  );
}
