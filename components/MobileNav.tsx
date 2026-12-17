'use client'

import Link from 'next/link'
import {useState} from 'react'

type Family = {_id: string; name: string; slug: string; children?: {_id: string; name: string; slug: string}[]}
type Props = {families: Family[]; serviceLinks: {href: string; label: string}[]}

const row = 'block border-b border-slate-200 py-3 font-heading text-base uppercase text-brand-navy'

export default function MobileNav({families, serviceLinks}: Props) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <div className="flex items-center lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="rounded border border-white px-3 py-1.5 font-heading text-sm uppercase text-white"
      >
        {open ? 'Close' : 'Menu'}
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full max-h-[80vh] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-6 shadow-lg"
        >
          <Link href="/" onClick={close} className={row}>
            Home
          </Link>
          <Link href="/about" onClick={close} className={row}>
            About Us
          </Link>

          <details className="border-b border-slate-200">
            <summary className="cursor-pointer py-3 font-heading text-base uppercase text-brand-navy">Products</summary>
            <div className="pb-3 pl-3">
              <Link href="/products" onClick={close} className="block py-2 text-sm font-medium text-brand-blue">
                All products
              </Link>
              {families.map((f) => (
                <details key={f._id} className="py-1">
                  <summary className="cursor-pointer py-2 text-sm font-semibold text-brand-navy">{f.name}</summary>
                  <ul className="pl-3">
                    <li>
                      <Link href={`/products/${f.slug}`} onClick={close} className="block py-1.5 text-sm text-brand-blue">
                        All {f.name}
                      </Link>
                    </li>
                    {f.children?.map((c) => (
                      <li key={c._id}>
                        <Link href={`/products/${c.slug}`} onClick={close} className="block py-1.5 text-sm text-slate-700">
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </details>

          <details className="border-b border-slate-200">
            <summary className="cursor-pointer py-3 font-heading text-base uppercase text-brand-navy">Services</summary>
            <ul className="pb-3 pl-3">
              {serviceLinks.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} onClick={close} className="block py-2 text-sm text-slate-700">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>

          <Link href="/contact" onClick={close} className={row}>
            Contact
          </Link>
        </nav>
      )}
    </div>
  )
}