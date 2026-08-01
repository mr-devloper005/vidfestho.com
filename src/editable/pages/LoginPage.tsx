import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalLoginForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { SITE_CONFIG } from '@/lib/site-config'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/login',
    title: 'Sign in',
    description: pagesContent.auth.login.metadataDescription,
  })
}

export default function LoginPage() {
  return (
    <EditableSiteShell>
      <main>
        <section className={`${dc.shell.wide} py-16 sm:py-24`}>
          <div className="grid gap-14 lg:grid-cols-[6fr_5fr] lg:items-center">
            {/* Left: brand + value */}
            <div>
              <p className="editable-eyebrow text-[var(--slot4-accent)]">{pagesContent.auth.login.badge}</p>
              <h1 className="mt-8 editable-display text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.04em] text-[var(--slot4-page-text)]">
                {pagesContent.auth.login.title}
              </h1>
              <p className={`${dc.type.lead} mt-8 max-w-lg`}>{pagesContent.auth.login.description}</p>
              <div className="mt-10 grid gap-4">
                {[
                  'Track submissions in review',
                  'Save drafts before filing',
                  'Follow references you’ve uploaded',
                  'Submit new directory records',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--slot4-accent)]" />
                    <span className="text-sm text-[var(--slot4-page-text)]/90">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: form */}
            <div className="rounded-[28px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-8 sm:p-10">
              <h2 className="editable-display text-2xl font-bold uppercase tracking-[-0.02em] text-[var(--slot4-page-text)]">
                {pagesContent.auth.login.formTitle}
              </h2>
              <p className="mt-2 text-sm text-[var(--slot4-muted-text)]">
                Contributor access to {SITE_CONFIG.name}.
              </p>
              <div className="mt-6">
                <EditableLocalLoginForm />
              </div>
              <p className="mt-6 text-sm text-[var(--slot4-muted-text)]">
                New here?{' '}
                <Link
                  href="/signup"
                  className="font-semibold text-[var(--slot4-accent)] underline decoration-2 underline-offset-4 hover:text-[var(--slot4-page-text)]"
                >
                  {pagesContent.auth.login.createCta}
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
