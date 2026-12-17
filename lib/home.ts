import {cacheLife, cacheTag} from 'next/cache'
import {client} from './sanity'

export type HomeFamily = {
  _id: string
  name: string
  slug: string
  children: {_id: string; name: string; slug: string; imageUrl?: string | null}[]
}

export type HomeData = {
  families: HomeFamily[]
  productCount: number
  categoryCount: number
}

export async function getHomeData(): Promise<HomeData> {
  'use cache'
  cacheLife('minutes')
  cacheTag('categories', 'products')
  return client.fetch(`{
    "families": *[_type == "category" && !defined(parent)] | order(order asc){
      _id, name, "slug": slug.current,
      "children": *[_type == "category" && parent._ref == ^._id] | order(order asc){
        _id, name, "slug": slug.current, "imageUrl": image.asset->url
      }
    },
    "productCount": count(*[_type == "product"]),
    "categoryCount": count(*[_type == "category" && defined(parent)])
  }`)
}