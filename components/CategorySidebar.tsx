import Link from 'next/link'
import {getCategoryTree} from '@/lib/catalog'

export default async function CategorySidebar({active}: {active?: string}) {
  const tree = await getCategoryTree()
  const cls = (slug?: string) =>
    slug && slug === active
      ? 'font-semibold text-brand-blue'
      : 'text-slate-700 hover:text-brand-blue'

  return (
    <aside aria-label="Product categories" className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <Link href="/products" className="font-semibold text-brand-navy hover:text-brand-blue">
          All products
        </Link>
        <ul className="mt-3 space-y-3 text-sm">
          {tree.map((c) => (
            <li key={c._id}>
              <Link href={`/products/${c.slug}`} className={cls(c.slug)}>
                {c.name}
              </Link>
              {c.children && c.children.length > 0 && (
                <ul className="mt-2 space-y-1.5 border-l border-slate-200 pl-3">
                  {c.children.map((k) => (
                    <li key={k._id}>
                      <Link href={`/products/${k.slug}`} className={cls(k.slug)}>
                        {k.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg bg-brand-navy p-4 text-white">
        <p className="font-semibold">Need help?</p>
        <p className="mt-1 text-sm text-white/80">Tell us what you need and we will respond.</p>
        <Link
          href="/contact"
          className="mt-3 inline-block rounded bg-accent-dark px-4 py-2 text-sm font-semibold text-white hover:brightness-110"
        >
          Contact us
        </Link>
      </div>
    </aside>
  )
}