import {cacheLife, cacheTag} from 'next/cache'
import {client} from './sanity'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '')

export async function getAllPaths(): Promise<{
  categories: {slug: string; updated: string}[]
  products: {category: string; slug: string; updated: string}[]
}> {
  'use cache'
  cacheLife('minutes')
  cacheTag('products', 'categories')
  return client.fetch(`{
    "categories": *[_type == "category"]{"slug": slug.current, "updated": _updatedAt},
    "products": *[_type == "product" && defined(category)]{
      "category": category->slug.current, "slug": slug.current, "updated": _updatedAt
    }
  }`)
}