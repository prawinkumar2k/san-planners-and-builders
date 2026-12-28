import { readFileSync } from 'node:fs';

// Same titles and descriptions the React app uses, so crawlers see them without running scripts
const PAGES = JSON.parse(readFileSync(new URL('../../client/src/content/seo.json', import.meta.url), 'utf8'));
const DEFAULT_SITE = 'https://www.sanplanners.com';
// Pages taken down on purpose
const GONE = ['/internship'];

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pageName = (path) => (path === '/' ? 'Home' : PAGES[path][0].split(' | ')[0]);

function breadcrumbs(path, base) {
  if (path === '/') return '';
  const trail = ['/', path];
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, i) => ({ '@type': 'ListItem', position: i + 1, name: pageName(step), item: base + step })),
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

export function renderPage(template, pathname, site = DEFAULT_SITE) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const known = Object.hasOwn(PAGES, clean);
  const [title, description] = known ? PAGES[clean] : ['Page not found | SAN Planners', ''];
  const base = site.replace(/\/$/, '');
  const url = escape(base + (known ? clean : '/'));
  const meta = (html, attribute, value) =>
    html.replace(new RegExp(`(<meta ${attribute} content=")[^"]*`), (m, start) => start + value);

  let html = template.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(title)}</title>`);
  html = meta(html, 'name="description"', escape(description));
  html = meta(html, 'property="og:title"', escape(title));
  html = meta(html, 'property="og:description"', escape(description));
  html = meta(html, 'property="og:url"', url);
  html = meta(html, 'property="og:image"', escape(`${base}/og-image.jpg`));
  html = html.replace(/(<link rel="canonical" href=")[^"]*/, (m, start) => start + url);
  if (known) {
    const summary = `<h1>${escape(title)}</h1><p>${escape(description)}</p><p>Call +91 73054 69679. No.14/1, 2nd Floor, VSM Complex, Kanjikovil Road, Perundurai, Erode 638052.</p><p>${Object.keys(PAGES).map((path) => `<a href="${path}">${escape(pageName(path))}</a>`).join(' ')}</p>`;
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, () => `<noscript>${summary}</noscript>`);
  }
  html = html.replace('</head>', () => (known ? `${breadcrumbs(clean, base)}</head>` : '<meta name="robots" content="noindex"/></head>'));

  return { status: known ? 200 : GONE.includes(clean) ? 410 : 404, html };
}
