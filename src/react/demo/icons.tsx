/** Ícones de linha no estilo SF Symbols, desenhados para 16–18 px. */
import type { SVGProps } from 'react';

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const SidebarIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="18" height="18" {...base} {...p}>
    <rect x="2.75" y="4" width="14.5" height="12" rx="2.5" />
    <path d="M7.5 4v12M4.6 7h1.2M4.6 9.2h1.2" />
  </svg>
);

export const FolderIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="18" height="18" {...base} {...p}>
    <path d="M2.75 6.25a1.5 1.5 0 0 1 1.5-1.5h3.3l1.6 1.6h6.6a1.5 1.5 0 0 1 1.5 1.5v6.9a1.5 1.5 0 0 1-1.5 1.5H4.25a1.5 1.5 0 0 1-1.5-1.5V6.25Z" />
  </svg>
);

export const DocIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="16" height="16" {...base} {...p}>
    <path d="M5.5 2.75h6l3.75 3.75v10a.75.75 0 0 1-.75.75H5.5a.75.75 0 0 1-.75-.75V3.5a.75.75 0 0 1 .75-.75Z" />
    <path d="M11.5 2.75V6.5h3.75M7.5 10h5M7.5 12.5h5M7.5 15h3" />
  </svg>
);

export const SlidersIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="18" height="18" {...base} {...p}>
    <path d="M3 5.5h8M14.5 5.5H17M3 10h2.5M9 10h8M3 14.5h7M13.5 14.5H17" />
    <circle cx="12.75" cy="5.5" r="1.75" />
    <circle cx="7.25" cy="10" r="1.75" />
    <circle cx="11.75" cy="14.5" r="1.75" />
  </svg>
);

export const ShareIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="18" height="18" {...base} {...p}>
    <path d="M10 2.75v9.5M6.75 6 10 2.75 13.25 6" />
    <path d="M7 8.5H5.75a1 1 0 0 0-1 1v6.75a1 1 0 0 0 1 1h8.5a1 1 0 0 0 1-1V9.5a1 1 0 0 0-1-1H13" />
  </svg>
);

export const PlusIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="16" height="16" {...base} {...p}>
    <path d="M10 4.5v11M4.5 10h11" />
  </svg>
);

export const ArrowUpIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="14" height="14" {...base} strokeWidth={2} {...p}>
    <path d="M10 15.5v-11M5.5 9 10 4.5 14.5 9" />
  </svg>
);

export const ChevronsIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 12 12" width="10" height="10" {...base} strokeWidth={1.4} {...p}>
    <path d="M3.5 4.5 6 2l2.5 2.5M3.5 7.5 6 10l2.5-2.5" />
  </svg>
);

export const CheckIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 12 12" width="11" height="11" {...base} strokeWidth={1.6} {...p}>
    <path d="m2.5 6.3 2.2 2.2 4.8-5" />
  </svg>
);

export const PlayIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 16 16" width="14" height="14" {...p}>
    <path d="M5 3.4v9.2a.6.6 0 0 0 .9.5l7.3-4.6a.6.6 0 0 0 0-1L5.9 2.9a.6.6 0 0 0-.9.5Z" fill="currentColor" />
  </svg>
);

export const PauseIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 16 16" width="14" height="14" {...p}>
    <rect x="4" y="3" width="2.6" height="10" rx="0.8" fill="currentColor" />
    <rect x="9.4" y="3" width="2.6" height="10" rx="0.8" fill="currentColor" />
  </svg>
);

export const Pointer = () => (
  <svg viewBox="0 0 22 28" width="22" height="28" aria-hidden="true">
    <path
      d="M3 2.6v19.6c0 .5.6.8 1 .4l4.6-4.4 3.3 7.5c.2.4.6.6 1 .4l2.5-1.1c.4-.2.6-.6.4-1l-3.3-7.4h6.3c.5 0 .8-.6.4-1L4 2.2c-.4-.4-1-.1-1 .4Z"
      fill="#111"
      stroke="#fff"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const ChatIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="18" height="18" {...base} {...p}>
    <path d="M10 3.5c4 0 7 2.6 7 5.9s-3 5.9-7 5.9c-.8 0-1.6-.1-2.3-.3L4.2 16.6l.7-3C3.7 12.5 3 11 3 9.4c0-3.3 3-5.9 7-5.9Z" />
  </svg>
);

export const ChatsIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="15" height="15" {...base} {...p}>
    <path d="M8 3.2c3 0 5.3 1.9 5.3 4.4S11 12 8 12c-.6 0-1.2-.1-1.7-.2L3.6 13l.5-2.3c-.9-.8-1.4-1.9-1.4-3.1C2.7 5.1 5 3.2 8 3.2Z" /><path d="M15.3 8.7c1.3.7 2.1 1.9 2.1 3.3 0 1.1-.5 2-1.3 2.8l.4 2-2.3-1c-.5.1-1 .2-1.5.2-1.5 0-2.8-.5-3.7-1.4" />
  </svg>
);

export const SearchIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="14" height="14" {...base} {...p}>
    <circle cx="8.8" cy="8.8" r="5.3" /><path d="m12.8 12.8 4 4" />
  </svg>
);

export const ComposeIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="17" height="17" {...base} {...p}>
    <path d="M16.5 10.5v4.8a1.7 1.7 0 0 1-1.7 1.7H5a1.7 1.7 0 0 1-1.7-1.7V5.5A1.7 1.7 0 0 1 5 3.8h5" /><path d="m8.3 11.9.6-2.8 6.7-6.7a1.3 1.3 0 0 1 1.9 0l.1.1a1.3 1.3 0 0 1 0 1.9L10.9 11.1l-2.6.8Z" />
  </svg>
);

export const HomeIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="15" height="15" {...base} {...p}>
    <path d="m2.8 9.5 7.2-6.3 7.2 6.3M4.8 8.2V16a.8.8 0 0 0 .8.8h2.9v-4.6h3v4.6h2.9a.8.8 0 0 0 .8-.8V8.2" />
  </svg>
);

export const GearIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="16" height="16" {...base} {...p}>
    <circle cx="10" cy="10" r="2.5" /><path d="M10 2.7v2M10 15.3v2M2.7 10h2M15.3 10h2M4.84 4.84l1.41 1.41M13.75 13.75l1.41 1.41M15.16 4.84l-1.41 1.41M6.25 13.75l-1.41 1.41" /><circle cx="10" cy="10" r="5.3" />
  </svg>
);

export const DocsIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="16" height="16" {...base} {...p}>
    <path d="M7.5 6V3.8a.8.8 0 0 1 .8-.8h4.3l3.4 3.4v6.8a.8.8 0 0 1-.8.8H12.5" /><path d="M4.8 6h4.4l3.3 3.3v7a.8.8 0 0 1-.8.8H4.8a.8.8 0 0 1-.8-.8V6.8a.8.8 0 0 1 .8-.8Z" />
  </svg>
);

export const DownIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="12" height="12" {...base} {...p}>
    <path d="m5.5 8 4.5 4.5L14.5 8" />
  </svg>
);

export const RightIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="12" height="12" {...base} {...p}>
    <path d="m8 5.5 4.5 4.5L8 14.5" />
  </svg>
);

export const LeftIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="14" height="14" {...base} {...p}>
    <path d="M12 5.5 7.5 10l4.5 4.5" />
  </svg>
);

export const DotsIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" {...p}>
    <circle cx="4.4" cy="10" r="1.35" />
    <circle cx="10" cy="10" r="1.35" />
    <circle cx="15.6" cy="10" r="1.35" />
  </svg>
);

export const CloseIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="13" height="13" {...base} {...p}>
    <path d="m6 6 8 8M14 6l-8 8" />
  </svg>
);

export const HistoryIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="16" height="16" {...base} {...p}>
    <path d="M3.4 5v3.4h3.4" /><path d="M3.7 8.2A6.8 6.8 0 1 1 3.3 11" /><path d="M10 6.8V10.3l2.5 1.5" />
  </svg>
);

export const PinIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="15" height="15" {...base} {...p}>
    <path d="M7 3.3h6M8 3.3v4.5l-2.3 3h8.6l-2.3-3V3.3M10 10.8v6" />
  </svg>
);

export const SplitIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="15" height="15" {...base} {...p}>
    <rect x="2.8" y="4" width="14.4" height="12" rx="1.8" /><path d="M10 4v12M12.5 7.5h2.5M12.5 10h2.5" />
  </svg>
);

export const FocusIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="15" height="15" {...base} {...p}>
    <path d="M3.5 7.5v-4h4M12.5 3.5h4v4M16.5 12.5v4h-4M7.5 16.5h-4v-4" />
  </svg>
);

export const PencilIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="15" height="15" {...base} {...p}>
    <path d="m4 16 .8-3.4 8.6-8.6a1.5 1.5 0 0 1 2.1 0l.5.5a1.5 1.5 0 0 1 0 2.1L7.4 15.2 4 16Z" />
  </svg>
);

export const InfoIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="15" height="15" {...base} {...p}>
    <circle cx="10" cy="10" r="6.8" /><path d="M10 9.3v4M10 6.7v.1" />
  </svg>
);

export const PrintIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="15" height="15" {...base} {...p}>
    <path d="M6 7.5V3.5h8v4M6 14H4.3a1 1 0 0 1-1-1V8.5a1 1 0 0 1 1-1h11.4a1 1 0 0 1 1 1V13a1 1 0 0 1-1 1H14" /><path d="M6 11.5h8v5H6z" />
  </svg>
);

export const DownloadIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="15" height="15" {...base} {...p}>
    <path d="M10 3.3v9M6.5 9 10 12.5 13.5 9M3.5 13v2.8a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V13" />
  </svg>
);

export const CopyIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="15" height="15" {...base} {...p}>
    <rect x="6.8" y="6.8" width="9.7" height="9.7" rx="1.8" /><path d="M13.2 4.5a1.2 1.2 0 0 0-1.2-1H5.3a1.8 1.8 0 0 0-1.8 1.8V12c0 .6.4 1.1 1 1.2" />
  </svg>
);

export const QuoteIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="13" height="13" fill="currentColor" {...p}>
    <path d="M8.5 5H4.2A1.2 1.2 0 0 0 3 6.2v3.6A1.2 1.2 0 0 0 4.2 11h2.3c0 1.8-.8 2.7-2.5 3.1l.5 1.4c2.7-.5 4.2-2.3 4.2-5.3V6.2M17 5h-4.3a1.2 1.2 0 0 0-1.2 1.2v3.6a1.2 1.2 0 0 0 1.2 1.2H15c0 1.8-.8 2.7-2.5 3.1l.5 1.4c2.7-.5 4.2-2.3 4.2-5.3V6.2" />
  </svg>
);

/** Símbolos de alinhamento: comprimento de cada linha e de que lado ela encosta. */
const ALIGN_LINES = {
  left: [3, 14, 3, 10, 3, 14, 3, 8],
  center: [3, 14, 5, 10, 3, 14, 6, 8],
  right: [3, 14, 7, 10, 3, 14, 9, 8],
  justify: [3, 14, 3, 14, 3, 14, 3, 14],
} as const;

export const AlignIcon = ({ kind }: { kind: keyof typeof ALIGN_LINES }) => {
  const l = ALIGN_LINES[kind];
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" {...base}>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${l[i * 2]} ${5 + i * 3.4}h${l[i * 2 + 1]}`} />
      ))}
    </svg>
  );
};

/** Ponteiro sobre texto. */
export const IBeam = () => (
  <svg viewBox="0 0 12 24" width="12" height="24" aria-hidden="true">
    <path
      d="M2.5 2.5c2 0 3 .6 3.5 1.7.5-1.1 1.5-1.7 3.5-1.7M2.5 21.5c2 0 3-.6 3.5-1.7.5 1.1 1.5 1.7 3.5 1.7M6 4.2v15.6"
      fill="none"
      stroke="#111"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);
