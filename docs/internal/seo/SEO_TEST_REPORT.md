# Test report

- `npm run build`: compiled, 7 pages pre-rendered.
- `npm test`: 17 of 17 passed (two new tests for indexing rules and pre-rendering).
- `node tools/seo-check.mjs http://localhost:5093 --browser`: no problems. It checks status codes, unique titles and descriptions, canonical URLs, robots tags, structured data parsing, H1 and heading order, alt attributes, internal links and section anchors, console errors on mobile and desktop, 404, 410 and removed internship content.

Not tested: real phones, Safari and Firefox, analytics with a real ID (none supplied), the live domain, and Google's own testing tools.

Run again after any change: `npm run build`, `npm test`, start the server, then the command above.
