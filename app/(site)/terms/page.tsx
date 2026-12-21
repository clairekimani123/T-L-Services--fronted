import type {Metadata} from 'next'
import PageBanner from '@/components/PageBanner'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms for using the T&L Technical Services Ltd website.',
  alternates: {canonical: '/terms'}
}

const sections: {title: string; body: string[]}[] = [
  {
    title: 'Using this website',
    body: [
      'By using this website you agree to these terms. If you do not agree, please do not use it. You must use the website lawfully and must not interfere with its operation or security.',
    ],
  },
  {
    title: 'Product information',
    body: [
      'Product descriptions, images and specifications are provided for general information and are indicative only. Final specifications, availability and prices are confirmed in our written quotation. Some images may show manufacturer branding or items that differ from what is supplied.',
    ],
  },
  {
    title: 'Enquiries and quotations',
    body: [
      'Sending an enquiry or requesting a quote does not create an order. A binding agreement is formed only when we accept your order in writing.',
    ],
  },
  {
    title: 'Intellectual property',
    body: [
      'The content of this website belongs to T&L Technical Services Ltd or its licensors. Manufacturer and brand names, logos and images belong to their respective owners. You may not copy or reuse website content for commercial purposes without our written permission.',
    ],
  },
  {
    title: 'Links to other websites',
    body: ['This website may link to other websites. We are not responsible for their content or practices.'],
  },
  {
    title: 'Limitation of liability',
    body: [
      'To the fullest extent permitted by law, T&L is not liable for any loss arising from your use of, or reliance on, this website. Nothing in these terms limits liability that cannot be limited by law.',
    ],
  },
  {
    title: 'Changes',
    body: ['We may update these terms from time to time. The current version is always on this page. Last updated: December 2026.'],
  },
  {
    title: 'Governing law',
    body: ['These terms are governed by the laws of the United Republic of Tanzania.'],
  },
  {
    title: 'Contact',
    body: ['T&L Technical Services Ltd, Buzuruga Plaza, Room No. 129, First Floor, Nyerere Road, Mwanza, Tanzania. Email: info@tlservices.co.tz.'],
  },
]

export default function TermsPage() {
  return (
    <>
      <PageBanner title="Terms of Use" crumbs={[{label: 'Home', href: '/'}, {label: 'Terms of Use'}]} />
      <article className="mx-auto max-w-3xl space-y-8 px-4 py-16 text-slate-700">
        {sections.map((s, i) => (
          <section key={s.title}>
            <h2 className="text-2xl text-brand-navy">
              {i + 1}. {s.title}
            </h2>
            <div className="mb-3 mt-2 h-0.5 w-10 bg-accent" />
            {s.body.map((p) => (
              <p key={p} className="mt-3">
                {p}
              </p>
            ))}
          </section>
        ))}
      </article>
    </>
  )
}