import Link from 'next/link'
import {getSiteSettings} from '@/lib/queries'
import {navLinks} from '@/lib/nav'
import {telHref, whatsappHref} from '@/lib/format'

export default async function Footer() {
  const s = await getSiteSettings()
  const phones = [s?.salesPhone, s?.adminPhone].filter(Boolean) as string[]

  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold">{s?.companyName ?? 'T&L Services'}</p>
          {s?.tagline && <p className="mt-2 text-sm text-white/80">{s.tagline}</p>}
        </div>

        <nav aria-label="Footer">
          <p className="font-semibold">Quick links</p>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/80 hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-semibold">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {s?.address && <li className="whitespace-pre-line">{s.address}</li>}
            {phones.map((p) => (
              <li key={p} className="flex gap-3">
                <a href={telHref(p)} className="hover:text-accent">
                  {p}
                </a>
                <a href={whatsappHref(p)} className="underline hover:text-accent">
                  WhatsApp
                </a>
              </li>
            ))}
            {s?.email && (
              <li>
                <a href={`mailto:${s.email}`} className="hover:text-accent">
                  {s.email}
                </a>
              </li>
            )}
            {s?.hours && <li className="whitespace-pre-line">{s.hours}</li>}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {s?.companyName ?? 'T&L Services'}. All rights reserved.
      </div>
    </footer>
  )
}