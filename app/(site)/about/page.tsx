import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PageBanner from '@/components/PageBanner'
import {about, companyHistory, team} from '@/lib/content'
import {whyChoose} from '@/lib/home-content'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'T&L Technical Services Ltd is a Mwanza-based provider of engineering and industrial solutions.',
  alternates: {canonical: '/about'}, 
}

const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('')

function Check({className = ''}: {className?: string}) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={`h-6 w-6 shrink-0 fill-current ${className}`}>
      <path d="M7.7 14.6 3.4 10.3l1.4-1.4 2.9 2.9 7.5-7.5 1.4 1.4z" />
    </svg>
  )
}

function Item({title, children, open = false}: {title: string; children: React.ReactNode; open?: boolean}) {
  return (
    <details name="about" open={open} className="group mb-3 overflow-hidden rounded">
      <summary className="flex cursor-pointer list-none items-center justify-between bg-accent-dark px-4 py-3 font-medium text-white [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden className="text-xl leading-none">
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </span>
      </summary>
      <div className="bg-slate-100 px-4 py-4 text-slate-700">{children}</div>
    </details>
  )
}

const heading = (t: React.ReactNode) => (
  <>
    <h2 className="text-3xl uppercase text-brand-navy">{t}</h2>
    <div className="mb-6 mt-2 h-0.5 w-10 bg-accent" />
  </>
)

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" crumbs={[{label: 'Home', href: '/'}, {label: 'About Us'}]} />

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2">
        <div>
          {heading(
            <>
              We are <span className="text-accent-dark">T&amp;L Technical Services</span>
            </>,
          )}
          <p className="text-slate-700">{about.intro[0]}</p>
          <p className="mt-4 text-slate-700">{about.intro[1]}</p>
          <div className="relative mt-6 aspect-4/3 overflow-hidden rounded-xl">
            <Image src="/images/about.jpg" alt="" fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>

        <div>
          {heading('Quality & Excellence')}
          <p className="mb-6 text-slate-700">
            We are dedicated to providing top-tier engineering and industrial solutions tailored to the evolving
            needs of our clients, with a commitment to quality, safety and innovation.
          </p>
          <Item title="Company History" open>
            {companyHistory}
          </Item>
          <Item title="Our Mission">{about.mission}</Item>
          <Item title="Company Vision">{about.vision}</Item>
          <Item title="Core Values">
            <ul className="space-y-2">
              {about.values.map((v) => (
                <li key={v.title}>
                  <strong className="text-brand-navy">{v.title}:</strong> {v.text}
                </li>
              ))}
            </ul>
          </Item>
        </div>
      </section>

      {/* Team: initials instead of photos */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl uppercase text-brand-navy">Our Leadership Team</h2>
          <div className="mx-auto mb-10 mt-2 h-0.5 w-10 bg-accent" />
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => (
              <li key={m.name} className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <div
                  aria-hidden
                  className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-linear-to-br from-brand-navy to-brand-blue font-heading text-4xl text-white"
                >
                  {initials(m.name)}
                </div>
                <h3 className="mt-5 text-2xl text-brand-navy">{m.name}</h3>
                {m.role && <p className="mt-1 text-sm text-slate-500">{m.role}</p>}
                {m.email && (
                  <a href={`mailto:${m.email}`} className="mt-3 inline-block text-sm font-medium text-accent-dark hover:underline">
                    {m.email}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        {heading('Why Choose T&L?')}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((w) => (
            <div key={w.title}>
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-dark text-white">
                  <Check />
                </span>
                <h3 className="text-xl uppercase text-brand-navy">{w.title}</h3>
              </div>
              <p className="mt-3 text-slate-600">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-blue text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-12 md:flex-row md:items-center">
          <h2 className="text-2xl uppercase">Let’s talk about your operation</h2>
          <Link href="/contact" className="rounded bg-accent-dark px-6 py-3 font-semibold text-white hover:brightness-110">
            Contact us
          </Link>
        </div>
      </section>
    </>
  )
}