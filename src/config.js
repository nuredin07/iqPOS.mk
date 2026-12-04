// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change contact details and prices.
//  The words on the website (in English, Macedonian and Albanian)
//  are in src/i18n/en.js, mk.js and sq.js.
// ─────────────────────────────────────────────────────────────

// TODO: your real website address, without a slash at the end. Search engines and link previews
// (WhatsApp, Facebook, Viber) use it, so it must be correct before you publish.
export const SITE_URL = 'https://iqpos.mk'

// Optional: paste the codes from Google Search Console / Bing Webmaster Tools (the content="..." part).
export const VERIFY = { google: '', bing: '' }

export const BRAND = {
  name: 'iqPOS',
  company: 'GRAFIQ',
  // TODO: put your real contact details here
  email: 'grafiqmk@gmail.com',
  phone: '+389 75 686 205',
  whatsapp: '38975686205', // digits only, used for the WhatsApp link
}

export const TRIAL_DAYS = 14

// Prices per year, in денари (paid yearly, no monthly option).
// The plan names, descriptions and feature lists are in the language files under `plans`.
export const PLANS = [
  { id: 'start', price: 15000 },
  { id: 'pro', price: 23000, popular: true, everythingIn: 'start' },
  { id: 'business', price: 31000, extraLocation: 1490 /* TODO: yearly price per extra location */, everythingIn: 'pro' },
]

// One-time costs shown on the pricing page. TODO: adjust. Names are in the language files under `pricing.oneTime`.
export const ONE_TIME = [
  { id: 'setup', price: 3000 },
  { id: 'menu', price: 1500 },
  { id: 'training', price: 2000 },
]

export function formatPrice(n) {
  return Math.round(n).toLocaleString('en-US').replace(/,/g, '.')
}
