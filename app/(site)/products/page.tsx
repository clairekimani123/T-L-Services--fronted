import {Suspense} from 'react'
import type {Metadata} from 'next'
import CategorySidebar from '@/components/CategorySidebar'
import PageBanner from '@/components/PageBanner'
import PageLoading from '@/components/PageLoading'
import Pagination from '@/components/Pagination'
import ProductCard from '@/components/ProductCard'
import {PAGE_SIZE, searchProducts} from '@/lib/search'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse mining chemicals, water treatment products and industrial equipment from T&L in Mwanza.',
  alternates: {canonical: '/products'},
}
type Props = {searchParams: Promise<{[key: string]: string | string[] | undefined}>}

export default function ProductsPage({searchParams}: Props) {
  return (
    <>
      <PageBanner title="Our Products" crumbs={[{label: 'Home', href: '/'}, {label: 'Products'}]} />
      <Suspense fallback={<PageLoading />}>
        <ProductsBody searchParams={searchParams} />
      </Suspense>
    </>
  )
}

async function ProductsBody({searchParams}: Props) {
  const sp = await searchParams
  const q = (typeof sp.q === 'string' ? sp.q : '').trim().slice(0, 60)
  const page = Math.max(1, parseInt(typeof sp.page === 'string' ? sp.page : '1', 10) || 1)

  const {items, total} = await searchProducts(q, page)
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  return (
    <div className="mx-auto grid max-w-[88rem] gap-8 px-6 py-14 md:grid-cols-[250px_1fr]">
      <CategorySidebar />

      <section>
        <form action="/products" role="search" className="flex gap-2">
          <label htmlFor="q" className="sr-only">
            Search products by name
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Search products by name..."
            className="w-full rounded border border-slate-300 bg-white px-4 py-3 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue"
          />
          <button type="submit" className="rounded bg-accent-dark px-6 font-semibold text-white hover:brightness-110">
            Search
          </button>
        </form>

        <p className="mt-6 text-center text-slate-600" aria-live="polite">
          Showing <strong className="text-brand-blue">{items.length}</strong> of{' '}
          <strong className="text-brand-blue">{total}</strong> products
          {q && (
            <>
              {' '}
              for “{q}”
            </>
          )}
        </p>

        {items.length === 0 ? (
          <p className="mt-10 text-center text-slate-600">No products found. Try a different search.</p>
        ) : (
          <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p._id} p={p} />
            ))}
          </div>
        )}

        <Pagination page={page} pages={pages} q={q} basePath="/products" />
      </section>
    </div>
  )
}