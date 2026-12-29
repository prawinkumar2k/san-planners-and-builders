import { existsSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { Router } from 'express';

export const MEDIA_DIR = fileURLToPath(new URL('../../media', import.meta.url));

// URL slug -> folder under media/projects and label used for image titles
const CATEGORIES = new Map([
  ['blueprint', { folder: 'blueprint', label: 'Blueprint' }],
  ['dtcp', { folder: 'DTCP', label: 'DTCP' }],
  ['interior', { folder: 'interior', label: 'Interior Design' }],
  ['exterior', { folder: 'exterior', label: 'Exterior Design' }],
  ['2d', { folder: '2d', label: '2D Design (Vastu Plan)' }],
  ['fmb', { folder: 'FMB', label: 'FMB' }],
]);

const IMAGE = /\.(jpe?g|png|webp|gif)$/i;
const byNumber = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

const router = Router();

// The folder is read on each request, so new photos appear without a rebuild or restart.
router.get('/:category', async (req, res, next) => {
  const category = CATEGORIES.get(req.params.category);
  if (!category) return res.status(404).json({ error: 'Unknown project category' });

  try {
    const files = await readdir(path.join(MEDIA_DIR, 'projects', category.folder));
    const images = files
      .filter((file) => IMAGE.test(file))
      .sort(byNumber.compare)
      .map((file, i) => {
        const small = `${path.parse(file).name}.jpg`;
        const hasSmall = existsSync(path.join(MEDIA_DIR, 'thumbs', category.folder, small));
        return {
          img: `/media/projects/${category.folder}/${encodeURIComponent(file)}`,
          // Small copy for the grid. Without one the full photo is used.
          thumb: hasSmall ? `/media/thumbs/${category.folder}/${encodeURIComponent(small)}` : undefined,
          // Screen sized copy for banners and the home page reel
          web: existsSync(path.join(MEDIA_DIR, 'web', category.folder, small))
            ? `/media/web/${category.folder}/${encodeURIComponent(small)}`
            : undefined,
          title: `${category.label} Image ${i + 1}`,
        };
      });
    res.json(images);
  } catch (err) {
    next(err);
  }
});

export default router;
