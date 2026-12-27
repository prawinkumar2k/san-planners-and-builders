import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import { createApp } from '../src/app.js';
import { renderPage } from '../src/seo.js';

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

const valid = { name: 'Test', contact: '9876543210', city: 'Erode', option: 'Construction' };

test('serves testimonials and no longer serves jobs', async () => {
  const base = await start({ env });
  const testimonials = await (await fetch(`${base}/api/testimonials`)).json();
  assert.equal(testimonials.length, 20);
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
  assert.match(about.html, /<title>About Us \| SAN Planners &amp; Designers<\/title>/);
  assert.match(about.html, /href="https:\/\/sanplanners\.com\/about"/);
  assert.equal(renderPage(template, '/internship').status, 404);
  assert.equal(renderPage(template, '/__proto__').status, 404);
});
