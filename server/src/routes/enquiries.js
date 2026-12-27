import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { buildMail, createSmtpSender, isMailConfigured } from '../mailer.js';

// Keep in step with the <select> options in client/src/components/pages/Contact.js (CATEGORIES)
const OPTIONS = [
  'Blueprint Approvals',
  'DTCP Layouts & Approvals',
  '3D & 2D Designs',
  'Structural Designs',
  'Construction',
  'Estimation & Costing',
  'Document',
  'FMB (Sub Division)',
];

const FIELDS = { name: 100, email: 150, contact: 30, city: 100, village: 100, option: 60, plotSize: 50, timeline: 40, message: 2000 };
const REQUIRED = ['name', 'contact', 'city', 'option'];

export function parseEnquiry(body = {}) {
  const enquiry = {};
  for (const [field, max] of Object.entries(FIELDS)) {
    const value = body[field] ?? '';
    if (typeof value !== 'string') return { error: `${field} must be text` };
    if (value.length > max) return { error: `${field} is too long` };
    enquiry[field] = value.trim();
  }
  const missing = REQUIRED.filter((field) => !enquiry[field]);
  if (missing.length) return { error: `Missing required fields: ${missing.join(', ')}` };
  if (!OPTIONS.includes(enquiry.option)) return { error: 'Unknown category' };
  if (enquiry.email && !/^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/.test(enquiry.email)) {
    return { error: 'Invalid email address' };
  }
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

  router.post('/', limiter, async (req, res) => {
    // Hidden field that only bots fill in. Answer as if it worked and drop it.
    if (req.body?.website) return res.status(201).json({ status: 'sent' });

    const { enquiry, error } = parseEnquiry(req.body);
    if (error) return res.status(400).json({ error });

    if (!sendMail && !isMailConfigured(env)) {
      console.error('Enquiry not sent: SMTP settings are missing from server/.env');
      return res.status(503).json({ error: 'Enquiry service is not configured' });
    }

    try {
      const send = sendMail || createSmtpSender(env);
      await send(buildMail(enquiry, env));
      res.status(201).json({ status: 'sent' });
    } catch (err) {
      console.error('Enquiry not sent:', err.message);
      res.status(502).json({ error: 'Failed to send enquiry' });
    }
  });

  return router;
}
