# Performance

**Local laboratory figures**, headless Chrome on a busy development PC, no network or CPU slowdown. They are not real visitor data and not Lighthouse scores.

| Page | Mobile LCP ms (before / after) | Desktop CLS (before / after) | Mobile download KB (before / after) | Words in first HTML (before / after) |
|---|---|---|---|---|
| / | n/a / 1272 | 0.001 / 0.136 | 926 / 932 | 0 / 569 |
| /about | 328 / 588 | 0.252 / 0.001 | 627 / 659 | 0 / 780 |
| /services | 196 / 604 | 0.007 / 0.026 | 635 / 646 | 0 / 3394 |
| /projects | 316 / 256 | 0.03 / 0.032 | 886 / 889 | 0 / 273 |
| /service-zones | 204 / 932 | 0.006 / 0.116 | 515 / 519 | 0 / 294 |
| /contact | 208 / 396 | 0.026 / 0.026 | 534 / 538 | 0 / 364 |
| /privacy-policy | 192 / 280 | 0.002 / 0.026 | 545 / 549 | 0 / 465 |

- LCP varies a lot between runs on this PC; treat it only as "within the 2.5 s target locally".
- CLS also varies: between runs the home page read 0 to 0.14 and service zones 0.002 to 0.12 on desktop (target 0.1). The likely causes are web fonts and late photos; recheck on the live site.
- INP cannot be measured without real interaction.
- After going live, use PageSpeed Insights and the Core Web Vitals report in Search Console.
