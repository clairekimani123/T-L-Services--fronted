import fs from 'node:fs'
import {createClient} from '@sanity/client'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
})
const key = () => Math.random().toString(36).slice(2, 10)

for (const file of fs.readdirSync('scripts/missing-images')) {
  const slug = file.replace(/\.[^.]+$/, '')
  const p = await client.fetch('*[_type=="product" && slug.current==$s][0]{_id, name, "n": count(images)}', {s: slug})
  if (!p) { console.log('no product for', file); continue }
  if (p.n) { console.log('already has image:', p.name); continue }
  const a = await client.assets.upload('image', fs.createReadStream(`scripts/missing-images/${file}`), {filename: file})
  await client.patch(p._id).set({images: [{_type: 'image', _key: key(), alt: p.name, asset: {_type: 'reference', _ref: a._id}}]}).commit()
  console.log('attached:', p.name)
}

