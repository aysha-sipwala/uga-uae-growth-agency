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

Last updated: Ticket 11, services card height (after the hover tabs and Ticket 10). Ticket 11 added no placeholder and resolved none; it only moved lines (one new line in `index.html` inside section 07, and about 29 new lines in the tab script in `main.js`). Earlier note: hover-to-switch services tabs (after Ticket 8). That change added no placeholder and resolved none; it only moved lines (about 7 lines in `index.html` below section 07, and the tab script grew by about 74 lines in `main.js`, which moved the Web3Forms key and `admin_email`). Earlier note: Ticket 8 (icons, then the icon-beside-title change). The site lives in `public/` (that folder is the only thing Render publishes), so every path below starts with `public/`. Ticket 8 added no placeholder and resolved none. The phone icons sit inside the two existing phone placeholders and the WhatsApp glyph inside the existing WhatsApp one. Every `index.html` line number moved down by about 30 to 50 lines because the inline icon sprite was added at the top of `<body>`, and moved up again by about 18 lines when the service and reason icons moved inside their headings, so the line numbers below were re-checked against the file as it stands now.

## Open placeholders (9)

| Done | File and line | What it is | Needed from |
|---|---|---|---|
| [ ] | `public/index.html:79` | Nav phone (also the last row of the mobile menu), now with a 20px phone icon. Shows `+971 00 000 0000`, links to `tel:+97100000000`. | Client: real UAE phone number (update the visible text and the `tel:` link) |
| [ ] | `public/index.html:1120` | Final form "Talk to a growth specialist" phone link (now with a 20px phone icon), `tel:+97100000000`. | Client: same real phone number |
| [ ] | `public/index.html:1158` | Floating WhatsApp button (icon only on mobile, above the sticky bar). Link is `https://wa.me/971000000000` (not a real number). Prefilled message is the original. The old number was an Indian +91 number. | Client: real WhatsApp number (UAE format, no plus sign) and confirmation that the +91 number was a mistake or intended |
| [ ] | `public/index.html:883` | "Read the case study" link, insurtech. Points at `#blueprint`, no case study page exists. | Client: case study URL or page, or approval to remove the link |
| [ ] | `public/index.html:922` | "Read the case study" link, fintech. Same. | Client: same |
| [ ] | `public/index.html:957` | "Read the case study" link, hospitality tech. Same. | Client: same |
| [ ] | `public/index.html:67` | Nav logo. Interim navy text wordmark in Urbanist Bold. The existing PNG has a near-white tagline that is too faint on white. | Client: navy (or other dark) logo file, then drop it into `public/assets/` and swap the wordmark |
| [ ] | `public/index.html:19` | Favicon. Blank `data:,` icon so browsers do not request `/favicon.ico`. | Client: favicon files |
| [ ] | `public/index.html:17` | Open Graph and canonical: `og:url`, `og:image` and `<link rel="canonical">` are deliberately not in the page yet (comment only, no tag), so no invented URL or image can ship. Other Open Graph tags (type, site name, locale, title, description) are in. | Client: the live domain, and a 1200x630 share image |

## Needs confirmation (may already be real, not a stand-in)

| Done | File and line | What it is | Needed from |
|---|---|---|---|
| [ ] | `public/js/main.js:268` | Web3Forms access key. Carried over from the original. Currently the only working delivery route for leads. | Client: confirm it is theirs, and restrict it to the live domain in the Web3Forms dashboard |
| [ ] | `public/js/main.js:272` | `admin_email` is `admin@uaegrowthagency.com`. Carried over from the original. | Client: confirm this mailbox exists and is monitored |

## Not placeholders, kept for context

- Hero phone input hint `+971 -- --- ----` (`public/index.html`, `#h-phone`) is a format hint made of dashes, not a number.
- Icons (Ticket 8) are Phosphor Icons, regular weight, MIT. The licence is in `public/assets/icons/LICENSE`. No icon is a placeholder. There are deliberately no mail or footer contact icons until real contact details exist.
- Footer logo uses the real `public/assets/uga-logo.png` (extracted from the original). It was designed for a dark background, which suits the navy footer.

## Resolved

- Unsplash case study photos: removed in Ticket 5 and replaced by inline SVG diagrams that use only words from each case's copy. No external images remain in sections 10 to 12.
- EmailJS keys: no longer a placeholder. EmailJS and its script were removed in Ticket 2 (client approved).
