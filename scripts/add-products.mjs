import fs from 'node:fs'
import {createClient} from '@sanity/client'

const dry = process.argv.includes('--dry')
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
})
const key = () => Math.random().toString(36).slice(2, 10)
const para = (t) => ({_type: 'block', _key: key(), style: 'normal', markDefs: [],
  children: [{_type: 'span', _key: key(), text: t, marks: []}]})
const imgFile = (slug) =>
  ['jpg', 'jpeg', 'png', 'webp'].map((e) => `scripts/missing-images/${slug}.${e}`).find((f) => fs.existsSync(f))
const upload = async (slug, name) => {
  const f = imgFile(slug)
  if (!f) return null
  if (dry) return [{note: f}]
  const a = await client.assets.upload('image', fs.createReadStream(f), {filename: f.split('/').pop()})
  return [{_type: 'image', _key: key(), alt: name, asset: {_type: 'reference', _ref: a._id}}]
}

const products = [
  {name: 'Corrosion Inhibitor CI-100', slug: 'corrosion-inhibitor-ci-100', category: 'corrosion-inhibitors',
   summary: 'Corrosion inhibitor that protects metal surfaces in process and cooling water systems.',
   body: ['Corrosion Inhibitor CI-100 helps protect carbon steel and other metal surfaces in water-handling systems from corrosion.',
     'Contact T&L Technical Services for the recommended dosage, compatibility with your system and a quotation.']},
  {name: 'RO Membrane Cleaner', slug: 'ro-membrane-cleaner', category: 'ro-membrane-control',
   summary: 'Cleaning chemical for removing deposits from reverse osmosis membranes.',
   body: ['RO Membrane Cleaner is used to remove scale and other deposits from reverse osmosis membranes, helping restore performance and extend membrane life.',
     'Contact T&L Technical Services for guidance on the right cleaner for your membranes and a quotation.']},
  {name: 'Cyanide Neutralizer', slug: 'cyanide-neutralizer', category: 'cyanide-detoxification',
   summary: 'Chemical used to treat and detoxify cyanide in mining process water and tailings.',
   body: ['Cyanide Neutralizer is used to reduce cyanide levels in process water and tailings, supporting safe discharge and environmental compliance.',
     'Contact T&L Technical Services for dosage advice, safe handling information and a quotation.']},
]

for (const p of products) {
  const exists = await client.fetch('*[_type=="product" && slug.current==$s][0]._id', {s: p.slug})
  if (exists) { console.log('skip (exists):', p.name); continue }
  const cat = await client.fetch('*[_type=="category" && slug.current==$s][0]._id', {s: p.category})
  if (!cat) { console.log('category not found:', p.category); continue }
  const images = await upload(p.slug, p.name)
  console.log(dry ? 'would create:' : 'creating:', p.name, '| image:', images ? 'yes' : 'NO IMAGE')
  if (dry) continue
  await client.createOrReplace({_id: `product-${p.slug}`, _type: 'product', name: p.name,
    slug: {_type: 'slug', current: p.slug}, category: {_type: 'reference', _ref: cat},
    summary: p.summary, description: p.body.map(para), ...(images ? {images} : {})})
}

// attach an image to the existing Ball Mill
const ball = await client.fetch('*[_type=="product" && slug.current=="ball-mill"][0]{_id, "n": count(images)}')
if (ball && !ball.n) {
  const images = await upload('ball-mill', 'Ball Mill')
  console.log('Ball Mill image:', images ? 'found' : 'NO IMAGE')
  if (images && !dry) await client.patch(ball._id).set({images}).commit()
}
