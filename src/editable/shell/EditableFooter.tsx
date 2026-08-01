'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { displayTaskLabel } from '@/editable/content/tasks.config'

/*
  Wanderlustt-style footer: CTA strip, multi-column discovery + resources,
  hairline dividers, then an oversized brand wordmark at display size.
*/
export function EditableFooter() {
  const taskLinks = SITE_CONFIG.tasks.filter((task) => task.enabled)
  const year = new Date().getFullYear()
  const { session, logout } = useEditableLocalAuthSession()
  const name = SITE_CONFIG.name

  return (
    <footer className="relative mt-24 border-t border-[var(--editable-border)] bg-[var(--editable-footer-bg)] text-[var(--editable-footer-text)]">
      {/* CTA strip */}
      <div className="mx-auto w-full max-w-[var(--editable-container-wide)] px-5 sm:px-8">
        <div className="grid gap-6 border-b border-[var(--editable-hairline)] py-12 lg:grid-cols-[7fr_5fr] lg:items-end">
          <div>
            <p className="editable-eyebrow text-[var(--slot4-accent)]">Ready when you are</p>
            <h2 className="mt-4 editable-display text-[clamp(2rem,4.5vw,3.75rem)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-[var(--slot4-page-text)]">
              Add a record. Share a guide. <br />
              <span className="text-[var(--slot4-accent)]">Grow the shelf.</span>
            </h2>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <Link
              href="/create"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--slot4-accent)] px-7 py-4 text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--slot4-on-accent)] transition-colors duration-300 hover:bg-white"
            >
              Submit content <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--slot4-muted-text)] transition-colors hover:text-[var(--slot4-page-text)]"
            >
              Or start a conversation →
            </Link>
          </div>
        </div>
      </div>

      {/* Columns */}
      <div className="mx-auto w-full max-w-[var(--editable-container-wide)] px-5 sm:px-8">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="editable-display text-2xl font-black uppercase tracking-[-0.01em]">
              {name}
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--slot4-muted-text)]">
              {globalContent.footer?.description ||
                'A dark, focused platform pairing a searchable local directory with a curated reference library — verified records above, downloadable guides below.'}
            </p>
            
          </div>

          <div>
            <p className="editable-eyebrow text-[var(--slot4-accent)]">Discover</p>
            <div className="mt-5 grid gap-3">
              {taskLinks.map((task) => (
                <Link
                  key={task.key}
                  href={task.route}
                  className="group inline-flex items-center gap-2 text-[15px] font-medium text-[var(--slot4-page-text)]/85 transition-colors hover:text-[var(--slot4-accent)]"
                >
                  {displayTaskLabel(task.key, task.label)}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="editable-eyebrow text-[var(--slot4-accent)]">Resources</p>
            <div className="mt-5 grid gap-3">
              {[
                ['About the platform', '/about'],
                ['Contact the desk', '/contact'],
                ['Search everything', '/search'],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="text-[15px] font-medium text-[var(--slot4-page-text)]/85 transition-colors hover:text-[var(--slot4-accent)]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="editable-eyebrow text-[var(--slot4-accent)]">Account</p>
            <div className="mt-5 grid gap-3">
              {session ? (
                <>
                  <Link href="/create" className="text-[15px] font-medium text-[var(--slot4-page-text)]/85 transition-colors hover:text-[var(--slot4-accent)]">
                    Submit new record
                  </Link>
                  <button
                    type="button"
                    onClick={logout}
                    className="text-left text-[15px] font-medium text-[var(--slot4-page-text)]/85 transition-colors hover:text-[var(--slot4-accent)]"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link href="/signup" className="text-[15px] font-medium text-[var(--slot4-page-text)]/85 transition-colors hover:text-[var(--slot4-accent)]">
                    Create an account
                  </Link>
                  <Link href="/login" className="text-[15px] font-medium text-[var(--slot4-page-text)]/85 transition-colors hover:text-[var(--slot4-accent)]">
                    Sign in
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="border-t border-[var(--editable-hairline)]">
        <div className="mx-auto w-full max-w-[var(--editable-container-wide)] px-5 sm:px-8">
          <div className="overflow-hidden py-10">
            <p
              className="editable-display-word text-[var(--slot4-page-text)] opacity-[0.06] select-none"
              aria-hidden
            >
              {name}
            </p>
          </div>
          <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--editable-hairline)] py-6 sm:flex-row sm:items-center">
            <p className="text-[12px] font-medium tracking-[0.08em] text-[var(--slot4-muted-text)]">
              © {year} {name}. Built as a directory + reference library.
            </p>
           
          </div>
        </div>
      </div>
    </footer>
  )
}
