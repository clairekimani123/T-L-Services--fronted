import {Suspense} from 'react'
import type {Metadata} from 'next'
import ContactForm from '@/components/ContactForm'
import PageHeader from '@/components/PageHeader'
import PageLoading from '@/components/PageLoading'
import {services} from '@/lib/content'
import {telHref, whatsappHref} from '@/lib/format'
import {getProductName} from '@/lib/lookup'
import {getSiteSettings} from '@/lib/queries'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Request a quote or ask us a question. T&L Technical Services Ltd, Mwanza, Tanzania.',
}

type Props = {searchParams: Promise<{[key: string]: string | string[] | undefined}>}

export default function ContactPage({searchParams}: Props) {
  return (
    <>
      <PageHeader title="Contact Us" subtitle="Request a quote or ask us a question. We will reply shortly." />
      <Suspense fallback={<PageLoading />}>
        <ContactBody searchParams={searchParams} />
      </Suspense>
    </>
  )
}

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
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1fr_340px]">
      <ContactForm defaultSubject={subject} />

      <aside className="space-y-6 text-slate-700">
        <div>
          <h2 className="font-semibold text-brand-navy">Visit us</h2>
          {s?.address ? (
            <>
              <p className="mt-1 whitespace-pre-line">{s.address}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`}
                className="mt-1 inline-block font-medium text-brand-blue hover:underline"
              >
                View on map
              </a>
            </>
          ) : (
            <p className="mt-1">Mwanza, Tanzania</p>
          )}
        </div>

        {phones.length > 0 && (
          <div>
            <h2 className="font-semibold text-brand-navy">Call or WhatsApp</h2>
            <ul className="mt-1 space-y-1">
              {phones.map((p) => (
                <li key={p} className="flex gap-3">
                  <a href={telHref(p)} className="hover:text-brand-blue">
                    {p}
                  </a>
                  <a href={whatsappHref(p)} className="font-medium text-brand-blue hover:underline">
                    WhatsApp
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {s?.email && (
          <div>
            <h2 className="font-semibold text-brand-navy">Email</h2>
            <a href={`mailto:${s.email}`} className="mt-1 inline-block hover:text-brand-blue">
              {s.email}
            </a>
          </div>
        )}

        {s?.hours && (
          <div>
            <h2 className="font-semibold text-brand-navy">Hours</h2>
            <p className="mt-1 whitespace-pre-line">{s.hours}</p>
          </div>
        )}
      </aside>
    </div>
  )
}