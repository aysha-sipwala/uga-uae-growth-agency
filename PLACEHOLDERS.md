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

Last updated 2026-12-22 on `production-hardening` (script line references refreshed). Four open placeholders, two integration confirmations and one business commitment.

## Open placeholders (4)

| Done | File and line | What it is | Needed from |
|---|---|---|---|
| [ ] | `public/index.html:1184` | "Read the case study" link, insurtech. Points at `#blueprint`, no case study page exists. | Client: case study URL or page, or approval to remove the link |
| [ ] | `public/index.html:1223` | "Read the case study" link, fintech. Same. | Client: same |
| [ ] | `public/index.html:1258` | "Read the case study" link, hospitality tech. Same. | Client: same |
| [ ] | `public/index.html:17` | Open Graph and canonical: `og:url`, `og:image` and `<link rel="canonical">` are deliberately not in the page yet (comment only, no tag), so no invented URL or image can ship. Other Open Graph tags (type, site name, locale, title, description) are in. | Client: the live domain, and a 1200x630 share image |

## Needs confirmation (may already be real, not a stand-in)

| Done | File and line | What it is | Needed from |
|---|---|---|---|
| [ ] | `public/js/main.js:731` | Web3Forms access key. Carried over from the original. Currently the only working delivery route for leads. | Client: confirm it is theirs, and restrict it to the live domain in the Web3Forms dashboard |
| [ ] | `public/js/main.js:735` | `admin_email` is configured in the browser script. Carried over from the original. | Client: confirm this mailbox exists and is monitored |

## Not placeholders, kept for context

- Hero phone input hint `+971 -- --- ----` (`public/index.html`, `#h-phone`) is a format hint made of dashes, not a number.
- Icons (Ticket 8) are Phosphor Icons, regular weight, MIT. The licence is in `public/assets/icons/LICENSE`. No icon is a placeholder. There are deliberately no mail or footer contact icons until real contact details exist.
- Footer uses the approved light variant on navy.

## Resolved

H1 is resolved in local source. The owner confirmed the +91 destination for both channels. Verify deployment, telephone routing and WhatsApp account availability separately. No call or message was made.

- [x] public/index.html:98 shared desktop and mobile menu displays "Contact us" and links to tel:+917859951965.
- [x] public/index.html:1428 final Blueprint "Talk to a growth specialist" links to tel:+917859951965.
- [x] public/index.html:1505 floating button links to https://wa.me/917859951965 with unchanged encoded message.

- [x] Header logo at public/index.html:87-88 and footer replacement at 1495-1496. See project_spec.md for sizing and verification.
- [x] Favicon and touch icons at public/index.html:18-21. Four local PNG resources verified. Deployment pending.

- Unsplash case study photos: removed in Ticket 5 and replaced by inline SVG diagrams that use only words from each case's copy. No external image requests remain in sections 10 to 12. The new Section 12 photographs are locally hosted.
- EmailJS keys: no longer a placeholder. EmailJS and its script were removed in Ticket 2 (client approved).

## Business commitment awaiting owner confirmation

- [ ] Confirm the existing one-business-day turnaround in the Section 14 reassurance and both success messages. The statement remains unchanged. Section 14 was approved on 2026-12-22, but no document records a separate confirmation of this commitment. Mock tests do not verify delivery. Arrange an authorised test and recipient confirmation before launch.
