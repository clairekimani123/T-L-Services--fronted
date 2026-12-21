import {cacheLife, cacheTag} from 'next/cache'
import type {ProductCardData} from './catalog'
import {client} from './sanity'

export const PAGE_SIZE = 12

// Returns both image shapes so it works with either version of ProductCard.
const CARD = `_id, name, "slug": slug.current, summary,
  "image": images[0]{"url": asset->url, alt},
  "imageUrl": images[0].asset->url, "imageAlt": images[0].alt,
  "categorySlug": category->slug.current`

export async function searchProducts(q: string, page: number): Promise<{items: ProductCardData[]; total: number}> {
  'use cache'
  cacheLife('minutes')
  cacheTag('products')
  const from = (page - 1) * PAGE_SIZE
  const filter = `_type == "product" && ($q == "" || name match $m || summary match $m)`
  return client.fetch(
    `{
      "total": count(*[${filter}]),
      "items": *[${filter}] | order(name asc)[$from...$to]{${CARD}}
    }`,
    {q, m: `${q}*`, from, to: from + PAGE_SIZE},
  )
}

export async function getRelatedProducts(categorySlug: string, excludeSlug: string): Promise<ProductCardData[]> {
  'use cache'
  cacheLife('minutes')
  cacheTag('products')
  return client.fetch(
    `*[_type == "product" && category->slug.current == $c && slug.current != $x] | order(name asc)[0...4]{${CARD}}`,
    {c: categorySlug, x: excludeSlug},
  )
}