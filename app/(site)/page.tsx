import Image from 'next/image'
import Link from 'next/link'
import CategoryTiles from '@/components/CategoryTiles'
import HeroSlider from '@/components/HeroSlider'
import StatCounters from '@/components/StatCounters'
import {getHomeData} from '@/lib/home'
import {getSiteSettings} from '@/lib/queries'
import {SITE_URL} from '@/lib/seo'
import {additionalServices, familyCards, slides, whyChoose} from '@/lib/home-content'
import type {Metadata} from 'next'

export const metadata: Metadata = {
  title: 'T&L Technical Services Ltd',
  description: 'Comprehensive engineering and industrial solutions for the mining industry in Tanzania.',
   alternates: {canonical: '/'},
}

function Check({className = ''}: {className?: string}) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={`h-4 w-4 shrink-0 fill-current ${className}`}>
      <path d="M7.7 14.6 3.4 10.3l1.4-1.4 2.9 2.9 7.5-7.5 1.4 1.4z" />
    </svg>
  )
}

const bar = <div className="mt-2 h-0.5 w-10 bg-accent" />

export default async function HomePage() {
  const {families, productCount, categoryCount} = await getHomeData()
  const hasTiles = families.some((f) => f.children.length > 0)
  const s = await getSiteSettings()
  const orgData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'T&L Technical Services Ltd',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    email: s?.email,
    telephone: s?.salesPhone,
    address: s?.address
      ? {'@type': 'PostalAddress', streetAddress: s.address.replace(/\n/g, ', '), addressCountry: 'TZ'}
      : undefined,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(orgData).replace(/</g, '\\u003c')}}
      />
      <HeroSlider slides={slides} />

      {/* Intro band */}
      <section className="bg-accent-dark text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl md:text-4xl">We bring comprehensive solutions to the mining industry.</h2>
            <p className="mt-2 max-w-3xl text-white/90">
              From mechanical maintenance and industrial chemicals to genuine parts and plant optimization,
              we deliver across mining, industrial and heavy machinery operations.
            </p>
          </div>
          <Link href="/products" className="shrink-0 rounded bg-white px-7 py-3 font-semibold text-brand-navy hover:bg-slate-100">
            Our Products
          </Link>
        </div>
      </section>

      {/* Family cards + additional services */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1fr_320px]">
        <div className="grid gap-8 sm:grid-cols-2">
        {familyCards.map((c) => (
          <article key={c.title}>
            <div className="relative aspect-4/3 overflow-hidden rounded">
              <Image src={c.image} alt="" fill sizes="(min-width:1024px) 22vw, 100vw" className="object-cover" />
            </div>
            <h3 className="mt-4 text-2xl uppercase text-brand-navy">{c.title}</h3>
            <p className="mt-2 text-slate-600">{c.text}</p>
            <Link href={c.href} className="mt-3 inline-block font-medium text-accent-dark hover:underline">
              Learn More →
            </Link>
          </article>
        ))}
        </div>

        <aside className="self-start">
          <h2 className="text-2xl uppercase text-brand-navy">Additional Services</h2>
          <ul className="mt-4 space-y-2.5 rounded bg-slate-100 p-5 text-sm text-slate-700">
            {additionalServices.map((s) => (
              <li key={s} className="flex gap-3">
                <Check className="mt-0.5 text-accent" />
                {s}
              </li>
            ))}
          </ul>
          <Link href="/services" className="mt-4 inline-block rounded bg-accent-dark px-6 py-3 font-semibold text-white hover:brightness-110">
            View All Services
          </Link>
        </aside>
      </section>

      {/* Product categories with filter tabs */}
      {hasTiles && (
        <section className="bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-16">
            <h2 className="text-center text-3xl uppercase text-brand-navy">Product Categories</h2>
            <div className="mx-auto mb-8 h-0.5 w-10 bg-accent" />
            <CategoryTiles families={families} />
          </div>
        </section>
      )}

      {/* Counters (live numbers from Sanity) */}
      <StatCounters
        tagline="Engineering and industrial solutions for mining and industry in Tanzania"
        stats={[
          {label: 'Products', value: productCount},
          {label: 'Product Categories', value: categoryCount},
          {label: 'Established', value: '2021'},
        ]}
      />

      {/* Why choose + Who we are */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="text-3xl uppercase text-brand-navy">Why Choose T&amp;L?</h2>
          {bar}
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {whyChoose.map((w) => (
              <div key={w.title}>
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-dark text-white">
                    <Check className="h-6 w-6" />
                  </span>
                  <h3 className="text-xl uppercase text-brand-navy">{w.title}</h3>
                </div>
                <p className="mt-3 text-slate-600">{w.text}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="self-start rounded bg-slate-100 p-6">
          <h2 className="text-2xl uppercase text-brand-navy">Who We Are?</h2>
          {bar}
          <div className="relative mt-4 aspect-4/3 overflow-hidden rounded">
            <Image src="/images/about.jpg" alt="" fill sizes="(min-width:1024px) 25vw, 100vw" className="object-cover" />
          </div>
          <p className="mt-4 text-sm text-slate-700">
            T&amp;L Technical Services Ltd is a Mwanza-based provider of engineering and industrial solutions,
            committed to quality, safety and innovation.
          </p>
          <a
            href="/downloads/tl-catalog.pdf"
            className="mt-4 inline-block rounded bg-brand-navy px-5 py-3 text-sm font-semibold text-white hover:bg-brand-blue"
          >
            Download our Catalog (PDF)
          </a>
        </aside>
      </section>
    </>
  )
}