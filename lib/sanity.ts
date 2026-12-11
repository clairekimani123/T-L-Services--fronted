import {createClient} from 'next-sanity'

// Env var names are the ones the Sanity CLI writes into .env.local.
// If yours differ, open .env.local and match them here.
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  useCdn: true,
})