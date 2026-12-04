// True when the HTML in #root was prerendered for the address now in the browser.
const trim = (p) => p.replace(/\/+$/, '') || '/'
export function isPrerenderedHere() {
  const built = document.getElementById('root')?.dataset.prerendered
  return !!built && trim(built) === trim(window.location.pathname)
}
