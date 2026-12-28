# SEO audit

Start: 2026-12-28 16:47. End: 2026-12-28 17:14. Duration: about 27 minutes, including waiting on builds and tests.
Checkpoint: git tag `seo-checkpoint` (commit 0192a57). Implementation commit: `5570ff0`.

## Setup found
React single-page app (Create React App) with an Express server that filled in titles per page. Seven public pages: home, about, services, projects, service zones, contact, privacy policy. Old service and gallery addresses redirect to page sections. `/internship` returns 410.

## Issues found, and what was done
| Issue | Fix |
|---|---|
| First HTML had no page text, headings or links on any page | Pages are pre-rendered at build time |
| robots.txt blocked all of `/api/`, including gallery data Google needs to draw the page | Only `/api/enquiries` is blocked |
| About page layout jumped (CLS 0.25 on desktop) | Loading area now keeps full height |
| Any host name (IP, preview) could be indexed | Other hosts send `X-Robots-Tag: noindex`; bare domain redirects to www |
| `/about/` and `/about` both answered | Trailing slash redirects |
| Few structured data types; no Twitter fields or robots tag | Added |
| No analytics support | Added, off until an ID is set and the visitor agrees |
| Little linking between services, galleries and areas | Added |
| Two brand names | "SAN Planners & Building Designs" everywhere; old name kept as an alternate name in structured data |

Already fine before: unique titles and descriptions, canonical URLs, sitemap, 404 and 410 codes, alt attributes, one H1 per rendered page, compression and caching.

## Not done, and why
- **Lighthouse:** not installed; it was not downloaded without permission. Speed was measured with Chrome instead (see SEO_PERFORMANCE_REPORT.md).
- **Real search demand, rankings, impressions:** no Search Console or Keyword Planner access.
- **Location pages:** there is no unique information per town yet, so none were created.
- **Separate service pages:** the site keeps all services on one page, as requested earlier. This limits how well each service can rank.
- **"Deliverables" per service and project case studies:** need facts from the company.

## Needs the company
Confirmed by the company on 2026-12-28: the name "SAN Planners & Building Designs", work in Coimbatore, Salem and Namakkal, "25+ years" and "100+ projects". Still to confirm: map pin, opening hours, phone numbers, and an engineer's review of service text.
