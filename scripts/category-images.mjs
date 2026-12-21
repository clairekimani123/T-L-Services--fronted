// Gives every category that has no picture one, reusing images already stored in Sanity:
//   1) the first product photo inside that category, else
//   2) a product photo from the same family (placeholder until you have real ones).
// It never overwrites an existing category image.
//
//   node --env-file=.env.local scripts/category-images.mjs --dry
//   node --env-file=.env.local scripts/category-images.mjs
import {createClient} from '@sanity/client'

const dry = process.argv.includes('--dry')
if (!dry && !process.env.SANITY_WRITE_TOKEN) {
  console.error('Missing SANITY_WRITE_TOKEN in .env.local')
  process.exit(1)
}
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
  perspective: 'published',
})

const cats = await client.fetch(
  `*[_type == "category" && defined(parent) && !defined(image.asset)]{_id, name, "slug": slug.current, "parent": parent._ref} | order(slug asc)`,
)
const familyCache = {}
const familyRefs = async (parent) =>
  (familyCache[parent] ??= (
    await client.fetch(
      `*[_type == "product" && category->parent._ref == $p && defined(images[0].asset)]{"r": images[0].asset._ref}`,
      {p: parent},
    )
  ).map((x) => x.r))
const hash = (t) => [...t].reduce((n, c) => n + c.charCodeAt(0), 0)

let done = 0
for (const c of cats) {
  let ref = await client.fetch(
    `*[_type == "product" && category._ref == $id && defined(images[0].asset)][0].images[0].asset._ref`,
    {id: c._id},
  )
  let how = 'own product'
  if (!ref) {
    const pool = await familyRefs(c.parent)
    if (pool.length) { ref = pool[hash(c.slug) % pool.length]; how = 'family placeholder' }
  }
  if (!ref) { console.log('no image available for', c.slug); continue }
  if (dry) { console.log('would set', c.slug, `(${how})`); continue }
  await client.patch(c._id).set({image: {_type: 'image', asset: {_type: 'reference', _ref: ref}, alt: c.name}}).commit()
  console.log('set     ', c.slug, `(${how})`)
  done++
}
console.log(dry ? '\nDry run finished.' : `\nDone. Updated ${done} categories.`)