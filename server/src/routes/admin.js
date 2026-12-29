// The admin panel's API. Switched off until ADMIN_PASSWORD is set in server/.env.
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { mkdir, readdir, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import express, { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { PHOTO_FOLDERS } from './projects.js';

export const MIN_PASSWORD = 10;
const SESSION_MS = 12 * 60 * 60 * 1000;
const COOKIE = 'san_admin';
const FORBIDDEN = new Set(['__proto__', 'constructor', 'prototype']);

const same = (a, b) => {
  const [x, y] = [Buffer.from(a), Buffer.from(b)];
  return x.length === y.length && timingSafeEqual(x, y);
};

// The file's first bytes decide what it is. The name sent by the browser is never used.
const TYPES = {
  jpg: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  png: (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  webp: (b) => b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP',
  mp4: (b) => b.toString('latin1', 4, 8) === 'ftyp',
};
const typeOf = (bytes) => Object.keys(TYPES).find((type) => Buffer.isBuffer(bytes) && bytes.length > 12 && TYPES[type](bytes));

const validEdit = (edit) =>
  Array.isArray(edit) && edit.length === 2 &&
  Array.isArray(edit[0]) && edit[0].length >= 2 &&
  edit[0].every((key) => (typeof key === 'string' && !FORBIDDEN.has(key)) || Number.isInteger(key)) &&
  ['string', 'number', 'object'].includes(typeof edit[1]) && edit[1] !== null;

const REVIEW_TEXT = ['name', 'project', 'title', 'message'];
const cleanReview = (review) => ({
  ...Object.fromEntries(REVIEW_TEXT.map((key) => [key, String(review?.[key] ?? '').trim().slice(0, 2000)])),
  authenticityVerified: review?.authenticityVerified === true,
  publishConsent: review?.publishConsent === true,
});

export default function adminRoutes({ env, store, mediaDir }) {
  const router = Router();
  const password = env.ADMIN_PASSWORD || '';
  const enabled = password.length >= MIN_PASSWORD;
  // A new key at every start, so a restart signs everyone out
  const key = createHmac('sha256', randomBytes(32)).update(password).digest();
  const sign = (expires) => createHmac('sha256', key).update(String(expires)).digest('hex');

  const signedIn = (req) => {
    const found = new RegExp(`(?:^|;\\s*)${COOKIE}=(\\d+)\\.([0-9a-f]{64})`).exec(req.headers.cookie || '');
    return Boolean(enabled && found && Number(found[1]) > Date.now() && same(found[2], sign(found[1])));
  };
  const cookie = (req, value, seconds) =>
    `${COOKIE}=${value}; Path=/api/admin; HttpOnly; SameSite=Strict; Max-Age=${seconds}${req.secure ? '; Secure' : ''}`;

  router.use((req, res, next) => {
    res.set({ 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' });
    // Another website cannot add this header, so it cannot make a signed in browser change anything
    if (req.method !== 'GET' && req.get('X-Admin') !== '1') return res.status(403).json({ error: 'Forbidden' });
    return next();
  });

  router.get('/session', (req, res) => res.json({ enabled, signedIn: signedIn(req), minPassword: MIN_PASSWORD }));

  const attempts = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, skipSuccessfulRequests: true, standardHeaders: true, legacyHeaders: false, message: { error: 'Too many wrong passwords. Try again in 15 minutes.' } });
  router.post('/login', attempts, express.json({ limit: '2kb' }), (req, res) => {
    if (!enabled) return res.status(503).json({ error: 'The admin panel is switched off' });
    if (!same(sign(`p:${req.body?.password ?? ''}`), sign(`p:${password}`))) return res.status(401).json({ error: 'Wrong password' });
    const expires = Date.now() + SESSION_MS;
    res.set('Set-Cookie', cookie(req, `${expires}.${sign(expires)}`, SESSION_MS / 1000));
    return res.json({ signedIn: true });
  });

  router.use((req, res, next) => (signedIn(req) ? next() : res.status(401).json({ error: 'Please sign in' })));

  router.post('/logout', (req, res) => res.set('Set-Cookie', cookie(req, '', 0)).json({ signedIn: false }));

  router.put('/content', express.json({ limit: '2mb' }), (req, res) => {
    if (!Array.isArray(req.body) || !req.body.every(validEdit)) return res.status(400).json({ error: 'These changes could not be read' });
    store.saveEdits(req.body);
    return res.json({ saved: req.body.length });
  });

  router.get('/testimonials', (req, res) => res.json(store.reviews()));
  router.put('/testimonials', express.json({ limit: '200kb' }), (req, res) => {
    if (!Array.isArray(req.body)) return res.status(400).json({ error: 'These reviews could not be read' });
    const reviews = req.body.map(cleanReview);
    if (reviews.some((r) => !r.name || !r.message)) return res.status(400).json({ error: 'Every review needs a name and a message' });
    // Keep the fields the form does not show, such as the star rating
    const before = store.reviews();
    store.saveReviews(reviews.map((r) => ({ ...before.find((old) => old.name === r.name), ...r })));
    return res.json({ saved: reviews.length });
  });

  // One picture or video per request, sent as the plain file
  const rawFile = express.raw({ type: () => true, limit: '60mb' });

  // A replacement for a picture built into the site
  router.post('/uploads', rawFile, async (req, res, next) => {
    const type = typeOf(req.body);
    if (!type || type === 'mp4') return res.status(400).json({ error: 'Choose a JPG, PNG or WEBP picture' });
    try {
      await mkdir(path.join(mediaDir, 'uploads'), { recursive: true });
      const name = `${Date.now()}-${randomBytes(4).toString('hex')}.${type}`;
      await writeFile(path.join(mediaDir, 'uploads', name), req.body);
      return res.status(201).json({ path: `/media/uploads/${name}` });
    } catch (err) {
      return next(err);
    }
  });

  // A project photo, or with ?small=<name> the small copy of one for the grid
  router.post('/photos/:category', rawFile, async (req, res, next) => {
    const folder = PHOTO_FOLDERS[req.params.category];
    if (!folder) return res.status(404).json({ error: 'Unknown project category' });
    if (typeOf(req.body) !== 'jpg') return res.status(400).json({ error: 'The photo must be a JPG' });
    try {
      const dir = path.join(mediaDir, 'projects', folder);
      await mkdir(dir, { recursive: true });
      const files = await readdir(dir);
      const { small } = req.query;
      if (small !== undefined) {
        if (!files.includes(small)) return res.status(404).json({ error: 'Unknown photo' });
        const name = `${path.parse(small).name}.jpg`;
        for (const size of ['thumbs', 'web']) {
          await mkdir(path.join(mediaDir, size, folder), { recursive: true });
          await writeFile(path.join(mediaDir, size, folder, name), req.body);
        }
        return res.status(201).json({ name });
      }
      // Never reuse the number of a removed photo: other pages may still point at it
      const removed = await readdir(path.join(store.dir, 'trash', folder)).catch(() => []);
      const last = Math.max(0, ...[...files, ...removed].map((f) => Number(/^Img(\d+)\./i.exec(f)?.[1] || 0)));
      const name = `Img${last + 1}.jpg`;
      await writeFile(path.join(dir, name), req.body, { flag: 'wx' });
      return res.status(201).json({ name });
    } catch (err) {
      return next(err);
    }
  });

  router.post('/videos', rawFile, async (req, res, next) => {
    if (typeOf(req.body) !== 'mp4') return res.status(400).json({ error: 'The video must be an MP4 file' });
    const title = String(req.query.title || '').replace(/[^\p{L}\p{M}\p{N} ]/gu, ' ').trim().replace(/\s+/g, '-').slice(0, 80);
    try {
      await mkdir(path.join(mediaDir, 'videos'), { recursive: true });
      await writeFile(path.join(mediaDir, 'videos', `${title || `video-${Date.now()}`}.mp4`), req.body);
      return res.status(201).json({ saved: true });
    } catch (err) {
      return next(err);
    }
  });

  // Removed files are moved out of the public folder, not destroyed
  const remove = (folderOf) => async (req, res, next) => {
    const folder = folderOf(req);
    const { name } = req.params;
    try {
      const from = folder && path.join(mediaDir, folder.media);
      if (!from || !(await readdir(from)).includes(name)) return res.status(404).json({ error: 'Unknown file' });
      const trash = path.join(store.dir, 'trash', folder.trash);
      await mkdir(trash, { recursive: true });
      await rename(path.join(from, name), path.join(trash, name));
      return res.json({ removed: name });
    } catch (err) {
      return next(err);
    }
  };
  router.delete('/photos/:category/:name', remove((req) => {
    const folder = PHOTO_FOLDERS[req.params.category];
    return folder && { media: path.join('projects', folder), trash: folder };
  }));
  router.delete('/videos/:name', remove(() => ({ media: 'videos', trash: 'videos' })));

  return router;
}
