# Placeholders

## BL-05-FINAL | Remaining gates

- [x] Owner approved all 16 administrative directions, specialist workflows and 48 defaults. Documentation and consistency review completed.
- [x] Owner reviewed the consolidation report and explicitly authorised the BL-05 design freeze. No implementation authority.
- [ ] Verify [T01–T20](BLOG_TECHNICAL_FEASIBILITY_REGISTER.md) before relying on any candidate. Confirm host plan, actual sitemap ownership, origin, licences, privacy and recovery capacity. H05 and H06 remain targets.
- [ ] Execute [AT01–AT20 and supplementary checks](BLOG_ADMIN_ACCEPTANCE_TEST_PLAN.md) after implementation. Keep preview R01 and R02 open.

## BL-04-PREVIEW | Production follow-up

- [x] [Integrated preview](tests/blog-preview/README.md) visually accepted and frozen, 11/11 original checks and 2/2 corrections approved. No preview visual decisions remain.
- [ ] R01. Reproduce and investigate intermittent article reading-progress completion failure.
- [ ] R02. Reproduce and investigate intermittent Escape dismissal failure for enlarged images.
  Both assertions passed the final unchanged rerun. Both causes remain unconfirmed. Keep both checks intact during public article implementation and BL-08 verification before production acceptance.
- [ ] Optimise and remeasure article LCP in future implementation. Local mobile 2.63 s exceeds the 2.5 s target by about 0.13 s.
- [ ] Confirm Hostinger plan, runtime, framework and database compatibility, editor extensions and licensing, persistent private and public media, image processing and real video.
- [ ] Verify authentication, MFA, recovery, permissions, durable revisions, versioned profile publication, scheduling, cache invalidation, dynamic sitemap ownership, public noindex compatibility, redirects and backup restoration.
- [ ] Complete accessibility and screen-reader evaluation, Firefox, Safari, physical iOS and Android tests, existing website regressions and deployment readiness. No publication authorised.

## BL-04 article design

- [x] All nine visual directions owner-approved and frozen. See the [BL-04 article specification](BLOG_ARTICLE_DESIGN_SPECIFICATION.md).
- [x] BL-04-FINAL report, consolidated specification and all 15/15 defaults including revised BL04-D09 approved. Zero editorial approvals outstanding.
- [ ] Verify implementation of versioned profile publication, historical attribution, cache consistency, CTA snapshots, block placement, recommendation eligibility, responsive measures and technical parameters in sections 18 and 24. Public blog and CMS implementation have not started.
- [ ] Obtain owner approval before the administrative freeze. BL-06/07 implementation, BL-08 testing and BL-09 release review remain pending.

## SEO-02 release and blog decisions

- [x] Owner approved SEO-02. Implementation frozen. The owner confirmed receipt of the complete client Blog Management System specification.
- [x] BL-01 complete and owner-approved. Modular hybrid direction approved.
- [x] [BL-02](BLOG_ARCHITECTURE.md) planning and all seven BL-03 design selections approved.
- [x] Owner approved the [BL-03 public design specification](BLOG_PUBLIC_DESIGN_SPECIFICATION.md) and report. All seven units are frozen, including S04 Option B.
- [x] BL-03-D01 resolved. Use #F4F5F7 locally and retain shared --paper #F5F5F5.
- [x] BL-03-D02 resolved. Native GET search uses /blog/?q={query}.
- [x] BL-03-D03 resolved. Explore our services links to /#services.
- [ ] Track [implementation requirements](DEVELOPMENT_CHECKLIST.md) separately. Resolve remaining parameters in design section 17 and verify both approved CTA links during integration. Confirm host routing, MFA provider, mail, storage, restore, licensing, retention, schedule accuracy and sitemap ownership. BL-04 design review is complete. No implementation or deployment.
- [ ] Run the full historical browser and Lighthouse regression matrices before release. Production canonical activation remains pending. Render is temporary review hosting with indexing disabled. Hostinger is the intended production environment.
- [ ] Confirm the Hostinger plan, runtime, persistence, media storage, backups, scheduled work, security controls and staging isolation. No backend framework or database is approved.
- [ ] Confirm the production origin, WWW policy, TLS, redirects, public assets, route allowlist, social images and verified entity details. Keep Render and all preview pages noindex. No public route activation.
- [ ] Keep admin, drafts, scheduled or unpublished articles, preview tokens and unauthorised archives outside public responses, metadata, crawlers, sharing and tracking. Resolve archive indexing, bylines, permissions and pagination in the blog specification.
- [ ] Obtain BL-09 verification and owner approval before resuming SEO-03 through SEO-07. Keep WI-03 paused separately. All existing publication and confidentiality requirements still apply.

The open table separates missing content from integration checks and resolved history. Missing domain metadata is comment-only until supplied. Each visible placeholder is marked four ways: an HTML or JS comment `PLACEHOLDER:` next to it, a
`data-placeholder` attribute (HTML only), this file, and a dev-only flag.

**See them on the page:** open the site with `?dev` in the URL (for example
`public/index.html?dev`). Every `[data-placeholder]` element gets a dashed amber outline and a
"placeholder" label. Without `?dev`, visitors see nothing.

**Rules**
- A placeholder must never look like real content to a visitor.
- Keep this file updated at the end of every ticket (add new items, tick resolved ones, fix line numbers).
- Ticket 7 (QA) listed every unchecked item below. The user chose not to fail the ticket for them; the list is the client checklist.

**Client contacts, 2026-12-23.** Official address connect@uaegrowthagency.com implemented locally as Email us in the footer. Keep Contact us and the business digits hidden in visible copy. The owner corrected the intended lead recipient to the official footer mailbox and created a Web3Forms form for it. Both forms use WEB3FORMS_ACCESS_KEY. Live receipt is confirmed for an unspecified form. Domain restrictions and spam controls remain open. The owner manually verified the telephone, WhatsApp and Calendly integrations. This confirmation covers only the owner's manual tests. The visual freeze remains in force. The external Portfolio URL replaces the former three case destinations. Domain and share metadata remain open.

**Calendly and footer, 2026-12-23.** Approved in 5c639f4. The footer groups logo, services/location and Get in touch, stacking in that order on mobile before copyright. Email us and Let's talk use matched icons and amber hover/focus. The logo mark is the foreground path from the official calendly.com header, served locally from public/assets/icons/calendly.svg with a CSS mask. Both Let's talk and Book a Free Growth Call open https://calendly.com/connect-uaegrowthagency/30min in a new tab with noopener noreferrer. No widget or form submission. The final form keeps the primary amber submit, then or, the outlined secondary pill with arrow and the existing confidentiality statement. No duration or additional copy. Only the shared navigation retains a telephone link. The public event returned HTTP 200 with Strategy & Consultation Call - Pallav Mehta metadata. Calendly slot availability, completed bookings and notifications were not separately confirmed.

**M8, approved design decision.** Keep WhatsApp fixed and visible across all sections and open navigation. This supersedes historical automatic concealment for Section 08, diagnostic, industries, process and forms. Only the mobile Blueprint bar yields near forms. Separate overlap risk remains as content moves behind the link. Short dropdowns reserve space and overlapping keyboard-focused main controls scroll clear with owner approval. Check touch and virtual keyboards on real devices before release.

Updated 2026-12-23 on `navigation-portfolio-refactor`, based on `99eefc0`. Two open placeholders and one unconfirmed business commitment. Provider controls and form-specific evidence are tracked separately.

## Open placeholders (2)

| Done | File and line | What it is | Needed from |
|---|---|---|---|
| [ ] | `public/index.html:152` | Portfolio disabled in the shared menu | Client to supply the external HTTPS URL |
| [ ] | `public/index.html:17` | Open Graph and canonical: `og:url`, `og:image` and `<link rel="canonical">` are deliberately not in the page yet (comment only, no tag), so no invented URL or image can ship. Other Open Graph tags (type, site name, locale, title, description) are in. | Client: the live domain, and a 1200x630 share image |

## Activate Portfolio only after receiving the client URL

The client cancelled internal Insurtech, Fintech and Hospitality Technology pages. The original material remains in Git at `99eefc0:public/index.html`. The owner approved the locally tested navigation and temporarily disabled Portfolio item on 2026-12-23. The external destination remains unavailable and unverified.

1. Verify the supplied HTTPS destination. In public/index.html change the shared #site-menu span.nav__portfolio to an anchor with the same class, text and decorative SVG. Set href to that exact URL, target="_blank" and rel="noopener noreferrer". Change the closing tag to </a>.
2. Remove role, aria-disabled, data-placeholder and its placeholder comment. The existing menu link styles and click handler apply automatically. No configuration or JavaScript change is needed.
3. Update disabled-state and marker assertions in navigation_test, hardening_test, t5test and t6test to check the actual URL, secure new tab, keyboard access and absence of the marker. Rebuild fixtures and check both menu layouts, including focus, menu closure and the actual destination in a new tab.
4. Mark resolved only after verification. Update the handoff, spec and line references.

## PF-07 Portfolio freeze and local checkpoint

The owner gave final visual approval to PF-06R4 and the complete revised Portfolio. The implementation is frozen locally. Approval covers all 11 design units, the PF-06R2 Hero, PF-06R3 gallery and viewer improvements, PF-06R4 quality curation, the five temporary image holds and the Study 08 panel correction. The private collection shows 20 projects, including all eight detailed studies, across the existing 11 design units. Five archive projects await better authorised source imagery. Their titles are in the ignored holds-r4.md alongside manifest-r4.json. Preserve all 25 private records and prior assets. Restore only after image quality, permission and anonymisation review. WI-03 and publication remain on hold.

PF-06R was declined. PF-06R2 uses full-resolution anonymised Hero imagery and a shorter tall caption fade. PF-06R3 adds separate thumbnails, lossless native-size evidence and 16:10 archive frames. Small and shallow approved crops still need better authorised originals for larger presentation. The approved private review is available at http://localhost:8024/portfolio/. The private Hero uses full-bleed crops with gradient captions and amber selection emphasis. Study 08 now uses its existing limitations text in panel three. Preserve the revised private input pair alongside PF-06. See tests/portfolio-verification.md for recovery and results.

Historical PF-06 freeze following PF-05B owner approval. All 24 preservation and verification gates passed, including 216 private responsive cases, 36 accessibility samples and 52 existing suites. PF-07 supersedes this earlier checkpoint. WI-03 requires separate owner authorisation. Publication remains unauthorised.

PF-05B received final owner visual and editorial approval for the 11 design units, 25 white-label projects, eight studies and anonymised images. PF-06 separates reusable code from ignored private inputs. See the [verification and recovery guide](tests/portfolio-verification.md). PF-05 and earlier entries below are historical. WI-03 remains paused. Production publication is unauthorised.

Keep the production navigation placeholder and earlier activation procedure inactive. Open items include anonymisation adequacy, re-identification risk, historical attribution, contributors and contracting entity, copyright and reproduction permission, commercial claims and periods, medical and advertising compliance, external destinations, final metadata, routes and navigation, device and assistive technology testing, sitewide readiness and explicit publication authority.

## PF-05 isolated portfolio

The production Portfolio destination stays inactive. All 76 provisional groups from 110 records remain held, including eight priority candidates. Resolve attribution, claims, consent, asset rights, anonymity, redactions, live URLs, route identities, publication dates and activation separately. No agency ownership is inferred.

All eleven approved designs implemented for local review only. Browser approval, freeze and production activation remain pending. All 216 responsive samples passed and 52 existing suites passed including three unchanged mock-configuration reruns. Shared accessibility and earlier sitewide findings remain open. See the [verification register](tests/portfolio-verification.md) for sources, safeguards, evidence, limitations and restart commands.

## AU-02 About Us implementation freeze

**Owner-approved and frozen locally. Manual Git checkpoint pending.** AU-00 planning and AU-01 implementation are complete. The owner explicitly approved AU-R01 and all eleven sections. The records below this checkpoint describe earlier stages. WI-02 remains paused for owner review and WI-03 remains unauthorised. No integration, deployment or publication approval.

The approved baseline is the original master with the AU-R01 overrides. Keep the eyebrow, H1, both paragraphs and native CTA together opposite aligned portraits. Sections 01 and 09 identify Pallav as Co-Founder | Growth Consultant and Ritik as Co-Founder | Digital Consultant. Retain all four original biographies. The 2023 collaboration date does not establish agency age.

Evidence under `tests/.out/about-us/au-02/` includes acceptance.csv, responsive.json, photos.json, clearance.json, journeys.json, axe.json, performance.json, integrity.json and frozen.sha256. The 430 requirements comprise 399 passed, 25 individually owner-approved visual requirements, two inapplicable placeholder checks and four deferred publication requirements. All ten architecture principles were verified within local scope. The dedicated suite passed 22 widths, 12 keyboard journeys and 91 ordered comparisons in each scripting mode (89 original plus two approved titles). Hero gap 20px and portrait offset 0px throughout. Four full-page screenshots matched AU-R01 pixel for pixel. Axe retained only the shared region finding. All seven shared suites passed serially after correcting the evidence runner's import path. Preserve the historical AU-01 concurrent failures and serial passes without inferring permanent resolution.

Three Lighthouse runs per profile gave median desktop/mobile performance 100/97, LCP 495/2116ms, CLS zero and 383900 bytes. Accessibility and best practices scored 100 and intentional noindex yielded SEO 63. Local fixtures reproduced 99 integrated and 65 About Us preview files byte-for-byte. Production remains homepage and Growth Strategy only. Keep the loopback preview on 8016 with noindex, nofollow and an empty provider file.

The fresh baseline covered 14425 files including all eight unchanged photographic assets. The evidence directory and an inaccessible historical temporary folder were outside the comparison. The SHA-256 digest of the 17-file frozen.sha256 manifest is `b99ecca6ef56d4b6a8640635c9f2c498f138994bbdc3df7b0abe18b777c4b8fb`. Reproduce by sorting its repository-relative paths, hashing raw bytes and writing lowercase hashes followed by two spaces, path and LF in UTF-8. Review shared builder, registry and documentation dependencies with paused WI-02 before any checkpoint.

Keep AU-C01 through AU-C05 below open. Both originals remain below the preferred 1600 by 2000 resolution. Assets under public can be accessible independently of the route. Confirm permissions before publication. Physical devices, Safari, Firefox, manual screen readers, live contact journeys, production SEO, schema, analytics and wider publication safeguards remain outstanding.

## AU-R01 About Us hero and founder designations

Owner-authorised refinement after AU-01. Ready for owner review, no AU-02 freeze. The owner accepted the other section designs. This supersedes the spanning H1 and staggered hero portraits in the original master. The eyebrow, H1, both paragraphs and existing CTA now form the left column. The portraits align in the right column. Both hero captions and Section 09 identity strips now give Pallav the role of Co-Founder | Growth Consultant and Ritik the role of Co-Founder | Digital Consultant. The original client source, biographies and professional background references remain unchanged.

At 1440px the heading-to-copy gap fell from 163px to 20px and the hero from 896px to 670px. The revised labels add one line to Section 09 at 320px. No profile styling changed. Local checks passed at 22 widths, with 91 ordered comparisons in each scripting mode (89 original and two approved role overrides), 12 keyboard journeys and four shared regression suites. Only the existing shared landmark finding remains. Evidence lives under `tests/.out/about-us/r01/`. Review at http://localhost:8016/about-us/. WI-02 and WI-03 remain paused. AU-C01 through AU-C05 and all publication permissions remain open.

## AU-01 About Us isolated preview

**Implemented for owner browser review. No freeze or publication approval.** The reference is `client-content/service-pages-revised/UGA-About-Us-Master-Approved-Specifications.md`. The latest owner instruction requires the two individual portraits in both the hero and founder profiles. The original Pallav PNG and Ritik JPEG remain unchanged. The preview uses 320, 640 and 960px WebP derivatives. Neither original meets the preferred 1600 by 2000 source size. Images under public require permission review independently of route activation.

Run `node build-pages.mjs --preview-about-us`, then `python -m http.server 8016 --bind 127.0.0.1 --directory tests/.out/about-us-preview`. Visit http://localhost:8016/about-us/. The isolated homepage and Growth Strategy copies support native journeys with empty provider configuration and noindex, nofollow. No new form, production route, navigation entry or analytics. WI-02 at 8015 remains paused for review. WI-03 and AU-02 require separate authorisation.

The eleven sections cover the founder hero, combined expertise, journey timeline, mission and vision, values, capabilities, founder involvement, five-stage process, founder profiles, Portfolio gateway and closing consultation. The hero links to #lets-talk-growth. Both service actions use /#services. The closing primary uses /#final-form. Explore Our Work remains disabled.

Local evidence in `tests/.out/about-us/` includes acceptance.json (399 passed, 25 for owner visual review, four deferred, two conditional), 91 ordered copy checks with and without scripting, 22 widths including all 14 standard widths, 12 keyboard journeys, four full-page screenshots and seven passing shared suites. Initial concurrent navigation, forms, brand, service and contact failures passed serially with a larger server queue. Preserve existing intermittents. Axe retained the shared region finding only. Desktop/mobile Lighthouse performance 100/97, accessibility and best practices 100, SEO 63 with intentional indexing restrictions, CLS zero. No external delivery tested.

Open client findings

- AU-C01 requires confirmation of independent digital agency positioning alongside Grow, Design and Build.
- AU-C02 keeps Social Media Marketing and Content Marketing informational without dedicated routes.
- AU-C03 records collaboration beginning in 2023. No agency founding date is confirmed.
- AU-C04 requires the approved shared Portfolio URL and permissions. Only then use a native external link, target="_blank", rel="noopener noreferrer" and an accessible new-tab indication.
- AU-C05 requires verified names, profiles and photograph releases. Ritik's experience is individual. Keep Person data deferred.

Reserve https://uaegrowthagency.com/about-us/ for future canonical review. AboutPage, Organization reference, verified Person markup, indexing and sitemap work remain deferred. Owner review must include mobile crops, layout transitions, diagrams and CTA clearance. All previous publication dependencies remain open.

## WI-02 integrated website preview

**WI-02 | Local integration implemented. Owner browser review pending.** The owner approved WI-A1 through WI-A12. All 15 service designs remain frozen. This checkpoint does not authorise publication, a commit or WI-03.

Run `node build-pages.mjs --preview-integrated` from the repository root, then `python -m http.server 8015 --bind 127.0.0.1 --directory tests/.out/website-integration-preview`. Open http://localhost:8015/. Serve only that directory. The private evidence and reference gallery in `tests/.out/website-integration/wi-02/` must stay outside the server root.

The dependency-free `service-routes.mjs` registry maps service identity, category, slug, route, source, assets, card ID, form option, conversion pattern, content policy and eligibility per mode. The builder connects six Grow, four Design and five Build services only in the integrated output. It preserves the normal homepage and Growth Strategy output, individual modes and original templates. It rejects premature activation including SEO, conflicting modes and unexpected integrated files.

`/`, `/services/growth-strategy/`, `/services/seo/`, `/services/performance-marketing/`, `/services/lead-generation/`, `/services/conversion-rate-optimisation/`, `/services/crm-automation/`, `/services/brand-strategy/`, `/services/website-design/`, `/services/ui-ux-design/`, `/services/landing-page-design/`, `/services/website-development/`, `/services/ecommerce-development/`, `/services/custom-software-development/`, `/services/mobile-app-development/`, `/services/ai-automation/`

All 16 routes returned HTTP 200. Each has one noindex, nofollow directive and 15 active service destinations. The homepage has 15 linked service headings. All 66 deferred references were activated and both existing references preserved. The crawl resolved all 577 internal occurrences. Portfolio and the hospitality summary remain disabled. The integrated build omits the restricted SEO and Website Development insights, which remain confined to their original individual previews. The Growth Strategy hospitality example remains permission-dependent.

WI-02 verified 35/35 established suites after unchanged Website Design initial-state and brand scroll retries. Twelve other tests passed. The obsolete background and single-form diagnostics failed. Four integrated suites covered routes, journeys, rendering and per-line link targeting. Results include 224/224 responsive combinations, seven menu sizes, 64 full-page comparison pairs, seven mocked forms and all 15 service booking and WhatsApp destination sets. Services 01?05 retain local forms and 06?15 retain consultation-first routing. No preselection or attribution changes. The integrated provider stub is empty. External delivery was not tested.

Generated styles preserve heading link treatment and readable Performance Marketing links on white. The 64 axe checks retained the existing floating/sticky region issue only. The 52 sequential Lighthouse runs scored 100 desktop and 91?98 mobile performance, 100 accessibility and best practices and 63 SEO under preview restrictions. AI & Automation mobile median was 92 versus 94 previously, with higher blocking time. Retain for WI-06. No confirmed new private data exposure in 83 supporting files. Public assets can remain reachable independently of HTML. See local `review.md`, `gallery.html`, `inventory.json` and `performance.json` under the evidence path above.

DEP-02 through DEP-05 are implemented and verified locally only. DEP-24 covers loopback review only. External staging and production activation remain unverified. The owner reports Render auto-deploy from master to public. Confirm the dashboard command against `node build-config.mjs` before publication. No live inspection or deployment.

Keep open the production domain, Portfolio, hospitality and historical permissions or continued exclusion, Mobile App attribution and screenshots, UI/UX claims, figures, client examples, vendor and measurement qualifications, Calendly setup and delivery, service-specific WhatsApp checks, form-specific inbox verification, preselection and attribution decisions, spam controls, production SEO, fluent Arabic review, physical devices, other browsers, screen readers, shared accessibility, historical intermittents including CRO line 317 and 960px motion, performance, privacy, legal, hosting security, Render rollback and final client approval. Preserve prior owner-verified integration results. Next proposed step after owner review is WI-03, pending separate authorisation.

## Service 15, AI & Automation (Build)

**AA-02 | 30 December 2026 | Owner-approved and design-frozen.** The owner completed a second visual and functional browser review. AA-01 functionality and the complete AA-01R responsive rendering are the final baseline for all 11 editorial sections, 16 units and 14 independent workspaces. Grow 6/6, Design 4/4 and Build 5/5 are frozen. All 15/15 services are implemented, owner-approved and design-frozen. Creative or material functional changes require express owner approval. Website-wide integration, hardening and production activation each require separate authorisation. No release is approved.

Keep every publication hold below. Confirm service-specific Calendly intake, WhatsApp prefill, Blueprint routing, attribution and actual delivery separately. Retain spam protection, example permissions, commercial qualifications, fluent Arabic, physical devices, additional browsers, screen readers, shared accessibility, performance and intermittent findings. Canonicals, metadata, sitemap, indexing, navigation, deferred links, Portfolio and final client release approval remain separate gates.

#### Earlier AA-01 and AA-01R evidence (superseded status)

**AA-01R | Presentation refinements for second owner review.** Second owner browser review remains open. Keep Service 15 isolated and unpublished pending separate AA-02 authorisation. Retain all publication dependencies below, the shared WhatsApp and mobile sticky landmark findings and the intermittent CRO line 317 colour mismatch for hardening. The unchanged rerun passed without establishing a cause.

**AA-01 | Isolated implementation for owner browser review.** The owner-approved design record is `client-content/service-pages-revised/UGA-15-Master-Approved-Specifications.md`. Its embedded client brief governs the wording. Eleven editorial sections contain 16 design units, including 14 independent local simulations and the reference FAQ and consultation suite. The original collection has 15 implementations and 14 frozen pages through the owner's Mobile App Development checkpoint `f8a31bb`. Service 15 needs owner visual and functional review before separate AA-02 verification and freeze. No production activation or deployment is authorised.

Build with `node build-pages.mjs --preview-ai-automation`. Serve with `python -m http.server 8014 --bind 127.0.0.1 --directory tests/.out/ai-automation-preview`. Open <http://localhost:8014/services/ai-automation/>. Keep noindex, nofollow, empty preview form configuration and deferred CRM, custom software and lead generation references.

AA-R01 keeps QT-2048 for follow-up and dispatch distinct from QTE-2048 for pricing. AA-R02 preserves the 06B dispute INV-2048 (AED 1,250). In 08B use INV-2049 for the layout change (AED 2,520), INV-2051 for the missing total (AED 1,800 plus AED 90 VAT cannot establish a payable amount) and INV-2050 linked to FIN-2050 (AED 840). Preserve the recovery IDs. These are fictional exercises.

Evidence lives in `tests/.out/ai-automation/aa-01/`. See `ledger.json` for the 778 grouped acceptance areas and `architecture.json` for AA-A1 through AA-A10. The baseline covers 239 existing files. Excluding this task's builder and four documentation files, 234 SHA-256 fingerprints matched. See the handoff for test scope and PLACEHOLDERS.md for publication dependencies.

**Publication remains blocked.** Validate the actual Calendly topic “Workflow automation assessment”, intake question “What task repeats, which systems are involved and how often does someone need to intervene?”, booking confirmation and notifications. Verify the WhatsApp destination and prefilled message on devices. The homepage contains AI & automation. Test selection, mobile confirmation and genuine enquiry delivery separately. Automatic preselection and originating path attribution remain unverified. Preserve the earlier Web3Forms delivery record and all outstanding ownership, spam, CAPTCHA and domain checks.

Require fluent Arabic and mixed-language review, manual screen reader, physical-device and cross-browser testing. Confirm integration capabilities, permissions, data handling, account ownership, licensing, support, operational responsibilities and handover terms. The fictitious part request and all illustrative amounts are unsuitable as client results. Agree production domain, canonical and social metadata, sitemap, structured data, service directory, shared navigation and contextual link activation separately. Keep the Portfolio URL and other sitewide requirements open.

## Service 14, Mobile App Development (Build)

**MA-02 | Owner-approved, frozen and committed at `f8a31bb`.** MA-01 is complete. The owner confirmed visual and functional browser approval of all 14 units across 11 sections. Preserve the approved implementation on `service-pages-foundation`. Service 14 remains preview-only. Frozen progress is 14/15 (Grow 6, Design 4, Build 4). No production integration or publication approval.

The editorial source is `client-content/service-pages-revised/UGA-14-Mobile-App-Development-Final.md`. The owner authorised the replacement contracts MA-R1 through MA-R5 in `client-content/service-pages-revised/UGA-14-Reconstructed-Interaction-Specifications.md`. The consolidation audit archives the earlier design source. Keep the private references outside production. The continuation sets 05 to white, 06 to grey and the reservation to Saturday 23 January 2027, 15:00 UAE. The notification scenario updates arrival to 16:30. All examples are fictional.

The owner corrected the iPhone concierge preset from ISOK to ISEK (iOS, platform-sensitive, equivalent journeys, named team). MA05-V14 passed with Native iOS under rule 2. ISOK remains invalid and the controller rejection test passed. MA-A1 through MA-A9 verified locally. The 14 simulation areas include separately resettable comparison and retail examples. See HANDOFF.md for grouped verification, the 130-area register, final performance and protected-file results. Evidence is in `tests/.out/mobile-app-development/ma-02/`.

Publication still requires permission for hospitality attribution and public listings/screenshots, live Calendly topic, confirmation, notifications and intake (“Who will return to the app, on which devices and for what task? Is there an existing API?”), WhatsApp destination and prefill, and homepage Mobile apps selection, delivery and mobile confirmation. Campaign parameters do not configure intake. No automatic preselection or originating-service attribution is assumed. Check Web3Forms ownership and spam protection, Portfolio, deferred website-design, ui-ux-design, custom-software-development and ecommerce-development links, canonical, social and structured metadata, sitemap, directory and navigation. Retain shared accessibility, performance, physical device, Safari, Firefox, screen reader and fluent Arabic review. No external actions tested.

## Custom Software Development, Service 13

**CS-02 · 29 December 2026.** **Frozen — owner approved, final verification complete, awaiting manual Git checkpoint.** The owner completed all 25 visual and functional browser review items and explicitly approved all 15 design units across 11 editorial sections, 16 independent simulations and CS-A1 through CS-A8. Specification recovery is closed. The checkpoint brings the committed frozen-service count to 13/15. No publication, deployment or production route activation is authorised.

Specification recovery closed with `client-content/service-pages-revised/UGA-13-Approved-Interaction-Specifications.md`. All five recovered units are in the isolated preview. Preserve the approved implementation and keep publication disabled. Fictional milestone acceptance and discussion checklist completion grant no production or legal authority.

- Verify actual Calendly availability, software requirements consultation topic, intake question, campaign attribution, confirmation and notifications. Check the WhatsApp destination and encoded prefill on device.
- Verify homepage Custom web apps selection, actual service enquiry delivery and mobile confirmation. Automatic preselection, originating route attribution and service-specific guidance need separate authorisation. Keep the existing full name, company, corporate email, service and project details path with “Get my UAE Growth Blueprint”. Proposed optional question: “What process or product needs to change, and which systems will it have to work with?”
- Confirm discovery availability, separate scope, editable file and sharing rights, third-party restrictions, source ownership and licences, hosting accounts, export, handover and integration access and feasibility.
- Keep CRM, AI automation, UI/UX and mobile app destinations deferred. All four references are present as inactive spans. Canonical, social metadata, sitemap, structured data, navigation, directory, Portfolio, case permissions, Web3Forms ownership, provider spam controls, CAPTCHA and domain restrictions remain subject to release review.
- Physical devices, Safari, Firefox, screen readers, applicable fluent Arabic review, sitewide hardening and publication authorisation remain open. Track mobile performance variation and intermittent desktop Hero CLS in the hardening audit. Earlier production delivery evidence does not verify this service journey.

## Ecommerce Development, Service 12

**Owner-approved and frozen — EC-02**. The owner accepted the rendered implementation, refinements and illustrative assumptions. Merchant integrations remain unverified.

- Obtain separate owner publication authority. Keep routing, navigation, production metadata, canonical, indexing and sitemap activation pending.
- Keep trade ordering portal, SEO team, shopping campaigns or other paid media, checkout conversion and mobile app inactive until their routes are approved.
- Verify the Calendly destination, 30-minute Ecommerce order and checkout review topic, intake question, visitor confirmation, booking and notifications. The campaign identifies the source only. Verify WhatsApp destination and unfinished product prompt.
- Confirm manual Ecommerce selection, submitted enquiry, inbox receipt and mobile confirmation. Defer automatic preselection, service-specific guidance and originating service attribution. Preserve provider safeguards and review spam, CAPTCHA and domain controls.
- Verify merchant account methods, onboarding ownership, authorised test access, gateway, courier and inventory compatibility. Confirm reservations, expiry, refunds, substitutions, inspection, delivery areas and fees, installation, COD collection and settlement, migration, cutover, commercial scope and maintenance terms.
- Require fluent Arabic review, physical devices, Safari, Firefox, manual screen-reader checks and website-wide hardening. Retain shared landmark findings and all historical intermittent regression findings.

## Website Development, Service 11

**Owner-approved and frozen — WD-02R**. Approval covers implementation only. No production publication is authorised. All simulations use fictional evidence. The following remain open.

- Obtain written insurance calculator publication permission and review historical suitability before any use outside the dedicated local preview. Review Arabic with a fluent reader and establish actual bilingual mapping, legacy links and migration requirements.
- Confirm scope, licences, support terms, integration owners and release responsibilities. Verify the Calendly topic, intake question, booking and notifications, WhatsApp number and prefilled message, homepage Web development receipt and mobile confirmation. Preserve provider safeguards and outstanding spam, CAPTCHA and domain controls.
- Homepage selection remains manual. Defer service preselection, intake guidance and source attribution. Keep website design, CRM integration, customer portal, ecommerce build and SEO team inactive until their destinations are authorised.
- Complete physical-device, Safari, Firefox and manual screen-reader checks. Retain shared landmark findings and all historical intermittent checks for hardening, including the CRO colour comparison recorded in HANDOFF.md.
- Require separate owner publication authority for the production route, navigation, final metadata, indexing, canonical, structured data and sitemap. Keep preview safeguards in place.

## Conversion Design, Service 10

**Owner-approved and frozen — CD-01R**. The owner completed desktop and mobile browser review and approved the entire implementation, including all five refinements. Production publication remains unauthorised.

- [x] Owner browser approval of all ten sections and the CD-01R refinements recorded. Local implementation freeze complete.
- [ ] Confirm actual bilingual staffing separately from the simulated technical readiness check. DEMO-104 is illustrative only. No real reservation, staffing or message delivery has been verified.

- [ ] Confirm campaign suitability, offer terms, exclusions, service areas and access criteria before replacing any example with a real offer.
- [ ] Review Arabic fluency, mixed-direction rendering on physical devices and receiving-team language capability.
- [ ] Agree hosting, subscriptions, post-launch changes and responsibility for CRM, booking and analytics. Obtain permission for an actual test request and team read-back of service, location and campaign source.
- [ ] Verify Calendly topic, duration, intake, attribution, confirmations and notifications. Verify live WhatsApp recipient and exact prefill including the trailing space.
- [ ] Verify homepage Conversion design selection, actual delivery and mobile confirmation. Automatic preselection, source attribution and service-specific guidance remain open.
- [ ] Obtain publication authority before enabling deferred references, production navigation, canonical, social metadata, sitemap or structured data.
- [ ] Retain Portfolio destination, Hospitality and insurance permissions, Web3Forms ownership, spam protection, CAPTCHA and domain restrictions. Check physical devices, Safari, Firefox, manual screen readers, shared landmark findings and historical intermittent tests.

## UI/UX Design, Service 09

UIUX-02, 2026-12-28. The owner visually approved all ten implemented sections and the complete composition in the local browser. No refinement round was required. UI/UX Design is officially frozen locally and committed at 827aec9. Production publication remains unauthorised.

- [x] Service 09 checkpoint 827aec9 confirmed.
- [ ] During moderated testing, verify pasting DXB-417 into a support message and confirming the time. The studio provides copy feedback and prompts. Participant comprehension remains unverified.

- [ ] Obtain fluent Arabic review and verify RTL, mixed-direction references and copying on real devices. Check Safari, Firefox and manual screen-reader use.
- [ ] Confirm research recruitment scope and suitability and permission for the historical financial services example. Keep prototypes illustrative. Do not imply measured uplift or completed usability research.
- [ ] Verify Calendly topic “Product usability review”, intake “Which task is difficult, who performs it and on what device?”, campaign attribution, booking confirmation and notifications. Verify the live WhatsApp recipient and prefill.
- [ ] Check homepage UI/UX design selection, actual delivery and mobile confirmation. Automatic preselection and source attribution remain open. Retain Web3Forms ownership, spam protection, CAPTCHA and domain restrictions.
- [ ] Obtain separate publication authority before enabling navigation, four contextual links, canonical, social metadata, sitemap and structured data. Retain Portfolio destination, Hospitality and insurance permissions, shared accessibility issues and intermittent regression investigations.

## Website Design, Service 08

- [x] WD-02 owner browser approval and technical verification complete. All ten sections officially frozen without a refinement round. Grow 6/6, Design 2/4 and Build 0/5 are frozen, for 8/15 overall.
- [x] Local checkpoint fb082f3 recorded.
- [ ] Keep production disabled until separately authorised.
- [ ] Obtain fluent Arabic review and approve the illustrative venue. A replacement real project needs permission and a verified UGA design role. Confirm development and language scope.
- [ ] Verify Calendly topic, intake, attribution, confirmations and notifications. Check live WhatsApp destination and complete prefill. Verify homepage Website design selection, mobile confirmation and inbox receipt. Preselection, originating service path and contextual project guidance remain separate homepage work.
- [ ] Confirm canonical and social metadata, sitemap, structured data, incoming links, navigation and explicit publication permission. Keep /services/ references deferred for landing-page-design, website-development, crm-automation, brand-strategy, conversion-rate-optimisation and seo until independently active.
- [ ] Retain Portfolio URL, case-study permissions, Web3Forms ownership, spam prevention, CAPTCHA and domain checks. Complete physical-device, Safari, Firefox, screen-reader and shared accessibility reviews. Retain historical SEO clearance, navigation geometry, Blueprint execution context, CRO 960px motion and WD-01 regression findings for site-wide hardening.

## Brand Strategy, Service 07

- [x] All nine designs and rendered sections approved without a refinement round. Final technical verification complete (18/18 suites, 14/14 widths). Brand Strategy is officially frozen in the isolated preview on port 8006. At the Brand Strategy checkpoint, Grow 6/6, Design 1/4 and Build 0/5 were frozen, for 7/15 overall.
- [x] Brand Strategy and outstanding CRM documentation committed together at f5249cc. Keep production disabled pending separate authorisation.
- [ ] Confirm the illustrative occupied hotel presentation and obtain fluent Arabic editorial approval.
- [ ] Verify the existing 30-minute Calendly event, Brand positioning review topic, brand-strategy campaign attribution, visitor confirmation and notifications. Recommended intake question “Are you launching or repositioning? What does the business say today, and who needs to understand it?”
- [ ] Verify the WhatsApp number and complete encoded prefill including the trailing space. Test manual Brand strategy selection, delivery, inbox receipt and confirmation on the homepage, including mobile. The /#final-form alternative supports manual selection. Automatic selection, originating service attribution and service-specific guidance remain deferred.
- [ ] Keep Growth Strategy linked. Activate deferred /services/website-design/, /services/performance-marketing/ and /services/landing-page-design/ references only after destination approval. Confirm production domain, canonical and social metadata, sitemap, structured data, incoming links and navigation.
- [ ] Retain separate Portfolio URL, case-study permissions, Web3Forms ownership, spam prevention, CAPTCHA and domain restrictions. Complete device, Safari, Firefox, manual screen-reader, shared accessibility and site-wide hardening checks before publication authorisation.

## CRM & Automation preview and publication checks

- [x] Owner visually approved the complete CRM implementation. All 14 design units and 11 main sections are officially frozen. All six Grow pages are frozen (6 of 15 at the CRM milestone, 40%).
- [x] Final verification passed 16/16 suites and 14/14 CRM widths. See HANDOFF.md for Hero, Lighthouse, accessibility, protected-file and isolation results.
- [x] Final CRM verification documentation following b3b5628 included in f5249cc. Production release remains unauthorised.
- [ ] Verify the existing 30-minute Calendly event, Sales process assessment topic, CRM campaign attribution, visitor confirmation, notifications and intake question: “Which CRM do you use, how many people need access and where does follow-up stall?” Campaign tags only identify the source. Verify the WhatsApp destination and CRM prefill on devices.
- [ ] Test manual CRM & automation selection, submission, mobile confirmation and actual inbox delivery via /#final-form. Automatic selection, originating /services/crm-automation/ attribution and CRM-specific project guidance remain deferred website-wide work. Preserve provider spam, domain and submission safeguards.
- [ ] Confirm commercial and measurement scope, subscriptions, capabilities, messaging connections and charges, number portability and message history limits, integration permissions, user roles, record access, migration responsibility and sample verification. Confirm training ownership, delivery, languages and support windows in UAE time. Obtain fluent Arabic review.
- [ ] Verify physical devices, Safari, Firefox and assistive technology. Retain all shared accessibility and intermittent hardening findings.
- [ ] Obtain separate approval for navigation, route, canonical origin, social metadata, indexing and sitemap. Keep ai-automation, lead-generation, custom-software-development and performance-marketing references deferred. Leave existing reciprocal links inactive.

## Conversion Rate Optimisation preview and publication checks

- [x] Owner visually approved and froze all ten sections including CRO-01 decision card alignment, CRO-02 Experiment Decision Framework and CRO-03 Section 08 workflow restructuring. CRO was the fifth frozen service.
- [x] All 12 suites passed through CRO-02. Both CRO suites passed 14/14 widths after CRO-03 including the unchanged page rerun. Protected fingerprints matched. Production publication remains unauthorised.
- [ ] Investigate the intermittent 960px Hero reduced-motion assertion during website-wide hardening. The dedicated Hero suite passed. The cause remains unconfirmed. Preserve the shared accessibility findings in HANDOFF.md.
- [ ] Confirm commercial scope, measurement access and consent, redacted evidence, baseline quality, eligible traffic, event accuracy, assignment and allocation, minimum meaningful change, business cycles, delayed outcomes, stopping rules and booking conflict safeguards. Publish no uplift without verified sample, baseline, dates and permission.
- [ ] Obtain fluent Arabic review of RTL field labels, number correction and directionality. Verify real devices, Firefox, Safari and manual assistive technology.
- [ ] Verify CRO attribution, source, mobile submission, confirmation and actual inbox receipt. Confirm fallback behaviour, Calendly campaign and intake, WhatsApp prefill and live handover. Local evidence is mocked. Retain shared spam and provider controls.
- [ ] Confirm canonical origin, social metadata, indexing, sitemap, structured data, navigation and production approval. Keep UI/UX design, landing page design and website development references inactive until authorised. Preserve all separate site-wide publication dependencies.

## Lead Generation preview and publication checks

- [x] Hero visually approved. All designs and composition approved. Section 10 replaces the temporary anchor.
- [x] Owner visually approved the complete ten-section implementation.
- [x] Owner authorised restoration of coordinated Section 05 examples and the Section 06 "or" wording. Both are implemented locally.
- [x] Final owner review approved the restored Section 05 Before/After interaction and corrected Section 06 wording. All ten sections are technically verified and officially frozen.
- [x] Owner committed the Lead Generation freeze at 2fe41cc. Production publication remains unauthorised.
- [ ] Confirm service areas, language handling, Calendly campaign and intake, WhatsApp prefill and live delivery to the intended recipient. Local form evidence is mocked only.
- [ ] Check physical devices, Safari, Firefox and manual assistive technology. Retain Web3Forms ownership, spam, CAPTCHA, domain, Portfolio, Hospitality and insurance permission checks and explicit production authorisation.
- [ ] Follow revised brief lines 19 to 36 and 167 to 171. Submit service `Lead generation` and path `/services/lead-generation/`. Require name, business or website and either phone/WhatsApp or work email. Optional prompt and booking intake question: "What do you sell, where can you deliver it and why does sales reject enquiries?". Exclude customer names and contact details from the assessment description. Offer and booking topic: Lead quality assessment. Submit label: "Get my free lead quality assessment".
- [ ] Preserve fallback `/#final-form` with service and source where supported. Keep alternatives available on failure. Verify mobile service selection, submission, confirmation and actual inbox delivery separately before launch.
  - Calendly `https://calendly.com/connect-uaegrowthagency/30min?utm_source=uga&utm_medium=website&utm_campaign=lead-generation`
  - WhatsApp `https://wa.me/917859951965?text=Hi%20UAE%20Growth%20Agency%2C%20I%E2%80%99d%20like%20a%20lead%20quality%20assessment.%20The%20most%20common%20reason%20we%20reject%20an%20enquiry%20is%20`
- [ ] Confirm campaign inclusions, sales responsibilities and written commercial terms. The cleaning example is illustrative. Keep attraction, qualification, follow-up, confirmed appointments and wins distinct. Exclude lists, outbound calls and diary management. No volume, appointment or sales guarantees or unconditional per-lead or per-appointment billing. Separate campaign management, ad spend and additional forms or follow-up work.
- [ ] Obtain production route, navigation and related link approval. Confirm production canonical, social metadata and project-wide launch checks before removing preview restrictions.

## Performance Marketing freeze and publication checks

- [x] All eleven designs approved and implemented locally. Section 11 receives both CTAs. The standalone Hero caption was removed as requested.
- [x] Owner visually approved and froze all eleven sections, including the browser interactions, responsive layouts, Sections 02 to 06 and Section 09 refinements.
- [ ] Obtain separate publication authorisation. Confirm illustrative campaign assumptions, free-review limits, account access and analytics/tag approval responsibilities.
- [ ] Obtain fluent Arabic review of terminology, RTL direction and continuity. Verify on physical mobile devices, Safari, Firefox and with screen readers. Retain sitewide accessibility and release checks.
- [ ] Authorise and confirm real Paid media delivery and recipient, source attribution and mobile confirmation. Verify the WhatsApp destination and prefill, Calendly performance-marketing campaign, Ad spend and measurement discussion topic and intake question. Homepage fallback requires manual Paid media selection.
- [ ] Confirm production canonical origin and og:url. Obtain independent route, directory and incoming-link approval before changing the builder guard. Keep SEO inactive. Verify the local Growth Strategy destination on production. Convert data-related spans for landing-page-design, lead-generation, crm-automation and conversion-rate-optimisation only after each route is approved, live and tested. Never deploy the preview.

## SEO and AI search freeze and publication checks

- [x] Owner visually approved all 12 sections including the Section 05 spacing refinement. Design and implementation frozen. Both primary CTAs now reach Section 12.
- [ ] Obtain separate release approval after completing publication checks. Keep the preview private.
- [ ] Insurance example remains unpublished. Obtain and record written permission for the exact figures, period and context before changing the default exclusion. Follow HANDOFF.md. Calculator engagement cannot establish channel, lead, conversion or revenue attribution.
- [ ] Obtain fluent Arabic review of the supplied terminology, direction and line breaks. The bilingual journey is illustrative.
- [ ] Confirm production origin before adding absolute canonical and og:url for /services/seo/. Verify preview noindex stays out of the authorised release.
- [ ] Verify live SEO receipt, source and confirmation separately with authorisation. Check Calendly topic Public search visibility review, campaign seo and intake question Which URL, service, language and area should we check? Verify the supplied WhatsApp prefill and homepage fallback. Manual selection of SEO & AI search is required. No source is transferred to the homepage.
- [ ] Approve production routing and homepage directory activation separately. Keep the incoming Growth Strategy reference deferred until explicitly authorised. Activate website development, ecommerce development, lead generation, conversion rate optimisation and CRM references only as each destination becomes available.
- [ ] Verify physical mobile devices, Safari, Firefox, screen-reader interaction, focus clearance and the shared floating-control landmark issue. Existing site-wide commercial, security, domain and release checks remain open.

## Growth Strategy publishing gates (separate from homepage placeholders)

- [x] Owner approved the previous hero and the Overview including comparison card layout, styling and spacing. Preserve the approved design baseline.
- [x] Owner approved the revised hero including content, illustration, typography, proportions, spacing and CTA. Both the revised hero and reconfirmed Overview are frozen.
- [x] Owner visually approved the assessment layout and proportions. Keep the normal appearance frozen.
- [x] Assessment hover colours approved.
- [x] Earlier campaign card design approved. The revised decision memo supersedes that example.
- [x] Owner approved the Commercial Insight Panel design.
- [x] Owner approved and froze Investment Decisions including the revised Commercial Insight Panel and CTA.
- [x] Owner approved Market Entry Pathways. Keep all sections through Market Entry frozen.
- [x] Owner visually approved the entire current Growth Strategy page on 24 December 2026. Preserve the desktop and mobile design until explicitly authorised to change it.
- [ ] Block publication while content is mixed. Review the template and release separately.
- [x] Owner approved and froze the revised Assessment Framework including Panel 03 and hover.
- [x] Owner approved and froze Budget Meeting Deliverables and the Leadership Decision Dashboard.
- [x] Strategy Implementation approved and frozen including Delivery estimates.
- [x] FAQ panel approved and frozen including the separate scope and fee for UGA delivery and conditional timing.
- [ ] Confirm the scope of specialist assessments and separate estimates before publication.
- [x] Owner approved and froze the final Growth Blueprint including the Option A consultation layout and form.
- [ ] Review SEO and Open Graph descriptions separately.
- [x] Local Blueprint intake, service attribution, alternative links and mocked submission states verified. Live service receipt remains open.
- [ ] Verify service attribution, intake and confirmation on a real phone. Check the revised WhatsApp message and Calendly event intake before launch. The /#final-form fallback requires manual service selection.
- [ ] Confirm the revised free review scope and operational turnaround. The service offer and success message no longer state one business day. Confirm alignment with the FAQ opportunity and the homepage fallback before release.
- [ ] Resolve the earlier comparison responsibility question and agree who prepares the crew memo and which research belongs in the paid scope. No figures represent client results or guaranteed returns.
- [ ] Confirm the production origin before adding the absolute canonical and og:url for /services/growth-strategy/.
- [ ] Confirm public permission for the acquisition-only hospitality example. The revision drops the retired /#cases link. Reconcile the disabled summary separately without assuming Portfolio as a replacement.
- [ ] Confirm service-specific live routing separately when authorised. Previous integration evidence applies to the earlier site.

The 14 inactive directory entries are future scope. In the service fragment, data-related records the intended destinations for brand positioning, lead generation, organic search, conversion optimisation, CRM follow-ups and paid campaign management (/services/performance-marketing/). Convert only when their pages are approved and available.

## Remaining integration checks

| Done | File and line | What it is | Needed from |
|---|---|---|---|
| [ ] | Web3Forms dashboard | Account ownership, domain restrictions, spam filtering and CAPTCHA enforcement | Owner to verify provider settings |
| [ ] | Hero and Section 14 | No individual form identified in the live confirmation | Record separate results only when explicitly confirmed |

## Not placeholders, kept for context

- Hero phone input hint `+971 -- --- ----` (`public/index.html`, `#h-phone`) is a format hint made of dashes, not a number.
- Icons (Ticket 8) are Phosphor Icons, regular weight, MIT. The licence is in `public/assets/icons/LICENSE`. No icon is a placeholder. The footer uses a decorative envelope and the official Calendly mark.
- Footer uses the approved light variant on navy.

## Resolved
- [x] The owner approved the Web3Forms implementation after testing a live enquiry on the successfully deployed Render site. The client confirmed receipt at connect@uaegrowthagency.com. The submitted form was not identified, so neither Hero nor Section 14 has individual live verification. The old hardcoded key was removed. Both forms use WEB3FORMS_ACCESS_KEY through the established local .env and Render environment configuration.
- [x] H1 resolved. The owner manually verified telephone and WhatsApp using the approved destinations.

- [x] public/index.html:153 shared desktop and mobile menu displays "Contact us" and links to tel:+917859951965.
- [x] public/index.html:1377 and 1451 Calendly replaces the former final telephone action and adds a footer link. Line 1450 links to the official mailbox.
- [x] public/index.html:1459 floating button links to https://wa.me/917859951965 with unchanged encoded message.

- [x] Header logo at public/index.html:87-88 and footer replacement at 1444-1445. See project_spec.md for sizing and verification.
- [x] Favicon and touch icons at public/index.html:18-21. Four local PNG resources verified. Live favicon requests still need checking.

- Unsplash case study photos: removed in Ticket 5 and replaced by inline SVG diagrams that use only words from each case's copy. No external image requests remain in sections 10 to 12. The new Section 12 photographs are locally hosted.
- EmailJS keys: no longer a placeholder. EmailJS and its script were removed in Ticket 2 (client approved).

## Business commitment awaiting owner confirmation

- [ ] Confirm the existing one-business-day turnaround in the Section 14 reassurance and both homepage success messages. The statement remains unchanged. Section 14 was approved on 2026-12-22, but no document records a separate confirmation of this commitment. Inbox receipt alone does not confirm the response time.


### Section 14 visually approved 2026-12-23, individual live result unspecified

The approved final form requires full name, company, corporate email, an approved service and project details. The disabled service prompt is intentional. See project_spec.md for exact choices. The hidden Web3Forms botcheck checkbox is a deprecated signal. No CAPTCHA was added. Provider checks remain open above. Request approval if CAPTCHA is enforced or actual spam warrants reconsideration.
