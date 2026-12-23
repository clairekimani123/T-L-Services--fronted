import {cacheLife, cacheTag} from 'next/cache'
import type {PortableTextBlock} from 'next-sanity'
import {client} from './sanity'

export type Img = {url: string; alt?: string}

export type ProductCardData = {
  _id: string
  name: string
  slug: string
  summary?: string
  image: Img | null
  categorySlug: string
}

export type CategoryNode = {
  _id: string
  name: string
  slug: string
  summary?: string
  children?: {_id: string; name: string; slug: string}[]
}

export type CategoryPageData = {
  _id: string
  name: string
  slug: string
  summary?: string
  parent: {name: string; slug: string} | null
  children: {_id: string; name: string; slug: string; summary?: string}[]
  products: ProductCardData[]
}

export type ProductData = {
  _id: string
  name: string
  slug: string
  summary?: string
  description?: PortableTextBlock[]
  specs?: {_key: string; label: string; value: string}[]
  images?: Img[]
  datasheetUrl?: string
  sdsUrl?: string
  category: {name: string; slug: string; parent: {name: string; slug: string} | null}
}

const CARD = `_id, name, "slug": slug.current, summary,
  "image": images[0]{"url": asset->url, alt},
  "categorySlug": category->slug.current`

export async function getAllProducts(): Promise<ProductCardData[]> {
  'use cache'
  cacheLife('minutes')
  cacheTag('products')
  return client.fetch(`*[_type == "product"] | order(name asc){${CARD}}`)
}

export async function getCategoryTree(): Promise<CategoryNode[]> {
  'use cache'
  cacheLife('minutes')
  cacheTag('categories', 'products')
  return client.fetch(`*[_type == "category" && !defined(parent)] | order(order asc){
    _id, name, "slug": slug.current,
    "children": *[_type == "category" && parent._ref == ^._id
      && count(*[_type == "product" && category._ref == ^._id]) > 0] | order(order asc){
      _id, name, "slug": slug.current
    }
  }`)
}

export async function getCategoryPage(slug: string): Promise<CategoryPageData | null> {
  'use cache'
  cacheLife('minutes')
  cacheTag('categories', 'products')
  return client.fetch(
    `*[_type == "category" && slug.current == $slug][0]{
      _id, name, "slug": slug.current, summary,
      "parent": parent->{name, "slug": slug.current},
      "children": *[_type == "category" && parent._ref == ^._id] | order(order asc){
        _id, name, "slug": slug.current, summary
      },
      "products": *[_type == "product" && (category._ref == ^._id || category->parent._ref == ^._id)]
        | order(name asc){${CARD}}
    }`,
    {slug},
  )
}

export async function getProduct(category: string, product: string): Promise<ProductData | null> {
  'use cache'
  cacheLife('minutes')
  cacheTag('products')
  return client.fetch(
    `*[_type == "product" && slug.current == $product && category->slug.current == $category][0]{
      _id, name, "slug": slug.current, summary, description,
      "specs": specs[]{_key, label, value},
      "images": images[]{"url": asset->url, alt},
      "datasheetUrl": datasheet.asset->url,
      "sdsUrl": sds.asset->url,
      "category": category->{name, "slug": slug.current, "parent": parent->{name, "slug": slug.current}}
    }`,
    {category, product},
  )
}