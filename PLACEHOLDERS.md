# Placeholders

Everything on this page is a stand-in until the client supplies the real thing.
Each item is marked four ways: an HTML or JS comment `PLACEHOLDER:` next to it, a
`data-placeholder` attribute (HTML only), this file, and a dev-only flag.

**See them on the page:** open the site with `?dev` in the URL (for example
`public/index.html?dev`). Every `[data-placeholder]` element gets a dashed amber outline and a
"placeholder" label. Without `?dev`, visitors see nothing.

**Rules**
- A placeholder must never look like real content to a visitor.
- Keep this file updated at the end of every ticket (add new items, tick resolved ones, fix line numbers).
- Ticket 7 (QA) listed every unchecked item below. The user chose not to fail the ticket for them; the list is the client checklist.

Last updated: Ticket 16, trusted-by carousel and count-up numbers. Ticket 16 added five logo placeholders (open count goes from 9 to 14; the two to-confirm items are unchanged) and resolved none. Every `index.html` line from 170 down moved by 37 lines, and `main.js` lines moved by 89 (two new scripts before the Web3Forms block), so all numbers below were re-checked against the files as they stand now. The older history notes were dropped to keep this line short (they are in git).

## Open placeholders (14)

| Done | File and line | What it is | Needed from |
|---|---|---|---|
| [ ] | `public/index.html:79` | Nav phone (also the last row of the mobile menu), now with a 20px phone icon. Shows `+971 00 000 0000`, links to `tel:+97100000000`. | Client: real UAE phone number (update the visible text and the `tel:` link) |
| [ ] | `public/index.html:1157` | Final form "Talk to a growth specialist" phone link (now with a 20px phone icon), `tel:+97100000000`. | Client: same real phone number |
| [ ] | `public/index.html:1195` | Floating WhatsApp button (icon only on mobile, above the sticky bar). Link is `https://wa.me/971000000000` (not a real number). Prefilled message is the original. The old number was an Indian +91 number. | Client: real WhatsApp number (UAE format, no plus sign) and confirmation that the +91 number was a mistake or intended |
| [ ] | `public/index.html:920` | "Read the case study" link, insurtech. Points at `#blueprint`, no case study page exists. | Client: case study URL or page, or approval to remove the link |
| [ ] | `public/index.html:959` | "Read the case study" link, fintech. Same. | Client: same |
| [ ] | `public/index.html:994` | "Read the case study" link, hospitality tech. Same. | Client: same |
| [ ] | `public/index.html:67` | Nav logo. Interim navy text wordmark in Urbanist Bold. The existing PNG has a near-white tagline that is too faint on white. | Client: navy (or other dark) logo file, then drop it into `public/assets/` and swap the wordmark |
| [ ] | `public/index.html:19` | Favicon. Blank `data:,` icon so browsers do not request `/favicon.ico`. | Client: favicon files |
| [ ] | `public/index.html:17` | Open Graph and canonical: `og:url`, `og:image` and `<link rel="canonical">` are deliberately not in the page yet (comment only, no tag), so no invented URL or image can ship. Other Open Graph tags (type, site name, locale, title, description) are in. | Client: the live domain, and a 1200x630 share image |
| [ ] | `public/index.html:184` | Trusted-by logo, "Google Partner". Shown as a text label for now. Goes in `public/img/trust/google-partner.svg` (or `.png`), then replace the label with `<img src="img/trust/google-partner.svg" alt="Google Partner" height="36">` in all four carousel copies (lines 184 to 188 and the three aria-hidden copies below). Official badge only, at its own colours, never redrawn or recoloured. | Client: the official file, and confirmation they are entitled to show this badge (current partner, certification or rating) |
| [ ] | `public/index.html:185` | Trusted-by logo, "Meta Certified". Shown as a text label for now. Goes in `public/img/trust/meta-certified.svg` (or `.png`), then replace the label with `<img src="img/trust/meta-certified.svg" alt="Meta Certified" height="36">` in all four carousel copies (lines 184 to 188 and the three aria-hidden copies below). Official badge only, at its own colours, never redrawn or recoloured. | Client: the official file, and confirmation they are entitled to show this badge (current partner, certification or rating) |
| [ ] | `public/index.html:186` | Trusted-by logo, "HubSpot Platinum". Shown as a text label for now. Goes in `public/img/trust/hubspot-platinum.svg` (or `.png`), then replace the label with `<img src="img/trust/hubspot-platinum.svg" alt="HubSpot Platinum" height="36">` in all four carousel copies (lines 184 to 188 and the three aria-hidden copies below). Official badge only, at its own colours, never redrawn or recoloured. | Client: the official file, and confirmation they are entitled to show this badge (current partner, certification or rating) |
| [ ] | `public/index.html:187` | Trusted-by logo, "Clutch 5.0 rating". Shown as a text label for now. Goes in `public/img/trust/clutch-5-rating.svg` (or `.png`), then replace the label with `<img src="img/trust/clutch-5-rating.svg" alt="Clutch 5.0 rating" height="36">` in all four carousel copies (lines 184 to 188 and the three aria-hidden copies below). Official badge only, at its own colours, never redrawn or recoloured. | Client: the official file, and confirmation they are entitled to show this badge (current partner, certification or rating) |
| [ ] | `public/index.html:188` | Trusted-by logo, "Trustpilot verified". Shown as a text label for now. Goes in `public/img/trust/trustpilot-verified.svg` (or `.png`), then replace the label with `<img src="img/trust/trustpilot-verified.svg" alt="Trustpilot verified" height="36">` in all four carousel copies (lines 184 to 188 and the three aria-hidden copies below). Official badge only, at its own colours, never redrawn or recoloured. | Client: the official file, and confirmation they are entitled to show this badge (current partner, certification or rating) |

## Needs confirmation (may already be real, not a stand-in)

| Done | File and line | What it is | Needed from |
|---|---|---|---|
| [ ] | `public/js/main.js:357` | Web3Forms access key. Carried over from the original. Currently the only working delivery route for leads. | Client: confirm it is theirs, and restrict it to the live domain in the Web3Forms dashboard |
| [ ] | `public/js/main.js:361` | `admin_email` is `admin@uaegrowthagency.com`. Carried over from the original. | Client: confirm this mailbox exists and is monitored |

## Not placeholders, kept for context

- Hero phone input hint `+971 -- --- ----` (`public/index.html`, `#h-phone`) is a format hint made of dashes, not a number.
- Icons (Ticket 8) are Phosphor Icons, regular weight, MIT. The licence is in `public/assets/icons/LICENSE`. No icon is a placeholder. There are deliberately no mail or footer contact icons until real contact details exist.
- Footer logo uses the real `public/assets/uga-logo.png` (extracted from the original). It was designed for a dark background, which suits the navy footer.

## Resolved

- Unsplash case study photos: removed in Ticket 5 and replaced by inline SVG diagrams that use only words from each case's copy. No external images remain in sections 10 to 12.
- EmailJS keys: no longer a placeholder. EmailJS and its script were removed in Ticket 2 (client approved).
