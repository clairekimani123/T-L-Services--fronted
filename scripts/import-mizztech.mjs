// Imports products from https://www.mizztech.com into Sanity (images are downloaded and uploaded).
//
//   node --env-file=.env.local scripts/import-mizztech.mjs --dry                 preview
//   node --env-file=.env.local scripts/import-mizztech.mjs --per-category=6      6 products per category (default)
//   node --env-file=.env.local scripts/import-mizztech.mjs --all                 everything (about 300 products)
//
// Run scripts/import.mjs first: it creates the categories this script puts products into.
import {createClient} from '@sanity/client'

const args = Object.fromEntries(
  process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => {
    const [k, v] = a.slice(2).split('=')
    return [k, v ?? true]
  }),
)
const dry = !!args.dry
const perCategory = args.all ? Infinity : Number(args['per-category'] ?? 6)
const BASE = 'https://www.mizztech.com'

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

// Mizztech category slug -> our category slug. Most specific first.
const MAP = [
  ['slurry-pump', 'slurry-pumps'], ['chemical-pump', 'chemical-pumps'],
  ['end-suction-pump', 'centrifugal-pumps'], ['multistage-pump', 'centrifugal-pumps'],
  ['water-pump', 'centrifugal-pumps'], ['horizontal-split-case-pump', 'centrifugal-pumps'],
  ['centrifugal-pump', 'centrifugal-pumps'],
  ['single-suction-series', 'submersible-pumps'], ['double-suction-large-flow-series', 'submersible-pumps'],
  ['mining-submersible-pump', 'submersible-pumps'], ['submersible-slurry-pump', 'submersible-pumps'],
  ['submersible-pump', 'submersible-pumps'],
  ['fire-pump', 'other-pumps'], ['other-pump', 'other-pumps'],
  ['crusher-wearing-parts', 'crusher-spare-parts'], ['pump-wearing-parts', 'pump-wearing-parts'],
  ['valve', 'valves'], ['crusher', 'crushers'], ['cyclone', 'cyclones'], ['screening', 'screening'],
  ['skid-mounted-diesel-units', 'skid-mounted-diesel-units'], ['pontoon-barge-system', 'pontoon-barge-systems'],
  ['electric-motors', 'electric-motors'], ['mining-electrical-equipment', 'mining-electrical-equipment'],
  ['mining-excavator-parts', 'excavator-parts'], ['pump', 'other-pumps'],
]

const decode = (t) =>
  t.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
   .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x27;|&apos;/g, "'")
const text = (html = '') => decode(html.replace(/<(br|\/p|\/li|\/h\d)[^>]*>/gi, '\n').replace(/<[^>]+>/g, '')).replace(/[ \t]+/g, ' ')
  .split('\n').map((l) => l.trim()).filter(Boolean).join('\n\n')
const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 90)
const key = () => Math.random().toString(36).slice(2, 10)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const getJson = async (url) => {
  const res = await fetch(url, {headers: {accept: 'application/json'}})
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return {json: await res.json(), pages: Number(res.headers.get('x-wp-totalpages') ?? 0)}
}

// ---- 1) read every product from Mizztech
async function readAll() {
  const out = []
  try {
    for (let page = 1; ; page++) {
      const {json} = await getJson(`${BASE}/wp-json/wc/store/v1/products?per_page=100&page=${page}`)
      if (!json.length) break
      for (const p of json)
        out.push({name: decode(p.name), slug: p.slug, cats: p.categories.map((c) => c.slug),
          html: p.description || p.short_description || '', image: p.images?.[0]?.src})
      if (json.length < 100) break
    }
    console.log(`Read ${out.length} products (store API)`)
    return out
  } catch (e) {
    console.log('Store API not available, trying the WordPress REST API...', e.message)
  }
  const cats = {}
  for (let page = 1; page < 6; page++) {
    try {
      const {json} = await getJson(`${BASE}/wp-json/wp/v2/product_cat?per_page=100&page=${page}`)
      json.forEach((c) => (cats[c.id] = c.slug))
      if (json.length < 100) break
    } catch { break }
  }
  for (let page = 1; ; page++) {
    let json
    try { ({json} = await getJson(`${BASE}/wp-json/wp/v2/product?per_page=100&page=${page}&_embed=wp:featuredmedia`)) } catch { break }
    if (!json.length) break
    for (const p of json)
      out.push({name: decode(p.title.rendered), slug: p.slug, cats: (p.product_cat ?? []).map((id) => cats[id]).filter(Boolean),
        html: p.content?.rendered || p.excerpt?.rendered || '', image: p._embedded?.['wp:featuredmedia']?.[0]?.source_url})
    if (json.length < 100) break
  }
  console.log(`Read ${out.length} products (WordPress API)`)
  return out
}

const all = await readAll()
if (!all.length) {
  console.error('Could not read products from mizztech.com (the site may block this). Tell your developer advisor the error above.')
  process.exit(1)
}

// ---- 2) import
const catId = {}
const getCat = async (slug) =>
  (catId[slug] ??= await client.fetch(`*[_type == "category" && slug.current == $s][0]._id`, {s: slug}))

const used = {}
let created = 0
for (const p of all) {
  const target = MAP.find(([m]) => p.cats.includes(m))?.[1]
  if (!target) { console.log('skip (no category match)', p.name); continue }
  if ((used[target] ?? 0) >= perCategory) continue

  const slug = /^[a-z0-9-]+$/.test(p.slug) ? p.slug : slugify(p.name)
  if (!slug) continue
  if (await client.fetch(`defined(*[_type == "product" && slug.current == $s][0]._id)`, {s: slug})) {
    console.log('exists  ', slug); used[target] = (used[target] ?? 0) + 1; continue
  }
  const category = await getCat(target)
  if (!category) { console.log(`category "${target}" missing: run scripts/import.mjs first`); continue }

  const body = text(p.html).slice(0, 1500)
  const summary = (body.split('\n')[0] || `${p.name}. Contact us for specifications.`).slice(0, 180)
  used[target] = (used[target] ?? 0) + 1

  if (dry) { console.log('would create', slug, '->', target); continue }

  let images
  if (p.image) {
    try {
      const res = await fetch(encodeURI(p.image))
      if (res.ok) {
        const asset = await client.assets.upload('image', Buffer.from(await res.arrayBuffer()), {filename: `${slug}.png`})
        images = [{_type: 'image', _key: key(), asset: {_type: 'reference', _ref: asset._id}, alt: p.name}]
      }
    } catch (e) { console.log('  image failed for', slug, e.message) }
  }
  await client.createIfNotExists({
    _id: `product-${slug}`, _type: 'product', name: p.name, slug: {_type: 'slug', current: slug},
    category: {_type: 'reference', _ref: category}, summary,
    description: body.split('\n\n').map((t) => ({_type: 'block', _key: key(), style: 'normal', markDefs: [],
      children: [{_type: 'span', _key: key(), text: t, marks: []}]})),
    specs: [{_type: 'spec', _key: key(), label: 'Models and specifications', value: 'On request'}],
    ...(images ? {images} : {}), featured: false,
  })
  created++
  console.log('created ', slug, '->', target, images ? '(+ image)' : '(no image)')
  await sleep(150)
}
console.log(dry ? '\nDry run finished.' : `\nDone. Created ${created} products.`)
console.log('Per category:', JSON.stringify(used))