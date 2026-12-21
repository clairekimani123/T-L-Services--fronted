import {Suspense} from 'react'
import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {PortableText} from 'next-sanity'
import PageBanner from '@/components/PageBanner'
import PageLoading from '@/components/PageLoading'
import ProductCard from '@/components/ProductCard'
import {getProduct} from '@/lib/catalog'
import {getRelatedProducts} from '@/lib/search'
import {getAllPaths, SITE_URL} from '@/lib/seo'

type Props = {params: Promise<{category: string; product: string}>}

function shareImage(src?: string) {
  if (!src) return '/logo.png'
  const url = new URL(src)
  Object.entries({w: '1200', h: '630', fit: 'fill', bg: 'ffffff'}).forEach(([k, v]) => url.searchParams.set(k, v))
  return url.toString()
}

export async function generateStaticParams() {
  const {products} = await getAllPaths()
  return products.filter((p) => p.category && p.slug).map((p) => ({category: p.category, product: p.slug}))
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {category, product: slug} = await params
  const p = await getProduct(category, slug)
  if (!p) return {title: 'Product not found', robots: {index: false}}
  const description = (p.summary ?? `${p.name}. Contact T&L Technical Services Ltd for specifications and a quotation.`).slice(0, 160)
  return {
    title: p.name,
    description,
    alternates: {canonical: `/products/${category}/${slug}`},
    openGraph: {
  type: 'website',
  siteName: 'T&L Technical Services Ltd',
  locale: 'en_TZ',
  title: p.name,
  description,
  url: `/products/${category}/${slug}`,
  images: [shareImage(p.images?.[0]?.url)],
},
  }
}

export default function ProductPage({params}: Props) {
  return (
    <Suspense fallback={<PageLoading />}>
      <ProductContent params={params} />
    </Suspense>
  )
}

async function ProductContent({params}: Props) {
  const {category, product: slug} = await params
  const product = await getProduct(category, slug)
  if (!product) notFound()

  const cat = product.category
  const related = await getRelatedProducts(cat.slug, product.slug)
  const images = product.images ?? []
  const btn = 'rounded px-6 py-3 font-semibold'

  const crumbs = [
    {label: 'Home', href: '/'},
    {label: 'Products', href: '/products'},
    ...(cat.parent ? [{label: cat.parent.name, href: `/products/${cat.parent.slug}`}] : []),
    {label: cat.name, href: `/products/${cat.slug}`},
    {label: product.name},
  ]

  const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.summary,
    image: images.map((i) => i.url),
    category: cat.name,
    url: `${SITE_URL}/products/${cat.slug}/${product.slug}`,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: c.href ? `${SITE_URL}${c.href}` : undefined,
    })),
  },
]

  return (
    <>
    <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}}
  />

      <PageBanner title={product.name} crumbs={crumbs} small />

      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2">
          {/* Gallery */}
          <div>
            <div className="relative aspect-4/3 overflow-hidden rounded-xl border border-slate-200 bg-white">
              {images[0] ? (
                <Image
                  src={images[0].url}
                  alt={images[0].alt ?? product.name}
                  fill
                  priority
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="object-contain p-4"
                />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-slate-400">No image</span>
              )}
            </div>
            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-4">
                {images.slice(1, 9).map((img, i) => (
                  <div key={i} className="relative aspect-square overflow-hidden rounded-lg border border-slate-200 bg-white">
                    <Image src={img.url} alt={img.alt ?? product.name} fill sizes="12vw" className="object-contain p-1" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <Link
              href={`/products/${cat.slug}`}
              className="text-sm font-semibold uppercase tracking-wide text-accent-dark hover:underline"
            >
              {cat.name}
            </Link>
            {product.summary && <p className="mt-3 text-lg text-slate-700">{product.summary}</p>}

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/contact?product=${product.slug}`} className={`${btn} bg-accent-dark text-white hover:brightness-110`}>
                Request a Quote
              </Link>
              {product.datasheetUrl && (
                <a href={product.datasheetUrl} className={`${btn} border border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white`}>
                  Datasheet (PDF)
                </a>
              )}
              {product.sdsUrl && (
                <a href={product.sdsUrl} className={`${btn} border border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white`}>
                  Safety Data Sheet
                </a>
              )}
            </div>

            {product.specs && product.specs.length > 0 && (
              <section className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
                <h2 className="bg-brand-navy px-5 py-3 text-lg uppercase text-white">Specifications</h2>
                <table className="w-full text-sm">
                  <tbody>
                    {product.specs.map((s) => (
                      <tr key={s._key} className="border-b border-slate-200 last:border-0">
                        <th scope="row" className="w-2/5 bg-slate-50 px-5 py-3 text-left font-medium text-brand-navy">
                          {s.label}
                        </th>
                        <td className="px-5 py-3 text-slate-700">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            )}
          </div>
        </div>

        {product.description && product.description.length > 0 && (
          <section className="mt-12 max-w-4xl">
            <h2 className="text-2xl uppercase text-brand-navy">Description</h2>
            <div className="mb-5 mt-2 h-0.5 w-10 bg-accent" />
            <div className="space-y-3 text-slate-700">
              <PortableText
                value={product.description}
                components={{
                  list: {
                    bullet: ({children}) => <ul className="list-disc space-y-1 pl-5">{children}</ul>,
                    number: ({children}) => <ol className="list-decimal space-y-1 pl-5">{children}</ol>,
                  },
                }}
              />
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl uppercase text-brand-navy">Related Products</h2>
            <div className="mb-6 mt-2 h-0.5 w-10 bg-accent" />
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p._id} p={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}