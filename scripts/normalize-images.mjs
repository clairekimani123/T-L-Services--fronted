// Makes every product photo the same shape: trims empty white/transparent margins, then centres
// the product on a 1000x1000 white square with an even margin. Run it again after any new import.
//
//   npm i -D sharp @sanity/client
//   node --env-file=.env.local scripts/normalize-images.mjs --dry
//   node --env-file=.env.local scripts/normalize-images.mjs
import sharp from 'sharp'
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

async function normalize(buf) {
  const trimmed = await sharp(buf).flatten({background: '#ffffff'}).trim({threshold: 14}).toBuffer()
  const small = await sharp(trimmed).resize(900, 900, {fit: 'inside'}).toBuffer()
  return sharp({create: {width: 1000, height: 1000, channels: 3, background: '#ffffff'}})
    .composite([{input: small, gravity: 'center'}])
    .jpeg({quality: 88})
    .toBuffer()
}

const products = await client.fetch(
  `*[_type == "product" && count(images) > 0]{_id, name, "slug": slug.current,
    images[]{_key, alt, "ref": asset._ref, "url": asset->url, "file": asset->originalFilename}}`,
)

let changed = 0
for (const p of products) {
  if (p.images.every((i) => i.file?.startsWith('norm-'))) continue
  if (dry) { console.log('would normalize', p.slug, `(${p.images.length} image(s))`); continue }
  try {
    const images = []
    for (const [n, img] of p.images.entries()) {
      if (img.file?.startsWith('norm-')) {
        images.push({_type: 'image', _key: img._key, alt: img.alt, asset: {_type: 'reference', _ref: img.ref}})
        continue
      }
      const res = await fetch(img.url)
      const out = await normalize(Buffer.from(await res.arrayBuffer()))
      const asset = await client.assets.upload('image', out, {filename: `norm-${p.slug}-${n + 1}.jpg`, contentType: 'image/jpeg'})
      images.push({_type: 'image', _key: img._key, alt: img.alt ?? p.name, asset: {_type: 'reference', _ref: asset._id}})
    }
    await client.patch(p._id).set({images}).commit()
    changed++
    console.log('done   ', p.slug)
  } catch (e) {
    console.log('failed ', p.slug, e.message)
  }
}
console.log(dry ? '\nDry run finished.' : `\nDone. Normalized ${changed} products.`)