import Image from 'next/image'
import Link from 'next/link'
import {getTopCategories} from '@/lib/queries'

// Content taken from the T&L company profile.
const services = [
  {
    title: 'Mechanical Engineering Maintenance',
    text: 'Maintenance of mining and industrial pumps, industrial boilers and diesel engines.',
    href: '/services',
  },
  {
    title: 'Industrial Chemicals Supply',
    text: 'Reagents for milling, leaching, flotation, pH control, cyanide detoxification and gold room use.',
    href: '/products',
  },
  {
    title: 'Genuine Parts Supply',
    text: 'Service parts and power transmission components: belts, pulleys, bearings and hydraulic seals.',
    href: '/products',
  },
]

const values = [
  {title: 'Integrity', text: 'Transparency and honesty in all our dealings.'},
  {title: 'Quality', text: 'Reliable, durable products and services on every project.'},
  {title: 'Innovation', text: 'New technologies and methods to meet changing industry needs.'},
]

export default async function HomePage() {
  const categories = await getTopCategories()

  return (
    <>
      {/* Hero: background image + navy overlay (put the file at public/images/hero.jpg) */}
      <section className="relative isolate overflow-hidden bg-brand-navy text-white">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-brand-navy/80" />
        <div className="mx-auto max-w-6xl px-4 py-24 md:py-32">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            T&amp;L Technical Services Ltd · Mwanza, Tanzania
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Your trusted partner in engineering and industrial solutions
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85">
            Maintenance, industrial chemicals and genuine parts for the mining, industrial and
            heavy machinery sectors.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="rounded bg-accent-dark px-6 py-3 font-semibold text-white hover:brightness-110"
            >
              Explore Products
            </Link>
            <Link
              href="/contact"
              className="rounded border border-white/60 px-6 py-3 font-semibold hover:bg-white/10"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold text-brand-navy">What we do</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-blue hover:shadow-md"
            >
              <div className="mb-3 h-1 w-10 bg-accent" />
              <h3 className="text-xl font-semibold text-brand-navy">{s.title}</h3>
              <p className="mt-2 text-slate-600">{s.text}</p>
              <span className="mt-4 inline-block font-medium text-brand-blue">Learn more →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* About preview */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-brand-navy">About T&amp;L</h2>
            <p className="mt-4 text-slate-700">
              Incorporated in 2021, T&amp;L Technical Services Ltd delivers engineering solutions
              in Tanzania from a multipurpose warehouse and workshop in Mwanza. Our team includes
              mechanical applications engineers, chemical specialists and field service engineers.
            </p>
            <Link href="/about" className="mt-6 inline-block font-semibold text-brand-blue">
              Read more →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-3 md:grid-cols-1">
            {values.map((v) => (
              <div key={v.title} className="border-l-4 border-accent pl-4">
                <h3 className="font-semibold text-brand-navy">{v.title}</h3>
                <p className="text-sm text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product categories from Sanity */}
      {categories.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-bold text-brand-navy">Product categories</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c._id}
                href={`/products/${c.slug}`}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-blue hover:shadow-md"
              >
                <h3 className="text-xl font-semibold text-brand-navy">{c.name}</h3>
                {c.summary && <p className="mt-2 text-slate-600">{c.summary}</p>}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-brand-blue text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-12 md:flex-row md:items-center">
          <h2 className="text-2xl font-bold">Need a part, a chemical or a technician?</h2>
          <Link
            href="/contact"
            className="rounded bg-accent-dark px-6 py-3 font-semibold text-white hover:brightness-110"
          >
            Talk to our team
          </Link>
        </div>
      </section>
    </>
  )
}