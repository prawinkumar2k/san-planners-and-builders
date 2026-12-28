// SEO check for a running copy of the site.
//   node tools/seo-check.mjs [baseUrl] [--browser] [--json file]
// Without --browser it reads only the first HTML, as a simple crawler does.
// With --browser it also renders each page in the installed Chrome (CHROME_PATH to change it).
import { spawn } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const base = (process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'http://localhost:5093').replace(/\/$/, '')
const useBrowser = process.argv.includes('--browser')
const jsonFile = process.argv.includes('--json') ? process.argv[process.argv.indexOf('--json') + 1] : null
const SITE = 'https://www.sanplanners.com'
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const get = (url) => fetch(url, { redirect: 'manual' })
const pick = (html, re) => (html.match(re) || [])[1] || ''

const sitemap = await (await get(`${base}/sitemap.xml`)).text()
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
const problems = []
const fail = (route, text) => problems.push(`${route}: ${text}`)
const pages = []

for (const route of routes) {
  const res = await get(base + route)
  const html = await res.text()
  const body = html.replace(/<(script|style|noscript)[\s\S]*?<\/\1>/g, '').replace(/^[\s\S]*<body[^>]*>/, '')
  const page = {
    route, status: res.status,
    title: pick(html, /<title>([^<]*)<\/title>/),
    description: pick(html, /<meta name="description" content="([^"]*)"/),
    canonical: pick(html, /<link rel="canonical" href="([^"]*)"/),
    robots: pick(html, /<meta name="robots" content="([^"]*)"/),
    ogImage: pick(html, /<meta property="og:image" content="([^"]*)"/),
    twitterTitle: pick(html, /<meta name="twitter:title" content="([^"]*)"/),
    h1InHtml: (body.match(/<h1[\s>]/g) || []).length,
    wordsInHtml: body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length,
    linksInHtml: (body.match(/<a [^>]*href="\//g) || []).length,
    schema: [],
  }
  for (const [, block] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(block)
      for (const node of data['@graph'] || [data]) page.schema.push(node['@type'])
    } catch { fail(route, 'structured data does not parse') }
  }
  if (res.status !== 200) fail(route, `status ${res.status}`)
  if (!page.title) fail(route, 'no title')
  if (!page.description) fail(route, 'no description')
  if (page.canonical !== SITE + route) fail(route, `canonical is ${page.canonical || 'missing'}`)
  if (/noindex/.test(page.robots)) fail(route, 'marked noindex')
  if (/localhost|127\.0\.0\.1/.test(page.canonical + page.ogImage)) fail(route, 'local address in metadata')
  if (!page.schema.length) fail(route, 'no structured data')
  if (!page.h1InHtml) fail(route, 'no H1 in the first HTML')
  if (page.wordsInHtml < 40) fail(route, `only ${page.wordsInHtml} words in the first HTML`)
  if (/internship/i.test(body) || /href="\/(careers|recruitment)/.test(body)) fail(route, 'removed internship or careers content found')
  pages.push(page)
}
for (const key of ['title', 'description']) {
  const seen = new Map()
  for (const p of pages) seen.set(p[key], [...(seen.get(p[key]) || []), p.route])
  for (const [, list] of seen) if (list.length > 1) fail(list.join(' '), `same ${key}`)
}
const missing = await get(`${base}/no-such-page`)
if (missing.status !== 404) fail('/no-such-page', `status ${missing.status}, expected 404`)
if ((await get(`${base}/internship`)).status !== 410) fail('/internship', 'expected 410')

if (useBrowser) {
  const profile = mkdtempSync(path.join(tmpdir(), 'seo-check-'))
  const port = 9391
  const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'])
  let target
  for (let i = 0; i < 90 && !target; i++) { await wait(1000); try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page') } catch {} }
  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((r) => (ws.onopen = r))
  let id = 0; let errors = []; const pending = new Map()
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data)
    if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.text)
    if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error') errors.push(d.params.entry.text)
    pending.get(d.id)?.(d.result); pending.delete(d.id)
  }
  const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })
  const run = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable'); await send('Network.enable')
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `
    window.__lcp = 0; window.__cls = 0
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime }).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value }).observe({ type: 'layout-shift', buffered: true })` })
  const links = new Set()
  for (const page of pages) for (const [name, width, mobile] of [['mobile', 390, true], ['desktop', 1366, false]]) {
    errors = []
    await send('Network.clearBrowserCache')
    await send('Emulation.setDeviceMetricsOverride', { width, height: 850, deviceScaleFactor: 1, mobile })
    await send('Page.navigate', { url: base + page.route })
    for (let i = 0; i < 60 && !(await run(`document.readyState === 'complete' && !document.querySelector('.sp-loading') && !!document.querySelector('footer')`)); i++) await wait(500)
    await wait(2500)
    const lab = await run(`({ lcpMs: Math.round(window.__lcp), cls: Math.round(window.__cls * 1000) / 1000, transferKB: Math.round([...performance.getEntriesByType('resource'), ...performance.getEntriesByType('navigation')].reduce((n, e) => n + (e.transferSize || 0), 0) / 1024), requests: performance.getEntriesByType('resource').length })`)
    page[name] = lab
    if (name === 'desktop') {
      const dom = await run(`(() => {
        const levels = [...document.querySelectorAll('main h1, main h2, main h3, main h4, .page-hero h1')].map((h) => +h.tagName[1])
        return {
          h1: document.querySelectorAll('h1').length,
          skipped: levels.filter((l, i) => i && l - levels[i - 1] > 1).length,
          noAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
          images: document.images.length,
          title: document.title,
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          links: [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href')),
          ids: [...document.querySelectorAll('[id]')].map((e) => e.id),
        }
      })()`)
      dom.links.forEach((l) => links.add(l))
      page.ids = dom.ids
      Object.assign(page, { h1Rendered: dom.h1, headingSkips: dom.skipped, imagesWithoutAlt: dom.noAlt, images: dom.images })
      if (dom.h1 !== 1) fail(page.route, `${dom.h1} H1 headings after rendering`)
      if (dom.noAlt) fail(page.route, `${dom.noAlt} images without alt`)
      if (dom.skipped) fail(page.route, `${dom.skipped} skipped heading levels`)
      if (dom.title.replace(/&/g, '&amp;') !== page.title) fail(page.route, 'title changes after rendering')
    }
    if (errors.length) fail(page.route, `console errors (${name}): ${errors[0]}`)
  }
  for (const link of links) {
    const [route, hash] = link.split('#')
    const known = pages.find((p) => p.route === (route || '/'))
    if (!known) { const res = await get(base + route); if (res.status >= 400) fail(link, `broken link, status ${res.status}`) }
    else if (hash && known.ids && !known.ids.includes(hash)) fail(link, 'link to a section that does not exist')
  }
  ws.close(); chrome.kill()
  pages.forEach((p) => delete p.ids)
}

console.table(pages.map((p) => ({ route: p.route, status: p.status, h1Html: p.h1InHtml, words: p.wordsInHtml, links: p.linksInHtml, schema: p.schema.length, ...(useBrowser ? { h1: p.h1Rendered, noAlt: p.imagesWithoutAlt, mLCP: p.mobile.lcpMs, mCLS: p.mobile.cls, mKB: p.mobile.transferKB, dLCP: p.desktop.lcpMs, dCLS: p.desktop.cls } : {}) })))
console.log(problems.length ? `${problems.length} problems:\n  ${problems.join('\n  ')}` : 'No problems found.')
if (jsonFile) writeFileSync(jsonFile, JSON.stringify({ checked: new Date().toISOString(), base, pages, problems }, null, 2))
process.exitCode = problems.length ? 1 : 0
