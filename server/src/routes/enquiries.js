import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { buildMail, createSmtpSender, isMailConfigured } from '../mailer.js';

// Keep in step with the <select> options in client/src/content/services.js (enquiry)
const OPTIONS = [
  'Blueprint Approvals',
  'DTCP Layouts & Approvals',
  '2D Design (Vastu Plan)',
  '3D Design',
  'Structural Design',
  'Construction Management',
  'Estimating & Costing',
  'Document Services',
  'FMB (Sub Division)',
];

const FIELDS = { name: 100, email: 150, contact: 30, city: 100, village: 100, option: 60, plotSize: 50, timeline: 40, message: 2000 };
const REQUIRED = ['name', 'contact', 'city', 'option'];
const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/;
const LINK = /(https?:\/\/|www\.)/gi;
// Only the message may contain line breaks
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;

export function parseEnquiry(body = {}) {
  const enquiry = {};
  for (const [field, max] of Object.entries(FIELDS)) {
    const value = body[field] ?? '';
    if (typeof value !== 'string') return { error: `${field} must be text` };
    if (value.length > max) return { error: `${field} is too long` };
    const clean = value.replace(CONTROL, '');
    enquiry[field] = (field === 'message' ? clean : clean.replace(/[\r\n\t]+/g, ' ')).trim();
  }
  const missing = REQUIRED.filter((field) => !enquiry[field]);
  if (missing.length) return { error: `Missing required fields: ${missing.join(', ')}` };
  if (!OPTIONS.includes(enquiry.option)) return { error: 'Unknown category' };
  if (!/^\+?[\d\s()-]+$/.test(enquiry.contact) || enquiry.contact.replace(/\D/g, '').length < 10) {
    return { error: 'Invalid contact number' };
  }
  if (enquiry.email && !EMAIL.test(enquiry.email)) return { error: 'Invalid email address' };
  if (Object.values(enquiry).join(' ').match(LINK)?.length > 2) return { error: 'Please remove the links from your message' };
  return { enquiry };
}

export default function enquiryRoutes({ env, sendMail }) {
  const router = Router();
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many enquiries, please try again later.' },
  });
  // A ceiling across all visitors, so a botnet cannot flood the office mailbox
  const ceiling = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: Number(env.ENQUIRY_HOURLY_LIMIT) || 60,
    keyGenerator: () => 'all',
    skipFailedRequests: true,
    standardHeaders: false,
    legacyHeaders: false,
    message: { error: 'The online form is busy. Please call or WhatsApp us.' },
  });

  router.post('/', limiter, ceiling, async (req, res) => {
    // Hidden field that only bots fill in. Answer as if it worked and drop it.
    if (req.body?.website) return res.status(201).json({ status: 'sent' });

    const { enquiry, error } = parseEnquiry(req.body);
    if (error) return res.status(400).json({ error });

    if (!sendMail && !isMailConfigured(env)) {
      console.error('Enquiry not sent: SMTP settings are missing from server/.env');
      return res.status(503).json({ error: 'The online form is not available right now' });
    }

    try {
      const send = sendMail || createSmtpSender(env);
      await send(buildMail(enquiry, env));
      res.status(201).json({ status: 'sent' });
    } catch (err) {
      // Log the reason for the office, never the visitor's details or the password
      console.error(`Enquiry not sent (${err.code || 'ERROR'}${err.responseCode ? ` ${err.responseCode}` : ''})`);
      res.status(502).json({ error: 'We could not send your enquiry right now' });
    }
  });

  return router;
}
