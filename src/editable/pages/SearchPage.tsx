import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Filter, Search } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { fetchSiteFeed } from '@/lib/site-connector'
import { getPostTaskKey } from '@/lib/task-data'
import { getMockPostsForTask } from '@/lib/mock-posts'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { toPlainText } from '@/editable/cards/PostCards'
import { pagesContent } from '@/editable/content/pages.content'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { displayTaskLabel } from '@/editable/content/tasks.config'

export const revalidate = 3

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/search',
    title: pagesContent.search.metadata.title,
    description: pagesContent.search.metadata.description,
  })
}

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, ' ')
const compactText = (value: unknown) =>
  typeof value === 'string' ? stripHtml(value).replace(/\s+/g, ' ').trim().toLowerCase() : ''
const getContent = (post: SitePost) =>
  post.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
const compactRaw = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
const getImage = (post: SitePost) => {
  const content = getContent(post)
  const media = Array.isArray(post.media) ? post.media.find((item) => typeof item?.url === 'string')?.url : ''
  const images = Array.isArray(content.images)
    ? (content.images.find((item) => typeof item === 'string') as string | undefined)
    : ''
  return (
    media ||
    compactRaw(content.featuredImage) ||
    compactRaw(content.image) ||
    compactRaw(content.thumbnail) ||
    images ||
    ''
  )
}
const summaryOf = (post: SitePost) => {
  const content = getContent(post)
  return toPlainText(
    (typeof post.summary === 'string' && post.summary) ||
      compactRaw(content.description) ||
      compactRaw(content.excerpt) ||
      compactRaw(content.body) ||
      '',
  )
}

const matches = (post: SitePost, query: string, category: string, task: string) => {
  const content = getContent(post)
  const typeText = compactText(content.type)
  if (typeText === 'comment') return false
  const derivedTask = getPostTaskKey(post) || typeText
  if (task && derivedTask !== task) return false
  const categoryText = compactText(content.category)
  const tagsText = compactText(Array.isArray(post.tags) ? post.tags.join(' ') : '')
  if (category && !(categoryText || tagsText).includes(category)) return false
  if (!query) return true
  return [
    post.title,
    post.summary,
    content.description,
    content.body,
    content.excerpt,
    content.category,
    Array.isArray(post.tags) ? post.tags.join(' ') : '',
  ].some((value) => compactText(value).includes(query))
}

function SearchResultCard({ post, index }: { post: SitePost; index: number }) {
  const task = getPostTaskKey(post) as TaskKey | null
  const taskRoute = SITE_CONFIG.tasks.find((item) => item.key === task)?.route
  const href = `${taskRoute || `/${task || 'article'}`}/${post.slug}`
  const image = getImage(post)
  const summary = summaryOf(post)
  const label = task
    ? displayTaskLabel(task, SITE_CONFIG.tasks.find((item) => item.key === task)?.label)
    : 'Entry'
  const isPdf = task === 'pdf'

  return (
    <Link
      href={href}
      className="group flex items-start gap-6 border-b border-[var(--editable-hairline)] py-8 transition-colors hover:border-[var(--slot4-accent)]"
    >
      <span className="editable-display shrink-0 text-4xl font-black leading-[0.85] text-[var(--slot4-muted-text)]/60 group-hover:text-[var(--slot4-accent)] sm:text-5xl">
        {String(index + 1).padStart(2, '0')}
      </span>

      {!isPdf && image ? (
        <img
          src={image}
          alt=""
          className="hidden h-24 w-32 shrink-0 rounded-[12px] border border-[var(--editable-hairline)] object-cover sm:block"
        />
      ) : null}

      <div className="min-w-0 flex-1">
        <span className="editable-eyebrow text-[var(--slot4-accent)]">{label}</span>
        <h2 className="mt-2 line-clamp-2 text-2xl font-bold leading-tight tracking-[-0.02em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)] sm:text-3xl">
          {post.title}
        </h2>
        {summary ? (
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-[var(--slot4-soft-muted-text)] sm:text-base">
            {summary}
          </p>
        ) : null}
      </div>

      <ArrowUpRight className="hidden h-6 w-6 shrink-0 self-center text-[var(--slot4-page-text)] transition-transform duration-500 group-hover:translate-x-1 group-hover:text-[var(--slot4-accent)] sm:block" />
    </Link>
  )
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string; category?: string; task?: string; master?: string }>
}) {
  const resolved = (await searchParams) || {}
  const query = (resolved.q || '').trim()
  const normalized = query.toLowerCase()
  const category = (resolved.category || '').trim().toLowerCase()
  const task = (resolved.task || '').trim().toLowerCase()
  const useMaster = resolved.master !== '0'
  const feed = await fetchSiteFeed(
    useMaster ? 1000 : 300,
    useMaster ? { fresh: true, category: category || undefined, task: task || undefined } : undefined,
  )
  const posts = feed?.posts?.length
    ? feed.posts
    : useMaster
    ? []
    : SITE_CONFIG.tasks.filter((item) => item.enabled).flatMap((item) => getMockPostsForTask(item.key))
  const results = posts.filter((post) => matches(post, normalized, category, task)).slice(0, normalized ? 80 : 40)
  const enabledTasks = SITE_CONFIG.tasks.filter((item) => item.enabled)

  return (
    <EditableSiteShell>
      <main>
        {/* Hero — the search field is the focal element */}
        <section className={`${dc.shell.wide} py-16 sm:py-24`}>
          <p className="editable-eyebrow text-[var(--slot4-accent)]">{pagesContent.search.hero.badge}</p>
          <h1 className="mt-8 editable-display text-[clamp(2.5rem,6vw,6rem)] font-black uppercase leading-[0.9] tracking-[-0.04em] text-[var(--slot4-page-text)]">
            {pagesContent.search.hero.title}
          </h1>
          <p className={`${dc.type.lead} mt-6 max-w-3xl`}>{pagesContent.search.hero.description}</p>

          <form action="/search" className="mt-12">
            <input type="hidden" name="master" value="1" />
            <div className="flex items-center gap-4 border-b border-[var(--editable-border)] pb-3">
              <Search className="h-7 w-7 shrink-0 text-[var(--slot4-accent)]" />
              <input
                name="q"
                defaultValue={query}
                placeholder={pagesContent.search.hero.placeholder}
                className="min-w-0 flex-1 bg-transparent text-2xl font-medium text-[var(--slot4-page-text)] outline-none placeholder:text-[var(--slot4-muted-text)] sm:text-3xl"
                autoFocus={!query}
              />
              <button
                type="submit"
                className="rounded-full bg-[var(--slot4-accent)] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--slot4-on-accent)] transition-colors hover:bg-white"
              >
                Search
              </button>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="editable-eyebrow text-[var(--slot4-muted-text)]">
                <Filter className="mr-1 inline h-3.5 w-3.5" /> Filter
              </span>
              <input
                name="category"
                defaultValue={category}
                placeholder="Category"
                className="rounded-full border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--slot4-page-text)] outline-none focus:border-[var(--slot4-accent)]"
              />
              <select
                name="task"
                defaultValue={task}
                className="rounded-full border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--slot4-page-text)] outline-none focus:border-[var(--slot4-accent)]"
              >
                <option value="">All types</option>
                {enabledTasks.map((item) => (
                  <option key={item.key} value={item.key}>
                    {displayTaskLabel(item.key, item.label)}
                  </option>
                ))}
              </select>
            </div>
          </form>
        </section>

        {/* Results */}
        <section className={`${dc.shell.wide} pb-24`}>
          <div className="flex items-end justify-between gap-4 border-b border-[var(--editable-hairline)] pb-6">
            <div>
              <p className="editable-mono text-[var(--slot4-muted-text)]">{results.length} results</p>
              <h2 className={`mt-3 ${dc.type.sectionTitle}`}>
                {query ? `“${query}”.` : pagesContent.search.resultsTitle + '.'}
              </h2>
            </div>
            <Link href="/" className={dc.button.link}>
              Home <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {results.length ? (
            <div className="mt-4">
              {results.map((post, index) => (
                <SearchResultCard key={post.id || post.slug} post={post} index={index} />
              ))}
            </div>
          ) : (
            <div className="mt-16 rounded-[24px] border border-dashed border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-12 text-center">
              <p className="editable-display text-3xl font-bold uppercase tracking-[-0.02em] text-[var(--slot4-page-text)]">
                Nothing matched.
              </p>
              <p className="mt-3 text-sm text-[var(--slot4-muted-text)]">
                Try a broader keyword, a different category, or open a shelf directly.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {enabledTasks.map((item) => (
                  <Link
                    key={item.key}
                    href={item.route}
                    className="rounded-full border border-[var(--editable-border)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--slot4-page-text)] transition-colors hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)]"
                  >
                    {displayTaskLabel(item.key, item.label)}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </EditableSiteShell>
  )
}
