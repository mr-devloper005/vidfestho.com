import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalSignupForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { SITE_CONFIG } from '@/lib/site-config'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/signup',
    title: 'Create an account',
    description: pagesContent.auth.signup.metadataDescription,
  })
}

export default function SignupPage() {
  return (
    <EditableSiteShell>
      <main>
        <section className={`${dc.shell.wide} py-16 sm:py-24`}>
          <div className="grid gap-14 lg:grid-cols-[5fr_6fr] lg:items-center">
            {/* Left: form */}
            <div className="rounded-[28px] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-8 sm:p-10">
              <h1 className="editable-display text-2xl font-bold uppercase tracking-[-0.02em] text-[var(--slot4-page-text)]">
                {pagesContent.auth.signup.formTitle}
              </h1>
              <p className="mt-2 text-sm text-[var(--slot4-muted-text)]">
                Create an account and start filing to the {SITE_CONFIG.name} shelf.
              </p>
              <div className="mt-6">
                <EditableLocalSignupForm />
              </div>
              <p className="mt-6 text-sm text-[var(--slot4-muted-text)]">
                Already have an account?{' '}
                <Link
                  href="/login"
                  className="font-semibold text-[var(--slot4-accent)] underline decoration-2 underline-offset-4 hover:text-[var(--slot4-page-text)]"
                >
                  {pagesContent.auth.signup.loginCta}
                </Link>
              </p>
            </div>

            {/* Right: value panel */}
            <div>
              <p className="editable-eyebrow text-[var(--slot4-accent)]">{pagesContent.auth.signup.badge}</p>
              <h2 className="mt-8 editable-display text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.04em] text-[var(--slot4-page-text)]">
                {pagesContent.auth.signup.title}
              </h2>
              <p className={`${dc.type.lead} mt-8 max-w-lg`}>{pagesContent.auth.signup.description}</p>
              <div className="mt-10 grid gap-4">
                {[
                  'File verified directory records',
                  'Upload references to the library',
                  'Save drafts and reopen them later',
                  'Follow each submission through review',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--slot4-accent)]" />
                    <span className="text-sm text-[var(--slot4-page-text)]/90">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
