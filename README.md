# Covernow website

Static website for Covernow Insurance Brokers Private Limited. Plain HTML, CSS and two small scripts, with no build step. Open `index.html` in a browser to view it.

| File | Page |
|---|---|
| `index.html` | Home |
| `insurance.html` | Insurance |
| `about.html` | About |
| `contact.html`, `contact.js` | Contact and enquiry form |
| `disclosures.html` | IRDAI disclosures and complaints |
| `product.html` | Redirects the old address to `insurance.html` |
| `404.html` | Page not found |
| `menu.js` | Phone menu |
| `robots.txt`, `sitemap.xml` | Search engine files |
| `share.png`, `favicon.svg`, `apple-touch-icon.png` | Link preview and icons |

The header and footer are repeated in each page, so change them in all five.

## Before this goes live

- [ ] Replace every `[bracketed]` detail. List them with `grep -noE '\[[A-Za-z0-9][^]<]*\]' *.html`
- [ ] Add team photos and insurer logos used with permission
- [ ] Publish the privacy policy, terms of use and registration certificate, and link them on Disclosures
- [ ] Set `ENDPOINT` in `contact.js`. Until then the form asks visitors to email
- [ ] Confirm that the CoreBroke statement on About is accurate
- [ ] Confirm customers can compare policies on screen, send claim papers by phone and speak to a qualified adviser
- [ ] Confirm that the "25 years" claims can be supported
- [ ] Get the Principal Officer's approval of all wording

## On launch day

- [ ] Serve `404.html` for missing pages, and redirect `product.html` to `insurance.html` with a 301
- [ ] Redirect `/index.html` and any `www` or `http` address to `https://covernowinsurance.in/`
- [ ] Verify the domain in Google Search Console and Bing Webmaster Tools, then submit `sitemap.xml`
- [ ] Add the office phone number to the structured data in `index.html`

If the site moves to another domain, replace `https://covernowinsurance.in/` in every page, `robots.txt` and `sitemap.xml`.
