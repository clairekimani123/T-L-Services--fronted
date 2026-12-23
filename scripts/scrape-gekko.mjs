import fs from 'node:fs/promises'
import path from 'node:path'
import * as cheerio from 'cheerio'

const BASE = 'https://www.gekkos.com'
const OUT = 'scripts/gekko'
const limit = Number((process.argv.find((a) => a.startsWith('--limit=')) || '').split('=')[1]) || Infinity
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const headers = {'User-Agent': 'TL-Services product import (permission granted by Gekko)'}

async function html(url) {
  const r = await fetch(url, {headers})
  if (!r.ok) throw new Error(`${r.status} ${url}`)
  return r.text()
}

const fullSize = (u) => u.replace(/-\d+x\d+(?=\.\w+$)/, '')
const slugOf = (u) => new URL(u).pathname.replace(/\/$/, '').split('/').pop()

// 1. collect product page links from the Solutions page
const home = cheerio.load(await html(`${BASE}/solutions`))
const links = new Set()
home('a[href]').each((_, a) => {
  const h = (home(a).attr('href') || '').replace(/\/$/, '')
  if (/^https:\/\/www\.gekkos\.com\/solutions\/[a-z0-9-]+$/.test(h)) links.add(h)
})
links.add(`${BASE}/services/chemicals`)
links.add(`${BASE}/services/spare-parts`)
const pages = [...links].slice(0, limit)
console.log(`Found ${links.size} pages, processing ${pages.length}`)

await fs.mkdir(`${OUT}/images`, {recursive: true})
const products = []

for (const url of pages) {
  try {
    const $ = cheerio.load(await html(url))
    const og = (p) => $(`meta[property="${p}"]`).attr('content')
    $('script,style,nav,header,footer,form,noscript').remove()
    const root = $('.entry-content, article, main').first().length ? $('.entry-content, article, main').first() : $('body')

    const name = (root.find('h1').first().text() || $('h1').first().text() || (og('og:title') || '').replace(/ - Gekko Systems$/, '')).trim()
    const summary = ($('meta[name="description"]').attr('content') || og('og:description') || '').trim()

    const description = []
    root.find('h2,h3,h4,p,li').each((_, el) => {
      const text = $(el).text().replace(/\s+/g, ' ').trim()
      if (text.length > 2) description.push({type: el.tagName, text})
    })

    const imgs = new Set()
    if (og('og:image')) imgs.add(fullSize(og('og:image')))
    root.find('img[src]').each((_, i) => {
      const s = $(i).attr('src')
      if (s.includes('/wp-content/uploads/') && !/logo|icon|brochure|gif$/i.test(s)) imgs.add(fullSize(s))
    })
    const pdfs = []
    root.find('a[href$=".pdf"]').each((_, a) => pdfs.push($(a).attr('href')))

    const slug = slugOf(url)
    const images = []
    let n = 0
    for (const src of [...imgs].slice(0, 6)) {
      try {
        const r = await fetch(src, {headers})
        if (!r.ok) continue
        const ext = path.extname(new URL(src).pathname) || '.jpg'
        const file = `${OUT}/images/${slug}-${++n}${ext}`
        await fs.writeFile(file, Buffer.from(await r.arrayBuffer()))
        images.push(file)
      } catch {}
    }
    products.push({slug, name, url, summary, description, images, pdfs})
    console.log(`✓ ${name} (${images.length} images, ${description.length} text blocks)`)
  } catch (e) {
    console.log(`✗ ${url}: ${e.message}`)
  }
  await sleep(1000)
}

await fs.writeFile(`${OUT}/products.json`, JSON.stringify(products, null, 2))
console.log(`Saved ${products.length} products to ${OUT}/products.json`)
