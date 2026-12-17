// node --env-file=.env.local scripts/import.mjs --dry   (preview)
// node --env-file=.env.local scripts/import.mjs         (write)
// Safe to run again: creates what is missing, fixes category links and order,
// adds images to products that have none. Text you edit in Studio is never overwritten.
import {createReadStream, existsSync} from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createClient} from '@sanity/client'
import {categories, products} from './catalog.mjs'

const dry = process.argv.includes('--dry')
const imageDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'images')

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

const key = () => Math.random().toString(36).slice(2, 10)
const ref = (id) => ({_type: 'reference', _ref: id})
const blocks = (text) =>
  text.split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean).map((t) => ({
    _type: 'block', _key: key(), style: 'normal', markDefs: [],
    children: [{_type: 'span', _key: key(), text: t, marks: []}],
  }))
const findImage = (slug) =>
  ['jpg', 'jpeg', 'png', 'webp'].map((e) => path.join(imageDir, `${slug}.${e}`)).find(existsSync)
async function uploadImage(file, alt) {
  const asset = await client.assets.upload('image', createReadStream(file), {filename: path.basename(file)})
  return [{_type: 'image', _key: key(), asset: ref(asset._id), alt}]
}

const idBySlug = {}

const findCategoryImage = (slug) =>
  ['jpg', 'jpeg', 'png', 'webp'].map((e) => path.join(imageDir, 'categories', `${slug}.${e}`)).find(existsSync)
const asImage = async (file, alt) => (await uploadImage(file, alt))[0]

for (const c of categories) {
  const existing = await client.fetch(
    `*[_type == "category" && slug.current == $s][0]{_id, "hasImage": defined(image.asset)}`, {s: c.slug})
  const parent = c.parent ? ref(idBySlug[c.parent]) : undefined
  const file = findCategoryImage(c.slug)

  if (existing) {
    idBySlug[c.slug] = existing._id
    if (!dry) {
      const patch = client.patch(existing._id).set({order: c.order, ...(parent ? {parent} : {})})
      if (file && !existing.hasImage) patch.set({image: await asImage(file, c.name)})
      await patch.commit()
    }
    console.log('synced   category', c.slug, file && !existing.hasImage ? '(+ image)' : '')
    continue
  }
  const doc = {
    _id: `category-${c.slug}`, _type: 'category', name: c.name,
    slug: {_type: 'slug', current: c.slug}, summary: c.summary, order: c.order,
    ...(parent ? {parent} : {}),
    ...(file && !dry ? {image: await asImage(file, c.name)} : {}),
  }
  idBySlug[c.slug] = doc._id
  if (dry) console.log('would create category', c.slug, file ? '(+ image)' : '')
  else { await client.createIfNotExists(doc); console.log('created  category', c.slug, file ? '(+ image)' : '') }
}

for (const p of products) {
  const existing = await client.fetch(
    `*[_type == "product" && slug.current == $s][0]{_id, "imageCount": count(images)}`, {s: p.slug})
  const file = findImage(p.slug)

  if (existing) {
    if (dry) { console.log('would sync product', p.slug); continue }
    const patch = client.patch(existing._id).set({category: ref(idBySlug[p.category])})
    if (file && !existing.imageCount) patch.set({images: await uploadImage(file, p.name)})
    await patch.commit()
    console.log('synced   product ', p.slug, file && !existing.imageCount ? '(+ image)' : '')
    continue
  }

  if (dry) { console.log('would create product', p.slug, file ? '(+ image)' : '(no image)'); continue }
  const images = file ? await uploadImage(file, p.name) : undefined
  await client.createIfNotExists({
    _id: `product-${p.slug}`, _type: 'product', name: p.name,
    slug: {_type: 'slug', current: p.slug}, category: ref(idBySlug[p.category]),
    summary: p.summary, description: blocks(p.description),
    specs: p.specs.map((s) => ({_type: 'spec', _key: key(), ...s})),
    ...(images ? {images} : {}), featured: false,
  })
  console.log('created  product ', p.slug, file ? '(with image)' : '(no image)')
}
const needCats = await client.fetch(`*[_type == "category" && defined(parent) && !defined(image.asset)].slug.current`)
const needProds = await client.fetch(`*[_type == "product" && !defined(images[0].asset)].slug.current`)
if (needCats.length) console.log('\nCategories still without an image (save as scripts/images/categories/<name>.jpg):\n  ' + needCats.join('\n  '))
if (needProds.length) console.log('\nProducts still without an image (save as scripts/images/<name>.jpg):\n  ' + needProds.join('\n  '))
console.log(dry ? '\nDry run finished. Nothing was written.' : '\nDone.')