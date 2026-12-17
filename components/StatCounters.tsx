'use client'

import {useEffect, useRef, useState} from 'react'

export type Stat = {label: string; value: number | string}

function Counter({value}: {value: number}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(value) // final value is what shows without JavaScript

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (t: number) => {
          const p = Math.min((t - start) / 1500, 1)
          setN(Math.round(value * p))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      {threshold: 0.4},
    )
    io.observe(el)
    return () => io.disconnect()
  }, [value])

  return <span ref={ref}>{n}</span>
}

export default function StatCounters({tagline, stats}: {tagline: string; stats: Stat[]}) {
  return (
    <section className="bg-brand-navy text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-[1.3fr_2fr]">
        <p className="font-serif text-2xl italic leading-snug md:text-3xl">{tagline}</p>
        <dl className="grid grid-cols-3 gap-4 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="font-heading text-4xl text-accent md:text-5xl">
                {typeof s.value === 'number' ? <Counter value={s.value} /> : s.value}
              </dd>
              <dt className="mt-1 text-xs font-medium uppercase tracking-wider md:text-sm">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}