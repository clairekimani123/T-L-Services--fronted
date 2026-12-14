import {Suspense} from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {PortableText} from 'next-sanity'
import Breadcrumbs from '@/components/Breadcrumbs'
import PageLoading from '@/components/PageLoading'
import {getProduct} from '@/lib/catalog'

type Props = {params: Promise<{category: string; product: string}>}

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

  const {category: cat} = product
  const crumbs = [
    {label: 'Home', href: '/'},
    {label: 'Products', href: '/products'},
    ...(cat.parent ? [{label: cat.parent.name, href: `/products/${cat.parent.slug}`}] : []),
    {label: cat.name, href: `/products/${cat.slug}`},
    {label: product.name},
  ]
  const images = product.images ?? []

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={crumbs} />

      <div className="grid gap-10 md:grid-cols-2">
        {/* Gallery */}
        <div>
          <div className="relative aspect-4/3 overflow-hidden rounded-lg border border-slate-200 bg-white">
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
              <span className="absolute inset-0 flex items-center justify-center text-slate-400">
                No image
              </span>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {images.slice(1).map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-square overflow-hidden rounded border border-slate-200 bg-white"
                >
                  <Image
                    src={img.url}
                    alt={img.alt ?? product.name}
                    fill
                    sizes="15vw"
                    className="object-contain p-1"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl font-bold text-brand-navy">{product.name}</h1>
          {product.summary && <p className="mt-3 text-lg text-slate-700">{product.summary}</p>}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/contact?product=${product.slug}`}
              className="rounded bg-accent-dark px-6 py-3 font-semibold text-white hover:brightness-110"
            >
              Request a Quote
            </Link>
            {product.datasheetUrl && (
              <a
                href={product.datasheetUrl}
                className="rounded border border-brand-blue px-6 py-3 font-semibold text-brand-blue hover:bg-brand-blue hover:text-white"
              >
                Datasheet (PDF)
              </a>
            )}
            {product.sdsUrl && (
              <a
                href={product.sdsUrl}
                className="rounded border border-brand-blue px-6 py-3 font-semibold text-brand-blue hover:bg-brand-blue hover:text-white"
              >
                Safety Data Sheet
              </a>
            )}
          </div>

          {product.specs && product.specs.length > 0 && (
            <section className="mt-8">
              <h2 className="mb-2 text-xl font-semibold text-brand-navy">Specifications</h2>
              <table className="w-full text-sm">
                <tbody>
                  {product.specs.map((s) => (
                    <tr key={s._key} className="border-b border-slate-200">
                      <th scope="row" className="w-1/3 py-2 pr-4 text-left font-medium text-brand-navy">
                        {s.label}
                      </th>
                      <td className="py-2 text-slate-700">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </div>
      </div>

      {product.description && product.description.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="mb-3 text-xl font-semibold text-brand-navy">Description</h2>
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
    </div>
  )
}