# SAN Planners website: implementation report

**Status:** built and tested on a local computer. **Not deployed, not merged, not pushed.**

- Branch: `content-enhancement`
- Restore points: `6e746d5` (approved content) and `387857e` (before that work)

## Most urgent

**The live website publicly serves client drawings with names on them.** 24 original files are downloadable from `www.sanplanners.com`. Deploying this branch, or removing the files from the live site, needs your approval. See `PRIVACY_ASSET_AUDIT.md`.

## Where to look

| File | Contents |
| --- | --- |
| `../../CHANGELOG.md` | What changed |
| `CONTENT_AUDIT.md` | Page and service check, missing facts |
| `PRIVACY_ASSET_AUDIT.md` | Every affected image |
| `TESTIMONIAL_VERIFICATION.md` | The 20 testimonials to verify |
| `../seo/SEO_AUDIT.md` | Search engine checks |
| `TEST_REPORT.md` | Tests, speed results, what was not tested |
| `../DEPLOYMENT_CHECKLIST.md` | Hosting, email setup, rollback |

## Needed from management

1. Approval to fix the live site.
2. Client consent for the redacted drawings and house renders.
3. A hosting decision: the new server does not run on the current Vercel setup as it is.
4. SMTP sending account, with the App password typed into `server/.env`, and approval for one test enquiry.
5. Review of the privacy policy.
6. Testimonial proof and consent.
7. The company facts listed in `CONTENT_AUDIT.md`.
8. Disable or replace the old EmailJS keys, which remain in the Git history.

## Not done

- No test on a real phone, or in Safari or Firefox.
- No real email sent.
- Mobile speed is still above target, and performance scores could not be measured reliably.
- The "website enhancement master prompt" named in the approval was never received.
- The build tools still report security warnings; upgrading them is a separate task.

## Timing and commits

- Start: 2026-12-27 22:27:32 +0530
- End: 2026-12-27 23:33:42 +0530
- Duration: 66 minutes
- Commits: `6e746d5` (checkpoint), `d0cda50` (audit and enhancement)
- Tests: 15 of 15 server tests and 22 of 22 browser checks passed

## About page V2 and one-page Services (28 December 2026)

**Changed**
- About page rebuilt with its own hero, overview, story and timeline, vision, mission and purpose, values, verified counts, expertise, industries, team, method, capabilities, differentiators, coverage, quality and closing actions. Text is in `client/src/content/about.js`.
- Services page now holds the full content of all eight services, with jump buttons. Menu, footer and cards point to these sections. The separate service pages still exist for search engines and old links.

**Tested** (Chrome emulation at 360, 390, 768, 1024, 1440 and 1920 px)
- 15 of 15 server tests; production build compiled.
- Both pages: no sideways scrolling, broken images or skipped heading levels; one main heading.
- About page links, anchors, reduced motion and console checks passed. Jump links on Services land on the right section.
- One early 360 px run showed unrevealed items while the computer was at full load; two repeat runs were clean.

**Needs management**
- Confirm vision, mission, purpose, values, story and timeline wording.
- Timeline has no dates. Supply years if wanted.
- Years, projects, clients, team size and village or office counts are not shown until confirmed.
- Team qualifications, biographies, founder profile and software names are not shown until supplied.
- No approved photograph for Land and Layout Development; the card has a plain background.
- Testimonials stay hidden until verified.

**Timing:** start 2026-12-28 10:14:57 +0530, end 2026-12-28 10:53:47 +0530, 38 minutes (includes the one-page Services request and waiting on a slow build).

## One content, one page (28 December 2026)

- The ten separate service pages now redirect (301) to their sections on /services. This replaces the earlier note that they still exist.
- Home: removed the About block, portfolio preview, capabilities, coverage, FAQ and address bar.
- About: removed counts, expertise, industries, method, capabilities, differentiators, coverage, testimonials and its own closing block.
- Rule for new work: check other pages before adding a section, and link instead of copying.

## One-page Projects (28 December 2026)

- All galleries are sections of /projects. The old gallery addresses redirect there (301). Services and Projects are plain header links.
