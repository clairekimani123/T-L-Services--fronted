import {cacheLife, cacheTag} from 'next/cache'
import {client} from './sanity'

export async function getProductName(slug: string): Promise<string | null> {
  'use cache'
  cacheLife('minutes')
  cacheTag('products')
  return client.fetch(`*[_type == "product" && slug.current == $slug][0].name`, {slug})
}