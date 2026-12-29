// Runs after `npm run build`. Renders every public page to plain HTML and saves it in
// build/prerender.json, so the server can put real content in the first response.
const fs = require('node:fs')
const path = require('node:path')
const Module = require('node:module')

process.env.BABEL_ENV = 'test'
process.env.NODE_ENV = 'test'
const babel = require('@babel/core')

const root = path.join(__dirname, '..')
const src = path.join(root, 'src') + path.sep
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'build', 'asset-manifest.json'), 'utf8')).files

const js = Module._extensions['.js']
Module._extensions['.js'] = (module, filename) => {
  if (!filename.startsWith(src)) return js(module, filename)
  const { code } = babel.transformFileSync(filename, { presets: [require.resolve('babel-preset-react-app')], babelrc: false, configFile: false })
  module._compile(code, filename)
}
Module._extensions['.css'] = () => {}
for (const ext of ['.jpg', '.jpeg', '.png', '.svg', '.webp']) {
  Module._extensions[ext] = (module, filename) => {
    // Small images are built into the script, so they have no file of their own
    const type = ext === '.svg' ? 'svg+xml' : ext === '.jpg' ? 'jpeg' : ext.slice(1)
    module.exports = manifest[`static/media/${path.basename(filename)}`] || `data:image/${type};base64,${fs.readFileSync(filename, 'base64')}`
  }
}

// Changes made in the admin panel on this machine go into the pre-rendered copy too
const saved = path.join(root, '..', 'server', 'data', 'content.json')
if (fs.existsSync(saved)) require(path.join(src, 'content/registry.js')).applyToSite(JSON.parse(fs.readFileSync(saved, 'utf8')))

const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { StaticRouter } = require('react-router-dom/server')
const load = (file) => require(path.join(src, file)).default

const Header = load('components/layout/Header.js')
const Footer = load('components/blocks/OldFooter.js')
const { PageHero } = require(path.join(src, 'components/fx/Cinema.js'))
const PAGES = {
  '/': load('components/pages/Home.js'),
  '/about': load('components/pages/About.js'),
  '/services': load('components/pages/Services.js'),
  '/projects': load('components/pages/Projects.js'),
  '/service-zones': load('components/pages/ServiceZones.js'),
  '/contact': load('components/pages/Contact.js'),
  '/privacy-policy': load('components/pages/Privacy.js'),
}

// The page components ask the browser for a few things while drawing
global.window = { matchMedia: () => ({ matches: true }), scrollY: 0 }

const h = React.createElement
const output = {}
for (const [route, Page] of Object.entries(PAGES)) {
  output[route] = renderToStaticMarkup(
    h(StaticRouter, { location: route }, h(Header), h(PageHero), h('main', null, h(Page)), h(Footer)),
  )
  // Scripted browsers never request pictures inside <noscript>, so this copy costs no downloads
  output[route] = output[route].replace(/<img [^>]*>/g, '<noscript>$&</noscript>')
}
fs.writeFileSync(path.join(root, 'build', 'prerender.json'), JSON.stringify(output))
console.log(`Pre-rendered ${Object.keys(output).length} pages.`)
