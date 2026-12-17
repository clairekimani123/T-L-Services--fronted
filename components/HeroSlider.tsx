'use client'

import Image from 'next/image'
import Link from 'next/link'
import {useEffect, useState} from 'react'
import type {Slide} from '@/lib/home-content'

export default function HeroSlider({slides}: {slides: Slide[]}) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = slides.length

  useEffect(() => {
    if (paused || count < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % count), 6000)
    return () => clearInterval(t)
  }, [paused, count])

  const go = (n: number) => setI((n + count) % count)
  const btn =
    'rounded-full border border-white/70 bg-black/30 px-3 py-2 text-sm text-white hover:bg-black/50 focus-visible:outline-2 focus-visible:outline-accent'

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="relative h-[70vh] min-h-120 overflow-hidden bg-brand-navy text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, n) => (
        <div
          key={s.title}
          role="group"
          aria-roledescription="slide"
          aria-label={`${n + 1} of ${count}`}
          aria-hidden={n !== i}
          className={`absolute inset-0 transition-opacity duration-700 ${n === i ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        >
          <Image src={s.image} alt="" fill priority={n === 0} sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-brand-navy/90 via-brand-navy/60 to-transparent" />
          <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-4">
            <h2 className="max-w-2xl text-4xl uppercase leading-tight md:text-6xl">{s.title}</h2>
            <p className="mt-4 max-w-xl text-lg text-white/90">{s.text}</p>
            <div className="mt-8">
              <Link
                href={s.cta.href}
                tabIndex={n === i ? 0 : -1}
                className="inline-block rounded bg-accent-dark px-7 py-3 font-semibold text-white hover:brightness-110"
              >
                {s.cta.label}
              </Link>
            </div>
          </div>
        </div>
      ))}

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-6 mx-auto flex max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => go(i - 1)} className={btn} aria-label="Previous slide">
              ‹
            </button>
            <button type="button" onClick={() => go(i + 1)} className={btn} aria-label="Next slide">
              ›
            </button>
            <button type="button" onClick={() => setPaused(!paused)} className={btn} aria-pressed={paused}>
              {paused ? 'Play' : 'Pause'}
            </button>
          </div>
          <div className="flex gap-2">
            {slides.map((s, n) => (
              <button
                key={s.title}
                type="button"
                onClick={() => setI(n)}
                aria-label={`Go to slide ${n + 1}`}
                aria-current={n === i}
                className={`h-3 w-3 rounded-full border border-white ${n === i ? 'bg-accent' : 'bg-transparent'}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}