import Image from 'next/image'
import Link from 'next/link'
import {getCategoryTree} from '@/lib/catalog'
import {services} from '@/lib/content'
import MobileNav from './MobileNav'

const link =
  'font-heading text-[15px] uppercase tracking-wide text-white hover:text-accent focus-visible:text-accent'

export default async function Header() {
  const tree = await getCategoryTree()
  const serviceLinks = services.map((s) => ({href: `/services#${s.slug}`, label: s.title}))

  return (
    <header className="sticky top-0 z-40 border-b-4 border-accent bg-brand-navy shadow-md">
      <div className="mx-auto flex h-20 max-w-6xl items-stretch justify-between px-4">
        <Link href="/" className="flex items-center" aria-label="T&L Technical Services Ltd, home">
          <Image src="/logo.png" alt="T&L Technical Services Ltd" width={458} height={170} priority className="h-14 w-auto rounded bg-white p-1.5" />
        </Link>

        <nav aria-label="Main" className="hidden items-stretch gap-8 lg:flex">
          <Link href="/" className={`flex items-center ${link}`}>
            Home
          </Link>
          <Link href="/about" className={`flex items-center ${link}`}>
            About Us
          </Link>

          {/* Products: mega menu built from the categories in Sanity */}
          <div className="group flex items-center">
            <Link href="/products" className={link}>
              Products
            </Link>
            <div className="invisible absolute inset-x-0 top-full z-50 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="mx-auto grid max-w-6xl gap-8 bg-[#06182f] px-8 py-8 md:grid-cols-2 lg:grid-cols-4">
                {tree.length === 0 && (
                  <Link href="/products" className="font-heading text-white">
                    All products
                  </Link>
                )}
                {tree.map((f) => (
                  <div key={f._id}>
                    <Link href={`/products/${f.slug}`} className="font-heading text-xl uppercase text-white hover:text-accent">
                      {f.name}
                    </Link>
                    <div className="mt-2 h-0.5 w-8 bg-accent" />
                    <ul className="mt-4">
                      {f.children?.map((c) => (
                        <li key={c._id} className="border-b border-white/10">
                          <Link
                            href={`/products/${c.slug}`}
                            className="block py-2 font-heading text-sm uppercase text-white/80 hover:text-accent focus-visible:text-accent"
                          >
                            {c.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Services dropdown */}
          <div className="group relative flex items-center">
            <Link href="/services" className={link}>
              Services
            </Link>
            <ul className="invisible absolute right-0 top-full z-50 w-72 bg-[#06182f] px-5 py-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              {serviceLinks.map((s) => (
                <li key={s.href} className="border-b border-white/10 last:border-0">
                  <Link href={s.href} className="block py-2.5 font-heading text-sm uppercase text-white/80 hover:text-accent focus-visible:text-accent">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Link href="/contact" className={`flex items-center ${link}`}>
            Contact
          </Link>
        </nav>

        <MobileNav families={tree} serviceLinks={serviceLinks} />
      </div>
    </header>
  )
}