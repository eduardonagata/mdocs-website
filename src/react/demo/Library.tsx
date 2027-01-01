import { Paper } from './controls';
import s from './Window.module.css';

/** Documentos que aparecem na lista e nos recentes da lateral. */
export const FILES = [
  ['Proposta comercial', 'Propostas', 'ontem'],
  ['Ofício nº 12', 'Ofícios', '10 dez.'],
  ['Declaração de residência', 'Declarações', '9 dez.'],
  ['Relatório de vistoria', 'Relatórios', '8 dez.'],
  ['Contrato de prestação de serviços', 'Contratos', '6 dez.'],
  ['Notificação extrajudicial', 'Ofícios', '4 dez.'],
  ['Termo de entrega das chaves', 'Contratos', '2 dez.'],
] as const;

export const FOLDERS = ['Contratos', 'Propostas', 'Ofícios', 'Declarações', 'Relatórios'];

export default function Library() {
  return (
    <div className={s.library}>
      {FILES.map(([name, folder, when]) => (
        <div key={name} className={s.listRow}>
          <Paper />
          <span>
            <strong>{name}</strong>
            <small>{folder}</small>
          </span>
          <small>{when}</small>
        </div>
      ))}
    </div>
  );
}
