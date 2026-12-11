import {cacheLife, cacheTag} from 'next/cache'
import {client} from './sanity'

export type SiteSettings = {
  companyName?: string
  tagline?: string
  email?: string
  salesPhone?: string
  adminPhone?: string
  address?: string
  hours?: string
}

export type TopCategory = {
  _id: string
  name: string
  slug: string
  summary?: string
}

// 'use cache' tells Next.js it may reuse this result instead of
// asking Sanity on every visit (required style with cacheComponents).
export async function getSiteSettings(): Promise<SiteSettings | null> {
  'use cache'
  cacheLife('minutes')
  cacheTag('siteSettings')
  return client.fetch(
    `*[_type == "siteSettings"][0]{companyName, tagline, email, salesPhone, adminPhone, address, hours}`,
  )
}

export async function getTopCategories(): Promise<TopCategory[]> {
  'use cache'
  cacheLife('minutes')
  cacheTag('categories')
  return client.fetch(
    `*[_type == "category" && !defined(parent)] | order(order asc){
      _id, name, "slug": slug.current, summary
    }`,
  )
}