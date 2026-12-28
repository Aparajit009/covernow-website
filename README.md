# Covernow website

Static website for Covernow Insurance Brokers Private Limited. Plain HTML, CSS and one small script, with no build step. Open `index.html` in a browser to view it.

| File | Page |
|---|---|
| `index.html` | Home |
| `insurance.html` | Insurance |
| `about.html` | About |
| `contact.html`, `contact.js` | Contact and enquiry form |
| `disclosures.html` | IRDAI disclosures and complaints |
| `product.html` | Redirects the old address to `insurance.html` |

The header and footer are repeated in each page, so change them in all five.

## Before this goes live

- [ ] Replace every `[bracketed]` detail. List them with `grep -noE '\[[A-Za-z0-9][^]<]*\]' *.html`
- [ ] Add team photos and insurer logos used with permission
- [ ] Publish the privacy policy, terms of use and registration certificate, and link them on Disclosures
- [ ] Set `ENDPOINT` in `contact.js`. Until then the form asks visitors to email
- [ ] Confirm that the CoreBroke statement on About is accurate
- [ ] Decide on the logo colour. The shield is red here and green on the current site
- [ ] Get the Principal Officer's approval of all wording
