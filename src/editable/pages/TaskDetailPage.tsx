import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Camera,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Globe2,
  Layers,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Tag,
  UserRound,
} from 'lucide-react'
import { buildPostMetadata, buildTaskMetadata } from '@/lib/seo'
import { fetchArticleComments, fetchTaskPostBySlug, fetchTaskPosts } from '@/lib/task-data'
import { dedupeUrls } from '@/editable/cards/PostCards'
import { getTaskConfig, SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableArticleComments } from '@/editable/components/EditableArticleComments'
import { getTaskTheme, taskThemeStyle } from '@/editable/theme/task-themes'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { displayTaskLabel } from '@/editable/content/tasks.config'
import { Ads, getSlotSizes } from '@/lib/ads'

export const revalidate = 3

/* Deterministic “random” pick for ad size — no Date/Math.random inside pages. */
function pickSize(slot: string, seed: string) {
  const sizes = getSlotSizes(slot)
  if (!sizes.length) return sizes[0]
  let h = 0
  for (let i = 0; i < seed.length; i += 1) h = (h * 31 + seed.charCodeAt(i)) >>> 0
  return sizes[h % sizes.length]
}

export async function generateEditableDetailMetadata(
  task: TaskKey,
  params: Promise<{ slug?: string; username?: string }>,
) {
  const resolved = await params
  const slug = resolved.slug || resolved.username || ''
  const post = await fetchTaskPostBySlug(task, slug)
  return post ? await buildPostMetadata(task, post) : await buildTaskMetadata(task)
}

export async function EditableTaskDetailRoute({
  task,
  params,
}: {
  task: TaskKey
  params: Promise<{ slug?: string; username?: string }>
}) {
  const resolved = await params
  const slug = resolved.slug || resolved.username || ''
  const post = await fetchTaskPostBySlug(task, slug)
  if (!post) notFound()
  const related = (await fetchTaskPosts(task, 7)).filter((item) => item.slug !== post.slug).slice(0, 4)
  const comments = task === 'article' ? await fetchArticleComments(post.slug, 50) : []
  return <TaskDetailView task={task} post={post} related={related} comments={comments} />
}

const getContent = (post: SitePost) =>
  post.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
const asText = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
const isUrl = (value: string) => value.startsWith('/') || /^https?:\/\//i.test(value)

const getField = (post: SitePost, keys: string[]) => {
  const content = getContent(post)
  for (const key of keys) {
    const value = asText(content[key])
    if (value) return value
  }
  return ''
}

const getImages = (post: SitePost) => {
  const content = getContent(post)
  const media = Array.isArray(post.media)
    ? post.media.map((item) => item?.url).filter((url): url is string => typeof url === 'string' && isUrl(url))
    : []
  const images = Array.isArray(content.images)
    ? content.images.filter((url): url is string => typeof url === 'string' && isUrl(url))
    : []
  const singleImages = ['image', 'featuredImage', 'thumbnail', 'logo', 'avatar']
    .map((key) => asText(content[key]))
    .filter((url) => url && isUrl(url))
  return dedupeUrls([...media, ...images, ...singleImages]).slice(0, 12)
}

const getBody = (post: SitePost) => {
  const content = getContent(post)
  return (
    asText(content.body) ||
    asText(content.description) ||
    asText(content.details) ||
    post.summary ||
    'Details will appear here once filed.'
  )
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const safeUrl = (value: string) => (/^https?:\/\//i.test(value) ? value : '#')

const linkifyMarkdown = (value: string) =>
  value.replace(
    /\[([^\]]+)]\((https?:\/\/[^\s)]+)\)/gi,
    (_m, label, url) => `<a href="${safeUrl(url)}" target="_blank" rel="nofollow noopener noreferrer">${label}</a>`,
  )

const linkifyText = (value: string) =>
  linkifyMarkdown(value).replace(
    /(^|[\s(>])((https?:\/\/)[^\s<)]+)/gi,
    (_m, prefix, url) => `${prefix}<a href="${safeUrl(url)}" target="_blank" rel="nofollow noopener noreferrer">${url}</a>`,
  )

const hardenLinks = (html: string) =>
  html.replace(/<a\s+([^>]*href=["'][^"']+["'][^>]*)>/gi, (_m, attrs) => {
    let next = String(attrs).replace(/\s+on\w+=("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    if (!/\starget=/i.test(next)) next += ' target="_blank"'
    if (!/\srel=/i.test(next)) next += ' rel="nofollow noopener noreferrer"'
    return `<a ${next}>`
  })

const sanitizeHtml = (html: string) =>
  hardenLinks(
    html
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<(iframe|object|embed)[^>]*>[\s\S]*?<\/\1>/gi, '')
      .replace(/\s+on\w+=("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/(href|src)=(['"])javascript:[\s\S]*?\2/gi, '$1="#"'),
  )

const formatPlainText = (raw: string) => {
  const value = raw.trim()
  if (!value) return ''
  if (/<[a-z][\s\S]*>/i.test(value)) return sanitizeHtml(linkifyMarkdown(value))
  return value
    .split(/\n{2,}/)
    .map((part) => `<p>${linkifyText(escapeHtml(part).replace(/\n/g, '<br />'))}</p>`)
    .join('')
}

const summaryText = (post: SitePost) =>
  post.summary || asText(getContent(post).description) || asText(getContent(post).excerpt) || ''
const stripHtml = (value: string) =>
  value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
const comparable = (value: string) => stripHtml(value).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const leadText = (post: SitePost) => {
  const summary = summaryText(post)
  if (!summary) return ''
  const lead = stripHtml(summary)
  if (!lead) return ''
  const leadKey = comparable(lead)
  return leadKey && comparable(getBody(post)).includes(leadKey) ? '' : lead
}
const categoryOf = (post: SitePost, fallback: string) =>
  asText(getContent(post).category) || post.tags?.[0] || fallback

const mapSrcFor = (post: SitePost) => {
  const address = getField(post, ['address', 'location', 'city'])
  const lat = getField(post, ['lat', 'latitude'])
  const lng = getField(post, ['lng', 'lon', 'longitude'])
  if (lat && lng) return `https://maps.google.com/maps?q=${encodeURIComponent(`${lat},${lng}`)}&z=14&output=embed`
  if (address) return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=13&output=embed`
  return ''
}

export function TaskDetailView({
  task,
  post,
  related,
  comments = [],
}: {
  task: TaskKey
  post: SitePost
  related: SitePost[]
  comments?: Array<{ id: string; name: string; comment: string; createdAt: string }>
}) {
  return (
    <EditableSiteShell>
      <main
        style={taskThemeStyle(task)}
        className="min-h-screen bg-[var(--tk-bg)] text-[var(--tk-text)]"
      >
        {task === 'listing' ? <ListingDetail post={post} related={related} /> : null}
        {task === 'classified' ? <ClassifiedDetail post={post} related={related} /> : null}
        {task === 'image' ? <ImageDetail post={post} related={related} /> : null}
        {task === 'sbm' ? <BookmarkDetail post={post} related={related} /> : null}
        {task === 'pdf' ? <PdfDetail post={post} related={related} /> : null}
        {task === 'profile' ? <ProfileDetail post={post} related={related} /> : null}
        {task === 'article' ? <ArticleDetail post={post} related={related} comments={comments} /> : null}
      </main>
    </EditableSiteShell>
  )
}

function Kicker({ task, children }: { task: TaskKey; children: React.ReactNode }) {
  const theme = getTaskTheme(task)
  return (
    <div className="flex items-center gap-3 editable-eyebrow text-[var(--slot4-accent)]">
      <span>{theme.kicker}</span>
      <span className="h-1 w-1 rounded-full bg-[var(--slot4-accent)] opacity-60" />
      <span className="text-[var(--slot4-muted-text)]">{children}</span>
    </div>
  )
}

function BackLink({ task }: { task: TaskKey }) {
  const taskConfig = getTaskConfig(task)
  const label = displayTaskLabel(task, taskConfig?.label)
  return (
    <Link
      href={taskConfig?.route || '/'}
      className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--slot4-muted-text)] transition-colors hover:text-[var(--slot4-page-text)]"
    >
      <ArrowLeft className="h-4 w-4" /> Back to {label}
    </Link>
  )
}

/* ================================================================
   Article
   ================================================================ */
function ArticleDetail({
  post,
  related,
  comments,
}: {
  post: SitePost
  related: SitePost[]
  comments: Array<{ id: string; name: string; comment: string; createdAt: string }>
}) {
  const images = getImages(post)
  return (
    <>
      <article className={`${dc.shell.narrow} py-16 sm:py-20`}>
        <BackLink task="article" />
        <p className="mt-10 editable-eyebrow text-[var(--slot4-accent)]">{categoryOf(post, 'Editorial')}</p>
        <h1 className="editable-display mt-6 text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.9] tracking-[-0.035em] text-[var(--slot4-page-text)]">
          {post.title}
        </h1>
        {images[0] ? (
          <img
            src={images[0]}
            alt=""
            className="mt-12 aspect-[16/9] w-full rounded-[24px] border border-[var(--editable-border)] object-cover"
          />
        ) : null}
        <BodyContent post={post} />
        <EditableArticleComments slug={post.slug} comments={comments} />
      </article>
      <RelatedStrip task="article" related={related} />
    </>
  )
}

/* ================================================================
   Listing — premium directory record
   Sticky right sidebar, contact card + trust panel + one Ads slot.
   ================================================================ */
function ListingDetail({ post, related }: { post: SitePost; related: SitePost[] }) {
  const images = getImages(post)
  const address = getField(post, ['address', 'location', 'city'])
  const phone = getField(post, ['phone', 'telephone', 'mobile'])
  const email = getField(post, ['email'])
  const website = getField(post, ['website', 'url'])
  const hours = getField(post, ['hours', 'openingHours', 'schedule'])
  const category = getField(post, ['category']) || categoryOf(post, 'Directory')
  const mapSrc = mapSrcFor(post)
  const hero = images[0]
  const seed = post.slug || post.id || post.title || 'listing'
  const sidebarSize = pickSize('sidebar', seed)

  return (
    <section className={`${dc.shell.wide} pb-24 pt-12 sm:pb-32`}>
      <BackLink task="listing" />

      {/* Hero image (large, single, editorial) */}
      {hero ? (
        <div className="mt-8 overflow-hidden rounded-[28px] border border-[var(--editable-border)]">
          <div className="relative aspect-[16/9] bg-[var(--slot4-media-bg)]">
            <img src={hero} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,17,22,0)_50%,rgba(15,17,22,0.85)_100%)]" />
            <div className="absolute inset-x-8 bottom-8">
              <Kicker task="listing">{category}</Kicker>
              <h1 className="editable-display mt-4 text-[clamp(2rem,5vw,4.5rem)] font-black uppercase leading-[0.9] tracking-[-0.035em] text-white">
                {post.title}
              </h1>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-10">
            <Kicker task="listing">{category}</Kicker>
          </div>
          <h1 className="editable-display mt-6 text-[clamp(2rem,5vw,4.5rem)] font-black uppercase leading-[0.9] tracking-[-0.035em] text-[var(--slot4-page-text)]">
            {post.title}
          </h1>
        </>
      )}

      {/* Quick-facts strip */}
      <div className="mt-8 grid gap-0 divide-y divide-[var(--editable-hairline)] border-y border-[var(--editable-hairline)] sm:grid-cols-4 sm:divide-y-0 sm:divide-x">
        {[
          ['Location', address || '—', MapPin],
          ['Phone', phone || '—', Phone],
          ['Hours', hours || 'By appointment', Clock],
          ['Verified', 'Desk-reviewed', ShieldCheck],
        ].map(([label, value, Icon]: any) => (
          <div key={label} className="flex items-center gap-4 px-5 py-5 sm:px-6">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--editable-hairline)] text-[var(--slot4-accent)]">
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="editable-eyebrow text-[var(--slot4-muted-text)]">{label}</p>
              <p className="mt-1 truncate text-sm font-semibold text-[var(--slot4-page-text)]">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[7fr_5fr]">
        {/* Body */}
        <article className="min-w-0">
          {leadText(post) ? (
            <p className={`${dc.type.lead} mb-10`}>{leadText(post)}</p>
          ) : null}
          <h2 className="editable-display text-3xl font-bold uppercase tracking-[-0.03em] text-[var(--slot4-page-text)] sm:text-4xl">
            About this record
          </h2>
          <BodyContent post={post} />
          {post.tags?.length ? (
            <div className="mt-8 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className={dc.badge.metaChip}>
                  <Tag className="h-3 w-3" /> {tag}
                </span>
              ))}
            </div>
          ) : null}
          {images.length > 1 ? (
            <section className="mt-14">
              <p className="editable-eyebrow text-[var(--slot4-accent)]">Photo gallery</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {images.slice(1, 7).map((image, i) => (
                  <img
                    key={i}
                    src={image}
                    alt=""
                    className="aspect-[4/3] rounded-[16px] border border-[var(--editable-hairline)] object-cover"
                  />
                ))}
              </div>
            </section>
          ) : null}

          {mapSrc ? (
            <section className="mt-14">
              <p className="editable-eyebrow text-[var(--slot4-accent)]">Location</p>
              <div className="mt-5 overflow-hidden rounded-[20px] border border-[var(--editable-border)]">
                <iframe src={mapSrc} title="Map" loading="lazy" className="h-80 w-full border-0" />
              </div>
            </section>
          ) : null}
        </article>

        {/* Sticky sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[24px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-7">
            <p className="editable-eyebrow text-[var(--slot4-accent)]">Contact</p>
            <div className="mt-5 grid gap-3 text-sm">
              {address ? (
                <ContactRow icon={MapPin} label="Address" value={address} />
              ) : null}
              {phone ? <ContactRow icon={Phone} label="Phone" value={phone} href={`tel:${phone}`} /> : null}
              {email ? <ContactRow icon={Mail} label="Email" value={email} href={`mailto:${email}`} /> : null}
              {website ? (
                <ContactRow icon={Globe2} label="Website" value={website} href={website} external />
              ) : null}
              {hours ? <ContactRow icon={Clock} label="Hours" value={hours} /> : null}
            </div>
            {website ? (
              <a
                href={website}
                target="_blank"
                rel="noreferrer"
                className={`mt-7 w-full ${dc.button.primary}`}
              >
                Visit website <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : null}
          </div>

          <div className="rounded-[24px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-7">
            <p className="editable-eyebrow text-[var(--slot4-accent)]">Trust</p>
            <div className="mt-5 grid gap-4">
              {[
                ['Desk-verified before publish', ShieldCheck],
                ['Contact confirmed by editors', CheckCircle2],
                ['Reviewed by the community', Layers],
              ].map(([label, Icon]: any) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--slot4-accent)]" />
                  <span className="text-sm leading-6 text-[var(--slot4-page-text)]/90">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Ads slot="sidebar" size={sidebarSize} showLabel className="w-full" />
          </div>
        </aside>
      </div>

      <RelatedStrip task="listing" related={related} />
    </section>
  )
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: any
  label: string
  value: string
  href?: string
  external?: boolean
}) {
  const inner = (
    <>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--editable-hairline)] text-[var(--slot4-accent)]">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <div className="min-w-0">
        <p className="editable-eyebrow text-[var(--slot4-muted-text)]">{label}</p>
        <p className="mt-1 truncate text-sm font-medium text-[var(--slot4-page-text)]">{value}</p>
      </div>
    </>
  )
  if (!href)
    return <div className="flex items-center gap-3">{inner}</div>
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="flex items-center gap-3 rounded-xl border border-transparent px-2 py-1.5 -mx-2 -my-1.5 transition-colors hover:border-[var(--slot4-accent)]/40 hover:bg-[var(--slot4-surface-bg)]"
    >
      {inner}
    </a>
  )
}

/* ================================================================
   Classified
   ================================================================ */
function ClassifiedDetail({ post, related }: { post: SitePost; related: SitePost[] }) {
  const images = getImages(post)
  const price = getField(post, ['price', 'amount', 'budget'])
  const location = getField(post, ['location', 'address', 'city'])
  const condition = getField(post, ['condition', 'availability', 'type'])
  const phone = getField(post, ['phone', 'telephone', 'mobile'])
  const email = getField(post, ['email'])
  const website = getField(post, ['website', 'url'])
  return (
    <>
      <section className={`${dc.shell.wide} py-16 sm:py-20`}>
        <BackLink task="classified" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[5fr_7fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[24px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-7">
              <Kicker task="classified">Notice</Kicker>
              <h1 className="editable-display mt-4 text-3xl font-bold uppercase tracking-[-0.02em] text-[var(--slot4-page-text)]">
                {post.title}
              </h1>
              <p className="editable-display mt-6 text-5xl font-black tracking-[-0.03em] text-[var(--slot4-accent)]">
                {price || 'Open'}
              </p>
              <div className="mt-6 space-y-2.5">
                {condition ? <BadgeLine label="Condition" value={condition} /> : null}
                {location ? <BadgeLine label="Location" value={location} /> : null}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                {phone ? (
                  <a href={`tel:${phone}`} className={dc.button.primary}>
                    <Phone className="h-4 w-4" /> Call
                  </a>
                ) : null}
                {email ? (
                  <a href={`mailto:${email}`} className={dc.button.secondary}>
                    <Mail className="h-4 w-4" /> Email
                  </a>
                ) : null}
              </div>
            </div>
          </aside>
          <article className="min-w-0">
            <ImageStrip images={images} label="Offer imagery" large />
            <BodyContent post={post} />
            <ContactAction website={website} phone={phone} email={email} />
          </article>
        </div>
      </section>
      <RelatedStrip task="classified" related={related} />
    </>
  )
}

/* ================================================================
   Image
   ================================================================ */
function ImageDetail({ post, related }: { post: SitePost; related: SitePost[] }) {
  const images = getImages(post)
  const gallery = images.length ? images : ['/placeholder.svg?height=900&width=1200']
  return (
    <>
      <section className={`${dc.shell.wide} py-16 sm:py-20`}>
        <BackLink task="image" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[7fr_5fr]">
          <div className="columns-1 gap-5 [column-fill:_balance] sm:columns-2">
            {gallery.map((image, index) => (
              <figure
                key={`${image}-${index}`}
                className="mb-5 break-inside-avoid overflow-hidden rounded-[20px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)]"
              >
                <img src={image} alt="" className="w-full object-cover" />
              </figure>
            ))}
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className={dc.badge.pill}>
              <Camera className="h-3.5 w-3.5 text-[var(--slot4-accent)]" /> Visual
            </div>
            <h1 className="editable-display mt-6 text-[clamp(2rem,4vw,3.75rem)] font-black uppercase leading-[0.9] tracking-[-0.035em] text-[var(--slot4-page-text)]">
              {post.title}
            </h1>
            {leadText(post) ? <p className={`${dc.type.lead} mt-6`}>{leadText(post)}</p> : null}
            <BodyContent post={post} compact />
          </aside>
        </div>
      </section>
      <RelatedStrip task="image" related={related} />
    </>
  )
}

/* ================================================================
   Bookmark
   ================================================================ */
function BookmarkDetail({ post, related }: { post: SitePost; related: SitePost[] }) {
  const website = getField(post, ['website', 'url', 'link'])
  return (
    <>
      <article className={`${dc.shell.narrow} py-16 sm:py-20`}>
        <BackLink task="sbm" />
        <div className="mt-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--editable-border)] bg-[var(--tk-accent-soft)] text-[var(--tk-accent)]">
          <Bookmark className="h-7 w-7" />
        </div>
        <div className="mt-6">
          <Kicker task="sbm">Collection</Kicker>
        </div>
        <h1 className="editable-display mt-4 text-[clamp(2rem,5vw,4.5rem)] font-black uppercase leading-[0.9] tracking-[-0.035em] text-[var(--slot4-page-text)]">
          {post.title}
        </h1>
        {leadText(post) ? <p className={`${dc.type.lead} mt-6`}>{leadText(post)}</p> : null}
        {website ? (
          <Link href={website} target="_blank" rel="noreferrer" className={`mt-8 ${dc.button.primary}`}>
            Open link <ExternalLink className="h-4 w-4" />
          </Link>
        ) : null}
        <BodyContent post={post} />
      </article>
      <RelatedStrip task="sbm" related={related} />
    </>
  )
}

/* ================================================================
   PDF (Reference Library) — document workspace
   The article column contains NO <img>. Photo galleries are prohibited.
   Sidebar document glyph is rendered as a display-face character.
   One Ads slot="article-bottom" before the related strip.
   ================================================================ */
function PdfDetail({ post, related }: { post: SitePost; related: SitePost[] }) {
  const fileUrl = getField(post, ['fileUrl', 'pdfUrl', 'documentUrl', 'url'])
  const format = getField(post, ['format', 'fileType']) || 'REF'
  const category = categoryOf(post, 'Reference')
  const seed = post.slug || post.id || post.title || 'pdf'
  const articleBottomSize = pickSize('article-bottom', seed)

  const sections = ((): string[] => {
    const content = getContent(post)
    const raw = content.sections
    if (Array.isArray(raw)) return raw.filter((v): v is string => typeof v === 'string').slice(0, 6)
    return ['Overview', 'Key figures', 'Methodology', 'References']
  })()

  return (
    <section className={`${dc.shell.wide} py-14 sm:py-20`}>
      <BackLink task="pdf" />

      {/* Header — display type as centerpiece */}
      <div className="mt-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className={dc.badge.accentPill}>Reference</span>
          <span className={dc.badge.metaChip}>{format}</span>
          <span className={dc.badge.metaChip}>{category}</span>
        </div>
        <h1 className="editable-display mt-8 text-[clamp(2.5rem,7vw,7rem)] font-black uppercase leading-[0.88] tracking-[-0.04em] text-[var(--slot4-page-text)]">
          {post.title}
        </h1>
      </div>

      {leadText(post) ? (
        <blockquote className="mt-10 max-w-3xl border-l-[3px] border-[var(--slot4-accent)] pl-6 text-xl leading-[1.55] text-[var(--slot4-page-text)] sm:text-2xl">
          {leadText(post)}
        </blockquote>
      ) : null}

      {/* Primary CTAs */}
      {fileUrl ? (
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={fileUrl} target="_blank" rel="noreferrer" className={dc.button.primary}>
            Download <Download className="h-4 w-4" />
          </a>
          <a href={fileUrl} target="_blank" rel="noreferrer" className={dc.button.secondary}>
            Open in new tab <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      ) : null}

      {/* Document preview — centerpiece */}
      {fileUrl ? (
        <div className="mt-12 overflow-hidden rounded-[24px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)]">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--editable-hairline)] p-5">
            <span className="editable-eyebrow text-[var(--slot4-accent)]">Preview</span>
            <a href={fileUrl} target="_blank" rel="noreferrer" className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--slot4-accent)] hover:text-white">
              Download →
            </a>
          </div>
          <iframe
            src={`${fileUrl}#toolbar=0&navpanes=0&scrollbar=0`}
            title={post.title}
            className="h-[78vh] min-h-[520px] w-full bg-[var(--slot4-media-bg)]"
          />
        </div>
      ) : null}

      {/* Two-column body */}
      <div className="mt-16 grid gap-10 lg:grid-cols-[7fr_5fr]">
        <article className="min-w-0">
          <h2 className="editable-display text-3xl font-bold uppercase tracking-[-0.03em] text-[var(--slot4-page-text)] sm:text-4xl">
            About this reference
          </h2>
          <BodyContent post={post} />
          {post.tags?.length ? (
            <div className="mt-8 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className={dc.badge.metaChip}>
                  <Tag className="h-3 w-3" /> {tag}
                </span>
              ))}
            </div>
          ) : null}

          {/* Repeated CTA callout */}
          {fileUrl ? (
            <div className="mt-12 rounded-[24px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-8">
              <p className="editable-eyebrow text-[var(--slot4-accent)]">Take it with you</p>
              <p className="mt-4 editable-display text-2xl font-bold uppercase tracking-[-0.02em] text-[var(--slot4-page-text)] sm:text-3xl">
                Download the full reference.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={fileUrl} target="_blank" rel="noreferrer" className={dc.button.primary}>
                  Download {format} <Download className="h-4 w-4" />
                </a>
                <a href={fileUrl} target="_blank" rel="noreferrer" className={dc.button.secondary}>
                  Open in new tab <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          ) : null}

          {/* Article-bottom ad, inside the article column, before related strip */}
          <div className="mt-14">
            <Ads slot="article-bottom" size={articleBottomSize} showLabel className="w-full" />
          </div>
        </article>

        {/* Sticky sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          {sections.length ? (
            <div className="rounded-[24px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-7">
              <p className="editable-eyebrow text-[var(--slot4-accent)]">What’s inside</p>
              <ul className="mt-5 grid gap-3">
                {sections.map((section, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[var(--slot4-page-text)]/90">
                    <span className="editable-mono text-[10px] pt-1 text-[var(--slot4-muted-text)]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{section}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>

      <PdfRelatedStrip related={related} />
    </section>
  )
}

/* ================================================================
   Profile
   ================================================================ */
function ProfileDetail({ post, related }: { post: SitePost; related: SitePost[] }) {
  const images = getImages(post)
  const role = getField(post, ['role', 'designation', 'company', 'location'])
  const website = getField(post, ['website', 'url'])
  const email = getField(post, ['email'])
  return (
    <>
      <section className={`${dc.shell.wide} py-16 sm:py-20`}>
        <BackLink task="profile" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[5fr_7fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[24px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-8 text-center">
              <div className="mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border border-[var(--editable-hairline)] bg-[var(--slot4-page-bg)]">
                {images[0] ? (
                  <img src={images[0]} alt="" className="h-full w-full object-cover" />
                ) : (
                  <UserRound className="h-14 w-14 text-[var(--slot4-muted-text)]" />
                )}
              </div>
              <h1 className="editable-display mt-6 text-2xl font-bold tracking-[-0.02em] text-[var(--slot4-page-text)]">
                {post.title}
              </h1>
              {role ? (
                <p className="mt-2 editable-eyebrow text-[var(--slot4-accent)]">{role}</p>
              ) : null}
              <ContactAction website={website} email={email} bare />
            </div>
          </aside>
          <article className="min-w-0">
            <Kicker task="profile">Profile</Kicker>
            <h2 className="editable-display mt-4 text-3xl font-bold uppercase tracking-[-0.02em] text-[var(--slot4-page-text)] sm:text-4xl">
              About
            </h2>
            <BodyContent post={post} />
            <ImageStrip images={images.slice(1)} label="Gallery" />
          </article>
        </div>
      </section>
      <RelatedStrip task="profile" related={related} />
    </>
  )
}

/* ================================================================
   Shared building blocks
   ================================================================ */
function BodyContent({ post, compact = false }: { post: SitePost; compact?: boolean }) {
  return (
    <div
      className={`article-content mt-8 max-w-none ${compact ? 'text-[15px] leading-[1.7]' : 'text-[1.05rem] leading-[1.75]'} text-[var(--slot4-page-text)]/90`}
      dangerouslySetInnerHTML={{ __html: formatPlainText(getBody(post)) }}
    />
  )
}

function ImageStrip({ images, label, large = false }: { images: string[]; label: string; large?: boolean }) {
  if (!images.length) return null
  return (
    <section className="mt-12">
      <p className="editable-eyebrow text-[var(--slot4-accent)]">{label}</p>
      <div className={`mt-5 grid gap-3 ${large ? 'sm:grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
        {images.slice(0, large ? 4 : 8).map((image, index) => (
          <img
            key={`${image}-${index}`}
            src={image}
            alt=""
            className="aspect-[4/3] rounded-[16px] border border-[var(--editable-hairline)] object-cover"
          />
        ))}
      </div>
    </section>
  )
}

function ContactAction({
  website,
  phone,
  email,
  bare = false,
}: {
  website?: string
  phone?: string
  email?: string
  bare?: boolean
}) {
  if (!website && !phone && !email) return null
  const buttons = (
    <div className={`flex flex-wrap gap-2.5 ${bare ? 'justify-center' : ''}`}>
      {website ? (
        <Link href={website} target="_blank" rel="noreferrer" className={dc.button.primary}>
          Website <ExternalLink className="h-4 w-4" />
        </Link>
      ) : null}
      {phone ? (
        <a href={`tel:${phone}`} className={dc.button.secondary}>
          <Phone className="h-4 w-4" /> Call
        </a>
      ) : null}
      {email ? (
        <a href={`mailto:${email}`} className={dc.button.secondary}>
          <Mail className="h-4 w-4" /> Email
        </a>
      ) : null}
    </div>
  )
  if (bare) return <div className="mt-6">{buttons}</div>
  return (
    <div className="mt-10 rounded-[20px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-6">
      <p className="editable-eyebrow text-[var(--slot4-accent)]">Contact</p>
      <div className="mt-4">{buttons}</div>
    </div>
  )
}

function BadgeLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--editable-hairline)] bg-[var(--slot4-surface-bg)] px-4 py-3 text-sm">
      <span className="editable-eyebrow text-[var(--slot4-muted-text)]">{label}</span>
      <span className="font-semibold text-[var(--slot4-page-text)]">{value}</span>
    </div>
  )
}

/* Related strip — image-based for most tasks */
function RelatedStrip({ task, related }: { task: TaskKey; related: SitePost[] }) {
  if (!related.length) return null
  const taskConfig = getTaskConfig(task)
  const label = displayTaskLabel(task, taskConfig?.label)
  return (
    <section className="mt-20 border-t border-[var(--editable-hairline)] pt-16">
      <div className="flex items-end justify-between gap-4 border-b border-[var(--editable-hairline)] pb-8">
        <div>
          <p className="editable-eyebrow text-[var(--slot4-accent)]">Related</p>
          <h2 className={`mt-3 ${dc.type.sectionTitle}`}>More {label}.</h2>
        </div>
        <Link href={taskConfig?.route || '/'} className={dc.button.link}>
          See all <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((item) => (
          <RelatedCard key={item.id || item.slug} task={task} post={item} />
        ))}
      </div>
    </section>
  )
}

function RelatedCard({ task, post }: { task: TaskKey; post: SitePost }) {
  const image = getImages(post)[0]
  const href = `${getTaskConfig(task)?.route || `/${task}`}/${post.slug}`
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-[20px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] transition-colors duration-500 hover:border-[var(--slot4-accent)]"
    >
      <div className="aspect-[4/3] overflow-hidden bg-[var(--slot4-media-bg)]">
        {image ? (
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <FileText className="h-7 w-7 text-[var(--slot4-muted-text)]" />
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="line-clamp-2 text-base font-bold leading-tight tracking-[-0.02em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--slot4-soft-muted-text)]">
          {stripHtml(summaryText(post))}
        </p>
      </div>
    </Link>
  )
}

/* Related strip for PDF — document glyph, no hero photography */
function PdfRelatedStrip({ related }: { related: SitePost[] }) {
  if (!related.length) return null
  const config = getTaskConfig('pdf')
  return (
    <section className="mt-20 border-t border-[var(--editable-hairline)] pt-16">
      <div className="flex items-end justify-between gap-4 border-b border-[var(--editable-hairline)] pb-8">
        <div>
          <p className="editable-eyebrow text-[var(--slot4-accent)]">Related</p>
          <h2 className={`mt-3 ${dc.type.sectionTitle}`}>More references.</h2>
        </div>
        <Link href={config?.route || '/pdf'} className={dc.button.link}>
          See all <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => {
          const format = getField(item, ['format', 'fileType']) || 'REF'
          const size = getField(item, ['fileSize', 'size']) || '—'
          const href = `${config?.route || '/pdf'}/${item.slug}`
          return (
            <Link
              key={item.id || item.slug}
              href={href}
              className="group flex flex-col rounded-[20px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-6 transition-colors duration-500 hover:border-[var(--slot4-accent)]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="editable-display text-4xl font-black tracking-[-0.04em] text-[var(--slot4-accent)]">
                  {format.slice(0, 3).toUpperCase()}
                </span>
                <span className={dc.badge.metaChip}>{size}</span>
              </div>
              <h3 className="mt-6 line-clamp-3 text-lg font-bold leading-tight tracking-[-0.02em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
                {item.title}
              </h3>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
