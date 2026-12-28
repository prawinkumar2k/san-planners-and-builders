import { readFileSync } from 'node:fs';
import { Router } from 'express';

const testimonials = JSON.parse(readFileSync(new URL('../data/testimonials.json', import.meta.url), 'utf8'));

// A review is public only when management has set both flags to true
export const publishable = (list) =>
  list
    .filter((t) => t.authenticityVerified === true && t.publishConsent === true)
    .map(({ authenticityVerified, publishConsent, ...review }) => review);

const router = Router();

router.get('/testimonials', (req, res) => res.json(publishable(testimonials)));

export default router;
