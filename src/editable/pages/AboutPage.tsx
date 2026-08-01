import Link from 'next/link'
import { ArrowUpRight, ShieldCheck, FileDown, Layers } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableReveal } from '@/editable/shell/EditableReveal'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'

export default function AboutPage() {
  const values = pagesContent.about.values
  const valueIcons = [ShieldCheck, FileDown, Layers]

  return (
    <EditableSiteShell>
      <main>
        {/* Editorial statement hero */}
        <section className={`${dc.shell.wide} py-16 sm:py-24`}>
          <EditableReveal>
            <p className="editable-eyebrow text-[var(--slot4-accent)]">{pagesContent.about.badge}</p>
          </EditableReveal>
          <EditableReveal index={1}>
            <h1 className="mt-8 editable-display text-[clamp(2.5rem,7vw,7rem)] font-black uppercase leading-[0.88] tracking-[-0.04em] text-[var(--slot4-page-text)]">
              {pagesContent.about.title}
            </h1>
          </EditableReveal>
          <div className="mt-12 grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-start">
            <EditableReveal index={2}>
              <p className={dc.type.lead}>{pagesContent.about.description}</p>
            </EditableReveal>
            <EditableReveal index={3}>
              <div className="space-y-6">
                {pagesContent.about.paragraphs.map((paragraph, i) => (
                  <p key={i} className="text-base leading-[1.75] text-[var(--slot4-muted-text)]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </EditableReveal>
          </div>
        </section>

        {/* Stats band */}
        <section className="border-y border-[var(--editable-hairline)] bg-[var(--slot4-panel-bg)] py-16 sm:py-20">
          <div className={`${dc.shell.wide} grid gap-8 sm:grid-cols-2 lg:grid-cols-4`}>
            {[
              { value: SITE_CONFIG.tasks.filter((t) => t.enabled).length, label: 'Active shelves' },
              { value: '100%', label: 'Desk-reviewed before publish' },
              { value: 'Open', label: 'File formats — no walled previews' },
              { value: 'Free', label: 'No paywall, no ad-wall interstitials' },
            ].map((s, i) => (
              <EditableReveal key={i} index={i}>
                <div>
                  <p className="editable-display text-5xl font-black leading-none tracking-[-0.04em] text-[var(--slot4-page-text)]">
                    {s.value}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-[var(--slot4-muted-text)]">{s.label}</p>
                </div>
              </EditableReveal>
            ))}
          </div>
        </section>

        {/* Principles / values */}
        <section className={`${dc.shell.wide} py-20 sm:py-28`}>
          <EditableReveal>
            <div className="grid gap-6 sm:grid-cols-[5fr_7fr] sm:items-end">
              <div>
                <p className="editable-eyebrow text-[var(--slot4-accent)]">Principles</p>
                <h2 className={`mt-3 ${dc.type.sectionTitle}`}>How the desk keeps standards.</h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-[var(--slot4-muted-text)] sm:text-right">
                Three practices that shape every record and every reference before it publishes.
              </p>
            </div>
          </EditableReveal>

          <div className="mt-14 divide-y divide-[var(--editable-hairline)] border-y border-[var(--editable-hairline)]">
            {values.map((v, i) => {
              const Icon = valueIcons[i] || ShieldCheck
              return (
                <EditableReveal key={v.title} index={i}>
                  <div className="grid grid-cols-1 items-start gap-6 py-10 sm:grid-cols-[120px_5fr_4fr]">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--editable-border)] text-[var(--slot4-accent)]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="editable-display text-2xl font-bold leading-tight tracking-[-0.02em] text-[var(--slot4-page-text)] sm:text-3xl">
                      {v.title}
                    </h3>
                    <p className="text-sm leading-7 text-[var(--slot4-muted-text)]">{v.description}</p>
                  </div>
                </EditableReveal>
              )
            })}
          </div>
        </section>

        {/* Closing CTA */}
        <section className={`${dc.shell.wide} py-20 sm:py-24`}>
          <EditableReveal>
            <div className="relative overflow-hidden rounded-[32px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] px-8 py-16 sm:px-14 sm:py-20">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[var(--slot4-accent)]/25 blur-3xl"
              />
              <h2 className="editable-display text-[clamp(2rem,5vw,4.5rem)] font-black uppercase leading-[0.9] tracking-[-0.035em] text-[var(--slot4-page-text)]">
                Add something worth keeping.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-[var(--slot4-muted-text)]">
                The shelf grows from what the community submits. Send a record or a reference to the desk.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/create" className={dc.button.primary}>
                  Submit content <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href="/contact" className={dc.button.secondary}>
                  Contact the desk
                </Link>
              </div>
            </div>
          </EditableReveal>
        </section>
      </main>
    </EditableSiteShell>
  )
}
