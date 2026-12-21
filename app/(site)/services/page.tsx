import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PageBanner from '@/components/PageBanner'
import {services} from '@/lib/content'
import {additionalServices} from '@/lib/home-content'

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Mechanical maintenance, plant design and optimization, industrial chemicals and genuine parts from T&L in Mwanza.',
  alternates: {canonical: '/services'},
}

function Check() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 fill-accent">
      <path d="M7.7 14.6 3.4 10.3l1.4-1.4 2.9 2.9 7.5-7.5 1.4 1.4z" />
    </svg>
  )
}

export default function ServicesPage() {
  const half = Math.ceil(additionalServices.length / 2)
  const columns = [additionalServices.slice(0, half), additionalServices.slice(half)]

  return (
    <>
      <PageBanner title="Our Services" crumbs={[{label: 'Home', href: '/'}, {label: 'Our Services'}]} />

      {/* Service cards */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.slug} className="flex flex-col">
              <div className="relative aspect-4/3 overflow-hidden rounded">
                <Image src={s.image} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:768px) 50vw, 100vw" className="object-cover" />
              </div>
              <h2 className="mt-4 text-2xl text-brand-navy">{s.title}</h2>
              <p className="mt-2 line-clamp-4 text-slate-600">{s.summary}</p>
              <a
                href={`#${s.slug}`}
                className="mt-4 self-start rounded bg-accent-dark px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110"
              >
                Read more
              </a>
            </article>
          ))}

          <article className="flex flex-col justify-center rounded bg-brand-navy p-8 text-white">
            <h2 className="text-2xl">Need something else?</h2>
            <p className="mt-3 text-white/85">
              Tell us about your operation and our engineers will recommend a solution.
            </p>
            <Link href="/contact" className="mt-5 self-start rounded bg-accent-dark px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110">
              Contact us
            </Link>
          </article>
        </div>
      </section>

      {/* Details for each service (the header dropdown links here) */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl divide-y divide-slate-200 px-4">
          {services.map((s) => (
            <div key={s.slug} id={s.slug} className="grid scroll-mt-24 gap-6 py-10 md:grid-cols-2">
              <div>
                <div className="mb-3 h-0.5 w-10 bg-accent" />
                <h3 className="text-3xl text-brand-navy">{s.title}</h3>
                <p className="mt-3 text-slate-700">{s.summary}</p>
                <Link
                  href={`/contact?service=${s.slug}`}
                  className="mt-5 inline-block rounded bg-accent-dark px-5 py-2.5 font-semibold text-white hover:brightness-110"
                >
                  Enquire about this service
                </Link>
              </div>
              <ul className="space-y-2 text-slate-700">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Comprehensive solutions checklist */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl uppercase text-brand-navy">Comprehensive Mining Solutions</h2>
        <div className="mx-auto mb-8 mt-2 h-0.5 w-10 bg-accent" />
        <div className="grid gap-6 md:grid-cols-2">
          {columns.map((col, i) => (
            <ul key={i} className="space-y-3 rounded bg-slate-100 p-6 text-slate-700">
              {col.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <section className="bg-brand-navy text-center text-white">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl uppercase">Want to work with us?</h2>
          <p className="mt-3 text-white/80">
            Partner with T&amp;L Technical Services for quality products and dependable service.
          </p>
          <Link href="/contact" className="mt-6 inline-block rounded bg-accent-dark px-7 py-3 font-semibold text-white hover:brightness-110">
            Contact us
          </Link>
        </div>
      </section>
    </>
  )
}