import {createClient} from 'next-sanity'

// SERVER-ONLY. Never import this file from a 'use client' component.
//
// A token is needed because documents created by the first import script have IDs
// containing a dot (category.xxx, product.xxx). Sanity treats those as PRIVATE, so an
// anonymous client cannot read them. 'published' keeps drafts out of the website.
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  useCdn: false,
  perspective: 'published',
  token: process.env.SANITY_READ_TOKEN ?? process.env.SANITY_WRITE_TOKEN,
})