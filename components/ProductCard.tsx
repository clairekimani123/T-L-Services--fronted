import Image from 'next/image'
import Link from 'next/link'

type Card = {
  _id: string
  name: string
  slug: string
  summary?: string
  categorySlug: string
  image?: {url: string; alt?: string} | null
  imageUrl?: string | null
  imageAlt?: string | null
}

// Works with both image shapes returned by the queries.
export default function ProductCard({p}: {p: Card}) {
  const href = `/products/${p.categorySlug}/${p.slug}`
  const img = p.image ?? (p.imageUrl ? {url: p.imageUrl, alt: p.imageAlt ?? undefined} : null)

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      {/* Every card image sits in the same white square */}
      <Link href={href} className="relative block aspect-square overflow-hidden rounded-lg border border-slate-100 bg-white">
        {img ? (
          <Image
            src={img.url}
            alt={img.alt ?? p.name}
            fill
            sizes="(min-width:1280px) 20vw, (min-width:640px) 33vw, 100vw"
            className="object-contain"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-sm text-slate-400">No image</span>
        )}
      </Link>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <h3 className="text-lg leading-snug text-brand-navy">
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