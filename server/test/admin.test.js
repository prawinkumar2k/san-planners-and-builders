import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { createApp } from '../src/app.js';

const root = mkdtempSync(path.join(tmpdir(), 'san-admin-'));
const servers = [];
after(() => {
  servers.forEach((s) => s.close());
  rmSync(root, { recursive: true, force: true });
});

async function start(extra) {
  const dir = mkdtempSync(path.join(root, 'run-'));
  const env = { DATA_DIR: path.join(dir, 'data'), MEDIA_DIR: path.join(dir, 'media'), ...extra };
  const server = createApp({ env }).listen(0);
  servers.push(server);
  await new Promise((resolve) => server.once('listening', resolve));
  return { base: `http://localhost:${server.address().port}`, env };
}

// Made up for each test run, so no password is written down
const password = randomBytes(12).toString('hex');

const call = (base, url, { method = 'GET', body, cookie, type = 'application/json', header = true } = {}) =>
  fetch(base + url, {
    method,
    headers: { ...(header ? { 'X-Admin': '1' } : {}), ...(cookie ? { Cookie: cookie } : {}), ...(body ? { 'Content-Type': type } : {}) },
    body: body && type === 'application/json' ? JSON.stringify(body) : body,
  });

const signIn = async (base) => {
  const response = await call(base, '/api/admin/login', { method: 'POST', body: { password } });
  assert.equal(response.status, 200);
  const cookie = response.headers.get('set-cookie');
  assert.match(cookie, /HttpOnly; SameSite=Strict/);
  return cookie.split(';')[0];
};

const jpg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(40)]);

test('admin panel stays off without a long enough password', async () => {
  for (const env of [{}, { ADMIN_PASSWORD: 'short' }]) {
    const { base } = await start(env);
    assert.equal((await (await call(base, '/api/admin/session')).json()).enabled, false);
    assert.equal((await call(base, '/api/admin/login', { method: 'POST', body: { password: 'short' } })).status, 503);
    assert.equal((await call(base, '/api/admin/content', { method: 'PUT', body: [] })).status, 401);
  }
});

test('admin changes need a sign in, the right header and a readable body', async () => {
  const { base } = await start({ ADMIN_PASSWORD: password });
  const edit = [[['contact', 'email'], 'new@example.com']];
  assert.equal((await call(base, '/api/admin/content', { method: 'PUT', body: edit })).status, 401);
  assert.equal((await call(base, '/api/admin/content', { method: 'PUT', body: edit, cookie: `san_admin=${Date.now() + 1000}.${'0'.repeat(64)}` })).status, 401);
  const cookie = await signIn(base);
  assert.equal((await call(base, '/api/admin/content', { method: 'PUT', body: edit, cookie, header: false })).status, 403);
  const bad = [[['contact', '__proto__'], 'x']];
  assert.equal((await call(base, '/api/admin/content', { method: 'PUT', body: bad, cookie })).status, 400);
  assert.equal((await call(base, '/api/admin/content', { method: 'PUT', body: edit, cookie })).status, 200);
  assert.deepEqual(await (await fetch(`${base}/api/content`)).json(), edit);
});

test('admin password guessing is slowed down', async () => {
  const { base } = await start({ ADMIN_PASSWORD: password });
  const statuses = [];
  for (let i = 0; i < 6; i += 1) statuses.push((await call(base, '/api/admin/login', { method: 'POST', body: { password: 'wrong' } })).status);
  assert.deepEqual(statuses, [401, 401, 401, 401, 401, 429]);
});

test('admin adds and removes photos, and refuses other files', async () => {
  const { base, env } = await start({ ADMIN_PASSWORD: password });
  const cookie = await signIn(base);
  const send = (url, body, type = 'image/jpeg') => call(base, url, { method: 'POST', body, type, cookie });

  assert.equal((await send('/api/admin/photos/exterior', Buffer.from('<html>not a picture</html>'))).status, 400);
  assert.equal((await send('/api/admin/uploads', Buffer.from('<svg onload=alert(1)></svg>'), 'image/svg+xml')).status, 400);
  assert.equal((await send('/api/admin/photos/nothing', jpg)).status, 404);

  const { name } = await (await send('/api/admin/photos/exterior', jpg)).json();
  assert.equal(name, 'Img1.jpg');
  assert.equal((await send(`/api/admin/photos/exterior?small=${name}`, jpg)).status, 201);
  assert.equal((await send('/api/admin/photos/exterior?small=../../x.jpg', jpg)).status, 404);
  const [photo] = await (await fetch(`${base}/api/projects/exterior`)).json();
  assert.equal(photo.thumb, '/media/thumbs/exterior/Img1.jpg');

  assert.equal((await call(base, '/api/admin/photos/exterior/..%2F..%2Fpackage.json', { method: 'DELETE', cookie })).status, 404);
  assert.equal((await call(base, `/api/admin/photos/exterior/${name}`, { method: 'DELETE', cookie })).status, 200);
  assert.ok(existsSync(path.join(env.DATA_DIR, 'trash', 'exterior', name)));
  // The number of a removed photo is not used again
  assert.equal((await (await send('/api/admin/photos/exterior', jpg)).json()).name, 'Img2.jpg');
});

test('admin reviews are public only with both boxes ticked', async () => {
  const { base } = await start({ ADMIN_PASSWORD: password });
  const cookie = await signIn(base);
  const review = { name: 'Test', message: 'Test only', authenticityVerified: true, publishConsent: false };
  const save = (body) => call(base, '/api/admin/testimonials', { method: 'PUT', body, cookie });
  assert.equal((await save([review])).status, 200);
  assert.deepEqual(await (await fetch(`${base}/api/testimonials`)).json(), []);
  assert.equal((await save([{ ...review, publishConsent: true }])).status, 200);
  assert.equal((await (await fetch(`${base}/api/testimonials`)).json()).length, 1);
  assert.equal((await save([{ name: '', message: '' }])).status, 400);
});
