import Image from 'next/image'
import Link from 'next/link'
import type {ProductCardData} from '@/lib/catalog'

export default function ProductCard({p}: {p: ProductCardData}) {
  const href = `/products/${p.categorySlug}/${p.slug}`
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <Link href={href} className="relative block aspect-4/3 overflow-hidden rounded-lg bg-slate-100">
        {p.image ? (
          <Image
            src={p.image.url}
            alt={p.image.alt ?? p.name}
            fill
            sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
            className="object-contain p-2"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-sm text-slate-400">
            No image
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <h3 className="font-semibold text-brand-navy">
          <Link href={href} className="hover:text-brand-blue">
            {p.name}
          </Link>
        </h3>
        {p.summary && <p className="mt-1 line-clamp-3 text-sm text-slate-600">{p.summary}</p>}
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          <Link
            href={href}
            className="rounded border border-brand-blue px-3 py-1.5 text-sm font-medium text-brand-blue hover:bg-brand-blue hover:text-white"
          >
            View Details
          </Link>
          <Link
            href={`/contact?product=${p.slug}`}
            className="rounded bg-accent-dark px-3 py-1.5 text-sm font-semibold text-white hover:brightness-110"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </article>
  )
}