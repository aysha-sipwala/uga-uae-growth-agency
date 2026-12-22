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

Last updated: the Trusted by strip was removed on the user's request (branch remove-trust-strip, stacked on hero-photo), so the five trusted-by logo rows are gone: 9 open placeholders plus 2 to confirm. The icon sprite lost its `i-check` symbol (only the strip used it), the strip markup is 53 lines shorter, so every `index.html` number below was re-checked against the file; `main.js` lines moved up by 14. `public/img/trust/` (README only) was deleted with the user's approval; nothing in the page requested it any more. Older history notes were dropped to keep this line short (they are in git). Section 03 intro card redesign (branch intro-card-grid): the card markup is 4 lines longer and the inline sprite gained 3 symbols, so every line number below the sprite moved (nav logo 74, nav phone 86, case study links 954, 993, 1028, final-form phone 1191, WhatsApp 1229; favicon 19 and og/canonical 17 are above the sprite). No placeholder was added or removed. Section 03 ledger redesign (branch ledger-hover): the inline sprite gained 4 symbols and the ledger 6 icon lines, so lines below the sprite moved again (nav logo 78, nav phone 90, case study links 964, 1003, 1038, final-form phone 1201, WhatsApp 1239; favicon 19 and og/canonical 17 unchanged). No placeholder was added or removed. Section 04 redesign (branch growth-gap, merged with master after the ledger redesign): the inline sprite gained 3 more symbols and section 04 was replaced, so with the ledger work included the final lines are nav logo 81, nav phone 93, case study links 973, 1012, 1047, final-form phone 1210, WhatsApp 1248 (favicon 19 and og/canonical 17 unchanged). No placeholder was added or removed. Section 06 redesign (branch journey-accordion): the six-stage accordion added about 154 lines to index.html and 62 to main.js, so lines below section 06 moved again (case study links 1127, 1166, 1201, final-form phone 1364, WhatsApp 1402; nav logo 81, nav phone 93, favicon 19 and og/canonical 17 unchanged; main.js access key 405 and admin email 409). No placeholder was added or removed. Section 07 service explorer (branch services-explorer): the inline sprite is 6 lines longer and the section longer in markup, so the current lines are nav logo 87, nav phone 99, case study links 1157, 1196, 1231, final-form phone 1394, WhatsApp 1432 (favicon 19 and og/canonical 17 unchanged; main.js access key 390 and admin email 394). No placeholder was added or removed. Branch heading-stack: the "Show fewer" label added 3 lines to main.js (access key 393, admin email 397); index.html numbers are unchanged.

Section 09 ecosystem update: the case links, phone and WhatsApp references moved up 16 lines. Form configuration moved down 89 lines. All items remain open or awaiting confirmation.

Section 10 diagnostic: case links and final contact references moved down 13 lines, form settings down 46 lines. No status changes.

Section 12 showcase: all seven owner-supplied photographs are present. No new stand-ins. The final phone and WhatsApp moved down 30 lines and form settings moved down 168. Approved and merged into master.

Section 14 update (2026-12-22). References checked against the split-screen implementation. All nine stand-ins and both Web3Forms confirmations remain outstanding.

## Open placeholders (9)

| Done | File and line | What it is | Needed from |
|---|---|---|---|
| [ ] | `public/index.html:98` | Nav phone (also the last row of the mobile menu), now with a 20px phone icon. Shows `+971 00 000 0000`, links to `tel:+97100000000`. | Client: real UAE phone number (update the visible text and the `tel:` link) |
| [ ] | `public/index.html:1429` | Final form "Talk to a growth specialist" phone link (now with a 20px phone icon), `tel:+97100000000`. | Client: same real phone number |
| [ ] | `public/index.html:1494` | Floating WhatsApp button (icon only on mobile, above the sticky bar). Link is `https://wa.me/971000000000` (not a real number). Prefilled message is the original. The old number was an Indian +91 number. | Client: real WhatsApp number (UAE format, no plus sign) and confirmation that the +91 number was a mistake or intended |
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

- [ ] Confirm the existing one-business-day turnaround in the Section 14 reassurance and both success messages. The statement remains unchanged pending review. Mock tests do not verify delivery. Arrange an authorised test and recipient confirmation before launch.
