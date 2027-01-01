import type { SidebarMode, View } from './model';
import { DOC_NAME } from './document';
import { IconButton } from './controls';
import {
  ChatsIcon,
  ComposeIcon,
  DocsIcon,
  DownIcon,
  FolderIcon,
  GearIcon,
  HomeIcon,
  PlusIcon,
  RightIcon,
  SearchIcon,
} from './icons';
import s from './Window.module.css';

const RECENT = [
  ['Proposta de honorários', 'Propostas', 'ontem'],
  ['Ata de reunião', 'Sem pasta', '10 dez.'],
  ['Laudo de vistoria', 'Vistorias', '9 dez.'],
  ['Contrato de prestação de serviços', 'Contratos', '8 dez.'],
] as const;

const FOLDERS = ['Contratos', 'Propostas', 'Vistorias', 'Arquivados'];

export default function Sidebar({ mode, view, hasDoc }: { mode: SidebarMode; view: View; hasDoc: boolean }) {
  const files = [...(hasDoc ? [[DOC_NAME, 'Contratos', 'agora'] as const] : []), ...RECENT];
  const inDoc = view !== 'home' && view !== 'chat';
  return (
    <aside className={s.sidebar} data-mode={mode}>
      <div className={s.railTop}>
        <IconButton>
          <ComposeIcon />
        </IconButton>
      </div>
      <div className={s.search}>
        <SearchIcon />
        <span>Buscar</span>
        <kbd>⌘F</kbd>
      </div>

      {view === 'home' ? (
        <div className={s.navRow}>
          <DocsIcon /> Documentos
        </div>
      ) : (
        <>
          <div className={s.railLabel} data-strong="">
            Documentos <RightIcon />
          </div>
          {files.map(([name, folder, when], i) => (
            <div key={name} className={s.recent} data-t={`recent:${i}`} data-on={(inDoc && i === 0) || undefined}>
              <span>{name}</span>
              <small>
                {folder} · {when}
              </small>
            </div>
          ))}
        </>
      )}

      <div className={s.railLabel}>
        Pastas <DownIcon />
        <PlusIcon className={s.railPlus} />
      </div>
      {FOLDERS.map((f) => (
        <div key={f} className={s.navRow}>
          <FolderIcon width="16" height="16" /> {f}
        </div>
      ))}

      <div className={s.railFoot}>
        <span data-on={view === 'home' || undefined}>
          <HomeIcon /> Início
        </span>
        <span data-on={view === 'chat' || undefined}>
          <ChatsIcon /> Conversas
        </span>
        <IconButton>
          <GearIcon />
        </IconButton>
      </div>
    </aside>
  );
}
