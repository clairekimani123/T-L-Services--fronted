'use client'

import Image from 'next/image'
import Link from 'next/link'
import {useState} from 'react'
import type {HomeFamily} from '@/lib/home'

export default function CategoryTiles({families}: {families: HomeFamily[]}) {
  const [active, setActive] = useState('all')
  const tiles = families
    .filter((f) => active === 'all' || f._id === active)
    .flatMap((f) => f.children.map((c) => ({...c, family: f.name})))

  const tab = (on: boolean) =>
    `rounded px-5 py-2.5 text-sm font-medium transition ${
      on ? 'bg-accent-dark text-white' : 'bg-slate-200 text-brand-navy hover:bg-slate-300'
    }`

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Filter categories">
        <button type="button" className={tab(active === 'all')} aria-pressed={active === 'all'} onClick={() => setActive('all')}>
          All Categories
        </button>
        {families.map((f) => (
          <button key={f._id} type="button" className={tab(active === f._id)} aria-pressed={active === f._id} onClick={() => setActive(f._id)}>
            {f.name}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <li
            key={t._id}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
          >
            <Link href={`/products/${t.slug}`} className="group block">
              <div className="relative aspect-square overflow-hidden bg-linear-to-br from-brand-navy to-brand-blue">
                {t.imageUrl ? (
                  <Image
                    src={t.imageUrl}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <span aria-hidden className="absolute inset-0 flex items-center justify-center font-heading text-6xl text-white/15">
                    T&amp;L
                  </span>
                )}
              </div>
              <p className="px-3 py-4 text-center font-heading text-lg uppercase text-brand-navy group-hover:text-accent-dark">
                {t.name}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}