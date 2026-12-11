import type {Metadata} from 'next'
import {Inter} from 'next/font/google'
import './globals.css'

const inter = Inter({subsets: ['latin'], variable: '--font-inter'})

export const metadata: Metadata = {
  title: {default: 'T&L Services', template: '%s | T&L Services'},
  description: 'Mining chemicals, water treatment and equipment supply. Mwanza, Tanzania.',
}

// Root layout: only the <html>/<body> shell. No header or footer here,
// so the Studio at /studio stays clean.
export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}