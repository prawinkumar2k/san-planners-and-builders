# Deployment

The site needs a host that runs a Node server. Publishing only `client/build` leaves the form, galleries, redirects and search data not working.

## Email
1. In the Google account that sends the mail, turn on 2-Step Verification and create an App password.
2. Copy `server/.env.example` to `server/.env`. Never commit it.
3. Fill in `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER`, `SMTP_PASS` and `MAIL_TO`.
4. Restart the server and send one test enquiry to yourself.

## Server settings
| Variable | Value |
| --- | --- |
| `PORT` | Given by the host, or 5080 |
| `SITE_URL` | `https://www.sanplanners.com` |
| `TRUST_PROXY` | `1` behind one reverse proxy |
| `ADMIN_PASSWORD` | Your own password, 10 characters or more. Switches on `/admin` |

The admin panel writes to `server/data/` and `server/media/`. The host must keep these files after a restart or a new deploy, and they need backups.

## Steps
1. `npm ci`
2. `npm run build`
3. `npm test`
4. `npm start` under a process manager.
5. Put HTTPS in front, forwarding `Host`, `X-Forwarded-For` and `X-Forwarded-Proto`. **With a wrong `Host`, search engines are told not to index the site.**
6. Check the home page, a gallery, a made-up address (404) and `/api/health`.

## Search and analytics
- Submit `/sitemap.xml` in Google Search Console.
- For Google Analytics, set `REACT_APP_GA_ID` in `client/.env` before building.
