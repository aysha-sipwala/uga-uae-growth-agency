# Placeholders

The open table separates missing content from integration checks and resolved history. Missing domain metadata is comment-only until supplied. Each visible placeholder is marked four ways: an HTML or JS comment `PLACEHOLDER:` next to it, a
`data-placeholder` attribute (HTML only), this file, and a dev-only flag.

**See them on the page:** open the site with `?dev` in the URL (for example
`public/index.html?dev`). Every `[data-placeholder]` element gets a dashed amber outline and a
"placeholder" label. Without `?dev`, visitors see nothing.

**Rules**
- A placeholder must never look like real content to a visitor.
- Keep this file updated at the end of every ticket (add new items, tick resolved ones, fix line numbers).
- Ticket 7 (QA) listed every unchecked item below. The user chose not to fail the ticket for them; the list is the client checklist.

**Client contacts, 2026-12-23.** Official address connect@uaegrowthagency.com implemented locally as Email us in the footer. Keep Contact us and the business digits hidden in visible copy. Lead recipient unconfirmed. Web3Forms account ownership, configuration and domain rules unverified. Actual delivery untested. Both forms share one key. Verify the key's mailbox with the client and reconcile the separate admin setting privately before authorised live tests of both forms. Verify deployed links and routing separately. The visual freeze remains in force. Defer all case study work until client input. Domain and share metadata remain open.

**Calendly and footer, 2026-12-23.** Approved in 5c639f4. The footer groups logo, services/location and Get in touch, stacking in that order on mobile before copyright. Email us and Let's talk use matched icons and amber hover/focus. The logo mark is the foreground path from the official calendly.com header, served locally from public/assets/icons/calendly.svg with a CSS mask. Both Let's talk and Book a Free Growth Call open https://calendly.com/connect-uaegrowthagency/30min in a new tab with noopener noreferrer. No widget or form submission. The final form keeps the primary amber submit, then or, the outlined secondary pill with arrow and the existing confidentiality statement. No duration or additional copy. Only the shared navigation retains a telephone link. The public event returned HTTP 200 with Strategy & Consultation Call - Pallav Mehta metadata. Slots, booking completion, notifications and deployed links remain unverified. No booking made.

**M8, approved design decision.** Keep WhatsApp fixed and visible across all sections and open navigation. This supersedes historical automatic concealment for Section 08, diagnostic, industries, process and forms. Only the mobile Blueprint bar yields near forms. Separate overlap risk remains as content moves behind the link. Short dropdowns reserve space and overlapping keyboard-focused main controls scroll clear with owner approval. Check touch and virtual keyboards on real devices before release.

Last updated 2026-12-23 on `blueprint-form-refinement` (uncommitted, based on `8da8f2f`). Four open placeholders, two integration confirmations and one business commitment.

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
| [ ] | `public/js/main.js:693` | Web3Forms access key. Carried over from the original. Currently the only working delivery route for leads. | Client: confirm it is theirs, and restrict it to the live domain in the Web3Forms dashboard |
| [ ] | `public/js/main.js:697` | `admin_email` is configured in the browser script. Carried over from the original. | Client: confirm this mailbox exists and is monitored |

## Not placeholders, kept for context

- Hero phone input hint `+971 -- --- ----` (`public/index.html`, `#h-phone`) is a format hint made of dashes, not a number.
- Icons (Ticket 8) are Phosphor Icons, regular weight, MIT. The licence is in `public/assets/icons/LICENSE`. No icon is a placeholder. The footer uses a decorative envelope and the official Calendly mark.
- Footer uses the approved light variant on navy.

## Resolved

H1 is resolved in local source. The owner confirmed the +91 destination for both channels. Verify deployment, telephone routing and WhatsApp account availability separately. No call or message was made.

- [x] public/index.html:98 shared desktop and mobile menu displays "Contact us" and links to tel:+917859951965.
- [x] public/index.html:1445 and 1519 Calendly replaces the former final telephone action and adds a footer link. Line 1518 links to the official mailbox.
- [x] public/index.html:1527 floating button links to https://wa.me/917859951965 with unchanged encoded message.

- [x] Header logo at public/index.html:87-88 and footer replacement at 1512-1513. See project_spec.md for sizing and verification.
- [x] Favicon and touch icons at public/index.html:18-21. Four local PNG resources verified. Deployment pending.

- Unsplash case study photos: removed in Ticket 5 and replaced by inline SVG diagrams that use only words from each case's copy. No external image requests remain in sections 10 to 12. The new Section 12 photographs are locally hosted.
- EmailJS keys: no longer a placeholder. EmailJS and its script were removed in Ticket 2 (client approved).

## Business commitment awaiting owner confirmation

- [ ] Confirm the existing one-business-day turnaround in the Section 14 reassurance and both success messages. The statement remains unchanged. Section 14 was approved on 2026-12-22, but no document records a separate confirmation of this commitment. Mock tests do not verify delivery. Arrange an authorised test and recipient confirmation before launch.


### Section 14 visually approved 2026-12-23, delivery pending

The approved final form requires full name, company, corporate email, an approved service and project details. The disabled service prompt is intentional. See project_spec.md for exact choices. The hidden Web3Forms botcheck checkbox is a deprecated signal. No CAPTCHA was added. Verify account ownership, provider CAPTCHA policy, routing, real spam filtering and authorised delivery to connect@uaegrowthagency.com independently. Request approval if CAPTCHA is enforced or actual spam warrants reconsideration. Existing settings unchanged. No live submission. Case links remain deferred.
