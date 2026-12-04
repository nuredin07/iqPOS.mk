// Runs after `vite build`: renders every page in every language to finished HTML, so search engines
// and link previews (WhatsApp, Facebook, Viber) see the full content without running JavaScript.
// Also writes 404.html, sitemap.xml and robots.txt.
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { render, PAGE_PATHS, LANG_CODES, DEFAULT_LANG, HREFLANG, localize, SITE_URL } =
  await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')
for (const slot of ['<!--app-head-->', '<div id="root"><!--app-html--></div>', '<html lang="mk">']) {
  if (!template.includes(slot)) throw new Error(`index.html is missing ${slot}`)
}

function page(url) {
  const { html, head, lang } = render(url)
  return template
    .replace('<html lang="mk">', `<html lang="${lang}">`)
    .replace('<!--app-head-->', head)
    // data-prerendered tells the browser which address this HTML belongs to (see src/main.jsx)
    .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-prerendered="${url}">${html}</div>`)
}

let count = 0
for (const lang of LANG_CODES) {
  for (const p of PAGE_PATHS) {
    const url = localize(lang, p)
    const file = path.join(dist, ...url.split('/').filter(Boolean), 'index.html')
    await fs.mkdir(path.dirname(file), { recursive: true })
    await fs.writeFile(file, page(url))
    count++
  }
}
await fs.writeFile(path.join(dist, '404.html'), page(localize(DEFAULT_LANG, '/404')))

// sitemap.xml with every language version linked to the others
const today = new Date().toISOString().slice(0, 10)
const urls = []
for (const p of PAGE_PATHS) {
  const alternates = [
    ...LANG_CODES.map((l) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${SITE_URL}${localize(l, p)}"/>`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${localize(DEFAULT_LANG, p)}"/>`,
  ].join('\n')
  for (const lang of LANG_CODES) {
    urls.push(`  <url>
    <loc>${SITE_URL}${localize(lang, p)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p === '/' || p === '/pricing' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${p === '/' ? '1.0' : p === '/pricing' || p === '/features' ? '0.9' : '0.7'}</priority>
${alternates}
  </url>`)
  }
}
await fs.writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`)

await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`)

await fs.rm(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${count} pages (${LANG_CODES.length} languages × ${PAGE_PATHS.length} pages) + 404.html, sitemap.xml, robots.txt for ${SITE_URL}`)
