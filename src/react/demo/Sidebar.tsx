import type { SidebarMode, View } from './model';
import { IconButton } from './controls';
import { FILES, FOLDERS } from './Library';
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

export default function Sidebar({
  mode,
  view,
  title,
  newTarget,
}: {
  mode: SidebarMode;
  view: View;
  /** Nome do documento aberto, se houver. */
  title: string | null;
  newTarget?: string;
}) {
  const files = [...(title ? [[title, 'Sem pasta', 'agora'] as const] : []), ...FILES.slice(0, 4)];
  return (
    <aside className={s.sidebar} data-mode={mode}>
      <div className={s.railTop}>
        <IconButton target={newTarget}>
          <ComposeIcon />
        </IconButton>
      </div>
      <div className={s.search}>
        <SearchIcon />
        <span>Buscar</span>
        <kbd>⌘F</kbd>
      </div>

      {view === 'library' ? (
        <div className={s.navRow} data-on="">
          <DocsIcon /> Documentos
        </div>
      ) : (
        <>
          <div className={s.railLabel} data-strong="">
            Documentos <RightIcon />
          </div>
          {files.map(([name, folder, when], i) => (
            <div key={name} className={s.recent} data-t={`recent:${i}`} data-on={i === 0 || undefined}>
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
        <span>
          <HomeIcon /> Início
        </span>
        <span>
          <ChatsIcon /> Conversas
        </span>
        <IconButton>
          <GearIcon />
        </IconButton>
      </div>
    </aside>
  );
}
