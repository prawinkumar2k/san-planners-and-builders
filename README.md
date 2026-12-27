# SAN Planners & Designers

A React client and an Express API server.

```
client/   React app (Create React App)
server/   Express API
  media/projects/<category>/   project photos
  src/data/                    testimonials (JSON)
```

## Setup

Requires Node 18 or newer.

```bash
npm install
cp server/.env.example server/.env   # then fill in the SMTP values
```

Enquiries are emailed over SMTP. For Gmail, turn on 2-Step Verification and use an App password as `SMTP_PASS`. Some hosts block ports 465 and 587.

## Scripts

Run these from the project root.

| Command | What it does |
| --- | --- |
| `npm run dev` | Server on port 5080 and client on port 3000 |
| `npm run build` | Builds the client into `client/build` |
| `npm start` | Runs the server, which also serves `client/build` if it exists |
| `npm test` | Server API tests |

## API

| Method | Path | Returns |
| --- | --- | --- |
| GET | `/api/health` | Server status |
| GET | `/api/testimonials` | Client testimonials |
| GET | `/api/projects/:category` | Photos for `blueprint`, `dtcp`, `interior`, `exterior`, `2d` or `fmb` |
| POST | `/api/enquiries` | Sends a contact form enquiry (limited to 5 per 15 minutes per IP) |

## Editing content

- **Project photos:** add or remove files in `server/media/projects/<category>/`. They are listed in filename order. No rebuild or restart is needed.
- **Testimonials:** edit the JSON file in `server/src/data/`, then restart the server.

## Deployment

**One server (simplest):** run `npm install`, `npm run build`, then `npm start` on a Node host, with the variables from `server/.env.example` set.

**Separate hosts:** build the client with `REACT_APP_API_URL` set to the server's URL, and set `CLIENT_ORIGIN` on the server to the client's URL. The client host must serve `index.html` for unknown paths.

## Website content

- Service text: `client/src/content/services.js`. Menu, contact details and project categories: `client/src/content/site.js`.
- Page titles and descriptions: `client/src/content/seo.json` (used by the app and the server).
- Unverified content waits in `drafts/` and is not published.
- New project photos appear automatically. For a faster grid, add a small JPG with the same name in `server/media/thumbs/<folder>/`.
- Set `SITE_URL` in `server/.env` if the site address is not https://sanplanners.com (also update `robots.txt`, `sitemap.xml` and `index.html`).
