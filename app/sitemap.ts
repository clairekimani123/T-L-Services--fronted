import type {MetadataRoute} from 'next'
import {getAllPaths, SITE_URL} from '@/lib/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const {categories, products} = await getAllPaths()
  const pages = ['', '/about', '/products', '/services', '/contact', '/privacy-policy', '/terms'].map((p) => ({
    url: `${SITE_URL}${p}`,
  }))
  return [
    ...pages,
    ...categories.map((c) => ({url: `${SITE_URL}/products/${c.slug}`, lastModified: c.updated})),
    ...products
      .filter((p) => p.category && p.slug)
      .map((p) => ({url: `${SITE_URL}/products/${p.category}/${p.slug}`, lastModified: p.updated})),
  ]
}