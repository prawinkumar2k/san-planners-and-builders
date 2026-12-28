import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { Router } from 'express';
import { MEDIA_DIR } from './projects.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const files = await readdir(path.join(MEDIA_DIR, 'videos'));
    res.json(
      files
        .filter((file) => /\.(mp4|webm)$/i.test(file))
        .sort()
        .map((file) => ({
          src: `/media/videos/${encodeURIComponent(file)}`,
          title: path.parse(file).name.replace(/[-_]+/g, ' '),
        }))
    );
  } catch (err) {
    if (err.code === 'ENOENT') return res.json([]);
    next(err);
  }
});

export default router;
