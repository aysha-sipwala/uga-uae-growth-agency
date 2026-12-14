# Placeholders

Everything on this page is a stand-in until the client supplies the real thing.
Each item is marked four ways: an HTML or JS comment `PLACEHOLDER:` next to it, a
`data-placeholder` attribute (HTML only), this file, and a dev-only flag.

**See them on the page:** open the site with `?dev` in the URL (for example
`index.html?dev`). Every `[data-placeholder]` element gets a dashed amber outline and a
"placeholder" label. Without `?dev`, visitors see nothing.

**Rules**
- A placeholder must never look like real content to a visitor.
- Keep this file updated at the end of every ticket (add new items, tick resolved ones, fix line numbers).
- Ticket 7 (QA) lists every unchecked item below and fails if any remain, unless told otherwise.

Last updated: Ticket 6 (no placeholders added or resolved; line numbers moved; the final-form phone link lost its arrow and the WhatsApp button was restyled, both still marked). Line numbers refer to the files as they stand after Ticket 6.

## Open placeholders

| Done | File and line | What it is | Needed from |
|---|---|---|---|
| [ ] | `index.html:40` | Nav phone (also appears as the last row of the mobile menu). Shows `+971 00 000 0000`, links to `tel:+97100000000`. | Client: real UAE phone number (update the visible text and the `tel:` link) |
| [ ] | `index.html:1068` | Final form "Talk to a growth specialist" phone link, `tel:+97100000000`. | Client: same real phone number |
| [ ] | `index.html:1106` | Floating WhatsApp button (icon only on mobile, above the sticky bar). Link is `https://wa.me/971000000000` (not a real number). Prefilled message is the original. The old number was an Indian +91 number. | Client: real WhatsApp number (UAE format, no plus sign) and confirmation that the +91 number was a mistake or intended |
| [ ] | `index.html:831` | "Read the case study" link, insurtech. Points at `#blueprint`, no case study page exists. | Client: case study URL or page, or approval to remove the link |
| [ ] | `index.html:870` | "Read the case study" link, fintech. Same. | Client: same |
| [ ] | `index.html:905` | "Read the case study" link, hospitality tech. Same. | Client: same |
| [ ] | `index.html:28` | Nav logo. Interim navy text wordmark in the serif. The existing PNG has a near-white tagline that is too faint on white. | Client: navy (or other dark) logo file, then drop it into `assets/` and swap the wordmark |
| [ ] | `index.html:11` | Favicon. Blank `data:,` icon so browsers do not request `/favicon.ico`. | Client: favicon files |

## Needs confirmation (may already be real, not a stand-in)

| Done | File and line | What it is | Needed from |
|---|---|---|---|
| [ ] | `js/main.js:165` | Web3Forms access key. Carried over from the original. Currently the only working delivery route for leads. | Client: confirm it is theirs, and restrict it to the live domain in the Web3Forms dashboard |
| [ ] | `js/main.js:169` | `admin_email` is `admin@uaegrowthagency.com`. Carried over from the original. | Client: confirm this mailbox exists and is monitored |

## Not placeholders, kept for context

- Hero phone input hint `+971 -- --- ----` (`index.html`, `#h-phone`) is a format hint made of dashes, not a number.
- Footer logo uses the real `assets/uga-logo.png` (extracted from the original). It was designed for a dark background, which suits the navy footer.

## Resolved

- Unsplash case study photos: removed in Ticket 5 and replaced by inline SVG diagrams that use only words from each case's copy. No external images remain in sections 10 to 12.
- EmailJS keys: no longer a placeholder. EmailJS and its script were removed in Ticket 2 (client approved).
