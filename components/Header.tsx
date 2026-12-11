import Link from 'next/link'
import {getSiteSettings} from '@/lib/queries'
import {navLinks} from '@/lib/nav'
import {telHref} from '@/lib/format'
import MobileNav from './MobileNav'

export default async function Header() {
  const s = await getSiteSettings()
  const name = s?.companyName ?? 'T&L Services'

  return (
    <header className="sticky top-0 z-40 bg-brand-navy text-white shadow">
      {/* Top contact strip: hidden on small screens */}
      <div className="hidden bg-black/20 text-sm md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-end gap-6 px-4 py-1.5">
          {s?.salesPhone && (
            <a href={telHref(s.salesPhone)} className="hover:underline">
              {s.salesPhone}
            </a>
          )}
          {s?.email && (
            <a href={`mailto:${s.email}`} className="hover:underline">
              {s.email}
            </a>
          )}
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold tracking-tight">
          {name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium hover:text-accent">
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded bg-accent-dark px-4 py-2 text-sm font-semibold text-white hover:brightness-110"
          >
            Request a Quote
          </Link>
        </nav>

        <MobileNav links={navLinks} />
      </div>
    </header>
  )
}