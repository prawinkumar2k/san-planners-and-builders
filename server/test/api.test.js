import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import { createApp } from '../src/app.js';
import { renderPage } from '../src/seo.js';
import { publishable } from '../src/routes/content.js';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const env = { SMTP_HOST: 'localhost', SMTP_USER: 'site@example.com', SMTP_PASS: 'x', MAIL_TO: 'office@example.com' };
const servers = [];
after(() => servers.forEach((s) => s.close()));

async function start(options) {
  const server = createApp(options).listen(0);
  servers.push(server);
  await new Promise((resolve) => server.once('listening', resolve));
  return `http://localhost:${server.address().port}`;
}

const post = (base, body) =>
  fetch(`${base}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

const valid = { name: 'Test', contact: '9876543210', city: 'Erode', option: 'Construction Management' };

test('publishes a testimonial only when it is verified and consented', async () => {
  const review = { name: 'A', message: 'ok' };
  const list = [
    { ...review, authenticityVerified: true, publishConsent: true },
    { ...review, authenticityVerified: true, publishConsent: false },
    { ...review, authenticityVerified: false, publishConsent: true },
    review,
  ];
  assert.deepEqual(publishable(list), [review]);
  const base = await start({ env });
  assert.deepEqual(await (await fetch(`${base}/api/testimonials`)).json(), []);
  assert.equal((await fetch(`${base}/api/jobs`)).status, 404);
});

test('lists project images in numeric order and serves them', async () => {
  const base = await start({ env });
  const images = await (await fetch(`${base}/api/projects/blueprint`)).json();
  assert.equal(images.length, 17);
  assert.match(images[1].img, /img2\.jpg$/);
  assert.match(images[0].thumb, /^\/media\/thumbs\/blueprint\//);
  assert.equal((await fetch(base + images[0].thumb)).status, 200);
  const file = await fetch(base + images[0].img);
  assert.equal(file.status, 200);
  assert.equal(file.headers.get('content-type'), 'image/jpeg');
});

test('rejects unknown categories and routes', async () => {
  const base = await start({ env });
  assert.equal((await fetch(`${base}/api/projects/nope`)).status, 404);
  assert.equal((await fetch(`${base}/api/nope`)).status, 404);
  assert.equal((await fetch(`${base}/media/nope.jpg`)).status, 404);
});

// Just enough of an SMTP server to receive one message
async function fakeSmtp() {
  const received = { data: '' };
  const server = net.createServer((socket) => {
    let inData = false;
    let buffer = '';
    socket.write('220 test\r\n');
    socket.on('data', (chunk) => {
      buffer += chunk;
      let end;
      while ((end = buffer.indexOf('\r\n')) >= 0) {
        const line = buffer.slice(0, end);
        buffer = buffer.slice(end + 2);
        if (inData) {
          if (line === '.') { inData = false; socket.write('250 ok\r\n'); }
          else received.data += line + '\n';
        } else if (/^EHLO/i.test(line)) socket.write('250-test\r\n250 AUTH PLAIN\r\n');
        else if (/^AUTH/i.test(line)) socket.write('235 ok\r\n');
        else if (/^DATA/i.test(line)) { inData = true; socket.write('354 go\r\n'); }
        else if (/^QUIT/i.test(line)) socket.end('221 bye\r\n');
        else socket.write('250 ok\r\n');
      }
    });
  });
  servers.push(server);
  await new Promise((resolve) => server.listen(0, resolve));
  return { port: server.address().port, received };
}

test('sends a valid enquiry over SMTP', async () => {
  const smtp = await fakeSmtp();
  const base = await start({ env: { ...env, SMTP_PORT: String(smtp.port), SMTP_ALLOW_INSECURE: 'true' } });
  assert.equal((await post(base, { ...valid, email: 'a@b.com', plotSize: '30x40' })).status, 201);
  assert.match(smtp.received.data, /To: office@example\.com/);
  assert.match(smtp.received.data, /Reply-To: Test <a@b\.com>/);
  assert.match(smtp.received.data, /Plot size: 30x40/);
});

test('validates enquiries before sending', async () => {
  const base = await start({ env, sendMail: async () => assert.fail('should not send') });
  assert.equal((await post(base, { ...valid, name: '  ' })).status, 400);
  assert.equal((await post(base, { ...valid, option: 'Other' })).status, 400);
  assert.equal((await post(base, { ...valid, email: 'a@b.com, c@d.com' })).status, 400);
  assert.equal((await post(base, '{bad json')).status, 400);
});

test('reports missing configuration and upstream failure', async () => {
  assert.equal((await post(await start({ env: {} }), valid)).status, 503);
  const failing = await start({ env, sendMail: async () => { throw new Error('535 auth failed'); } });
  assert.equal((await post(failing, valid)).status, 502);
});

test('lists only video files', async () => {
  const base = await start({ env });
  const videos = await (await fetch(`${base}/api/videos`)).json();
  assert.ok(videos.every((v) => /\.(mp4|webm)$/i.test(v.src)));
});

test('drops enquiries that fill the hidden bot field', async () => {
  const base = await start({ env, sendMail: async () => assert.fail('should not send') });
  assert.equal((await post(base, { ...valid, website: 'http://spam.example' })).status, 201);
});

test('fills page titles for crawlers and marks unknown pages', () => {
  const template = '<title>x</title><meta name="description" content="x"/><link rel="canonical" href="x"/>';
  const about = renderPage(template, '/about/');
  assert.equal(about.status, 200);
  assert.match(about.html, /<title>About SAN Planners &amp; Building Designs \| Perundurai, Erode<\/title>/);
  assert.match(about.html, /href="https:\/\/www\.sanplanners\.com\/about"/);
  assert.equal(renderPage(template, '/internship').status, 410);
  assert.equal(renderPage(template, '/__proto__').status, 404);
});

test('rejects bad phone numbers, link spam and header injection', async () => {
  let mail;
  const base = await start({ env, sendMail: async (m) => { mail = m; } });
  assert.equal((await post(base, { ...valid, contact: 'call me' })).status, 400);
  assert.equal((await post(base, { ...valid, contact: '12345' })).status, 400);
  assert.equal((await post(base, { ...valid, message: 'http://a.b http://c.d www.e.f' })).status, 400);
  assert.equal((await post(base, { ...valid, name: 'Test\r\nBcc: x@y.com' })).status, 201);
  assert.doesNotMatch(mail.subject + mail.text.split('\n')[0], /\r|\nBcc/);
  assert.equal((await post(base, { ...valid, message: { a: 1 } })).status, 400);
});

test('limits enquiries per visitor and in total', async () => {
  const perVisitor = await start({ env, sendMail: async () => {} });
  const codes = [];
  for (let i = 0; i < 6; i += 1) codes.push((await post(perVisitor, valid)).status);
  assert.deepEqual(codes, [201, 201, 201, 201, 201, 429]);

  const total = await start({ env: { ...env, ENQUIRY_HOURLY_LIMIT: '2' }, sendMail: async () => {} });
  await post(total, valid);
  await post(total, valid);
  assert.equal((await post(total, valid)).status, 429);
});

test('reports a rejected mail login without leaking details', async () => {
  const server = net.createServer((socket) => {
    socket.write('220 test\r\n');
    socket.on('data', (chunk) => {
      const line = String(chunk);
      if (/^EHLO/i.test(line)) socket.write('250-test\r\n250 AUTH PLAIN\r\n');
      else if (/^AUTH/i.test(line)) socket.write('535 bad credentials\r\n');
      else socket.end('221 bye\r\n');
    });
  });
  servers.push(server);
  await new Promise((resolve) => server.listen(0, resolve));
  const base = await start({ env: { ...env, SMTP_PORT: String(server.address().port), SMTP_ALLOW_INSECURE: 'true' } });
  const response = await post(base, valid);
  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), { error: 'We could not send your enquiry right now' });
});

const seo = JSON.parse(readFileSync(new URL('../../client/src/content/seo.json', import.meta.url), 'utf8'));
const publicFile = (name) => readFileSync(new URL(`../../client/public/${name}`, import.meta.url), 'utf8');

test('page titles and descriptions are unique, and the sitemap matches them', () => {
  const titles = Object.values(seo).map(([title]) => title);
  const descriptions = Object.values(seo).map(([, description]) => description);
  assert.equal(new Set(titles).size, titles.length);
  assert.equal(new Set(descriptions).size, descriptions.length);
  const listed = [...publicFile('sitemap.xml').matchAll(/<loc>https:\/\/www\.sanplanners\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(listed, Object.keys(seo));
  assert.doesNotMatch(publicFile('sitemap.xml'), /intern|project-dtcp|project-fmb|terms/);
  assert.match(publicFile('robots.txt'), /Sitemap: https:\/\/www\.sanplanners\.com\/sitemap\.xml/);
});

test('withheld client documents are not in the public media folder', async () => {
  const media = new URL('../media/', import.meta.url);
  for (const folder of ['projects/DTCP', 'projects/FMB', 'thumbs/DTCP', 'thumbs/FMB']) {
    const url = new URL(`${folder}/`, media);
    assert.equal(existsSync(url) ? readdirSync(url).length : 0, 0, folder);
  }
  assert.ok(!existsSync(new URL('projects/2d/Img6.png', media)));
});

test('built site: routes, redirects, removed pages and headers', { skip: !existsSync(new URL('../../client/build/index.html', import.meta.url)) }, async () => {
  const base = await start({ env });
  const get = (path) => fetch(base + path, { redirect: 'manual' });
  for (const path of Object.keys(seo)) assert.equal((await get(path)).status, 200, path);
  assert.equal((await get('/internship')).status, 410);
  assert.equal((await get('/careers')).status, 404);
  assert.equal((await get('/terms-condition')).headers.get('location'), '/privacy-policy');
  assert.equal((await get('/project-dtcp')).headers.get('location'), '/services#dtcp-layout');
  const old = await get('/design-2d');
  assert.equal(old.status, 301);
  assert.equal(old.headers.get('location'), '/services#design-2d');
  assert.equal((await get('/project-2d')).headers.get('location'), '/projects#2d');
  const missing = await get('/nope');
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /noindex/);
  const home = await get('/');
  assert.equal(home.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(home.headers.get('x-powered-by'), null);
  assert.match(await (await get('/projects')).text(), /BreadcrumbList/);
});


test('keeps one indexable address', async () => {
  const base = await start({ env: { ...env, SITE_URL: 'http://127.0.0.1' } });
  const port = new URL(base).port;
  // the configured host may be indexed, any other may not
  assert.equal((await fetch(`http://127.0.0.1:${port}/api/health`)).headers.get('x-robots-tag'), null);
  assert.equal((await fetch(`${base}/api/health`)).headers.get('x-robots-tag'), 'noindex, nofollow');
});

test('adds page data, one-slash addresses and pre-rendered content', async () => {
  const template = '<head><title>x</title><meta name="robots" content="x" /></head><body><div id="root"><div style="x"><img src="/a.png" /></div></div></body>';
  const page = renderPage(template, '/services', undefined, { body: '<h1>Services</h1>', verification: 'abc"<' });
  assert.match(page.html, /"@type":"Service"/);
  assert.match(page.html, /content="abc&quot;&lt;"/);
  assert.match(page.html, /class="boot-splash"[^>]*>.*<\/div><div class="boot-content"><h1>Services<\/h1><\/div><\/div>/s);
  assert.match(renderPage(template, '/nope').html, /name="robots" content="noindex"/);

  if (!existsSync(new URL('../../client/build/prerender.json', import.meta.url))) return;
  const base = await start({ env });
  const slash = await fetch(`${base}/about/?a=1`, { redirect: 'manual' });
  assert.equal(slash.status, 301);
  assert.equal(slash.headers.get('location'), '/about?a=1');
  assert.match(await (await fetch(`${base}/about`)).text(), /<h1>Turning Your Ideas Into Reality/);
  assert.equal((await fetch(`${base}/prerender.json`)).status, 404);
});
