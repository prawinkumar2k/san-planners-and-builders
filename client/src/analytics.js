// Google Analytics 4. Off unless REACT_APP_GA_ID is set at build time, and nothing is
// loaded until the visitor agrees. Never send names, numbers, messages or documents.
export const GA_ID = process.env.REACT_APP_GA_ID || ''
const KEY = 'sp-analytics'

export const consent = () => { try { return localStorage.getItem(KEY) } catch { return null } }

function load() {
  if (window.gtag) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { send_page_view: false })
  const tag = document.createElement('script')
  tag.async = true
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(tag)
}

export function setConsent(answer) {
  try { localStorage.setItem(KEY, answer) } catch { /* private window */ }
  if (answer === 'yes') { load(); track('page_view', { page_path: window.location.pathname }) }
}

export function track(event, params = {}) {
  if (!GA_ID || consent() !== 'yes') return
  load()
  window.gtag('event', event, params)
}
