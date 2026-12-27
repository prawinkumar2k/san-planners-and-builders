# SAN Planners website: implementation report

**Status:** built and tested on a local computer. **Not deployed.** Please review it before it goes live.

- Branch: `content-enhancement`
- Restore point (site before this work): commit `7ace2eb`
- The new work is not committed yet.

## 1. What changed

**Removed**
- Internship page, application section, menu links, footer link, job data and the job API. `/internship` now shows "Page not found".
- No Careers or Recruitment section was added.

**Removed because it is not yet verified**
- FAQ section, including the "30 to 60 working days" answer.
- Counters for experience, projects and clients.
- Village and office counts such as "143+".
- "Enquiry: 24/7 Available".
- "Terms & Condition" page. It only repeated the privacy policy, so its address now opens the privacy policy.

**Content**
- Home, About, Services, Projects, Service Zones and Contact use the approved text.
- All eight services have a description, sub-services, process, documents to keep ready and benefit. 2D and 3D design have their own pages.
- Team shows names and roles only.
- The privacy policy was rewritten to match what the site does. **Management should read it.**

**Design and use**
- New header menu that works with mouse and keyboard, and a new phone menu.
- Consistent headings, spacing and reading width. SAN colours and logo are unchanged.
- Project galleries with a photo count, small preview images and a full-screen viewer (arrow keys and Escape work).

**Enquiry form**
- Clear message under each wrong field, and the typed details are kept if sending fails.
- Hidden spam trap, a privacy note and the chosen service filled in from service pages.

**Search, accessibility and speed**
- A title and description for every page, sitemap, robots file and local business data.
- "Page not found" pages now tell search engines they are missing.
- "Skip to content" link, visible keyboard focus, form labels and reduced-motion support.
- Smaller images and pages that load only when opened. Gallery previews total about 3 MB, compared with 35 MB for the full photos.

**Security**
- Updated server packages. The server audit went from 5 issues (1 critical) to 0.

## 2. Test results

| Check | Result |
| --- | --- |
| Automated server tests | 9 of 9 passed |
| Production build | Compiled with no warnings |
| 14 main pages at phone (390 px) and desktop (1366 px) width | No sideways scrolling, no broken images found, one main heading each |
| Desktop menu, phone menu, gallery viewer | Worked |
| Contact form with missing fields | Showed the right errors |
| Contact form with test details | Showed "Enquiry service is not configured" (expected, see below) |

The width check ran before two small final style changes (home headline and phone header). The phone header was checked again by eye.

**Not tested:** a real phone, browsers other than Chrome, a screen reader, a speed score tool, and delivery of a real email.

## 3. Must be done before going live

1. **Email is not set up.** `SMTP_USER` and `SMTP_PASS` in `server/.env` are empty, so enquiries are not delivered. Fill them in, restart the server and send one test enquiry.
2. **Hosting must run the Node server** (`npm run build`, then `npm start`). Static file hosting alone will not run the form or galleries.
3. **Check the website address.** `https://sanplanners.com` is used for search engines.
4. **Check client privacy in the galleries.** At least one blueprint drawing shows neighbouring landowners' names, the survey number and the site location. The other drawings have not been checked.
5. **Check the testimonials.** The 20 testimonials already on the site were kept. Please confirm they are real and the people agreed to be named.

## 4. Waiting for management

The full list is in `drafts/to-confirm.md`. Main items:

- Official company name: "SAN Planners & Designers" or "SAN Planners & Building Designs". The site currently uses both.
- Founding details, vision, mission, team qualifications and company figures.
- Service timelines, deliverables and FAQ answers.
- Verified project case studies. The template in `drafts/case-studies.md` is unpublished.
- The office map pin is labelled "SAN Technovation".

## 5. Notes

- The "website enhancement master prompt" mentioned in the approval was not received. The work follows the approval instructions and the approved content draft.
- The unused Tamil translation files were removed. Translation was already switched off.
- The website's build tools still report security warnings. These tools are used to build the site. Upgrading them is a separate task.
