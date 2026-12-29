import { Router } from 'express';

// A review is public only when management has set both flags to true
export const publishable = (list) =>
  list
    .filter((t) => t.authenticityVerified === true && t.publishConsent === true)
    .map(({ authenticityVerified, publishConsent, ...review }) => review);

export default function contentRoutes(store) {
  const router = Router();

  router.get('/testimonials', (req, res) => res.json(publishable(store.reviews())));

  // Text changed in the admin panel. The website applies it over its own text.
  router.get('/content', (req, res) => res.set('Cache-Control', 'no-cache').json(store.edits()));

  return router;
}
