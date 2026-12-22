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

Last updated 2026-12-22 against branch `final-close` (master `87f1eff` plus the section 15 and footer redesign; the WhatsApp line moved from 1494 to 1508, nothing else moved). Every line number in the tables below was re-checked against `public/index.html` and `public/js/main.js` at that commit. Earlier notes about line numbers moving between branches were removed; they are in git history. Section 14 was approved by the owner on 2026-12-22 and is in master. No placeholder was added or removed. 9 open placeholders, 2 to confirm and 1 business commitment.

## Open placeholders (9)

| Done | File and line | What it is | Needed from |
|---|---|---|---|
| [ ] | `public/index.html:98` | Nav phone (also the last row of the mobile menu), now with a 20px phone icon. Shows `+971 00 000 0000`, links to `tel:+97100000000`. | Client: real UAE phone number (update the visible text and the `tel:` link) |
| [ ] | `public/index.html:1429` | Final form "Talk to a growth specialist" phone link (now with a 20px phone icon), `tel:+97100000000`. | Client: same real phone number |
| [ ] | `public/index.html:1508` | Floating WhatsApp button (icon only on mobile, above the sticky bar). Link is `https://wa.me/971000000000` (not a real number). Prefilled message is the original. The old number was an Indian +91 number. | Client: real WhatsApp number (UAE format, no plus sign) and confirmation that the +91 number was a mistake or intended |
| [ ] | `public/index.html:1184` | "Read the case study" link, insurtech. Points at `#blueprint`, no case study page exists. | Client: case study URL or page, or approval to remove the link |
| [ ] | `public/index.html:1223` | "Read the case study" link, fintech. Same. | Client: same |
| [ ] | `public/index.html:1258` | "Read the case study" link, hospitality tech. Same. | Client: same |
| [ ] | `public/index.html:86` | Nav logo. Interim navy text wordmark in Urbanist Bold. The existing PNG has a near-white tagline that is too faint on white. | Client: navy (or other dark) logo file, then drop it into `public/assets/` and swap the wordmark |
| [ ] | `public/index.html:19` | Favicon. Blank `data:,` icon so browsers do not request `/favicon.ico`. | Client: favicon files |
| [ ] | `public/index.html:17` | Open Graph and canonical: `og:url`, `og:image` and `<link rel="canonical">` are deliberately not in the page yet (comment only, no tag), so no invented URL or image can ship. Other Open Graph tags (type, site name, locale, title, description) are in. | Client: the live domain, and a 1200x630 share image |

## Needs confirmation (may already be real, not a stand-in)

| Done | File and line | What it is | Needed from |
|---|---|---|---|
| [ ] | `public/js/main.js:711` | Web3Forms access key. Carried over from the original. Currently the only working delivery route for leads. | Client: confirm it is theirs, and restrict it to the live domain in the Web3Forms dashboard |
| [ ] | `public/js/main.js:715` | `admin_email` is configured in the browser script. Carried over from the original. | Client: confirm this mailbox exists and is monitored |

## Not placeholders, kept for context

- Hero phone input hint `+971 -- --- ----` (`public/index.html`, `#h-phone`) is a format hint made of dashes, not a number.
- Icons (Ticket 8) are Phosphor Icons, regular weight, MIT. The licence is in `public/assets/icons/LICENSE`. No icon is a placeholder. There are deliberately no mail or footer contact icons until real contact details exist.
- Footer logo uses the real `public/assets/uga-logo.png` (extracted from the original). It was designed for a dark background, which suits the navy footer.

## Resolved

- Unsplash case study photos: removed in Ticket 5 and replaced by inline SVG diagrams that use only words from each case's copy. No external image requests remain in sections 10 to 12. The new Section 12 photographs are locally hosted.
- EmailJS keys: no longer a placeholder. EmailJS and its script were removed in Ticket 2 (client approved).

## Business commitment awaiting owner confirmation

- [ ] Confirm the existing one-business-day turnaround in the Section 14 reassurance and both success messages. The statement remains unchanged. Section 14 was approved on 2026-12-22, but no document records a separate confirmation of this commitment. Mock tests do not verify delivery. Arrange an authorised test and recipient confirmation before launch.
