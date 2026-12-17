// node --env-file=.env.local scripts/cleanup.mjs --dry   (preview)
// node --env-file=.env.local scripts/cleanup.mjs         (delete)
// Deletes categories that are not in scripts/catalog.mjs AND are not used by any product
// or sub-category. Run it twice if a deleted category was the parent of another stale one.
import {createClient} from '@sanity/client'
import {categories} from './catalog.mjs'

const dry = process.argv.includes('--dry')
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
  perspective: 'published',
})

const keep = categories.map((c) => c.slug)
const stale = await client.fetch(
  `*[_type == "category" && !(slug.current in $keep)]{_id, name, "slug": slug.current, "used": count(*[references(^._id)])}`,
  {keep},
)

if (stale.length === 0) console.log('Nothing to clean up.')
for (const c of stale) {
  if (c.used > 0) {
    console.log(`kept     ${c.slug} (still used by ${c.used} document(s))`)
    continue
  }
  if (dry) console.log(`would delete ${c.slug}`)
  else {
    await client.delete(c._id)
    console.log(`deleted  ${c.slug}`)
  }
}