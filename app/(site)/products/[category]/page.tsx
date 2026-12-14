import {Suspense} from 'react'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import Breadcrumbs from '@/components/Breadcrumbs'
import CategorySidebar from '@/components/CategorySidebar'
import PageLoading from '@/components/PageLoading'
import ProductCard from '@/components/ProductCard'
import {getCategoryPage} from '@/lib/catalog'

type Props = {params: Promise<{category: string}>}

// Reading params is runtime data, so the content sits inside <Suspense>
// (required with cacheComponents).
export default function CategoryPage({params}: Props) {
  return (
    <Suspense fallback={<PageLoading />}>
      <CategoryContent params={params} />
    </Suspense>
  )
}

async function CategoryContent({params}: Props) {
  const {category: slug} = await params
  const category = await getCategoryPage(slug)
  if (!category) notFound()

  const crumbs = [
    {label: 'Home', href: '/'},
    {label: 'Products', href: '/products'},
    ...(category.parent ? [{label: category.parent.name, href: `/products/${category.parent.slug}`}] : []),
    {label: category.name},
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={crumbs} />
      <h1 className="text-3xl font-bold text-brand-navy">{category.name}</h1>
      {category.summary && <p className="mt-2 max-w-3xl text-slate-600">{category.summary}</p>}

      <div className="mt-8 grid gap-8 md:grid-cols-[250px_1fr]">
        <CategorySidebar active={category.slug} />
        <div className="space-y-10">
          {category.children.length > 0 && (
            <section aria-label="Sub-categories">
              <h2 className="mb-4 text-xl font-semibold text-brand-navy">Categories</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {category.children.map((c) => (
                  <Link
                    key={c._id}
                    href={`/products/${c.slug}`}
                    className="rounded-lg border border-slate-200 bg-white p-4 hover:border-brand-blue"
                  >
                    <h3 className="font-semibold text-brand-navy">{c.name}</h3>
                    {c.summary && <p className="mt-1 text-sm text-slate-600">{c.summary}</p>}
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section aria-label="Products">
            <h2 className="mb-4 text-xl font-semibold text-brand-navy">Products</h2>
            {category.products.length === 0 ? (
              <p className="text-slate-600">
                No products listed here yet.{' '}
                <Link href="/contact" className="font-medium text-brand-blue">
                  Ask us about {category.name}
                </Link>
                .
              </p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {category.products.map((p) => (
                  <ProductCard key={p._id} p={p} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}