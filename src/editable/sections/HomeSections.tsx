import Link from 'next/link'
import { ArrowUpRight, Search, MapPin, FileDown, ShieldCheck, Layers } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import {
  getEditableCategory,
  getEditableExcerpt,
  getEditablePostImage,
  postHref,
} from '@/editable/cards/PostCards'
import { EditableReveal } from '@/editable/shell/EditableReveal'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { displayTaskLabel } from '@/editable/content/tasks.config'
import { EditableHeroCollage } from '@/editable/sections/EditableHeroCollage'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  const out: SitePost[] = []
  for (const post of posts) {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(post)
  }
  return out
}

function latestPostImages(posts: SitePost[], max = 4) {
  const seen = new Set<string>()
  const out: string[] = []
  for (const post of posts) {
    const img = getEditablePostImage(post)
    if (!img || img.includes('placeholder') || seen.has(img)) continue
    seen.add(img)
    out.push(img)
    if (out.length >= max) break
  }
  return out
}

/* ================================================================
   HERO — massive display word, hero collage bleeds right, split 7/5
   ================================================================ */
export function EditableHomeHero({ primaryTask, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const heroImages = latestPostImages(pool)
  const kicker = pagesContent.home.hero.badge
  const [firstLine, secondLine] = pagesContent.home.hero.title || ['Find the record.', 'Keep the reference.']
  const description = pagesContent.home.hero.description
  const primaryLabel = displayTaskLabel(primaryTask, SITE_CONFIG.tasks.find((t) => t.key === primaryTask)?.label)

  return (
    <section className="relative overflow-hidden pt-8 pb-24 sm:pt-14 sm:pb-32 lg:pt-16 lg:pb-40">
      <div className={dc.shell.wide}>
        <EditableReveal>
          <p className="editable-eyebrow text-[var(--slot4-accent)]">{kicker}</p>
        </EditableReveal>

        <div className="mt-6 grid gap-10 lg:grid-cols-[7fr_5fr] lg:items-end">
          {/* left: display word title */}
          <EditableReveal index={1}>
            <h1 className="editable-display text-[clamp(3rem,10vw,10rem)] font-black uppercase leading-[0.85] tracking-[-0.045em] text-[var(--slot4-page-text)]">
              <span className="block">{firstLine}</span>
              <span className="block text-[var(--slot4-accent)]">{secondLine}</span>
            </h1>
          </EditableReveal>

          {/* right: image collage in framed panel */}
          <EditableReveal index={2}>
            <div className="relative h-[420px] w-full overflow-hidden rounded-[24px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] sm:h-[480px] lg:h-[540px]">
              <EditableHeroCollage images={heroImages} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,17,22,0.2)_0%,rgba(15,17,22,0.55)_100%)]" />
              <div className="absolute inset-x-6 bottom-6 flex items-center justify-between">
                <span className="editable-eyebrow text-white/85">Latest to the shelf</span>
                <span className="editable-mono text-[10px] text-white/70">Auto-rotating</span>
              </div>
            </div>
          </EditableReveal>
        </div>

        {/* Description + search under the split */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-start">
          <EditableReveal index={3}>
            <p className={dc.type.lead}>{description}</p>
          </EditableReveal>

          <EditableReveal index={4} className="w-full">
            <form
              action="/search"
              className="flex w-full overflow-hidden rounded-full border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)]"
            >
              <div className="flex flex-1 items-center gap-3 pl-6">
                <Search className="h-5 w-5 shrink-0 text-[var(--slot4-accent)]" />
                <input
                  name="q"
                  placeholder={pagesContent.home.hero.searchPlaceholder}
                  className="w-full bg-transparent py-4 text-sm font-medium text-[var(--slot4-page-text)] outline-none placeholder:text-[var(--slot4-muted-text)]"
                />
              </div>
              <button className="shrink-0 rounded-full bg-[var(--slot4-accent)] px-6 text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--slot4-on-accent)] transition-colors hover:bg-white sm:px-8">
                Search shelf
              </button>
            </form>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={pagesContent.home.hero.primaryCta.href} className={dc.button.primary}>
                {pagesContent.home.hero.primaryCta.label} <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href={pagesContent.home.hero.secondaryCta.href} className={dc.button.secondary}>
                {pagesContent.home.hero.secondaryCta.label}
              </Link>
              <span className="ml-auto self-center editable-eyebrow text-[var(--slot4-muted-text)]">
                Focus / {primaryLabel}
              </span>
            </div>
          </EditableReveal>
        </div>
      </div>

      {/* Marquee tickers — reference-style structural interrupt */}
      <div className="mt-24 border-y border-[var(--editable-hairline)] bg-[var(--slot4-panel-bg)] py-6 overflow-hidden">
        <div className="editable-marquee-track editable-display text-[clamp(2rem,5vw,4rem)] font-black uppercase tracking-[-0.03em] text-[var(--slot4-page-text)]/85">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-16">
              <span>Verified records</span>
              <span className="text-[var(--slot4-accent)]">✦</span>
              <span>Open-format references</span>
              <span className="text-[var(--slot4-accent)]">✦</span>
              <span>Editorial review</span>
              <span className="text-[var(--slot4-accent)]">✦</span>
              <span>Local first</span>
              <span className="text-[var(--slot4-accent)]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================================================================
   RAIL — horizontal snap rail with left-aligned header + right action
   ================================================================ */
export function EditableStoryRail({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((s) => s.posts)]).slice(0, 10)
  if (!pool.length) return null

  return (
    <section className={`${dc.shell.wide} py-16 sm:py-20`}>
      <EditableReveal>
        <div className="flex items-end justify-between gap-6 border-b border-[var(--editable-hairline)] pb-8">
          <div>
            <p className="editable-eyebrow text-[var(--slot4-accent)]">Fresh onto the shelf</p>
            <h2 className={`mt-3 ${dc.type.sectionTitle}`}>Newest entries — this week.</h2>
          </div>
          <Link href={primaryRoute} className={dc.button.link}>
            See all <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </EditableReveal>

      <div className={`mt-10 ${dc.layout.rail}`}>
        {pool.map((post, i) => (
          <EditableReveal
            key={post.id || post.slug || i}
            index={i}
            className={dc.layout.railCard}
          >
            <Link
              href={postHref(primaryTask, post, primaryRoute)}
              className={`group block overflow-hidden ${dc.surface.card} ${dc.motion.lift}`}
            >
              <div className={`${dc.media.frameFull} aspect-[4/5]`}>
                <img
                  src={getEditablePostImage(post)}
                  alt={post.title}
                  className={`h-full w-full object-cover ${dc.motion.zoom}`}
                />
                <span className="absolute left-4 top-4 editable-mono text-[10px] text-white/85">
                  №{String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="p-5">
                <p className="editable-eyebrow text-[var(--slot4-accent)]">{getEditableCategory(post)}</p>
                <h3 className="mt-3 line-clamp-2 text-lg font-bold leading-tight tracking-[-0.02em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
                  {post.title}
                </h3>
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-[var(--slot4-soft-muted-text)]">
                  {getEditableExcerpt(post, 110)}
                </p>
              </div>
            </Link>
          </EditableReveal>
        ))}
      </div>
    </section>
  )
}

/* ================================================================
   ASYMMETRIC FEATURE — 7/5 split editorial with one feature + list
   ================================================================ */
export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((s) => s.posts)])
  if (!pool.length) return null
  const feature = pool[0]
  const sidebar = pool.slice(1, 5)

  return (
    <section className={`${dc.shell.wide} py-20 sm:py-24 lg:py-28`}>
      <EditableReveal>
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--editable-hairline)] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="editable-eyebrow text-[var(--slot4-accent)]">Featured</p>
            <h2 className={`mt-3 ${dc.type.sectionTitle}`}>Front of the shelf.</h2>
          </div>
          <p className="max-w-md text-sm text-[var(--slot4-muted-text)]">
            The editor’s pick from this week — one long-form record above, four supporting entries beside.
          </p>
        </div>
      </EditableReveal>

      <div className="mt-10 grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-stretch">
        <EditableReveal index={1}>
          <Link
            href={postHref(primaryTask, feature, primaryRoute)}
            className={`group relative block h-full overflow-hidden ${dc.surface.card} ${dc.motion.lift}`}
          >
            <div className={`${dc.media.frameFull} aspect-[4/5] lg:aspect-auto lg:h-full`}>
              <img
                src={getEditablePostImage(feature)}
                alt={feature.title}
                className={`h-full w-full object-cover ${dc.motion.zoom}`}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,17,22,0)_40%,rgba(15,17,22,0.88)_100%)]" />
              <div className="absolute inset-x-8 top-8 flex items-center justify-between">
                <span className={dc.badge.accentPill}>Editor’s pick</span>
                <span className="editable-mono text-[10px] text-white/80">{getEditableCategory(feature)}</span>
              </div>
              <div className="absolute inset-x-8 bottom-8">
                <h3 className="editable-display uppercase text-white font-black leading-[0.9] tracking-[-0.035em] text-[clamp(1.75rem,4vw,3.5rem)]">
                  {feature.title}
                </h3>
                <p className="mt-4 line-clamp-2 max-w-lg text-sm leading-7 text-white/80 sm:text-base">
                  {getEditableExcerpt(feature, 180)}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[var(--slot4-accent)]">
                  Open entry <ArrowUpRight className={`h-4 w-4 ${dc.motion.arrow}`} />
                </span>
              </div>
            </div>
          </Link>
        </EditableReveal>

        <div className="flex flex-col gap-0 border-t border-[var(--editable-hairline)] lg:border-none">
          {sidebar.map((post, i) => (
            <EditableReveal key={post.id || post.slug} index={i + 2}>
              <Link
                href={postHref(primaryTask, post, primaryRoute)}
                className="group grid grid-cols-[80px_1fr] items-start gap-5 border-b border-[var(--editable-hairline)] py-5 transition-colors hover:border-[var(--slot4-accent)]"
              >
                <span className="editable-display shrink-0 text-4xl font-black leading-[0.85] text-[var(--slot4-muted-text)]/60 group-hover:text-[var(--slot4-accent)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <p className="editable-eyebrow text-[var(--slot4-muted-text)]">{getEditableCategory(post)}</p>
                  <h4 className="mt-2 line-clamp-2 text-lg font-bold leading-tight tracking-[-0.02em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
                    {post.title}
                  </h4>
                </div>
              </Link>
            </EditableReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================================================================
   CATEGORIES BAND — dark full-bleed, huge display words with hover shift
   ================================================================ */
export function EditableCategoriesBand(_props: HomeSectionProps) {
  const categories = SITE_CONFIG.tasks.filter((t) => t.enabled)
  if (!categories.length) return null

  return (
    <section className="border-y border-[var(--editable-hairline)] bg-[var(--slot4-panel-bg)] py-20 sm:py-28">
      <div className={dc.shell.wide}>
        <EditableReveal>
          <div className="grid gap-6 sm:grid-cols-[6fr_4fr] sm:items-end">
            <p className="editable-eyebrow text-[var(--slot4-accent)]">Two shelves — one search</p>
            <p className="max-w-md text-sm leading-7 text-[var(--slot4-muted-text)] sm:text-right">
              Each category holds either verified directory records or reviewed references. Point-and-open.
            </p>
          </div>
        </EditableReveal>

        <div className="mt-14 divide-y divide-[var(--editable-hairline)] border-y border-[var(--editable-hairline)]">
          {categories.map((task, i) => (
            <EditableReveal key={task.key} index={i}>
              <Link
                href={task.route}
                className="group flex items-center justify-between gap-6 py-6 sm:py-8"
              >
                <div className="flex items-center gap-8">
                  <span className="editable-mono text-[11px] tabular-nums text-[var(--slot4-muted-text)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="editable-shift">
                    <span className="editable-shift__inner">
                      <span className="editable-display block text-[clamp(2.5rem,7vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.035em] text-[var(--slot4-page-text)]">
                        {displayTaskLabel(task.key, task.label)}
                      </span>
                      <span className="editable-display block text-[clamp(2.5rem,7vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.035em] text-[var(--slot4-accent)]">
                        {displayTaskLabel(task.key, task.label)}
                      </span>
                    </span>
                  </span>
                </div>
                <ArrowUpRight className="hidden h-8 w-8 shrink-0 text-[var(--slot4-page-text)] transition-transform duration-500 group-hover:-rotate-45 group-hover:text-[var(--slot4-accent)] sm:block" />
              </Link>
            </EditableReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================================================================
   INDEX LIST — text-first, big numeral, editorial rhythm (grid break)
   ================================================================ */
export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const sections =
    timeSections.length > 0
      ? timeSections
      : ([
          { key: 'spotlight', posts: posts.slice(0, 6), href: primaryRoute },
        ] as Pick<HomeTimeSection, 'key' | 'posts' | 'href'>[])

  const visible = sections.filter((s) => s.posts.length)
  if (!visible.length) return null

  const sectionCopy: Record<string, { eyebrow: string; title: string }> = {
    spotlight: { eyebrow: 'This week', title: 'New in the last 7 days.' },
    browse: { eyebrow: 'This month', title: 'Popular right now.' },
    index: { eyebrow: 'Evergreen', title: 'From the archive.' },
  }

  return (
    <>
      {visible.map((section, sIdx) => {
        const copy = sectionCopy[section.key] || { eyebrow: 'Discover', title: 'More to explore.' }
        const posts = section.posts.slice(0, 6)
        return (
          <section
            key={section.key}
            className={`${sIdx % 2 === 0 ? '' : 'bg-[var(--slot4-panel-bg)]'} py-20 sm:py-24`}
          >
            <div className={dc.shell.wide}>
              <EditableReveal>
                <div className="flex flex-col items-start justify-between gap-4 border-b border-[var(--editable-hairline)] pb-8 sm:flex-row sm:items-end">
                  <div>
                    <p className="editable-eyebrow text-[var(--slot4-accent)]">{copy.eyebrow}</p>
                    <h2 className={`mt-3 ${dc.type.sectionTitle}`}>{copy.title}</h2>
                  </div>
                  <Link href={section.href || primaryRoute} className={dc.button.link}>
                    Open all <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </EditableReveal>

              <div className="mt-6">
                {posts.map((post, i) => (
                  <EditableReveal key={post.id || post.slug} index={i}>
                    <Link
                      href={postHref(primaryTask, post, primaryRoute)}
                      className="group grid grid-cols-1 gap-6 border-b border-[var(--editable-hairline)] py-6 transition-colors hover:border-[var(--slot4-accent)] sm:grid-cols-[80px_1fr_240px_auto] sm:items-center sm:py-8"
                    >
                      <span className="editable-display text-4xl font-black leading-[0.85] text-[var(--slot4-muted-text)]/60 group-hover:text-[var(--slot4-accent)] sm:text-5xl">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <p className="editable-eyebrow text-[var(--slot4-muted-text)]">{getEditableCategory(post)}</p>
                        <h3 className="mt-2 line-clamp-2 text-2xl font-bold leading-tight tracking-[-0.025em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)] sm:text-3xl">
                          {post.title}
                        </h3>
                      </div>
                      <p className="hidden text-sm leading-6 text-[var(--slot4-soft-muted-text)] sm:block line-clamp-2">
                        {getEditableExcerpt(post, 130)}
                      </p>
                      <ArrowUpRight className={`h-5 w-5 justify-self-end text-[var(--slot4-page-text)] ${dc.motion.arrow}`} />
                    </Link>
                  </EditableReveal>
                ))}
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}

/* ================================================================
   STATS / TRUST BAND — 4-col on dark surface, tinted panel
   ================================================================ */
export function EditableStatsBand({ posts, timeSections }: HomeSectionProps) {
  const totalPosts = dedupePosts([...posts, ...timeSections.flatMap((s) => s.posts)]).length
  const categories = SITE_CONFIG.tasks.filter((t) => t.enabled).length
  const items = [
    { icon: MapPin, value: totalPosts, label: 'Records + references filed' },
    { icon: Layers, value: categories, label: 'Active shelves' },
    { icon: ShieldCheck, value: '100%', label: 'Desk-reviewed before publish' },
    { icon: FileDown, value: 'Open', label: 'File formats — no walled previews' },
  ]

  return (
    <section className="border-y border-[var(--editable-hairline)] bg-[var(--slot4-panel-bg)] py-16 sm:py-20">
      <div className={dc.shell.wide}>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <EditableReveal key={i} index={i}>
              <div className="flex flex-col gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--editable-border)] text-[var(--slot4-accent)]">
                  <item.icon className="h-5 w-5" />
                </span>
                <p className="editable-display text-4xl font-black leading-[0.9] tracking-[-0.03em] text-[var(--slot4-page-text)] sm:text-5xl">
                  {item.value}
                </p>
                <p className="text-sm leading-6 text-[var(--slot4-muted-text)]">{item.label}</p>
              </div>
            </EditableReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================================================================
   HOW IT WORKS — numbered rows, oversized numerals, no icon grid
   ================================================================ */
export function EditableProcess() {
  const steps = [
    {
      title: 'Draft the entry.',
      body:
        'Pick record or reference, fill the fields — location, category, hours for records; format, pages, category for references.',
    },
    {
      title: 'Send to the desk.',
      body:
        'The desk verifies contact for records or reads through the reference for the library. Nothing publishes automatically.',
    },
    {
      title: 'Files to the shelf.',
      body:
        'Approved entries file to their shelf and show up in search, on the directory list or in the library.',
    },
  ]
  return (
    <section className={`${dc.shell.wide} py-24 sm:py-32`}>
      <EditableReveal>
        <div className="grid gap-6 sm:grid-cols-[5fr_7fr] sm:items-end">
          <div>
            <p className="editable-eyebrow text-[var(--slot4-accent)]">How it works</p>
            <h2 className={`mt-3 ${dc.type.sectionTitle}`}>Three steps from draft to shelf.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[var(--slot4-muted-text)] sm:text-right">
            The desk keeps quality tight — every entry passes through a real pair of eyes before it goes live.
          </p>
        </div>
      </EditableReveal>

      <div className="mt-14 grid gap-0 border-y border-[var(--editable-hairline)]">
        {steps.map((step, i) => (
          <EditableReveal key={i} index={i}>
            <div className="grid grid-cols-[100px_1fr] items-start gap-6 border-b border-[var(--editable-hairline)] py-10 last:border-b-0 sm:grid-cols-[160px_5fr_4fr]">
              <span className="editable-display text-6xl font-black leading-[0.85] text-[var(--slot4-accent)] sm:text-7xl">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="editable-display text-2xl font-bold leading-tight tracking-[-0.02em] text-[var(--slot4-page-text)] sm:text-3xl">
                {step.title}
              </h3>
              <p className="text-sm leading-7 text-[var(--slot4-muted-text)]">{step.body}</p>
            </div>
          </EditableReveal>
        ))}
      </div>
    </section>
  )
}

/* ================================================================
   FAQ — left-aligned index rows
   ================================================================ */
export function EditableHomeFaq() {
  const faqs = [
    {
      q: 'What’s the difference between a directory record and a reference?',
      a: 'A record is a real place, business or entity with location and contact fields — searchable by category. A reference is a downloadable file — a brief, guide, or report — kept in the library for anyone to read.',
    },
    {
      q: 'Do I need an account to browse?',
      a: 'No. Browsing the directory and downloading references is open. An account is only needed to submit new records or upload new references.',
    },
    {
      q: 'How long does review take?',
      a: 'Most submissions clear the desk within a few days. Records need a verifiable contact; references need to open cleanly and match their claimed metadata.',
    },
    {
      q: 'Which file formats does the library accept?',
      a: 'Open formats only — portable text, markdown, CSV and standard readers. No proprietary or DRM-wrapped files.',
    },
  ]
  return (
    <section className={`${dc.shell.wide} py-24 sm:py-32`}>
      <EditableReveal>
        <div className="grid gap-6 border-b border-[var(--editable-hairline)] pb-8 sm:grid-cols-[5fr_7fr] sm:items-end">
          <div>
            <p className="editable-eyebrow text-[var(--slot4-accent)]">Questions</p>
            <h2 className={`mt-3 ${dc.type.sectionTitle}`}>Common ones, answered.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[var(--slot4-muted-text)] sm:text-right">
            Anything not answered here — send the desk a note through the contact form.
          </p>
        </div>
      </EditableReveal>

      <div className="mt-4">
        {faqs.map((item, i) => (
          <EditableReveal key={i} index={i}>
            <details className="group border-b border-[var(--editable-hairline)] py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <div className="flex items-center gap-6">
                  <span className="editable-mono text-[11px] tabular-nums text-[var(--slot4-muted-text)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="editable-display text-lg font-bold tracking-[-0.02em] text-[var(--slot4-page-text)] sm:text-2xl">
                    {item.q}
                  </span>
                </div>
                <span className="editable-display text-2xl font-black leading-none text-[var(--slot4-accent)] transition-transform duration-500 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-3xl pl-10 text-sm leading-7 text-[var(--slot4-muted-text)] sm:pl-16 sm:text-base">
                {item.a}
              </p>
            </details>
          </EditableReveal>
        ))}
      </div>
    </section>
  )
}

/* ================================================================
   CTA — accent on dark, oversized display CTA line
   ================================================================ */
export function EditableHomeCta() {
  const cta = pagesContent.home.cta
  return (
    <section id="get-app" className={`${dc.shell.wide} scroll-mt-24 py-24 sm:py-32`}>
      <EditableReveal>
        <div className="relative overflow-hidden rounded-[32px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] px-8 py-16 sm:px-14 sm:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--slot4-accent)]/25 blur-3xl"
          />
          <p className="editable-eyebrow text-[var(--slot4-accent)]">{cta.badge}</p>
          <h2 className="mt-6 editable-display uppercase font-black text-[clamp(2.25rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.04em] text-[var(--slot4-page-text)]">
            Add a record.<br /> <span className="text-[var(--slot4-accent)]">Share a reference.</span>
          </h2>
          <p className="mt-8 max-w-xl text-base leading-7 text-[var(--slot4-muted-text)] sm:text-lg">{cta.description}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={cta.primaryCta.href} className={dc.button.primary}>
              {cta.primaryCta.label} <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href={cta.secondaryCta.href} className={dc.button.secondary}>
              {cta.secondaryCta.label}
            </Link>
          </div>
        </div>
      </EditableReveal>
    </section>
  )
}
