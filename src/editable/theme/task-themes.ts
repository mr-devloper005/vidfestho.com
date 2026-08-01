import type { CSSProperties } from 'react'
import type { TaskKey } from '@/lib/site-config'

/*
  Every task shares one dark visual language (Wanderlustt-inspired). Only
  kicker + note copy varies per task so each surface keeps a small voice.
  Renamed labels are applied downstream through content files; task keys
  stay `listing` and `pdf` under the hood.
*/

export type TaskTheme = {
  kicker: string
  note: string
  dark: boolean
  fontDisplay: string
  fontBody: string
  bg: string
  surface: string
  raised: string
  text: string
  muted: string
  line: string
  accent: string
  accentSoft: string
  onAccent: string
  glow: string
  radius: string
}

const INTER = "'Inter', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif"

const base = {
  dark: true,
  fontDisplay: INTER,
  fontBody: INTER,
  bg: '#0f1116',
  surface: '#141821',
  raised: '#171f33',
  text: '#f5f5f5',
  muted: '#aaaaaa',
  line: 'rgba(255,255,255,0.10)',
  accent: '#dbff00',
  accentSoft: 'rgba(219,255,0,0.10)',
  onAccent: '#0f1116',
  glow: 'rgba(219,255,0,0.14)',
  radius: '20px',
} satisfies Omit<TaskTheme, 'kicker' | 'note'>

export const taskThemes: Record<TaskKey, TaskTheme> = {
  article: { ...base, kicker: 'Editorial', note: 'Long-form pieces, guides and stories from the desk.' },
  listing: { ...base, kicker: 'Local Directory', note: 'Verified places, businesses and local records — searchable and trusted.' },
  classified: { ...base, kicker: 'Noticeboard', note: 'Time-sensitive offers, calls and short-run posts.' },
  image: { ...base, kicker: 'Visuals', note: 'A gallery-first feed of standout imagery.' },
  sbm: { ...base, kicker: 'Collections', note: 'Curated links and reference shelves worth keeping.' },
  pdf: { ...base, kicker: 'Reference Library', note: 'Downloadable guides, briefs and technical references.' },
  profile: { ...base, kicker: 'People', note: 'Creators, businesses and profile records across the site.' },
}

export function getTaskTheme(task: TaskKey): TaskTheme {
  return taskThemes[task] || taskThemes.article
}

export function taskThemeStyle(task: TaskKey): CSSProperties {
  const t = getTaskTheme(task)
  return {
    '--tk-bg': t.bg,
    '--tk-surface': t.surface,
    '--tk-raised': t.raised,
    '--tk-text': t.text,
    '--tk-muted': t.muted,
    '--tk-line': t.line,
    '--tk-accent': t.accent,
    '--tk-accent-soft': t.accentSoft,
    '--tk-on-accent': t.onAccent,
    '--tk-glow': t.glow,
    '--tk-radius': t.radius,
    '--slot4-accent': t.accent,
    '--slot4-accent-fill': t.accent,
    '--editable-font-display': t.fontDisplay,
    '--editable-font-body': t.fontBody,
    fontFamily: t.fontBody,
  } as CSSProperties
}
