import { readFileSync } from 'node:fs';
import { Router } from 'express';

const load = (name) => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url), 'utf8'));

const testimonials = load('testimonials');

const router = Router();

router.get('/testimonials', (req, res) => res.json(testimonials));

export default router;
