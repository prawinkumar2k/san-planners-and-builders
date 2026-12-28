# Deployment checklist

For: whoever deploys the site, and SAN management. Nothing has been deployed, pushed or changed on the live hosting.

## Current hosting

A read-only check shows `www.sanplanners.com` is served by **Vercel** (`sanplanners.com` redirects to `www`). The live site is the old front-end-only version, which sent forms through EmailJS.

The new version has a Node server. It provides the enquiry email, gallery lists, testimonials, page titles, redirects and the 404 page. Publishing only `client/build` would leave the form and galleries not working.

| Requirement | Vercel as used today | A Node host (VPS or app platform) |
| --- | --- | --- |
| Long-running Node server | No. Needs the server adapted to Vercel Functions, which has not been done or tested | Yes |
| Environment variables | Yes | Yes |
| Outgoing SMTP | Check the current rules for your plan | Check: some hosts block ports 465 and 587 |
| HTTPS | Yes | Set up with the platform or a reverse proxy |
| Page routing and API on one address | Needs configuration | Built into the server |
| Process restart and logs | Managed | Use a process manager or the platform's |
| Rate limits kept in memory | Not reliable across function instances | Works with one server instance |

**Recommended:** run the server on a Node host with one instance. Choosing or paying for hosting needs your approval. Account settings, plan and DNS were not inspected.

## Before deploying: approvals

- [ ] Privacy policy reviewed and approved
- [ ] Blueprint client consent, or blueprint gallery hidden
- [ ] Hosting choice
- [ ] Permission to merge `content-enhancement` into `main`. If Vercel deploys from `main` automatically, merging publishes the site
- [ ] Company name, page text not in the draft, and map pin (reports/CONTENT_AUDIT.md)

## Email setup

1. In the Google account that will send the mail, turn on 2-Step Verification and create an App password.
2. Copy `server/.env.example` to `server/.env` if it does not exist. Never commit it.
3. Fill in `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER=` the sending address, `SMTP_PASS=` the App password, `MAIL_TO=` the office address. Type the password yourself; do not send it in chat.
4. Restart the server. The warning "Email is NOT configured" must be gone.
5. With approval of the recipient, send one test enquiry and check that it arrives, including the spam folder.

## Server settings

| Variable | Value |
| --- | --- |
| `PORT` | Given by the host, or 5080 |
| `SITE_URL` | `https://www.sanplanners.com` |
| `TRUST_PROXY` | `1` behind one reverse proxy. Without it all visitors may share one rate limit |
| `ENQUIRY_HOURLY_LIMIT` | Optional, default 60 |
| `CLIENT_ORIGIN` | Only if the site and API are on different addresses |

## Steps

1. `npm ci`
2. `npm test` (all must pass)
3. `npm run build`
4. `npm start` under a process manager that restarts it. Keep its output as the error log.
5. Put HTTPS in front, forwarding `Host`, `X-Forwarded-For` and `X-Forwarded-Proto`.
6. Try it on a temporary address first. Check the home page, a service page, a gallery, `/internship` (410), a made-up address (404), `/api/health` and one approved test enquiry.
7. Only then point the domain to it.

## After going live

- [ ] Old drawing addresses under `/static/media/` no longer return images
- [ ] Old Vercel deployments that still serve those files are removed, or access to them is blocked (they keep their own addresses)
- [ ] Sitemap submitted in Google Search Console, and removal requested for old image addresses
- [ ] EmailJS keys disabled or rotated. Old keys are in the Git history
- [ ] Test on a real Android phone and an iPhone

## Rollback

1. Keep the current Vercel deployment until the new site has been checked for a few days.
2. To roll back, point the domain back, or promote the previous deployment in Vercel.
3. To roll back code, deploy commit `9442498` (the current `main`).

**Rolling back to the old version puts the unredacted drawings back online.** If possible, fix the new version or hide the galleries instead.
