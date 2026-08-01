'use client'

import { FormEvent, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, CheckCircle2, FileText, Lock, Send } from 'lucide-react'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'
import { displayTaskLabel } from '@/editable/content/tasks.config'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'

type DraftPost = {
  id: string
  task: TaskKey
  title: string
  category: string
  summary: string
  url: string
  image: string
  body: string
  createdAt: string
}

const STORE_KEY = 'slot4:created-posts'

const fieldClass =
  'w-full rounded-[14px] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] px-4 py-3 text-sm font-medium text-[var(--slot4-page-text)] outline-none transition placeholder:text-[var(--slot4-muted-text)] focus:border-[var(--slot4-accent)]'

const saveDraft = (draft: DraftPost) => {
  try {
    const existing = JSON.parse(window.localStorage.getItem(STORE_KEY) || '[]')
    const list = Array.isArray(existing) ? existing : []
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft, ...list].slice(0, 50)))
  } catch {
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft]))
  }
}

export default function CreatePage() {
  const { session } = useEditableLocalAuthSession()
  const enabledTasks = useMemo(() => SITE_CONFIG.tasks.filter((task) => task.enabled), [])
  const [task, setTask] = useState<TaskKey>((enabledTasks[0]?.key || 'article') as TaskKey)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [summary, setSummary] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [body, setBody] = useState('')
  const [created, setCreated] = useState<DraftPost | null>(null)

  const activeTask = enabledTasks.find((item) => item.key === task) || enabledTasks[0]
  const activeLabel = displayTaskLabel(task, activeTask?.label)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const draft: DraftPost = {
      id: `draft-${Date.now()}`,
      task,
      title: title.trim(),
      category: category.trim() || 'uncategorized',
      summary: summary.trim(),
      url: url.trim(),
      image: image.trim(),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    }
    saveDraft(draft)
    setCreated(draft)
    setTitle('')
    setCategory('')
    setSummary('')
    setUrl('')
    setImage('')
    setBody('')
  }

  if (!session) {
    return (
      <EditableSiteShell>
        <main>
          <section className={`${dc.shell.wide} py-16 sm:py-24`}>
            <div className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:items-center">
              <div>
                <p className="editable-eyebrow text-[var(--slot4-accent)]">{pagesContent.create.locked.badge}</p>
                <h1 className="mt-8 editable-display text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.04em] text-[var(--slot4-page-text)]">
                  {pagesContent.create.locked.title}
                </h1>
                <p className={`${dc.type.lead} mt-8 max-w-lg`}>{pagesContent.create.locked.description}</p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href="/login" className={dc.button.primary}>
                    Sign in <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link href="/signup" className={dc.button.secondary}>
                    Create account
                  </Link>
                </div>
              </div>
              <div className="flex h-72 items-center justify-center rounded-[32px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)]">
                <Lock className="h-20 w-20 text-[var(--slot4-accent)]" />
              </div>
            </div>
          </section>
        </main>
      </EditableSiteShell>
    )
  }

  return (
    <EditableSiteShell>
      <main>
        <section className={`${dc.shell.wide} py-16 sm:py-24`}>
          <p className="editable-eyebrow text-[var(--slot4-accent)]">{pagesContent.create.hero.badge}</p>
          <h1 className="mt-8 editable-display text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.04em] text-[var(--slot4-page-text)]">
            {pagesContent.create.hero.title}
          </h1>
          <p className={`${dc.type.lead} mt-8 max-w-3xl`}>{pagesContent.create.hero.description}</p>
        </section>

        <section className={`${dc.shell.wide} pb-24`}>
          <div className="grid gap-10 lg:grid-cols-[5fr_7fr]">
            {/* Type picker */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <p className="editable-eyebrow text-[var(--slot4-accent)]">1 — What are you filing?</p>
              <div className="mt-6 grid gap-3">
                {enabledTasks.map((item) => {
                  const active = item.key === task
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setTask(item.key)}
                      className={`group flex items-start gap-4 rounded-[16px] border p-5 text-left transition-colors ${
                        active
                          ? 'border-[var(--slot4-accent)] bg-[var(--slot4-panel-bg)]'
                          : 'border-[var(--editable-hairline)] bg-[var(--slot4-panel-bg)] hover:border-[var(--slot4-accent)]'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
                          active
                            ? 'border-transparent bg-[var(--slot4-accent)] text-[var(--slot4-on-accent)]'
                            : 'border-[var(--editable-hairline)] text-[var(--slot4-accent)]'
                        }`}
                      >
                        <FileText className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block editable-display text-lg font-bold uppercase tracking-[-0.02em] text-[var(--slot4-page-text)]">
                          {displayTaskLabel(item.key, item.label)}
                        </span>
                        <span className="mt-1 block text-xs leading-6 text-[var(--slot4-muted-text)]">
                          {item.description}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Preview / summary */}
              <div className="mt-8 rounded-[16px] border border-[var(--editable-hairline)] bg-[var(--slot4-panel-bg)] p-5">
                <p className="editable-eyebrow text-[var(--slot4-muted-text)]">Preview</p>
                <p className="mt-3 editable-display text-lg font-bold uppercase tracking-[-0.02em] text-[var(--slot4-page-text)]">
                  {title || `Untitled ${activeLabel}`}
                </p>
                {summary ? (
                  <p className="mt-2 line-clamp-3 text-xs leading-5 text-[var(--slot4-muted-text)]">{summary}</p>
                ) : null}
              </div>
            </aside>

            {/* Form */}
            <form
              onSubmit={submit}
              className="rounded-[24px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-8 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="editable-eyebrow text-[var(--slot4-accent)]">2 — Details</p>
                  <h2 className="mt-2 editable-display text-2xl font-bold uppercase tracking-[-0.02em] text-[var(--slot4-page-text)]">
                    {pagesContent.create.formTitle}
                  </h2>
                </div>
                <span className={dc.badge.metaChip}>{session.name}</span>
              </div>

              <div className="mt-8 grid gap-4">
                <label className="grid gap-2">
                  <span className="editable-eyebrow text-[var(--slot4-muted-text)]">Title</span>
                  <input
                    className={fieldClass}
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder={`Give the ${activeLabel.toLowerCase()} a clear title`}
                    required
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="editable-eyebrow text-[var(--slot4-muted-text)]">Category</span>
                    <input
                      className={fieldClass}
                      value={category}
                      onChange={(event) => setCategory(event.target.value)}
                      placeholder="e.g. cafes, briefs, policy"
                    />
                  </label>
                  <label className="grid gap-2">
                    <span className="editable-eyebrow text-[var(--slot4-muted-text)]">Source URL</span>
                    <input
                      className={fieldClass}
                      value={url}
                      onChange={(event) => setUrl(event.target.value)}
                      placeholder="Website, filing or file link"
                    />
                  </label>
                </div>
                <label className="grid gap-2">
                  <span className="editable-eyebrow text-[var(--slot4-muted-text)]">Featured image URL</span>
                  <input
                    className={fieldClass}
                    value={image}
                    onChange={(event) => setImage(event.target.value)}
                    placeholder="https://…"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="editable-eyebrow text-[var(--slot4-muted-text)]">Summary</span>
                  <textarea
                    className={`${fieldClass} min-h-24`}
                    value={summary}
                    onChange={(event) => setSummary(event.target.value)}
                    placeholder="One or two lines the desk can read first"
                    required
                  />
                </label>
                <label className="grid gap-2">
                  <span className="editable-eyebrow text-[var(--slot4-muted-text)]">Full details</span>
                  <textarea
                    className={`${fieldClass} min-h-48`}
                    value={body}
                    onChange={(event) => setBody(event.target.value)}
                    placeholder="Everything a reviewer needs — description, hours, contact, sources"
                    required
                  />
                </label>
              </div>

              {created ? (
                <div className="mt-6 flex items-start gap-3 rounded-[16px] border border-[var(--slot4-accent)]/40 bg-[var(--slot4-accent)]/10 p-4 text-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--slot4-accent)]" />
                  <div>
                    <p className="font-semibold text-[var(--slot4-page-text)]">{pagesContent.create.successTitle}</p>
                    <p className="mt-1 text-[var(--slot4-muted-text)]">{created.title}</p>
                  </div>
                </div>
              ) : null}

              <button type="submit" className={`mt-8 w-full ${dc.button.primary}`}>
                <Send className="h-4 w-4" /> {pagesContent.create.submitLabel}
              </button>
            </form>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
