import Header from '@/components/Header'
import Footer from '@/components/Footer'

// Layout for every public page: header + page content + footer.
export default function SiteLayout({children}: {children: React.ReactNode}) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}