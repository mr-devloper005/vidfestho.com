import type { CSSProperties } from 'react'

/*
  Wanderlustt-inspired dark canvas + acidic accent, single Inter family,
  oversized display type used as its own layout device. All page components
  consume these tokens via CSS variables so a palette swap here re-themes
  every downstream surface.
*/

export const editableRootStyle = {
  '--slot4-page-bg': '#0f1116',
  '--slot4-page-text': '#f5f5f5',
  '--slot4-panel-bg': '#171f33',
  '--slot4-surface-bg': '#141821',
  '--slot4-muted-text': '#aaaaaa',
  '--slot4-soft-muted-text': '#7a7f8a',
  '--slot4-accent': '#dbff00',
  '--slot4-accent-fill': '#dbff00',
  '--slot4-accent-soft': 'rgba(219,255,0,0.10)',
  '--slot4-on-accent': '#0f1116',
  '--slot4-dark-bg': '#0f1116',
  '--slot4-dark-text': '#f5f5f5',
  '--slot4-media-bg': '#1c2130',
  '--slot4-cream': '#171f33',
  '--slot4-warm': '#141821',
  '--slot4-lavender': '#171f33',
  '--slot4-gray': '#1c2130',
  '--slot4-body-gradient': 'none',
  '--editable-page-bg': '#0f1116',
  '--editable-page-text': '#f5f5f5',
  '--editable-container': '1280px',
  '--editable-container-wide': '1440px',
  '--editable-border': 'rgba(255,255,255,0.10)',
  '--editable-hairline': 'rgba(255,255,255,0.06)',
  '--editable-nav-bg': 'rgba(15,17,22,0.72)',
  '--editable-nav-text': '#f5f5f5',
  '--editable-nav-active': '#dbff00',
  '--editable-nav-active-text': '#0f1116',
  '--editable-cta-bg': '#dbff00',
  '--editable-cta-text': '#0f1116',
  '--editable-search-bg': '#171f33',
  '--editable-footer-bg': '#0f1116',
  '--editable-footer-text': '#f5f5f5',
} as CSSProperties

export const editablePalette = {
  pageBg: 'bg-[var(--slot4-page-bg)]',
  pageText: 'text-[var(--slot4-page-text)]',
  panelBg: 'bg-[var(--slot4-panel-bg)]',
  panelText: 'text-[var(--slot4-page-text)]',
  surfaceBg: 'bg-[var(--slot4-surface-bg)]',
  surfaceText: 'text-[var(--slot4-page-text)]',
  mutedText: 'text-[var(--slot4-muted-text)]',
  softMutedText: 'text-[var(--slot4-soft-muted-text)]',
  accentText: 'text-[var(--slot4-accent)]',
  accentBg: 'bg-[var(--slot4-accent-fill)]',
  accentSoftBg: 'bg-[var(--slot4-accent-soft)]',
  accentSoftText: 'text-[var(--slot4-accent)]',
  onAccentText: 'text-[var(--slot4-on-accent)]',
  darkBg: 'bg-[var(--slot4-dark-bg)]',
  darkText: 'text-[var(--slot4-dark-text)]',
  mediaBg: 'bg-[var(--slot4-media-bg)]',
  creamBg: 'bg-[var(--slot4-panel-bg)]',
  warmBg: 'bg-[var(--slot4-warm)]',
  lavenderBg: 'bg-[var(--slot4-panel-bg)]',
  grayBg: 'bg-[var(--slot4-gray)]',
  border: 'border-[var(--editable-border)]',
  hairline: 'border-[var(--editable-hairline)]',
  darkBorder: 'border-white/10',
  shadow: 'shadow-none',
  shadowStrong: 'shadow-[0_20px_60px_rgba(0,0,0,0.45)]',
  overlay: 'bg-[linear-gradient(180deg,rgba(15,17,22,0)_0%,rgba(15,17,22,0.85)_100%)]',
} as const

export const editableDesignContract = {
  shell: {
    page: `min-h-screen ${editablePalette.pageBg} ${editablePalette.pageText}`,
    section: 'mx-auto w-full max-w-[var(--editable-container)] px-5 sm:px-8 lg:px-10',
    narrow: 'mx-auto w-full max-w-[820px] px-5 sm:px-8',
    wide: 'mx-auto w-full max-w-[var(--editable-container-wide)] px-5 sm:px-8 lg:px-10',
    bleed: 'w-full',
    sectionY: 'py-16 sm:py-24 lg:py-32',
    sectionYSm: 'py-10 sm:py-14 lg:py-16',
    sectionYLg: 'py-24 sm:py-32 lg:py-40',
    darkBleed: 'bg-[var(--slot4-page-bg)]',
    panelBleed: 'bg-[var(--slot4-panel-bg)]',
  },
  layout: {
    safeGrid: 'grid gap-6 md:grid-cols-2 xl:grid-cols-3',
    featureGrid: 'grid gap-8 lg:grid-cols-[1fr_.5fr] lg:items-stretch',
    editorialSplit: 'grid gap-10 lg:grid-cols-[7fr_5fr] lg:items-end',
    offsetSplit: 'grid gap-10 lg:grid-cols-[8fr_4fr] lg:items-center',
    twoCol: 'grid gap-8 lg:grid-cols-2',
    threeCol: 'grid gap-6 md:grid-cols-2 lg:grid-cols-3',
    fourCol: 'grid gap-6 sm:grid-cols-2 lg:grid-cols-4',
    stats: 'grid grid-cols-2 gap-y-8 sm:grid-cols-4',
    rail: 'flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
    minRailCard: 'w-[280px] shrink-0 snap-start sm:w-[320px]',
    railCard: 'w-[320px] shrink-0 snap-start sm:w-[380px]',
    indexRow: 'grid gap-6 sm:grid-cols-[80px_1fr_auto] sm:items-center',
  },
  type: {
    displayWord: 'editable-display-word text-[var(--slot4-page-text)]',
    eyebrow: 'editable-eyebrow text-[var(--slot4-accent)]',
    heroTitle: 'font-black tracking-[-0.035em] leading-[0.95] text-[var(--slot4-page-text)] text-[clamp(2.75rem,7vw,6rem)] uppercase',
    sectionTitle: 'font-black tracking-[-0.03em] leading-[0.95] text-[var(--slot4-page-text)] text-[clamp(2rem,4vw,3.5rem)] uppercase',
    displayTitle: 'font-black tracking-[-0.04em] leading-[0.9] text-[var(--slot4-page-text)] text-[clamp(2.5rem,8vw,7rem)] uppercase',
    body: 'text-base leading-[1.7] text-[var(--slot4-muted-text)]',
    emphasis: 'italic font-medium text-[var(--slot4-page-text)]',
    mono: 'editable-mono text-xs uppercase tracking-[0.18em] text-[var(--slot4-muted-text)]',
    lead: 'text-lg sm:text-xl leading-[1.55] text-[var(--slot4-page-text)] font-medium',
  },
  badge: {
    pill: 'inline-flex items-center gap-2 rounded-full border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--slot4-page-text)]',
    accentPill: 'inline-flex items-center gap-2 rounded-full bg-[var(--slot4-accent)] px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-[var(--slot4-on-accent)]',
    metaChip: 'inline-flex items-center gap-1.5 rounded-full border border-[var(--editable-hairline)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--slot4-muted-text)]',
    dot: 'inline-block h-2 w-2 rounded-full bg-[var(--slot4-accent)]',
  },
  surface: {
    card: 'rounded-[20px] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)]',
    soft: 'rounded-[20px] border border-[var(--editable-hairline)] bg-[var(--slot4-panel-bg)]',
    dark: 'rounded-[20px] bg-[var(--slot4-page-bg)] border border-[var(--editable-border)] text-[var(--slot4-page-text)]',
    panel: 'rounded-[24px] bg-[var(--slot4-panel-bg)]',
    inset: 'rounded-[20px] border border-[var(--editable-hairline)]',
    frame: 'rounded-[24px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)]',
  },
  button: {
    primary:
      'inline-flex items-center justify-center gap-2 rounded-full bg-[var(--slot4-accent)] px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--slot4-on-accent)] transition-colors duration-300 hover:bg-white active:scale-[0.98]',
    secondary:
      'inline-flex items-center justify-center gap-2 rounded-full border border-[var(--editable-border)] bg-transparent px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--slot4-page-text)] transition-colors duration-300 hover:bg-[var(--slot4-page-text)] hover:text-[var(--slot4-on-accent)] active:scale-[0.98]',
    accent:
      'inline-flex items-center justify-center gap-2 rounded-full bg-[var(--slot4-accent)] px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--slot4-on-accent)] transition-colors duration-300 hover:bg-white active:scale-[0.98]',
    ghost:
      'inline-flex items-center justify-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--slot4-page-text)] underline decoration-[var(--slot4-accent)] decoration-2 underline-offset-[6px] transition-colors duration-300 hover:text-[var(--slot4-accent)]',
    link:
      'group inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.18em] text-[var(--slot4-accent)] transition-colors duration-300 hover:text-[var(--slot4-page-text)]',
  },
  media: {
    frame: 'relative overflow-hidden rounded-[20px] bg-[var(--slot4-media-bg)]',
    frameFull: 'relative overflow-hidden bg-[var(--slot4-media-bg)]',
    frameTall: 'relative overflow-hidden rounded-[20px] bg-[var(--slot4-media-bg)] aspect-[3/4]',
    ratio: 'aspect-[4/3]',
    ratioTall: 'aspect-[3/4]',
    ratioWide: 'aspect-[21/9]',
    ratioSquare: 'aspect-square',
  },
  motion: {
    lift: 'transition duration-500 hover:border-[var(--slot4-accent)]',
    fade: 'transition duration-300 hover:opacity-80',
    zoom: 'transition duration-[800ms] group-hover:scale-[1.06]',
    arrow: 'transition-transform duration-500 group-hover:translate-x-1',
  },
} as const

export const aiLayoutRules = [
  'The site uses a dark canvas (#0f1116) with a single acidic accent (#dbff00). Never introduce a second accent.',
  'Display type at var(--fs-display) is a structural device, not decoration — use it in hero, section headers, and the footer wordmark.',
  'Prefer asymmetric grids (1fr .5fr, 7fr 5fr) over equal 3-up rows.',
  'Cards do not lift on hover — they change border color and reveal an arrow/image zoom.',
  'Reserve rounded-full for buttons only; cards use 20px radius.',
] as const
