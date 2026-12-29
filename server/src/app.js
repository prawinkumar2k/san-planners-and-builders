import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import express from 'express';
import cors from 'cors';
import compression from 'compression';
import contentRoutes from './routes/content.js';
import adminRoutes from './routes/admin.js';
import projectRoutes, { MEDIA_DIR } from './routes/projects.js';
import enquiryRoutes from './routes/enquiries.js';
import videoRoutes from './routes/videos.js';
import { createStore } from './store.js';
import { DEFAULT_SITE, isKnownPage, renderPage } from './seo.js';

const SERVICE_SLUGS = ['blueprint-approvals', 'dtcp-layout', 'design', 'design-2d', 'design-3d', 'structural-design', 'construction', 'estimation', 'documentation', 'fmb'];

const CLIENT_BUILD = fileURLToPath(new URL('../../client/build', import.meta.url));

export function createApp({ env = process.env, sendMail } = {}) {
  const app = express();
  const store = createStore(env);
  const mediaDir = env.MEDIA_DIR || MEDIA_DIR;

  app.disable('x-powered-by');
  app.use((req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    next();
  });
  app.use(compression());
  if (env.TRUST_PROXY) app.set('trust proxy', Number(env.TRUST_PROXY));
  if (env.CLIENT_ORIGIN) {
    app.use(cors({ origin: env.CLIENT_ORIGIN.split(',').map((o) => o.trim()) }));
  }
  // The admin panel takes larger requests, so it reads its own
  const json = express.json({ limit: '20kb' });
  app.use((req, res, next) => (req.path.startsWith('/api/admin') ? next() : json(req, res, next)));

  // One indexable address. The bare domain goes to it; any other host name
  // (staging, preview, a numeric address) tells search engines to stay away.
  const main = new URL(env.SITE_URL || DEFAULT_SITE).hostname;
  app.use((req, res, next) => {
    if (req.hostname === main) return next();
    if (`www.${req.hostname}` === main) return res.redirect(301, `https://${main}${req.originalUrl}`);
    res.set('X-Robots-Tag', 'noindex, nofollow');
    return next();
  });

  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
  app.use('/api/admin', adminRoutes({ env, store, mediaDir }));
  app.use('/api', contentRoutes(store));
  app.use('/api/projects', projectRoutes(mediaDir));
  app.use('/api/enquiries', enquiryRoutes({ env, sendMail }));
  app.use('/api/videos', videoRoutes(mediaDir));
  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

  app.use('/media', express.static(mediaDir, { maxAge: '1d' }));
  app.use('/media', (req, res) => res.status(404).end());

  // In production the server also serves the built React app.
  if (existsSync(CLIENT_BUILD)) {
    // Files under /static carry a content hash in their names, so they can be cached for good
    app.use('/static', express.static(path.join(CLIENT_BUILD, 'static'), { immutable: true, maxAge: '1y' }));
    app.get('/prerender.json', (req, res) => res.status(404).end());
    app.use(express.static(CLIENT_BUILD, { index: false, maxAge: '1h' }));
    const template = readFileSync(path.join(CLIENT_BUILD, 'index.html'), 'utf8');
    const bodies = path.join(CLIENT_BUILD, 'prerender.json');
    const prerendered = existsSync(bodies) ? JSON.parse(readFileSync(bodies, 'utf8')) : {};
    app.get('/terms-condition', (req, res) => res.redirect(301, '/privacy-policy'));
    // Galleries waiting for client approval. Temporary redirects: they will return.
    app.get('/project-dtcp', (req, res) => res.redirect(302, '/services#dtcp-layout'));
    app.get('/project-fmb', (req, res) => res.redirect(302, '/services#fmb'));
    // Each gallery is a section of /projects
    for (const id of ['blueprint', 'interior', 'exterior', '2d']) app.get(`/project-${id}`, (req, res) => res.redirect(301, `/projects#${id}`));
    // Each service is a section of /services now, so its text exists in one place only
    for (const slug of SERVICE_SLUGS) app.get(`/${slug}`, (req, res) => res.redirect(301, `/services#${slug}`));
    app.get('*', (req, res) => {
      // /about/ and /about are the same page: keep one address
      const clean = req.path.replace(/\/+$/, '') || '/';
      if (clean !== req.path && isKnownPage(clean)) return res.redirect(301, clean + req.originalUrl.slice(req.path.length));
      const page = renderPage(template, req.path, env.SITE_URL || undefined, {
        body: prerendered[clean],
        verification: env.GOOGLE_SITE_VERIFICATION,
        edits: store.edits(),
      });
      res.status(page.status).type('html').send(page.html);
    });
  }

  app.use((err, req, res, next) => {
    const status = err.status || 500;
    if (status >= 500) console.error(err);
    res.status(status).json({ error: status >= 500 ? 'Internal server error' : 'Bad request' });
  });

  return app;
}
