import Link from 'next/link'
import {getCategoryTree} from '@/lib/catalog'

const row = (on: boolean) =>
  `block border-l-4 px-4 py-2.5 text-[15px] transition ${
    on
      ? 'border-accent bg-slate-100 font-medium text-accent-dark'
      : 'border-transparent text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-brand-blue'
  }`

export default async function CategorySidebar({active}: {active?: string}) {
  const tree = await getCategoryTree()

  return (
    <aside aria-label="Product categories" className="space-y-8">
      <div>
        <h2 className="text-xl uppercase text-brand-navy">Product Categories</h2>
        <div className="mb-4 mt-2 h-0.5 w-10 bg-accent" />

        <Link href="/products" className={row(active === undefined)}>
          All Products
        </Link>

        <ul>
          {tree.map((f) => (
            <li key={f._id} className="mt-3 border-t border-slate-200 pt-3">
              <Link href={`/products/${f.slug}`} className={`${row(active === f.slug)} font-semibold`}>
                {f.name}
              </Link>
              {f.children && f.children.length > 0 && (
                <ul className="mt-1 divide-y divide-slate-100">
                  {f.children.map((c) => (
                    <li key={c._id}>
                      <Link href={`/products/${c.slug}`} className={`${row(active === c.slug)} pl-8`}>
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl bg-slate-100 p-5">
        <h3 className="text-lg uppercase text-brand-navy">Need help?</h3>
        <div className="mb-3 mt-2 h-0.5 w-10 bg-accent" />
        <p className="text-sm text-slate-700">Contact our technical team for product recommendations and support.</p>
        <Link
          href="/contact"
          className="mt-4 inline-block rounded bg-accent-dark px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110"
        >
          Contact us
        </Link>
      </div>
    </aside>
  )
}