> Older report. For the current state see SEO_AUDIT.md and the other SEO_ files.

# SEO report

Date: 27 December 2026. Checked on a local production build, not on the live domain.

## Results

| Item | Result |
| --- | --- |
| Page titles and descriptions | 21 pages, all unique (automated test) |
| Canonical URLs | Set per page by the server. **Fixed:** now `https://www.sanplanners.com`, the address the live domain redirects to |
| Heading hierarchy | One main heading per page. No skipped levels on the 11 pages checked |
| robots.txt and sitemap.xml | Present. The sitemap matches the page list |
| Open Graph and Twitter | Title, description, address and a 1200x630 image |
| Image alt text | Every image has the attribute. Gallery photos are numbered by category; decorative images are empty |
| Structured data | Local business data, plus breadcrumbs on inner pages. Not checked with Google's validator (needs a public address) |
| Internal links | 21 links collected from 8 pages, all resolve |
| Redirects | `/terms-condition` to `/privacy-policy` (301). `/project-dtcp` and `/project-fmb` to the service pages (302, temporary) |
| Removed Internship page | `/internship` answers 410 with "noindex"; not in the sitemap or menus |
| Unknown addresses | 404 page with a real 404 status and "noindex" |
| Crawlable navigation | Menus use normal links |
| Lighthouse SEO score | 100 on the 5 pages measured |

## Limits

- Titles, descriptions and status codes come from the server. **Page text needs JavaScript.** Google can run it; some other crawlers cannot. Pre-rendering would solve this and is a separate task.
- These features need the Node server. Static hosting will not provide them.
- After deployment: submit the sitemap in Search Console and check the structured data.

## Page list

| Address | Title | Description |
| --- | --- | --- |
| `/` | SAN Planners & Designers, Perundurai \| Approvals, DTCP and Design | Building plan approvals, DTCP layouts, design, structural engineering and construction management in Perundurai, Erode. |
| `/about` | About Us \| SAN Planners & Designers | Our team, history and approach to planning, structural design and civil engineering. |
| `/services` | Building Services in Perundurai and Erode \| SAN Planners | Approvals, design, structure, construction, estimation and land records. |
| `/blueprint-approvals` | Building Plan Approval in Erode \| SAN Planners | Drawings, documents and follow-up for building plan approval. |
| `/dtcp-layout` | DTCP Layout Approval in Erode \| SAN Planners | Residential and industrial layout planning and DTCP approval support. |
| `/design` | 2D and 3D Building Design \| SAN Planners | Floor plans, elevations and 3D views of your building. |
| `/design-2d` | 2D Plans, Elevations and Vastu Design \| SAN Planners | Floor plans, elevations, Vastu plans, plumbing and electrical drawings. |
| `/design-3d` | 3D Elevation, Interior and Exterior Design \| SAN Planners | 3D visualisation and walkthroughs for homes and commercial buildings. |
| `/structural-design` | Structural Design Services \| SAN Planners | Foundation, beam and frame design for residential, commercial and industrial buildings. |
| `/construction` | Construction Management in Perundurai \| SAN Planners | Project management, consulting, procurement and site supervision. |
| `/estimation` | Estimation, Costing and Valuation \| SAN Planners | Building valuation, bank estimations and budget planning. |
| `/documentation` | EC, Patta and Property Documents \| SAN Planners | Online EC, patta name transfer, SRO deed copy and NEC. |
| `/fmb` | FMB, Land Survey and Subdivision \| SAN Planners | FMB drafting, topo sketches, land surveying and subdivision. |
| `/projects` | Our Building and Design Projects \| SAN Planners | Blueprint, layout, interior, exterior, 2D and FMB work. |
| `/project-blueprint` | Blueprint Projects \| SAN Planners | Gallery of blueprint work. |
| `/project-interior` | Interior Design Projects \| SAN Planners | Gallery of interior designs. |
| `/project-exterior` | Exterior Design Projects \| SAN Planners | Gallery of exterior designs. |
| `/project-2d` | 2D Design Projects \| SAN Planners | Gallery of 2D drawings. |
| `/service-zones` | Service Areas in Erode District \| SAN Planners | Taluks, sub-registrar offices, town panchayats and villages we serve. |
| `/contact` | Contact SAN Planners, Perundurai | Call, message or visit us to discuss your plot. |
| `/privacy-policy` | Privacy Policy \| SAN Planners | How we handle the details you send us. |
