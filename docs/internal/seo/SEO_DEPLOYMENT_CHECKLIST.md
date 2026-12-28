# SEO deployment checklist

Do not deploy without approval.

## Before
- [ ] Hosting that runs the Node server. Static-only hosting would lose titles, content and redirects
- [ ] The proxy forwards the real `Host` header, and `TRUST_PROXY=1` is set. **If Host is wrong the whole site is sent as noindex**
- [ ] `SITE_URL=https://www.sanplanners.com`

## Right after
- [ ] `curl -I https://www.sanplanners.com/` shows **no** `X-Robots-Tag`
- [ ] `https://sanplanners.com/` redirects to www
- [ ] `/sitemap.xml` and `/robots.txt` open

## Accounts (company actions)
1. **Google Search Console:** add the property; verify by DNS, or put the HTML-tag code in `GOOGLE_SITE_VERIFICATION` in `server/.env`. Submit `sitemap.xml`. Request indexing for the main pages.
2. **Bing Webmaster Tools:** the site already has a Bing verification tag; confirm it belongs to your account, then submit the sitemap.
3. **Google Analytics 4:** put the measurement ID in `client/.env` as `REACT_APP_GA_ID`, rebuild. A consent notice then appears. Events: phone_click, whatsapp_click, consultation_click, enquiry_sent, service_select, page_view. Mark the first four as key events.
4. **Google Business Profile:** claim it; use exactly the same name, address and phone as the site; add categories, hours and photos.
5. **Enquiry email:** set the SMTP values; without them the form does not send.
