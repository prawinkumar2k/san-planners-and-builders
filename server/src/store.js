// Everything the admin panel changes is kept here, apart from the code, so an
// update of the website never overwrites it.
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const DEFAULT_DATA = fileURLToPath(new URL('../data', import.meta.url));
const SEED_REVIEWS = new URL('./data/testimonials.json', import.meta.url);

export function createStore(env = process.env) {
  const dir = env.DATA_DIR || DEFAULT_DATA;

  const read = (name, fallback) => {
    const file = path.join(dir, name);
    return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : fallback();
  };

  // Written to a second file first, so a power cut cannot leave half a file
  const write = (name, value) => {
    mkdirSync(dir, { recursive: true });
    const file = path.join(dir, name);
    writeFileSync(`${file}.tmp`, JSON.stringify(value, null, 2));
    renameSync(`${file}.tmp`, file);
  };

  return {
    dir,
    edits: () => read('content.json', () => []),
    saveEdits: (edits) => write('content.json', edits),
    reviews: () => read('testimonials.json', () => JSON.parse(readFileSync(SEED_REVIEWS, 'utf8'))),
    saveReviews: (reviews) => write('testimonials.json', reviews),
  };
}
