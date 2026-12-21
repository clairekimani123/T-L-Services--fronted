import Image from 'next/image'
import Link from 'next/link'
import {getSiteSettings} from '@/lib/queries'
import {navLinks} from '@/lib/nav'
import {telHref, whatsappHref} from '@/lib/format'
import QuickInquiry from './QuickInquiry'

export default async function Footer() {
  const s = await getSiteSettings()
  const phones = [s?.salesPhone, s?.adminPhone].filter(Boolean) as string[]

  return (
    <footer className="bg-brand-navy text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <Link href="/" className="inline-block rounded bg-white px-2 py-1" aria-label="T&L Technical Services Ltd, home">
            <Image src="/logo.png" alt="T&L Technical Services Ltd" width={458} height={170} className="h-12 w-auto" />
          </Link>
          <p className="mt-5 text-sm leading-relaxed">
            T&amp;L Technical Services Ltd delivers engineering and industrial solutions in Tanzania:
            mechanical maintenance, industrial chemicals and genuine parts for mining and heavy machinery.
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-xl uppercase text-white">Contact Information</h2>
          <div className="mt-2 h-0.5 w-8 bg-accent" />
          <ul className="mt-5 space-y-3 text-sm">
            {s?.address && (
              <li>
                <strong className="text-white">Headquarters:</strong>
                <br />
                <span className="whitespace-pre-line">{s.address}</span>
              </li>
            )}
            {s?.email && (
              <li>
                <a href={`mailto:${s.email}`} className="hover:text-accent">
                  {s.email}
                </a>
              </li>
            )}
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
            {s?.hours && (
              <li>
                <strong className="text-white">Business hours:</strong>
                <br />
                <span className="whitespace-pre-line">{s.hours}</span>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-xl uppercase text-white">Quick Inquiry</h2>
          <div className="mt-2 mb-5 h-0.5 w-8 bg-accent" />
          <QuickInquiry />
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-xs text-white/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row">
          <p>© T&amp;L Technical Services Ltd. All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-accent">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-accent">
              Terms of Use
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}