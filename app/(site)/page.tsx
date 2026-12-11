import Link from 'next/link'
import {getTopCategories} from '@/lib/queries'

// PLACEHOLDER COPY: replace with T&L's real wording once the client approves it.
const reasons = [
  {title: 'Industry expertise', text: 'Placeholder: describe T&L’s real experience here.'},
  {title: 'Quality products', text: 'Placeholder: sourcing and quality standards.'},
  {title: 'Technical support', text: 'Placeholder: what support T&L actually offers.'},
  {title: 'Reliable supply', text: 'Placeholder: delivery and stock commitments.'},
]

export default async function HomePage() {
  const categories = await getTopCategories()

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Mining chemicals, water treatment and equipment you can rely on
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            Placeholder: one clear sentence on what T&amp;L Services does and for whom.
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

      {/* Categories: this list comes from Sanity */}
      {categories.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-bold text-brand-navy">What we supply</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c._id}
                href={`/products/${c.slug}`}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-blue hover:shadow-md"
              >
                <h3 className="text-xl font-semibold text-brand-navy">{c.name}</h3>
                {c.summary && <p className="mt-2 text-slate-600">{c.summary}</p>}
                <span className="mt-4 inline-block font-medium text-brand-blue">Learn more →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Why choose us */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-bold text-brand-navy">Why choose us</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <div key={r.title}>
                <div className="mb-3 h-1 w-10 bg-accent" />
                <h3 className="font-semibold text-brand-navy">{r.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-brand-blue text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-12 md:flex-row md:items-center">
          <h2 className="text-2xl font-bold">Can’t find what you’re looking for?</h2>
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