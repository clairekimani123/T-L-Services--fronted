'use client' // needs useState, so this one runs in the browser

import Link from 'next/link'
import {useState} from 'react'

type Props = {links: {href: string; label: string}[]}

export default function MobileNav({links}: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="rounded border border-white/40 px-3 py-1.5 text-sm font-medium"
      >
        {open ? 'Close' : 'Menu'}
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute left-0 right-0 top-full bg-brand-navy px-4 pb-4 shadow-lg"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/10 py-3 text-base"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded bg-accent-dark px-4 py-3 text-center font-semibold text-white"
          >
            Request a Quote
          </Link>
        </nav>
      )}
    </div>
  )
}