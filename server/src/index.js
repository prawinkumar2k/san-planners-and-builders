import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { createApp } from './app.js';
import { isMailConfigured } from './mailer.js';

dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) });

const port = process.env.PORT || 5080;

createApp().listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`);
  if (!isMailConfigured(process.env)) console.warn('Email is NOT configured: set SMTP_HOST, SMTP_USER and SMTP_PASS in server/.env');
});
