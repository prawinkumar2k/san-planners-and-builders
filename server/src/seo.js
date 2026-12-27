import { readFileSync } from 'node:fs';

// Same titles and descriptions the React app uses, so crawlers see them without running scripts
const PAGES = JSON.parse(readFileSync(new URL('../../client/src/content/seo.json', import.meta.url), 'utf8'));
const DEFAULT_SITE = 'https://sanplanners.com';

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderPage(template, pathname, site = DEFAULT_SITE) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const known = Object.hasOwn(PAGES, clean);
  const [title, description] = known ? PAGES[clean] : ['Page not found | SAN Planners', ''];
  const url = escape(site.replace(/\/$/, '') + (known ? clean : '/'));

  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (m, start) => start + escape(description))
    .replace(/(<meta property="og:title" content=")[^"]*/, (m, start) => start + escape(title))
    .replace(/(<meta property="og:description" content=")[^"]*/, (m, start) => start + escape(description))
    .replace(/(<link rel="canonical" href=")[^"]*/, (m, start) => start + url);

  return { status: known ? 200 : 404, html };
}
