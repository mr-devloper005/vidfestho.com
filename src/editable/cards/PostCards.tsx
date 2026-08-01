import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { TaskKey } from '@/lib/site-config'
import { editableDesignContract as dc, editablePalette as pal } from '@/editable/layouts/design-contract'

/*
  Four distinct card structures — not four sizes of one card.
  EditorialFeatureCard: overlay display-word on media, no sidebar.
  RailPostCard: for a horizontal rail, compact media + tight meta.
  CompactIndexCard: text-first index row with numeral + arrow slide.
  ArticleListCard: horizontal row, media-left + text-right.
*/

export function dedupeUrls(urls: Array<string | null | undefined>): string[] {
  return Array.from(
    new Set(
      urls
        .map((url) => (typeof url === 'string' ? url.trim() : ''))
        .filter((url) => url.length > 0),
    ),
  )
}

export function getEditablePostImage(post?: SitePost | null) {
  const media = Array.isArray(post?.media) ? post?.media : []
  const mediaUrl = media.find((item) => typeof item?.url === 'string' && item.url)?.url
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  const images = Array.isArray(content.images) ? content.images : []
  const contentImage = images.find((url): url is string => typeof url === 'string' && Boolean(url))
  const logo = typeof content.logo === 'string' ? content.logo : ''
  return mediaUrl || contentImage || logo || '/placeholder.svg?height=900&width=1400'
}

export function toPlainText(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function getEditableExcerpt(post?: SitePost | null, limit = 150) {
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  const raw =
    (typeof content.description === 'string' && content.description) ||
    (typeof content.summary === 'string' && content.summary) ||
    (typeof post?.summary === 'string' && post.summary) ||
    (typeof content.body === 'string' && content.body) ||
    (typeof content.excerpt === 'string' && content.excerpt) ||
    ''
  const clean = toPlainText(raw)
  return clean.length > limit ? `${clean.slice(0, limit).trim()}...` : clean
}

export function getEditableCategory(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  return (typeof content.category === 'string' && content.category) || post?.tags?.[0] || 'Featured'
}

export function postHref(task: TaskKey, post: SitePost, route = `/${task}`) {
  return `${route}/${post.slug}`
}

/* Feature card: massive overlay title over media. Editorial, image-forward. */
export function EditorialFeatureCard({ post, href, label = 'Featured' }: { post: SitePost; href: string; label?: string }) {
  return (
    <Link href={href} className={`group relative block overflow-hidden ${dc.surface.card} ${dc.motion.lift}`}>
      <div className={`${dc.media.frameFull} aspect-[4/5] sm:aspect-[3/4] lg:aspect-[5/6]`}>
        <img
          src={getEditablePostImage(post)}
          alt={post.title}
          className={`h-full w-full object-cover ${dc.motion.zoom}`}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,17,22,0)_35%,rgba(15,17,22,0.85)_100%)]" />
        <div className="absolute inset-x-6 top-6 flex items-center justify-between">
          <span className={dc.badge.accentPill}>{label}</span>
          <span className="editable-eyebrow text-white/70">{getEditableCategory(post)}</span>
        </div>
        <div className="absolute inset-x-6 bottom-6 sm:inset-x-10 sm:bottom-10">
          <h3 className="editable-display uppercase text-white font-black leading-[0.9] tracking-[-0.035em] text-[clamp(1.75rem,4vw,3.5rem)]">
            {post.title}
          </h3>
          <span className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[var(--slot4-accent)]">
            Open <ArrowUpRight className={`h-4 w-4 ${dc.motion.arrow}`} />
          </span>
        </div>
      </div>
    </Link>
  )
}

/* Rail card: for horizontal snap rail. Compact media + tight meta. */
export function RailPostCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link
      href={href}
      className={`group ${dc.layout.railCard} block overflow-hidden ${dc.surface.card} ${dc.motion.lift}`}
    >
      <div className={`${dc.media.frameFull} aspect-[4/5]`}>
        <img
          src={getEditablePostImage(post)}
          alt={post.title}
          className={`h-full w-full object-cover ${dc.motion.zoom}`}
        />
        <span className="absolute left-4 top-4 editable-mono text-[10px] text-white">
          №{String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="p-5">
        <p className="editable-eyebrow text-[var(--slot4-accent)]">{getEditableCategory(post)}</p>
        <h3 className="mt-3 line-clamp-2 text-xl font-bold leading-tight tracking-[-0.02em] text-[var(--slot4-page-text)] transition-colors duration-300 group-hover:text-[var(--slot4-accent)]">
          {post.title}
        </h3>
        <p className={`mt-3 line-clamp-2 text-sm leading-6 ${pal.softMutedText}`}>{getEditableExcerpt(post, 110)}</p>
      </div>
    </Link>
  )
}

/* Compact index card: text-first, oversized numeral, arrow slide on hover. */
export function CompactIndexCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link
      href={href}
      className="group flex items-start justify-between gap-6 border-b border-[var(--editable-hairline)] py-6 transition-colors duration-300 hover:border-[var(--slot4-accent)] sm:py-8"
    >
      <div className="flex flex-1 items-start gap-6 min-w-0">
        <span className="editable-display shrink-0 text-[clamp(2.5rem,4vw,3.5rem)] font-black leading-[0.85] text-[var(--slot4-muted-text)]/60 transition-colors duration-300 group-hover:text-[var(--slot4-accent)]">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="min-w-0">
          <p className="editable-eyebrow text-[var(--slot4-muted-text)]">{getEditableCategory(post)}</p>
          <h3 className="mt-2 line-clamp-2 text-xl font-bold leading-tight tracking-[-0.02em] text-[var(--slot4-page-text)] sm:text-2xl">
            {post.title}
          </h3>
          <p className={`mt-2 line-clamp-2 text-sm leading-6 ${pal.softMutedText}`}>{getEditableExcerpt(post, 130)}</p>
        </div>
      </div>
      <ArrowUpRight className={`hidden h-5 w-5 shrink-0 self-center text-[var(--slot4-page-text)] ${dc.motion.arrow} sm:block`} />
    </Link>
  )
}

/* Horizontal row card: media left, content right. Collapses stacked. */
export function ArticleListCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link
      href={href}
      className={`group grid gap-6 overflow-hidden border-b border-[var(--editable-hairline)] py-6 transition-colors duration-300 hover:border-[var(--slot4-accent)] sm:grid-cols-[260px_minmax(0,1fr)] sm:py-8`}
    >
      <div className={`${dc.media.frame} ${dc.media.ratio}`}>
        <img
          src={getEditablePostImage(post)}
          alt={post.title}
          className={`h-full w-full object-cover ${dc.motion.zoom}`}
        />
      </div>
      <div className="min-w-0 py-1">
        <div className="flex items-center gap-3">
          <span className="editable-mono text-[10px] text-[var(--slot4-muted-text)]">№{String(index + 1).padStart(2, '0')}</span>
          <span className={dc.badge.metaChip}>{getEditableCategory(post)}</span>
        </div>
        <h2 className="mt-4 line-clamp-3 text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-[var(--slot4-page-text)] transition-colors duration-300 group-hover:text-[var(--slot4-accent)] sm:text-3xl">
          {post.title}
        </h2>
        <p className={`mt-4 line-clamp-2 text-sm leading-7 ${pal.softMutedText} sm:text-base`}>{getEditableExcerpt(post, 200)}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[var(--slot4-accent)]">
          Read <ArrowUpRight className={`h-4 w-4 ${dc.motion.arrow}`} />
        </span>
      </div>
    </Link>
  )
}
