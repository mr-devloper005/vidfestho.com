'use client'

import { Mail, MessageSquare, ShieldCheck, Clock } from 'lucide-react'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableReveal } from '@/editable/shell/EditableReveal'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'

const lanes = [
  {
    icon: Mail,
    title: 'Submit a record',
    body: 'Filing a new directory record? Include the location, category, and best contact so the desk can verify it faster.',
  },
  {
    icon: MessageSquare,
    title: 'Upload a reference',
    body: 'Adding a reference to the library? Attach the file (open format) and note the pages, size and intended category.',
  },
  {
    icon: ShieldCheck,
    title: 'Corrections & takedowns',
    body: 'Spotted a wrong record or want an entry pulled? Send the URL and what needs fixing — the desk will confirm and update.',
  },
]

export default function ContactPage() {
  return (
    <EditableSiteShell>
      <main>
        <section className={`${dc.shell.wide} py-16 sm:py-24`}>
          <EditableReveal>
            <p className="editable-eyebrow text-[var(--slot4-accent)]">{pagesContent.contact.eyebrow}</p>
          </EditableReveal>
          <EditableReveal index={1}>
            <h1 className="mt-8 editable-display text-[clamp(2.5rem,6vw,6rem)] font-black uppercase leading-[0.9] tracking-[-0.04em] text-[var(--slot4-page-text)]">
              {pagesContent.contact.title}
            </h1>
          </EditableReveal>
          <EditableReveal index={2}>
            <p className={`${dc.type.lead} mt-8 max-w-3xl`}>{pagesContent.contact.description}</p>
          </EditableReveal>
        </section>

        <section className={`${dc.shell.wide} pb-16 sm:pb-24`}>
          <div className="grid gap-10 lg:grid-cols-[5fr_7fr]">
            {/* Lanes */}
            <div className="space-y-4">
              {lanes.map((lane, i) => (
                <EditableReveal key={lane.title} index={i}>
                  <div className="rounded-[20px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--editable-hairline)] text-[var(--slot4-accent)]">
                      <lane.icon className="h-4 w-4" />
                    </span>
                    <h2 className="editable-display mt-4 text-xl font-bold tracking-[-0.02em] text-[var(--slot4-page-text)]">
                      {lane.title}
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-[var(--slot4-muted-text)]">{lane.body}</p>
                  </div>
                </EditableReveal>
              ))}
              <div className="rounded-[20px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--editable-hairline)] text-[var(--slot4-accent)]">
                  <Clock className="h-4 w-4" />
                </span>
                <h2 className="editable-display mt-4 text-xl font-bold tracking-[-0.02em] text-[var(--slot4-page-text)]">
                  Response time
                </h2>
                <p className="mt-2 text-sm leading-7 text-[var(--slot4-muted-text)]">
                  Most notes get a reply within two working days. Verification of a new record can take up to a week.
                </p>
              </div>
            </div>

            {/* Form */}
            <EditableReveal index={3}>
              <div className="rounded-[24px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-8 sm:p-10">
                <h2 className="editable-display text-2xl font-bold uppercase tracking-[-0.02em] text-[var(--slot4-page-text)]">
                  {pagesContent.contact.formTitle}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[var(--slot4-muted-text)]">
                  A real editor reads this. Include the URL if you’re referencing a record or reference on the site.
                </p>
                <div className="mt-6">
                  <EditableContactLeadForm />
                </div>
              </div>
            </EditableReveal>
          </div>
        </section>

        {/* FAQ */}
        <section className={`${dc.shell.wide} py-16 sm:py-24`}>
          <EditableReveal>
            <p className="editable-eyebrow text-[var(--slot4-accent)]">Common asks</p>
            <h2 className={`mt-3 ${dc.type.sectionTitle}`}>Before you send.</h2>
          </EditableReveal>
          <div className="mt-10">
            {[
              ['I sent a record last week — where is it?', 'Verification takes up to a week. If it’s been longer, resend the URL of your submission and the desk will surface it.'],
              ['Can I submit anonymously?', 'You need an account to file a record or reference (so the desk can follow up), but your account name doesn’t need to be public.'],
              ['My reference is a scan — is that ok?', 'Yes, as long as it opens cleanly and matches the category. Very large scans should be OCR’d if possible.'],
            ].map(([q, a], i) => (
              <EditableReveal key={i} index={i}>
                <details className="group border-b border-[var(--editable-hairline)] py-6">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 list-none">
                    <span className="editable-display text-lg font-bold tracking-[-0.02em] text-[var(--slot4-page-text)] sm:text-xl">
                      {q}
                    </span>
                    <span className="editable-display text-2xl font-black leading-none text-[var(--slot4-accent)] transition-transform duration-500 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--slot4-muted-text)] sm:text-base">{a}</p>
                </details>
              </EditableReveal>
            ))}
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
