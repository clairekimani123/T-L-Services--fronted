import type {Metadata} from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import {about} from '@/lib/content'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'T&L Technical Services Ltd delivers engineering and industrial solutions in Tanzania from Mwanza.',
}

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About T&L" subtitle="Engineering and industrial solutions, Mwanza, Tanzania" />

      <section className="mx-auto max-w-4xl space-y-4 px-4 py-14 text-lg text-slate-700">
        {about.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 p-6">
            <h2 className="text-2xl font-bold text-brand-navy">Our Mission</h2>
            <p className="mt-3 text-slate-700">{about.mission}</p>
          </div>
          <div className="rounded-lg border border-slate-200 p-6">
            <h2 className="text-2xl font-bold text-brand-navy">Our Vision</h2>
            <p className="mt-3 text-slate-700">{about.vision}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold text-brand-navy">Our Values</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {about.values.map((v) => (
            <div key={v.title}>
              <div className="mb-3 h-1 w-10 bg-accent" />
              <h3 className="text-xl font-semibold text-brand-navy">{v.title}</h3>
              <p className="mt-2 text-slate-600">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-blue text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-12 md:flex-row md:items-center">
          <h2 className="text-2xl font-bold">Let’s talk about your operation</h2>
          <Link
            href="/contact"
            className="rounded bg-accent-dark px-6 py-3 font-semibold text-white hover:brightness-110"
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  )
}