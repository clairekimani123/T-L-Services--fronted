import Link from 'next/link'

type Item = {label: string; href?: string}

export default function Breadcrumbs({items}: {items: Item[]}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600">
      <ol className="flex flex-wrap gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex gap-2">
            {it.href ? (
              <Link href={it.href} className="hover:text-brand-blue">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-brand-navy">
                {it.label}
              </span>
            )}
            {i < items.length - 1 && <span aria-hidden>/</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}