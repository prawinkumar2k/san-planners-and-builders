import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import express from 'express';
import cors from 'cors';
import contentRoutes from './routes/content.js';
import projectRoutes, { MEDIA_DIR } from './routes/projects.js';
import enquiryRoutes from './routes/enquiries.js';
import videoRoutes from './routes/videos.js';
import { renderPage } from './seo.js';

const CLIENT_BUILD = fileURLToPath(new URL('../../client/build', import.meta.url));

export function createApp({ env = process.env, sendMail } = {}) {
  const app = express();

  if (env.TRUST_PROXY) app.set('trust proxy', Number(env.TRUST_PROXY));
  if (env.CLIENT_ORIGIN) {
    app.use(cors({ origin: env.CLIENT_ORIGIN.split(',').map((o) => o.trim()) }));
  }
  app.use(express.json({ limit: '20kb' }));

  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
  app.use('/api', contentRoutes);
  app.use('/api/projects', projectRoutes);
  app.use('/api/enquiries', enquiryRoutes({ env, sendMail }));
  app.use('/api/videos', videoRoutes);
  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

  app.use('/media', express.static(MEDIA_DIR, { maxAge: '1d' }));
  app.use('/media', (req, res) => res.status(404).end());

  // In production the server also serves the built React app.
  if (existsSync(CLIENT_BUILD)) {
    app.use(express.static(CLIENT_BUILD, { index: false }));
    const template = readFileSync(path.join(CLIENT_BUILD, 'index.html'), 'utf8');
    app.get('/terms-condition', (req, res) => res.redirect(301, '/privacy-policy'));
    app.get('*', (req, res) => {
      const page = renderPage(template, req.path, env.SITE_URL);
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
