import type {Metadata} from 'next'
import {Fjalla_One, Roboto} from 'next/font/google'
import './globals.css'

const roboto = Roboto({subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-roboto'})
const fjalla = Fjalla_One({subsets: ['latin'], weight: '400', variable: '--font-fjalla'})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {default: 'T&L Technical Services Ltd', template: '%s | T&L Technical Services Ltd'},
  description:
    'Mining chemicals, water treatment, equipment and engineering maintenance. Mwanza, Tanzania.',
  openGraph: {
    type: 'website',
    siteName: 'T&L Technical Services Ltd',
    locale: 'en_TZ',
    images: ['/logo.png'],
  },
}

// Root layout: only the <html>/<body> shell, so /studio stays clean.
export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${roboto.variable} ${fjalla.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}