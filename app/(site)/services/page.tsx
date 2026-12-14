import type {Metadata} from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import {services} from '@/lib/content'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Mechanical engineering maintenance, industrial chemicals, genuine parts and plant optimization for mining and industry.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Maintenance, chemicals, parts and plant solutions for mining, industrial and heavy machinery sectors."
      />

      <nav aria-label="Services" className="border-b border-slate-200 bg-white">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-4 py-4 text-sm font-medium">
          {services.map((s) => (
            <li key={s.slug}>
              <a href={`#${s.slug}`} className="text-brand-blue hover:underline">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          className={`scroll-mt-24 ${i % 2 === 0 ? 'bg-surface' : 'bg-white'}`}
        >
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2">
            <div>
              <div className="mb-3 h-1 w-10 bg-accent" />
              <h2 className="text-3xl font-bold text-brand-navy">{s.title}</h2>
              <p className="mt-4 text-slate-700">{s.summary}</p>
              <Link
                href={`/contact?service=${s.slug}`}
                className="mt-6 inline-block rounded bg-accent-dark px-5 py-2.5 font-semibold text-white hover:brightness-110"
              >
                Enquire about this service
              </Link>
            </div>
            <ul className="space-y-2 text-slate-700">
              {s.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  )
}