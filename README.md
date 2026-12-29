# SAN Planners & Building Designs

Website of SAN Planners & Building Designs, Perundurai: a React client and an Express API server.

Documents are in [docs/](docs/README.md).

```
client/   React app (Create React App)
  public/    files served as they are
  scripts/   pre-rendering after the build
  src/       components (pages, blocks, layout, fx), content, css, assets
server/   Express API
  media/projects/<category>/   project photos
  src/data/                    testimonials (JSON)
  test/                        API and built-site tests
tools/    SEO check, keyword list and blueprint clean-up scripts
docs/     deployment guide, change log, content drafts
brand/    original logo files
```

## Setup

Requires Node 18 or newer.

```bash
npm install
cp server/.env.example server/.env   # then fill in the SMTP values
```

Enquiries are emailed over SMTP. Setup steps are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Tests use a local mock mail server, so they never send real email.

## Scripts

Run these from the project root.

| Command | What it does |
| --- | --- |
| `npm run dev` | Server on port 5080 and client on port 3000 |
| `npm run build` | Builds the client into `client/build` |
| `npm start` | Runs the server, which also serves `client/build` if it exists |
| `npm test` | Server API tests (run `npm run build` first to include the built-site checks) |

## API

| Method | Path | Returns |
| --- | --- | --- |
| GET | `/api/health` | Server status |
| GET | `/api/testimonials` | Testimonials that are verified and have consent |
| GET | `/api/projects/:category` | Photos for `blueprint`, `dtcp`, `interior`, `exterior`, `2d` or `fmb` |
| GET | `/api/content` | Text changed in the admin panel |
| various | `/api/admin/*` | Admin panel (password needed) |
| POST | `/api/enquiries` | Sends a contact form enquiry (5 per 15 minutes per IP, 60 per hour in total) |

## Admin panel

Open `/admin` to change text (English and Tamil), phone numbers, pictures, project photos, videos and client reviews.

After signing in, **Edit on the website** shows the normal pages: tap any text or picture to change it. Use `/admin` for photos, videos, reviews, list items and anything not visible on a page.

**Switch it on:** in `server/.env` add `ADMIN_PASSWORD=` followed by your own password of at least 10 characters, then restart the server. Use `https` on the live site.

- Changes are kept in `server/data/` on the server, apart from the code. Removed photos move to `server/data/trash/`. **Back up `server/data/` and `server/media/`.**
- Visitors see text changes on their next page load. Run `npm run build` to put them in the pre-rendered copy too.
- Not editable there: the logo, page layout and colours, and the business details for Google in `client/public/index.html`.

## Editing content

- **Project photos:** add or remove files in `server/media/projects/<category>/`. They are listed in filename order. No rebuild or restart is needed.
- **Testimonials:** edit `server/src/data/testimonials.json`. Set `authenticityVerified` and `publishConsent` to `true` only with proof, then restart the server.
- **Blueprint drawings:** never add an original sheet to `server/media/`. Put it in `private-originals/projects/blueprint/`, add its safe areas to `tools/sanitize_blueprints.py`, run it and check the result by eye.
- **Hero photos:** 1280 px copies live in `server/media/web/`.
- **DTCP and FMB galleries:** held back by `WITHHELD` in `client/src/content/site.js`.

## Deployment

**One server (simplest):** run `npm install`, `npm run build`, then `npm start` on a Node host, with the variables from `server/.env.example` set.

**Separate hosts:** build the client with `REACT_APP_API_URL` set to the server's URL, and set `CLIENT_ORIGIN` on the server to the client's URL. The client host must serve `index.html` for unknown paths.

## Website content

- Service text: `client/src/content/services.js`. Menu, contact details and project categories: `client/src/content/site.js`.
- Page titles and descriptions: `client/src/content/seo.json` (used by the app and the server).
- Unverified content waits in `docs/content-drafts/` and is not published.
- New project photos appear automatically. For a faster grid, add a small JPG with the same name in `server/media/thumbs/<folder>/`.
- Set `SITE_URL` in `server/.env` if the site address is not https://www.sanplanners.com (also update `robots.txt`, `sitemap.xml` and `index.html`).
