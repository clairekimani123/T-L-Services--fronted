import type {Metadata} from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import CategorySidebar from '@/components/CategorySidebar'
import ProductCard from '@/components/ProductCard'
import {getAllProducts} from '@/lib/catalog'

export const metadata: Metadata = {title: 'Products'}

export default async function ProductsPage() {
  const products = await getAllProducts()

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{label: 'Home', href: '/'}, {label: 'Products'}]} />
      <h1 className="text-3xl font-bold text-brand-navy">Products</h1>
      <div className="mt-8 grid gap-8 md:grid-cols-[250px_1fr]">
        <CategorySidebar />
        <section>
          {products.length === 0 ? (
            <p className="text-slate-600">No products published yet.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <ProductCard key={p._id} p={p} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}