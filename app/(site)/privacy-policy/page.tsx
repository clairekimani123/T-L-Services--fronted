import type {Metadata} from 'next'
import PageBanner from '@/components/PageBanner'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How T&L Technical Services Ltd collects, uses and protects personal information.',
  alternates: {canonical: '/privacy-policy'},
}

const sections: {title: string; body: string[]}[] = [
  {
    title: 'Who we are',
    body: [
      'T&L Technical Services Ltd (“T&L”, “we”, “us”) is a company based at Buzuruga Plaza, Room No. 129, First Floor, Nyerere Road, Mwanza, Tanzania. You can contact us about this policy at info@tlservices.co.tz.',
    ],
  },
  {
    title: 'Information we collect',
    body: [
      'When you send an enquiry through our contact form or the quick inquiry form, we collect the details you type: your name, company, email address, phone number, the subject of your enquiry and your message.',
      'Like most websites, our hosting provider also records basic technical information when you visit, such as your IP address, browser type and the pages you open. We use it to keep the website secure and working.',
    ],
  },
  {
    title: 'How we use your information',
    body: [
      'We use your details to reply to your enquiry, prepare quotations, and manage our relationship with you as a customer or prospective customer. We do not sell your personal information and we do not use it for unrelated purposes.',
    ],
  },
  {
    title: 'Who we share it with',
    body: [
      'We use trusted service providers to run the website, store our content and enquiries, and deliver email. They may process your information on our behalf and only for those purposes. We may also disclose information where the law requires it. Some of these providers may store or process information outside Tanzania.',
    ],
  },
  {
    title: 'How long we keep it',
    body: [
      'We keep enquiries for as long as needed to deal with them and for our normal business and legal record-keeping. After that we delete or anonymise them.',
    ],
  },
  {
    title: 'Your rights',
    body: [
      'You may ask us to confirm what personal information we hold about you, to correct it, or to delete it, and you may object to how we use it. To do so, email info@tlservices.co.tz. You also have the right to complain to the data protection authority in Tanzania.',
    ],
  },
  {
    title: 'Cookies',
    body: [
      'This website does not use advertising or tracking cookies. If we add analytics in future, we will update this policy.',
    ],
  },
  {
    title: 'Security',
    body: [
      'We take reasonable technical and organisational measures to protect personal information. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.',
    ],
  },
  {
    title: 'Changes to this policy',
    body: ['We may update this policy from time to time. The current version is always on this page. Last updated: December 2026.'],
  },
]

export default function PrivacyPage() {
  return (
    <>
      <PageBanner title="Privacy Policy" crumbs={[{label: 'Home', href: '/'}, {label: 'Privacy Policy'}]} />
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