import { readFileSync } from 'node:fs';

// Same titles and descriptions the React app uses, so crawlers see them without running scripts
const PAGES = JSON.parse(readFileSync(new URL('../../client/src/content/seo.json', import.meta.url), 'utf8'));
export const DEFAULT_SITE = 'https://www.sanplanners.com';
// Pages taken down on purpose
const GONE = ['/internship'];
const TYPES = { '/about': 'AboutPage', '/contact': 'ContactPage', '/projects': 'CollectionPage', '/services': 'CollectionPage' };
// One entry per service section on /services
const SERVICES = [
  ['blueprint-approvals', 'Building plan approval assistance'],
  ['dtcp-layout', 'DTCP layout planning and approval assistance'],
  ['design-2d', '2D Design (Vastu Plan) and floor plans'],
  ['design-3d', '3D exterior elevation and interior design'],
  ['structural-design', 'Structural design'],
  ['construction', 'Construction management and consulting'],
  ['estimation', 'Estimating, costing and valuation'],
  ['documentation', 'Property document services'],
  ['fmb', 'Land surveying, FMB drafting and subdivision'],
];

// The admin panel is a page of the app too, but never one for search engines
const PRIVATE = ['/admin'];
export const isKnownPage = (path) => Object.hasOwn(PAGES, path);

// Titles and descriptions changed in the admin panel
const titles = (path, edits) => {
  const meta = [...PAGES[path]];
  for (const [[section, route, i], value] of edits) if (section === 'seo' && route === path && (i === 0 || i === 1)) meta[i] = value;
  return meta;
};
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pageName = (path) => (path === '/' ? 'Home' : PAGES[path][0].split(' | ')[0]);
const script = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

function structuredData(path, base, title, description) {
  const business = { '@id': `${base}/#business` };
  const graph = [
    { '@type': 'WebSite', '@id': `${base}/#website`, url: `${base}/`, name: 'SAN Planners & Building Designs', inLanguage: 'en-IN', publisher: business },
    { '@type': TYPES[path] || 'WebPage', '@id': `${base}${path}#webpage`, url: base + path, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: business },
  ];
  if (path !== '/') {
    graph.push({ '@type': 'BreadcrumbList', itemListElement: ['/', path].map((step, i) => ({ '@type': 'ListItem', position: i + 1, name: pageName(step), item: base + step })) });
  }
  if (path === '/services') {
    for (const [id, name] of SERVICES) graph.push({ '@type': 'Service', '@id': `${base}/services#${id}`, name, url: `${base}/services#${id}`, provider: business, areaServed: ['Erode district', 'Tiruppur', 'Coimbatore', 'Salem', 'Namakkal'] });
  }
  return script({ '@context': 'https://schema.org', '@graph': graph });
}

// body: the page's pre-rendered HTML, if the build made one
export function renderPage(template, pathname, site = DEFAULT_SITE, { body, verification, edits = [] } = {}) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const known = isKnownPage(clean);
  const hidden = PRIVATE.includes(clean);
  const [title, description] = known ? titles(clean, edits) : [hidden ? 'Admin | SAN Planners & Building Designs' : 'Page not found | SAN Planners & Building Designs', ''];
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
  html = meta(html, 'name="twitter:title"', escape(title));
  html = meta(html, 'name="twitter:description"', escape(description));
  html = meta(html, 'name="twitter:image"', escape(`${base}/og-image.jpg`));
  html = meta(html, 'name="robots"', known ? 'index, follow, max-image-preview:large' : 'noindex');
  html = html.replace(/(<link rel="canonical" href=")[^"]*/, (m, start) => start + url);

  const extra = [
    known ? structuredData(clean, base, title, description) : '',
    verification ? `<meta name="google-site-verification" content="${escape(verification)}"/>` : '',
  ].join('');
  html = html.replace('</head>', () => `${extra}</head>`);

  if (known && body) {
    // The logo splash stays on top while scripts load; React then replaces all of #root
    html = html.replace(/<div id="root">([\s\S]*?)<\/div>(?=\s*(<script|<\/body>))/, (m, splash) => `<div id="root">${splash.replace('<div ', '<div class="boot-splash" ')}<div class="boot-content">${body}</div></div>`);
    // With scripts on, the copy stays out of the layout so its pictures are not fetched twice over.
    // Without scripts it is shown and the splash is not.
    html = html.replace('</head>', '<script>document.documentElement.classList.add("js")</script><style>.js .boot-content{display:none}</style><noscript><style>.boot-splash{display:none!important}</style></noscript></head>');
  }

  return { status: known || hidden ? 200 : GONE.includes(clean) ? 410 : 404, html };
}
