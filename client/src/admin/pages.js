// The editor is laid out like the website: one entry for each page.
// A part is [section, keys]. Without keys the whole section belongs to that page.
const text = (lang, ...keys) => [lang, keys]
const photos = (...keys) => ['photos', keys]

const page = (id, title, parts) => ({ id, title, parts })

export const PAGES = [
  page('home', 'Home', (ta) => [text(ta ? 'ta' : 'en', 'home', 'sectors', 'reasons', 'journey'), ['figures'], photos('homeTop')]),
  page('about', 'About Us', (ta) => [text(ta ? 'ta' : 'en', 'about'), [ta ? 'aboutTa' : 'about'], [ta ? 'groupTa' : 'group'], photos('aboutTop', 'aboutIntro', 'founder')]),
  page('services', 'Services', (ta) => [
    text(ta ? 'ta' : 'en', 'services', 'servicesPage'),
    ...(ta ? [['servicesTa'], ['searchTa']] : [['services'], ['details'], ['tips'], ['search']]),
    photos('services'),
  ]),
  page('projects', 'Projects', (ta) => [text(ta ? 'ta' : 'en', 'projectsPage'), photos('projects')]),
  page('zones', 'Service Zones', (ta) => [text(ta ? 'ta' : 'en', 'zonesPage'), [ta ? 'zonesTa' : 'zones'], photos('serviceZones')]),
  page('contact', 'Contact Us', (ta) => [['contact'], text(ta ? 'ta' : 'en', 'contact'), photos('contact')]),
  page('privacy', 'Privacy Policy', (ta) => [[ta ? 'privacyTa' : 'privacy'], photos('privacy')]),
  page('common', 'Menu and footer', (ta) => [text(ta ? 'ta' : 'en', 'nav', 'pages', 'footer', 'notFound'), [ta ? 'uiTa' : 'ui'], photos('footer')]),
  page('google', 'Google search', () => [['seo']]),
]
