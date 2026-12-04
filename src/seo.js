// Everything search engines and link previews read about a page:
// title, description, canonical URL, language alternates (hreflang), Open Graph / Twitter cards
// and structured data (JSON-LD). Used by the build-time prerender and by the browser on navigation.
import { SITE_URL, BRAND, PLANS, VERIFY } from './config.js'
import { DEFAULT_LANG, LANG_CODES, HREFLANG, OG_LOCALE } from './i18n/langs.js'
import { localize } from './router.jsx'

export const PAGE_KEYS = { '/': 'home', '/features': 'features', '/pricing': 'pricing', '/faq': 'faq', '/contact': 'contact' }

const abs = (path) => `${SITE_URL}${path}`

/** List of head tags for one page. `path` is the page path without language ('/pricing'). */
export function headTags({ lang, path, t }) {
  const key = PAGE_KEYS[path]
  const notFound = !key
  const pageKey = key ?? 'notFound'
  const title = t.meta.titles[pageKey]
  const description = t.meta.descriptions[pageKey]
  const url = abs(localize(lang, path))
  const image = abs(`/og/og-${lang}.png`)
  const tags = [
    { tag: 'title', text: title },
    { tag: 'meta', attrs: { name: 'description', content: description } },
    { tag: 'meta', attrs: { name: 'robots', content: notFound ? 'noindex, follow' : 'index, follow, max-image-preview:large' } },
  ]
  if (!notFound) {
    tags.push({ tag: 'link', attrs: { rel: 'canonical', href: url } })
    for (const l of LANG_CODES) tags.push({ tag: 'link', attrs: { rel: 'alternate', hreflang: HREFLANG[l], href: abs(localize(l, path)) } })
    tags.push({ tag: 'link', attrs: { rel: 'alternate', hreflang: 'x-default', href: abs(localize(DEFAULT_LANG, path)) } })
  }
  tags.push(
    { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
    { tag: 'meta', attrs: { property: 'og:site_name', content: BRAND.name } },
    { tag: 'meta', attrs: { property: 'og:title', content: title } },
    { tag: 'meta', attrs: { property: 'og:description', content: description } },
    { tag: 'meta', attrs: { property: 'og:url', content: url } },
    { tag: 'meta', attrs: { property: 'og:image', content: image } },
    { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
    { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
    { tag: 'meta', attrs: { property: 'og:image:alt', content: t.meta.ogAlt } },
    { tag: 'meta', attrs: { property: 'og:locale', content: OG_LOCALE[lang] } },
    ...LANG_CODES.filter((l) => l !== lang).map((l) => ({ tag: 'meta', attrs: { property: 'og:locale:alternate', content: OG_LOCALE[l] } })),
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:title', content: title } },
    { tag: 'meta', attrs: { name: 'twitter:description', content: description } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
  )
  if (VERIFY.google) tags.push({ tag: 'meta', attrs: { name: 'google-site-verification', content: VERIFY.google } })
  if (VERIFY.bing) tags.push({ tag: 'meta', attrs: { name: 'msvalidate.01', content: VERIFY.bing } })
  if (!notFound) tags.push({ tag: 'script', attrs: { type: 'application/ld+json' }, text: JSON.stringify(structuredData({ lang, key, t, url, title, description, image })) })
  return tags
}

// Structured data so Google understands the business, the product, its prices and the FAQ.
function structuredData({ lang, key, t, url, title, description, image }) {
  const orgId = abs('/#organization')
  const siteId = abs('/#website')
  const appId = abs('/#software')
  const graph = [
    {
      '@type': 'Organization', '@id': orgId, name: BRAND.company, url: abs('/'),
      logo: { '@type': 'ImageObject', url: abs('/iqpos-logo.png') },
      email: BRAND.email, telephone: BRAND.phone,
      areaServed: { '@type': 'Country', name: 'North Macedonia' },
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: BRAND.phone, email: BRAND.email, availableLanguage: ['Macedonian', 'Albanian', 'English'] },
    },
    { '@type': 'WebSite', '@id': siteId, name: BRAND.name, url: abs('/'), publisher: { '@id': orgId }, inLanguage: LANG_CODES.map((l) => HREFLANG[l]) },
    {
      '@type': key === 'faq' ? ['WebPage', 'FAQPage'] : 'WebPage', '@id': `${url}#webpage`, url, name: title, description,
      inLanguage: HREFLANG[lang], isPartOf: { '@id': siteId }, about: { '@id': appId }, primaryImageOfPage: { '@type': 'ImageObject', url: image },
      ...(key === 'faq' && {
        mainEntity: t.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }),
      ...(key !== 'home' && {
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: BRAND.name, item: abs(localize(lang, '/')) },
            { '@type': 'ListItem', position: 2, name: t.nav[key] ?? title, item: url },
          ],
        },
      }),
    },
  ]
  if (key === 'home' || key === 'pricing' || key === 'features') {
    graph.push({
      '@type': 'SoftwareApplication', '@id': appId, name: BRAND.name,
      applicationCategory: 'BusinessApplication', applicationSubCategory: 'Point of sale (POS)',
      operatingSystem: 'Windows, Android, iOS, web browser',
      description: t.meta.descriptions.home, url: abs(localize(lang, '/')), image, inLanguage: HREFLANG[lang],
      publisher: { '@id': orgId },
      featureList: t.features.groups.map((g) => g.title),
      offers: PLANS.map((p) => ({
        '@type': 'Offer', name: t.plans[p.id].name, description: t.plans[p.id].blurb,
        price: p.price, priceCurrency: 'MKD', url: abs(localize(lang, '/pricing')),
        availability: 'https://schema.org/InStock', eligibleRegion: { '@type': 'Country', name: 'North Macedonia' },
        priceSpecification: {
          '@type': 'UnitPriceSpecification', price: p.price, priceCurrency: 'MKD',
          referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'ANN' },
        },
      })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

// ── Output ─────────────────────────────────────────────

const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Head tags as HTML (prerender). Each carries data-seo so the browser can replace them on navigation. */
export function renderHead(tags) {
  return tags.map(({ tag, attrs = {}, text }) => {
    const a = Object.entries({ ...attrs, 'data-seo': '' }).map(([k, v]) => (v === '' ? ` ${k}` : ` ${k}="${escAttr(v)}"`)).join('')
    if (tag === 'meta' || tag === 'link') return `<${tag}${a}>`
    const body = tag === 'script' ? text.replace(/</g, '\\u003c') : escText(text)
    return `<${tag}${a}>${body}</${tag}>`
  }).join('\n    ')
}

/** Replaces the page's head tags in the browser after client-side navigation. */
export function applyHead(tags) {
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
  document.head.querySelector('title')?.remove()
  for (const { tag, attrs = {}, text } of tags) {
    const el = document.createElement(tag)
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
    el.setAttribute('data-seo', '')
    if (text != null) el.textContent = text
    document.head.appendChild(el)
  }
}
