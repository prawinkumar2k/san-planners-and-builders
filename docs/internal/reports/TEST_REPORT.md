# Test report

Date: 27 December 2026. Local production build served by the Node server. **Nothing was deployed and no real email was sent.**

## Summary

| Test | Result |
| --- | --- |
| Automated server tests (`npm test`) | 15 of 15 passed |
| Production build (`npm run build`) | Compiled successfully |
| Server dependency audit | 0 vulnerabilities |
| Width check: 22 pages at 360, 390, 768, 1024, 1440, 1920 px | No sideways scrolling, broken images, missing alt text or console errors; one main heading each. See note 1 |
| Image shape check: 720 image views at 3 widths | None stretched; gallery tiles are 4:3 |
| Browser interaction checks | 22 of 22 passed |

**Note 1:** a few gallery tiles were flagged as "clipped" by a few pixels. The check ran while their entrance animation was still moving.

## What the automated tests cover

Health and unknown routes; testimonials shown only when verified and consented; gallery order; video list; sending through a local mock mail server; missing configuration and failed delivery; rejected mail login without leaking details; bad phone numbers, link spam and header injection; limits per visitor and in total; the hidden bot field; unique titles and sitemap; withheld files absent; redirects, 410, 404, security headers and breadcrumbs.

## Browser interaction checks

Header menu opens and closes with Escape; phone menu opens, navigates and closes; gallery viewer opens, moves and closes; empty form shows four errors and moves focus; with email unconfigured the form shows a failure message and keeps the typed details; map loads only on click; three redirects; internal links; heading order; drawings animate, and stay visible with reduced motion.

The success message was **not** tested in a browser, because email is not configured. The sending path is covered by the mock mail test.

## Faults found and fixed in this round

| Fault | Fix |
| --- | --- |
| Desktop logo stretched | Corrected the size attributes and CSS |
| Gallery and card images far too tall on narrow tiles | One CSS rule so size attributes only reserve space |
| Home drawings invisible with reduced motion | Shown without animation |
| Small menu arrow buttons | Enlarged |
| Canonical address without `www` | Changed to the live address |

## Lighthouse (version 13.9.1, local server)

"Before" is commit `6e746d5`, measured once. "After" is the middle value of 3 runs, taken before the last small text and domain changes. A = accessibility, BP = best practices.

| Page | Device | Performance before → after | Largest content (s) | Download (KB) | A | BP | SEO |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | mobile | 67 → 52 | 26.5 → 5.0 | 8057 → 1061 | 100 → 100 | 100 → 100 | 100 → 100 |
| Home | desktop | 77 → 62 | 4.1 → 1.1 | 4679 → 1833 | 96 → 100 | 100 → 100 | 100 → 100 |
| About | mobile | 67 → 46 | 21.2 → 4.5 | 6287 → 988 | 98 → 100 | 100 → 100 | 100 → 100 |
| About | desktop | 88 → 91 | 2.1 → 1.1 | 2671 → 989 | 94 → 100 | 100 → 100 | 100 → 100 |
| Blueprint Approvals | mobile | 39 → 50 | 21.2 → 4.3 | 6369 → 908 | 100 → 100 | 100 → 100 | 100 → 100 |
| Blueprint Approvals | desktop | 69 → 65 | 2.0 → 0.8 | 2428 → 908 | 96 → 100 | 100 → 100 | 100 → 100 |
| Interior gallery | mobile | 36 → 49 | 22.2 → 4.2 | 6967 → 1666 | 100 → 100 | 100 → 100 | 100 → 100 |
| Interior gallery | desktop | 70 → 64 | 2.2 → 0.8 | 3026 → 1666 | 96 → 100 | 100 → 100 | 100 → 100 |
| Contact | mobile | 37 → 54 | 21.9 → 4.0 | 6723 → 820 | 100 → 100 | 100 → 100 | 100 → 100 |
| Contact | desktop | 77 → 63 | 1.8 → 0.8 | 2790 → 820 | 96 → 100 | 100 → 100 | 100 → 100 |

**The performance score is not reliable here.** It depends heavily on blocking time, which ranged from 2 ms to 9,585 ms between runs of the same build, because the computer was busy with other programs. Some runs gave no score and were left out. Some lower "after" scores may hide a real cost from the animations; this cannot be told from these runs. Repeat on an idle computer or on the deployed site. Download size and content load time were much steadier and improved on every page. Mobile content still loads in about 4 to 5 seconds, above the 2.5 second target.

## Not tested

- A physical phone or tablet. All phone widths are browser emulation in Chrome.
- Safari, Firefox and Edge.
- A screen reader.
- Real email delivery.
- The live hosting, HTTPS and reverse proxy.

## Screenshots

Before and after images are in `private-originals/screenshots/` on this computer. They are not in Git because the "before" images show the unredacted drawings.
