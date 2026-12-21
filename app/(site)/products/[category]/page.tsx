import {Suspense} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import CategorySidebar from '@/components/CategorySidebar'
import PageBanner from '@/components/PageBanner'
import PageLoading from '@/components/PageLoading'
import ProductCard from '@/components/ProductCard'
import {getCategoryPage} from '@/lib/catalog'
import {getAllPaths} from '@/lib/seo'

type Props = {params: Promise<{category: string}>}

export async function generateStaticParams() {
  const {categories} = await getAllPaths()
  return categories.filter((c) => c.slug).map((c) => ({category: c.slug}))
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {category: slug} = await params
  const c = await getCategoryPage(slug)
  if (!c) return {title: 'Category not found', robots: {index: false}}
  return {
    title: c.name,
    description: c.summary ?? `${c.name} from T&L Technical Services Ltd, Mwanza, Tanzania.`,
    alternates: {canonical: `/products/${c.slug}`},
  }
}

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
    <>
      <PageBanner title={category.name} crumbs={crumbs} />
      <div className="mx-auto grid max-w-[88rem] gap-8 px-6 py-14 md:grid-cols-[250px_1fr]">
        <CategorySidebar active={category.slug} />

        <div className="space-y-10">
          {category.summary && <p className="max-w-3xl text-slate-600">{category.summary}</p>}

          {category.children.length > 0 && (
            <section aria-label="Sub-categories">
              <h2 className="mb-4 text-2xl uppercase text-brand-navy">Categories</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {category.children.map((c) => (
                  <Link
                    key={c._id}
                    href={`/products/${c.slug}`}
                    className="rounded-xl border border-slate-200 bg-white p-4 hover:border-brand-blue"
                  >
                    <h3 className="text-lg uppercase text-brand-navy">{c.name}</h3>
                    {c.summary && <p className="mt-1 text-sm text-slate-600">{c.summary}</p>}
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section aria-label="Products">
            <h2 className="mb-4 text-2xl uppercase text-brand-navy">Products</h2>
            {category.products.length === 0 ? (
              <p className="text-slate-600">
                No products listed here yet.{' '}
                <Link href="/contact" className="font-medium text-brand-blue">
                  Ask us about {category.name}
                </Link>
                .
              </p>
            ) : (
              <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {category.products.map((p) => (
                  <ProductCard key={p._id} p={p} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  )
}