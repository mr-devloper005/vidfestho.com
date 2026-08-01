'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, X, Menu, ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

/*
  Wanderlustt-style nav: floating pill bar over the dark canvas.
  Contains only static pages (About / Contact) — never task archive links.
  Scroll state adds a hairline border and heavier blur.
*/
export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const staticLinks: Array<{ label: string; href: string }> = [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto w-full max-w-[var(--editable-container-wide)] px-5 sm:px-8">
          <div
            className={`flex items-center justify-between gap-4 rounded-full border px-4 py-2 backdrop-blur-xl transition-all duration-500 sm:px-5 ${
              scrolled
                ? 'border-[var(--editable-border)] bg-[rgba(15,17,22,0.85)]'
                : 'border-[var(--editable-hairline)] bg-[rgba(15,17,22,0.55)]'
            }`}
          >
            <Link href="/" className="group flex items-center gap-3 pr-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--slot4-accent)] text-[var(--slot4-on-accent)] transition-transform duration-500 group-hover:rotate-45">
                <span className="editable-display text-[15px] font-black">
                  <img src="/favicon.ico" alt="Logo" className="h-9 w-9" />
                </span>
              </span>
              <span className="editable-display text-[15px] font-black uppercase tracking-[0.02em] text-[var(--slot4-page-text)]">
                {SITE_CONFIG.name}
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {staticLinks.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-full px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
                      active
                        ? 'bg-[var(--slot4-accent)] text-[var(--slot4-on-accent)]'
                        : 'text-[var(--slot4-page-text)]/85 hover:text-[var(--slot4-accent)]'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--editable-hairline)] text-[var(--slot4-page-text)] transition-colors duration-300 hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)]"
              >
                <Search className="h-4 w-4" />
              </button>

              {session ? (
                <>
                  <Link
                    href="/create"
                    className="hidden items-center gap-1 rounded-full bg-[var(--slot4-accent)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--slot4-on-accent)] transition-colors duration-300 hover:bg-white sm:inline-flex"
                  >
                    Submit <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={logout}
                    className="hidden rounded-full px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--slot4-muted-text)] transition-colors duration-300 hover:text-[var(--slot4-page-text)] sm:inline-flex"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="hidden rounded-full border border-[var(--editable-hairline)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--slot4-page-text)] transition-colors duration-300 hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)] sm:inline-flex"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/signup"
                    className="hidden items-center gap-1 rounded-full bg-[var(--slot4-accent)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--slot4-on-accent)] transition-colors duration-300 hover:bg-white sm:inline-flex"
                  >
                    Get started <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </>
              )}

              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--editable-hairline)] text-[var(--slot4-page-text)] transition-colors duration-300 hover:border-[var(--slot4-accent)] md:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* spacer so content sits below the fixed pill nav */}
      <div aria-hidden className="h-[92px]" />

      {open ? (
        <div className="fixed inset-0 z-[60] bg-[var(--slot4-page-bg)] px-6 py-6">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="editable-display text-lg font-black uppercase tracking-[0.02em] text-[var(--slot4-page-text)]"
            >
              {SITE_CONFIG.name}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--editable-hairline)] text-[var(--slot4-page-text)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-16 space-y-4">
            {[{ label: 'Home', href: '/' }, ...staticLinks].map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block editable-display text-5xl font-black uppercase leading-[0.95] tracking-[-0.03em] text-[var(--slot4-page-text)] transition-colors duration-300 hover:text-[var(--slot4-accent)]"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-auto space-y-3 pt-16">
            {session ? (
              <>
                <Link
                  href="/create"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--slot4-accent)] px-6 py-4 text-sm font-bold uppercase tracking-[0.14em] text-[var(--slot4-on-accent)]"
                >
                  Submit content <ArrowUpRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    setOpen(false)
                  }}
                  className="w-full rounded-full border border-[var(--editable-hairline)] px-6 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--slot4-page-text)]"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--slot4-accent)] px-6 py-4 text-sm font-bold uppercase tracking-[0.14em] text-[var(--slot4-on-accent)]"
                >
                  Get started <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="block w-full rounded-full border border-[var(--editable-hairline)] px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.14em] text-[var(--slot4-page-text)]"
                >
                  Sign in
                </Link>
              </>
            )}
          </div>

          <p className="mt-8 editable-eyebrow text-[var(--slot4-muted-text)]">
            {globalContent.nav?.tagline || SITE_CONFIG.tagline}
          </p>
        </div>
      ) : null}

      {searchOpen ? (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-[rgba(15,17,22,0.9)] px-4 pt-24 backdrop-blur-xl"
          onClick={() => setSearchOpen(false)}
        >
          <form
            action="/search"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl"
          >
            <p className="editable-eyebrow text-[var(--slot4-accent)]">Search</p>
            <div className="mt-4 flex items-center gap-3 border-b border-[var(--editable-border)] pb-3">
              <Search className="h-6 w-6 text-[var(--slot4-accent)]" />
              <input
                autoFocus
                name="q"
                type="search"
                placeholder="Directory records, guides, references…"
                className="w-full bg-transparent text-2xl font-medium text-[var(--slot4-page-text)] outline-none placeholder:text-[var(--slot4-muted-text)] sm:text-3xl"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-[var(--slot4-muted-text)] transition-colors hover:text-[var(--slot4-page-text)]"
                aria-label="Close search"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <p className="mt-4 editable-eyebrow text-[var(--slot4-muted-text)]">Press Enter to search</p>
          </form>
        </div>
      ) : null}
    </>
  )
}
