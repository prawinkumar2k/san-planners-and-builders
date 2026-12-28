# Structured data

| Type | Where | Source of facts |
|---|---|---|
| LocalBusiness (with PostalAddress, opening hours, ContactPoint, offer catalog, founder, social links) | every page | website content and group details supplied |
| WebSite, WebPage / AboutPage / ContactPage / CollectionPage | every public page | page titles and descriptions |
| BreadcrumbList | every page except home | page names |
| Service (8) | /services | service sections |

Not added: ratings and reviews (none verified), FAQ markup (Google limits FAQ rich results to a few kinds of site), ImageObject, map coordinates (pin not confirmed).

Checked: every block parses as JSON. **Not yet checked** with Google's Rich Results Test or the Schema.org validator, which need a public address. Rich results are never guaranteed.
