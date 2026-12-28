# Changelog: `content-enhancement`

## Since commit `6e746d5`

**Privacy**
- Rebuilt all 17 blueprint images with drawing areas only.
- Removed DTCP, FMB and one road map image, with their gallery pages.
- Testimonials are hidden until verified and consented.
- Privacy policy updated. Google Fonts removed. The map loads only on request.

**Enquiry form and server**
- Stronger validation, spam and rate limits, clearer error messages, safer logs.
- Security headers, compression, caching, redirects, 410 and 404 handling.
- Tests grew from 9 to 15.

**Design**
- Image reveal and hover effects, loading placeholders, reduced-motion support.
- Removed repeated blocks and stock team photos; more SAN renders used.
- Fixed logo, image proportion and drawing display faults.

**Speed**
- Much smaller hero images, loader logo and fonts.

**SEO and content**
- Per-page social tags and breadcrumbs; canonical address now uses `www`.
- Service names match across menu, page titles and form; one company name in text.

## Earlier on this branch

- `387857e`: restore point before the content work.
- `6e746d5`: approved content, eight service pages, new menu, galleries, Internship removed.

## Homepage sections

- New hero wording; company highlights, expanded About, industries, why choose SAN, portfolio preview, technical capabilities, service coverage and FAQ sections.
- Process changed to "From Concept to Completion"; closing call to action reworded.

## Longer page content

- Every service page now has "About this service", "When you need it" and common questions.
- About page has a fuller history note, "How we approach a project" and the sectors served.

## About page V2 and one-page Services

See IMPLEMENTATION_REPORT.md.

## One content, one page (28 December 2026)

- The ten separate service pages now redirect (301) to their sections on /services. This replaces the earlier note that they still exist.
- Home: removed the About block, portfolio preview, capabilities, coverage, FAQ and address bar.
- About: removed counts, expertise, industries, method, capabilities, differentiators, coverage, testimonials and its own closing block.
- Rule for new work: check other pages before adding a section, and link instead of copying.

## One-page Projects (28 December 2026)

- All galleries are sections of /projects. The old gallery addresses redirect there (301). Services and Projects are plain header links.

## Service Zones as one plain link (2026-12-28)

- The header "Service Zones" item has no dropdown; it opens the single Service Zones page.
- Added jump buttons for the eight lists on that page.
- Removed the now unused dropdown code and styles.

## Alignment and order (2026-12-28)

- Home service cards now match the width of the other sections.
- Home and About section headings share one style.
- Service Zones lists are an even card grid.
- About: quality section moved above the team.
- Projects order: exterior, interior, 2D, blueprint.

## Service tips (2026-12-28)

- Added a "Good to know" list to each of the 8 services. No links to outside websites.
- No fees, size limits or deadlines are quoted. An engineer should check the text.

## Card animations (2026-12-28)

- Cards twist and flip in as they scroll into view, tilt toward the mouse and shine on hover.
- Gallery photos, icons, buttons and jump chips have new hover motion.
- All of it is off for visitors who ask for reduced motion.

## New look and single Contact Us (2026-12-28)

- Fonts: Sora for headings and Manrope for text, loaded from the jsDelivr CDN.
- New navy, amber and off-white theme with sharper cards and buttons.
- The desktop header shows Contact Us once, as the button.
- Removed the "Meet Our Team" section from About, as requested.

## Home top section (2026-12-28)

- Removed the social media icons beside "Discuss your project". The footer links remain.

## Checklist and converter (2026-12-28)

- Each service has a tick list of papers with a "Send my list" WhatsApp button.
- Contact page has a plot size converter.

## Founder and SAN Group on About (2026-12-28)

- Added a founder profile with career journey, and the three group companies with SAN Planners highlighted.
- Details and images were supplied by the company. Confirm "25+ years" and "100+ projects" before going live.

## Brand name and search details (2026-12-28)

- One name everywhere: SAN Planners & Building Designs.
- New page titles and descriptions with services and places.
- Fuller business details for search engines; a short summary for visitors without scripts.

## Full SEO work (2026-12-28)

- Real page text in the first HTML, richer structured data, one indexable address, consent-based analytics support, internal links.
- Keyword list (513) as CSV and PDF, and SEO reports.

## Folder clean-up (2026-12-28)

- Documents moved into `docs/`, logo originals into `brand/`; unused images and files removed.
- Coimbatore, Salem and Namakkal added as service areas (confirmed by the company, as were "25+ years" and "100+ projects").
