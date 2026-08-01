import Link from 'next/link'
import {
  ArrowUpRight,
  ChevronDown,
  FileText,
  Globe,
  MapPin,
  Phone,
  Search,
  UserRound,
  BriefcaseBusiness,
} from 'lucide-react'
import { buildTaskMetadata } from '@/lib/seo'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { fetchPaginatedTaskPosts, buildPostUrl } from '@/lib/task-data'
import { dedupeUrls } from '@/editable/cards/PostCards'
import { getTaskConfig, type TaskKey } from '@/lib/site-config'
import type { SiteFeedPagination, SitePost } from '@/lib/site-connector'
import { taskPageMetadata } from '@/config/site.content'
import { taskPageVoices } from '@/editable/content/task-pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { getTaskTheme, taskThemeStyle } from '@/editable/theme/task-themes'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { displayTaskLabel, displayTaskUnit } from '@/editable/content/tasks.config'
import { EditableReveal } from '@/editable/shell/EditableReveal'

export const revalidate = 3

export const taskMetadata = (task: TaskKey, path: string) =>
  buildTaskMetadata(task, {
    path,
    title: taskPageMetadata[task]?.title,
    description: taskPageMetadata[task]?.description,
  })

const getContent = (post: SitePost) =>
  post.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
const asText = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
const isUrl = (value: string) => value.startsWith('/') || /^https?:\/\//i.test(value)

const getImages = (post: SitePost) => {
  const content = getContent(post)
  const media = Array.isArray(post.media)
    ? post.media.map((item) => item?.url).filter((url): url is string => typeof url === 'string' && isUrl(url))
    : []
  const images = Array.isArray(content.images)
    ? content.images.filter((url): url is string => typeof url === 'string' && isUrl(url))
    : []
  const image = asText(content.image) || asText(content.featuredImage) || asText(content.thumbnail)
  const logo = asText(content.logo)
  return dedupeUrls([...media, ...images, ...(isUrl(image) ? [image] : []), ...(isUrl(logo) ? [logo] : [])]).slice(0, 8)
}

const placeholder = '/placeholder.svg?height=900&width=1200'
const getImage = (post: SitePost) => getImages(post)[0] || placeholder
const getCategory = (post: SitePost, fallback: string) =>
  asText(getContent(post).category) || post.tags?.[0] || fallback

const stripHtml = (value: string) =>
  value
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
const getSummary = (post: SitePost) =>
  stripHtml(
    post.summary ||
      asText(getContent(post).description) ||
      asText(getContent(post).excerpt) ||
      asText(getContent(post).body),
  )
const getField = (post: SitePost, keys: string[]) => {
  const content = getContent(post)
  for (const key of keys) {
    const value = asText(content[key])
    if (value) return value
  }
  return ''
}
const cleanDomain = (value: string) => value.replace(/^https?:\/\//, '').replace(/\/$/, '')

function pageHref(basePath: string, category: string, page: number) {
  const params = new URLSearchParams()
  if (category && category !== 'all') params.set('category', category)
  if (page > 1) params.set('page', String(page))
  const query = params.toString()
  return query ? `${basePath}?${query}` : basePath
}

const taskGrid: Record<TaskKey, string> = {
  article: 'grid gap-0 divide-y divide-[var(--editable-hairline)]',
  listing: 'grid gap-5 xl:grid-cols-2',
  classified: 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3',
  image: 'columns-1 gap-5 [column-fill:_balance] sm:columns-2 xl:columns-3',
  sbm: 'grid gap-5 md:grid-cols-2 xl:grid-cols-3',
  pdf: 'grid gap-5 md:grid-cols-2 xl:grid-cols-3',
  profile: 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
}

const cardBase =
  'group block rounded-[var(--tk-radius)] border border-[var(--tk-line)] bg-[var(--tk-surface)] transition duration-500 hover:border-[var(--tk-accent)]'

export async function EditableTaskArchiveRoute({
  task,
  searchParams,
  basePath,
}: {
  task: TaskKey
  searchParams?: Promise<{ category?: string; page?: string }>
  basePath?: string
}) {
  const resolved = (await searchParams) || {}
  const page = Math.max(1, Math.floor(Number(resolved.page) || 1))
  const category = resolved.category ? normalizeCategory(resolved.category) : 'all'
  const taskConfig = getTaskConfig(task)
  const { posts, pagination } = await fetchPaginatedTaskPosts(task, { page, limit: 24, category })
  return (
    <TaskArchiveView
      task={task}
      posts={posts}
      pagination={pagination}
      category={category}
      basePath={basePath || taskConfig?.route || `/${task}`}
    />
  )
}

export function TaskArchiveView({
  task,
  posts,
  pagination,
  category,
  basePath,
}: {
  task: TaskKey
  posts: SitePost[]
  pagination: SiteFeedPagination
  category: string
  basePath: string
}) {
  const voice = taskPageVoices[task]
  const theme = getTaskTheme(task)
  const page = pagination.page || 1
  const label = displayTaskLabel(task, getTaskConfig(task)?.label || task)
  const unit = displayTaskUnit[task]
  const categoryLabel =
    category === 'all'
      ? 'All categories'
      : CATEGORY_OPTIONS.find((item) => item.slug === category)?.name || category

  return (
    <EditableSiteShell>
      <main
        style={taskThemeStyle(task)}
        className="min-h-screen bg-[var(--tk-bg)] text-[var(--tk-text)]"
      >
        {/* Header: left-aligned display type header + right-aligned action */}
        <header className="border-b border-[var(--editable-hairline)]">
          <div className={`${dc.shell.wide} py-20 sm:py-24 lg:py-28`}>
            <EditableReveal>
              <p className="editable-eyebrow text-[var(--slot4-accent)]">{theme.kicker}</p>
            </EditableReveal>
            <div className="mt-6 grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-end">
              <EditableReveal index={1}>
                <h1 className="editable-display text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.04em] text-[var(--slot4-page-text)]">
                  {label}.
                </h1>
              </EditableReveal>
              <EditableReveal index={2}>
                <p className="text-base leading-7 text-[var(--slot4-muted-text)] sm:text-lg">
                  {voice?.description || theme.note}
                </p>
                {voice?.chips?.length ? (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {voice.chips.map((chip) => (
                      <span key={chip} className={dc.badge.metaChip}>
                        {chip}
                      </span>
                    ))}
                  </div>
                ) : null}
              </EditableReveal>
            </div>

            {/* Meta + filter row */}
            <div className="mt-16 flex flex-col gap-6 border-t border-[var(--editable-hairline)] pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="editable-mono text-[var(--slot4-muted-text)]">
                <span className="text-[var(--slot4-page-text)]">{posts.length}</span> {posts.length === 1 ? unit.singular : unit.plural}{' '}
                · <span>{categoryLabel}</span>
              </p>
              <form action={basePath} className="flex items-center gap-3">
                <div className="relative">
                  <select
                    name="category"
                    defaultValue={category}
                    className="h-11 appearance-none rounded-full border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] pl-5 pr-11 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--slot4-page-text)] outline-none transition focus:border-[var(--slot4-accent)]"
                    aria-label={voice?.filterLabel || 'Filter category'}
                  >
                    <option value="all">All categories</option>
                    {CATEGORY_OPTIONS.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--slot4-muted-text)]" />
                </div>
                <button className="inline-flex h-11 items-center rounded-full bg-[var(--slot4-accent)] px-5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--slot4-on-accent)] transition-colors hover:bg-white">
                  Apply
                </button>
              </form>
            </div>
          </div>
        </header>

        <section className={`${dc.shell.wide} py-20 sm:py-24`}>
          {posts.length ? (
            <div className={taskGrid[task]}>
              {posts.map((post, index) => (
                <EditableReveal key={post.id || post.slug} index={index}>
                  <ArchivePostCard post={post} task={task} basePath={basePath} index={index} />
                </EditableReveal>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-xl rounded-[24px] border border-dashed border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] px-8 py-16 text-center">
              <Search className="mx-auto h-7 w-7 text-[var(--slot4-muted-text)]" />
              <h2 className="editable-display mt-5 text-2xl font-bold tracking-[-0.02em] text-[var(--slot4-page-text)]">
                Nothing filed here yet
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--slot4-muted-text)]">
                Try another category — or come back after the desk files something new to the {label.toLowerCase()} shelf.
              </p>
            </div>
          )}

          {posts.length ? (
            <nav className="mt-20 flex items-center justify-center gap-3 text-xs">
              {pagination.hasPrevPage ? (
                <Link
                  href={pageHref(basePath, category, page - 1)}
                  className="rounded-full border border-[var(--editable-border)] px-5 py-2.5 font-semibold uppercase tracking-[0.14em] text-[var(--slot4-page-text)] transition hover:border-[var(--slot4-accent)]"
                >
                  Previous
                </Link>
              ) : null}
              <span className="rounded-full border border-[var(--editable-hairline)] bg-[var(--slot4-panel-bg)] px-5 py-2.5 font-medium uppercase tracking-[0.14em] text-[var(--slot4-muted-text)]">
                Page {page} of {pagination.totalPages || 1}
              </span>
              {pagination.hasNextPage ? (
                <Link
                  href={pageHref(basePath, category, page + 1)}
                  className="rounded-full border border-[var(--editable-border)] px-5 py-2.5 font-semibold uppercase tracking-[0.14em] text-[var(--slot4-page-text)] transition hover:border-[var(--slot4-accent)]"
                >
                  Next
                </Link>
              ) : null}
            </nav>
          ) : null}
        </section>
      </main>
    </EditableSiteShell>
  )
}

function ArchivePostCard({
  post,
  task,
  basePath,
  index,
}: {
  post: SitePost
  task: TaskKey
  basePath: string
  index: number
}) {
  const href = `${basePath}/${post.slug}` || buildPostUrl(task, post.slug)
  if (task === 'listing') return <ListingArchiveCard post={post} href={href} />
  if (task === 'classified') return <ClassifiedArchiveCard post={post} href={href} />
  if (task === 'image') return <ImageArchiveCard post={post} href={href} index={index} />
  if (task === 'sbm') return <BookmarkArchiveCard post={post} href={href} index={index} />
  if (task === 'pdf') return <PdfArchiveCard post={post} href={href} />
  if (task === 'profile') return <ProfileArchiveCard post={post} href={href} />
  return <ArticleArchiveCard post={post} href={href} index={index} />
}

function CardArrow({ label }: { label: string }) {
  return (
    <span className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[var(--slot4-accent)]">
      {label}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
    </span>
  )
}

/* Article — editorial index row */
function ArticleArchiveCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link
      href={href}
      className="group grid grid-cols-[80px_1fr] items-start gap-6 py-8 transition-colors hover:border-[var(--slot4-accent)] sm:grid-cols-[100px_1fr_240px] sm:items-center sm:gap-8"
    >
      <span className="editable-display text-4xl font-black leading-[0.85] text-[var(--slot4-muted-text)]/60 group-hover:text-[var(--slot4-accent)] sm:text-5xl">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="min-w-0">
        <p className="editable-eyebrow text-[var(--slot4-muted-text)]">{getCategory(post, 'Editorial')}</p>
        <h2 className="mt-2 line-clamp-2 text-2xl font-bold leading-tight tracking-[-0.02em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)] sm:text-3xl">
          {post.title}
        </h2>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-[var(--slot4-soft-muted-text)]">{getSummary(post)}</p>
      </div>
      <ArrowUpRight className="hidden h-6 w-6 justify-self-end text-[var(--slot4-page-text)] transition-transform duration-500 group-hover:translate-x-1 sm:block" />
    </Link>
  )
}

/* Directory record — image + location + verified state */
function ListingArchiveCard({ post, href }: { post: SitePost; href: string }) {
  const logo = getImages(post)[0]
  const location = getField(post, ['location', 'address', 'city'])
  const phone = getField(post, ['phone', 'telephone', 'mobile'])
  const website = getField(post, ['website', 'url'])
  return (
    <Link href={href} className={`${cardBase} group flex items-stretch gap-0 overflow-hidden`}>
      <div className="relative flex h-40 w-40 shrink-0 items-center justify-center overflow-hidden bg-[var(--tk-raised)]">
        {logo ? (
          <img src={logo} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]" />
        ) : (
          <BriefcaseBusiness className="h-10 w-10 text-[var(--tk-muted)]" />
        )}
      </div>
      <div className="min-w-0 flex-1 p-6">
        <p className="editable-eyebrow text-[var(--slot4-accent)]">Directory record</p>
        <h2 className="mt-2 line-clamp-2 text-xl font-bold leading-tight tracking-[-0.02em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
          {post.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--slot4-muted-text)]">{getSummary(post)}</p>
        <div className="mt-4 flex flex-wrap gap-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--slot4-muted-text)]">
          {location ? (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--slot4-accent)]" /> {location}
            </span>
          ) : null}
          {phone ? (
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[var(--slot4-accent)]" /> Call
            </span>
          ) : null}
          {website ? (
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-[var(--slot4-accent)]" /> Site
            </span>
          ) : null}
        </div>
      </div>
      <div className="hidden shrink-0 items-center px-6 sm:flex">
        <ArrowUpRight className="h-5 w-5 text-[var(--slot4-page-text)] transition-transform duration-500 group-hover:translate-x-1 group-hover:text-[var(--slot4-accent)]" />
      </div>
    </Link>
  )
}

/* Classified — price forward */
function ClassifiedArchiveCard({ post, href }: { post: SitePost; href: string }) {
  const price = getField(post, ['price', 'amount', 'budget'])
  const location = getField(post, ['location', 'address', 'city'])
  const condition = getField(post, ['condition', 'type', 'availability'])
  return (
    <Link href={href} className={`${cardBase} flex flex-col p-7`}>
      <div className="flex items-start justify-between gap-4">
        <span className="editable-display text-3xl font-black tracking-[-0.03em] text-[var(--slot4-accent)]">
          {price || 'Open'}
        </span>
        {condition ? <span className={dc.badge.metaChip}>{condition}</span> : null}
      </div>
      <h2 className="mt-6 line-clamp-2 text-xl font-bold leading-tight tracking-[-0.02em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
        {post.title}
      </h2>
      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-[var(--slot4-muted-text)]">{getSummary(post)}</p>
      <div className="mt-6 flex items-center justify-between border-t border-[var(--editable-hairline)] pt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--slot4-muted-text)]">
        <span className="inline-flex items-center gap-1.5">
          {location ? (
            <>
              <MapPin className="h-3.5 w-3.5" /> {location}
            </>
          ) : (
            'Details inside'
          )}
        </span>
        <ArrowUpRight className="h-4 w-4 text-[var(--slot4-accent)] transition-transform duration-500 group-hover:translate-x-1" />
      </div>
    </Link>
  )
}

/* Image — masonry, overlay title */
function ImageArchiveCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  const image = getImage(post)
  return (
    <Link
      href={href}
      className="group mb-5 block break-inside-avoid overflow-hidden rounded-[var(--tk-radius)] border border-[var(--tk-line)] bg-[var(--tk-surface)] transition duration-500 hover:border-[var(--tk-accent)]"
    >
      <div className={`relative overflow-hidden ${index % 3 === 0 ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
        <img src={image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(15,17,22,0.85))]" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h2 className="editable-display line-clamp-2 text-lg font-bold leading-tight tracking-[-0.02em] text-white">
            {post.title}
          </h2>
          <span className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--slot4-accent)]">
            Open <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}

/* Bookmark / collection */
function BookmarkArchiveCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  const website = getField(post, ['website', 'url', 'link'])
  return (
    <Link href={href} className={`${cardBase} flex gap-4 p-6`}>
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--tk-accent-soft)] text-[var(--tk-accent)]">
        <Globe className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <span className="editable-mono text-[10px] text-[var(--slot4-muted-text)]">
          Filed · {String(index + 1).padStart(2, '0')}
        </span>
        <h2 className="mt-1.5 line-clamp-2 text-lg font-bold leading-tight tracking-[-0.02em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
          {post.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--slot4-muted-text)]">{getSummary(post)}</p>
        {website ? (
          <p className="mt-3 truncate text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--slot4-accent)]">
            {cleanDomain(website)}
          </p>
        ) : null}
      </div>
    </Link>
  )
}

/* Reference (PDF) — document-forward, no photography */
function PdfArchiveCard({ post, href }: { post: SitePost; href: string }) {
  const category = getCategory(post, 'Reference')
  return (
    <Link href={href} className={`${cardBase} flex flex-col p-7`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--editable-border)] bg-[var(--tk-accent-soft)] text-[var(--tk-accent)]">
          <FileText className="h-7 w-7" />
        </div>
        <span className={dc.badge.metaChip}>{category}</span>
      </div>
      <h2 className="mt-8 line-clamp-3 text-2xl font-bold leading-[1.05] tracking-[-0.025em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
        {post.title}
      </h2>
      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-[var(--slot4-muted-text)]">{getSummary(post)}</p>
      <CardArrow label="Open reference · download" />
    </Link>
  )
}

/* Profile */
function ProfileArchiveCard({ post, href }: { post: SitePost; href: string }) {
  const avatar = getImages(post)[0]
  const role = getField(post, ['role', 'designation', 'company', 'location'])
  return (
    <Link href={href} className={`${cardBase} flex flex-col items-center p-7 text-center`}>
      <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-[var(--tk-line)] bg-[var(--tk-raised)]">
        {avatar ? <img src={avatar} alt="" className="h-full w-full object-cover" /> : <UserRound className="h-10 w-10 text-[var(--tk-muted)]" />}
      </div>
      <h2 className="mt-5 text-lg font-bold tracking-[-0.02em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
        {post.title}
      </h2>
      {role ? (
        <p className="mt-1.5 editable-eyebrow text-[var(--slot4-accent)]">{role}</p>
      ) : null}
      <p className="mt-3 line-clamp-2 text-sm leading-6 text-[var(--slot4-muted-text)]">{getSummary(post)}</p>
    </Link>
  )
}
