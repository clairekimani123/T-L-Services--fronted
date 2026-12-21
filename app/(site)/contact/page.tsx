import {Suspense} from 'react'
import type {Metadata} from 'next'
import ContactForm from '@/components/ContactForm'
import PageBanner from '@/components/PageBanner'
import PageLoading from '@/components/PageLoading'
import {services} from '@/lib/content'
import {telHref, whatsappHref} from '@/lib/format'
import {getProductName} from '@/lib/lookup'
import {getSiteSettings} from '@/lib/queries'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact T&L Technical Services Ltd in Mwanza, Tanzania for enquiries and quotations.',
  alternates: {canonical: '/contact'},
}

type Props = {searchParams: Promise<{[key: string]: string | string[] | undefined}>}

export default function ContactPage({searchParams}: Props) {
  return (
    <>
      <PageBanner title="Contact Us" crumbs={[{label: 'Home', href: '/'}, {label: 'Contact Us'}]} />
      <Suspense fallback={<PageLoading />}>
        <ContactBody searchParams={searchParams} />
      </Suspense>
    </>
  )
}

const card = 'rounded-xl border border-slate-200 bg-white p-6 shadow-sm'
const h = 'text-xl uppercase text-brand-navy'

async function ContactBody({searchParams}: Props) {
  const sp = await searchParams
  const product = typeof sp.product === 'string' ? sp.product : undefined
  const service = typeof sp.service === 'string' ? sp.service : undefined

  let subject = ''
  if (product) {
    const name = await getProductName(product)
    if (name) subject = `Quote request: ${name}`
  } else if (service) {
    const s = services.find((x) => x.slug === service)
    if (s) subject = `Enquiry: ${s.title}`
  }

  const s = await getSiteSettings()
  const phones = [s?.salesPhone, s?.adminPhone].filter(Boolean) as string[]

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1fr_380px]">
      <section className={card}>
        <h2 className={h}>Send us a message</h2>
        <div className="mb-6 mt-2 h-0.5 w-10 bg-accent" />
        <ContactForm defaultSubject={subject} />
      </section>

      <aside className="space-y-6">
        <div className={card}>
          <h2 className={h}>Visit us</h2>
          <div className="mb-3 mt-2 h-0.5 w-10 bg-accent" />
          {s?.address ? (
            <>
              <p className="whitespace-pre-line text-slate-700">{s.address}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`}
                className="mt-2 inline-block font-medium text-accent-dark hover:underline"
              >
                View on map
              </a>
            </>
          ) : (
            <p className="text-slate-700">Mwanza, Tanzania</p>
          )}
        </div>

        <div className={card}>
          <h2 className={h}>Get in touch</h2>
          <div className="mb-3 mt-2 h-0.5 w-10 bg-accent" />
          <ul className="space-y-2 text-slate-700">
            {phones.map((p) => (
              <li key={p} className="flex flex-wrap gap-x-3">
                <a href={telHref(p)} className="hover:text-accent-dark">
                  {p}
                </a>
                <a href={whatsappHref(p)} className="font-medium text-accent-dark hover:underline">
                  WhatsApp
                </a>
              </li>
            ))}
            {s?.email && (
              <li>
                <a href={`mailto:${s.email}`} className="hover:text-accent-dark">
                  {s.email}
                </a>
              </li>
            )}
          </ul>
        </div>

        {s?.hours && (
          <div className={card}>
            <h2 className={h}>Business hours</h2>
            <div className="mb-3 mt-2 h-0.5 w-10 bg-accent" />
            <p className="whitespace-pre-line text-slate-700">{s.hours}</p>
          </div>
        )}
      </aside>
    </div>
  )
}