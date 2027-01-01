# PROJECT SPEC: UAE Growth Agency website redesign

## BL-05-FINAL | Administrative scope

[Approved design directions](BLOG_ADMIN_DESIGN_SPECIFICATION.md) cover 16 units. Apply [48 operational defaults](BLOG_ADMIN_OPERATIONAL_DEFAULTS.md) through [shared contracts](BLOG_ADMIN_INTEGRATION_SPECIFICATION.md). The [owner approval record](BLOG_ADMIN_DESIGN_CONSOLIDATION_REPORT.md) closes BL-05. Five of nine blog milestones are complete (5/9). BL-01 through BL-05 cover requirements, architecture and design. BL-06 through BL-09 remain pending, starting with separately authorised BL-06A. All [20 feasibility gates](BLOG_TECHNICAL_FEASIBILITY_REGISTER.md) remain open. The following sequence is planned only. BL-06A must establish feasibility before technology commitment.

- BL-06A | Technical foundation and hosting feasibility.
- BL-06B | Database schema and migration foundations.
- BL-06C | Authentication, MFA and session foundations.
- BL-06D | Roles, permissions and audit foundations.
- BL-06E | Authors, categories and configuration foundations.
- BL-06F | Article lifecycle and revision foundations.
- BL-06G | Editorial toolkit and structured content.
- BL-06H | Media management and private asset infrastructure.
- BL-06I | SEO, social metadata and shared validation.
- BL-06J | Article registry, dashboard and bulk operations.
- BL-06K | Scheduling, publication and infrastructure recovery.
- BL-06L | Complete administrative application integration.
- BL-07 | Public journal integration using frozen BL-03 and BL-04 designs.
- BL-08 | Comprehensive security, accessibility, performance, SEO and regression verification.
- BL-09 | Final freeze and authorised release readiness.

## BL-04-PREVIEW | Reference hierarchy and change control

1. The original client specification controls functional scope.
2. [BL-02 and approved amendments](BLOG_ARCHITECTURE.md) define the planned architecture.
3. Frozen [BL-03](BLOG_PUBLIC_DESIGN_SPECIFICATION.md) and [BL-04](BLOG_ARTICLE_DESIGN_SPECIFICATION.md) define public visual and editorial requirements.
4. The [owner-approved integrated preview](tests/blog-preview/README.md) is the frozen reference for composition, typography, spacing, responsive hierarchy, brand, editorial components, navigation, reading, demonstrated interactions, conversion placement and empty or exceptional states.

Preserve the prototype through BL-05, BL-06 and BL-07. Do not overwrite or replace it without authorisation. Document conflicts for explicit owner resolution. Material changes to appearance, layout, interactions or editorial presentation require explicit owner approval. Technical improvements may be proposed. Production functionality, security, accessibility and performance obligations remain in force.

## SEO-02 metadata and blog roadmap

This amendment supersedes earlier sequencing and hosting assumptions. Render is for temporary review only. Hostinger is intended for production subject to plan and capability verification. No framework, database, runtime or final origin has been selected. The owner approved SEO-02 and the implementation is frozen. Production canonical activation remains pending and review output remains non-indexable. Full historical browser and Lighthouse regression matrices are outstanding. The owner confirmed receipt of the complete client Blog Management System specification. BL-01 is complete and owner-approved. The modular hybrid direction is approved. [BL-02 architecture](BLOG_ARCHITECTURE.md) and [development checklist](DEVELOPMENT_CHECKLIST.md) are planning records. Fastify, Node.js, MariaDB, Tiptap and storage remain provisional pending hosting, dependency and owner approval. BL-02 architecture planning is approved. All seven selections in the [BL-03 public design specification](BLOG_PUBLIC_DESIGN_SPECIFICATION.md) are owner-approved and frozen, including S04 Option B. The owner approved the BL-03 report and consolidated documentation. BL-03-D01 through BL-03-D03 are resolved. The [BL-04 article specification](BLOG_ARTICLE_DESIGN_SPECIFICATION.md) is final. The owner approved the BL-04-FINAL report, consolidated specification, all 9/9 visual directions, all 15/15 editorial defaults and revised hybrid BL04-D09. Documentation finalised and design frozen. Zero editorial approvals outstanding. Public blog and CMS implementation have not started. BL-05 is owner-approved, complete and frozen. BL-06 through BL-09 are pending. Blog frontend and backend implementation have not started. Implementation and deployment remain unauthorised.

### Metadata contract

The dependency-free seo.mjs module has no filesystem, HTTP or database dependency. Existing service paths remain in service-routes.mjs. The homepage and service/About fragments supply approved titles and descriptions to staticHead. The isolated Portfolio renderer supplies plain text to metadata without importing its private records into the service registry. All current entry points remain review-only. Review output preserves the original social fields where present, emits one noindex, nofollow directive, and omits public canonicals, JSON-LD, tracking and public image URLs. Never treat noindex as access control.

A future trusted adapter may use metadata(record, policy) in the initial HTML response or at generation time. Supply plain title, description, kind, path, a visible breadcrumb label on nested pages and optionally a separately approved /assets/social/ image. publication(record, policy) returns null for review, rejects unauthorised records and returns canonical and family only for explicit published, indexable records on an approvedPaths Set in production with a verified HTTPS origin. Resolve permissions before loading public content. Never derive approval, origin or visible fields directly from request headers or arbitrary query parameters. No production allowlist is active. The Portfolio has an additional unconditional publication block. A future separately approved Portfolio release must use cleared public records and evaluate CollectionPage, ItemList and study breadcrumbs without exposing the review dataset.

The production projection emits one self-canonical, robots, Open Graph, Twitter fields and escaped JSON-LD. Use one Organization at /#organization and WebSite at /#website. Per-canonical #webpage, #breadcrumb, #service and #article references keep entity links stable. AboutPage references the same Organization. Article metadata uses BlogPosting, a visible headline and the shared publisher. Never infer authors, dates, locations, ratings, clients or performance claims. Optional founder and FAQ schema require separate content review. Release metadata must be validated against visible content and final hosting before activation.

### Future route and sitemap contract

| Path pattern | Kind and proposed policy |
|---|---|
| /blog/ | archive, CollectionPage for the approved listing |
| /blog/{article-slug}/ | article, BlogPosting and WebPage for approved published posts |
| /blog/category/{slug}/ | archive, opt in only for substantive approved collections |
| /blog/author/{slug}/ | archive, require a public byline and author consent |
| /blog/page/{n}/ and category or author equivalents | archive, unique title and self-canonical for eligible pages starting at 2. The base path represents page one. |

These are reserved patterns and example inputs only. No routes or blog data are generated. Resolve slug collisions and page bounds in the future application. Return real missing-page statuses for unknown pages. Require server-side access control for any editorial previews. Never publish admin, draft, preview, scheduled, withdrawn or unapproved records. Keep them out of public caches, navigation, feeds, metadata, image discovery, analytics and crawler outputs. The future admin must have blog-only scope.

SEO-03 will consume the same publication decisions for a main /sitemap.xml index. Articles use the post family for /post-sitemap.xml. Eligible pages and approved listings use the page family for a separate page sitemap. Accept only verified public canonical HTTP 200 URLs. Deduplicate entries and derive lastmod only from trustworthy significant changes. Invalidate on publication, withdrawal or canonical changes. Do not generate these files during SEO-02 or BL planning.

### Owner-directed blog phases

1. BL-01. Requirements and feasibility approved.
2. BL-02. Architecture planning approved. Stack conditional. Local verification first.
3. BL-03. Seven listing and archive design units approved. Consolidated documentation approved and frozen.
4. BL-04. Public Article Template Design owner approved, documentation finalised and design frozen. Material visual and editorial changes require explicit owner approval.
5. BL-05. Administrative design owner-approved, complete and frozen.
6. BL-06. Backend, persistence and administration in gates A through L.
7. BL-07. Public rendering, publishing and isolated SEO integration in gates A through J.
8. BL-08. Verify permissions, privacy, accessibility, responsiveness, backups, recovery, performance and frozen-site regressions.
9. BL-09. Complete owner review, resolve findings, document and freeze the approved blog.

### Proposed BL-04 design exploration sequence

Historical planning labels follow for continuity. Section 3 of the [BL-04 article specification](BLOG_ARTICLE_DESIGN_SPECIFICATION.md) supersedes these labels and records the nine selections. No implementation is authorised.

- BL-04-S01: Article hero, breadcrumbs and reading metadata.
- BL-04-S02: Featured image and editorial introduction.
- BL-04-S03: Reading layout, sticky TOC and reading progress.
- BL-04-S04: Rich text typography and standard content blocks.
- BL-04-S05: Advanced content blocks, tables, callouts and media.
- BL-04-S06: Inline conversion CTAs.
- BL-04-S07: FAQ and sources.
- BL-04-S08: Author biography and article closing.
- BL-04-S09: Related articles and next-reading experience.

Only after blog implementation, verification and approval may SEO-03 crawler files, SEO-04 HTTP infrastructure, SEO-05 custom 404, SEO-06 Google integrations and SEO-07 verification and freeze resume. WI-03 requires independent authorisation. All earlier publication restrictions survive this amendment.

Read this whole file before writing any code. Follow it exactly. If something here conflicts with what you would normally do, this file wins.

---

## Service extension (Growth Strategy design approved and frozen)

**Editorial width for future service pages.** Standalone conclusions and insight panels that span the container should use the available text width after padding, borders and icons. Apply reading-width limits where they help inside editorial columns. Let text wrap naturally. Leave frozen pages unchanged.

Service pages foundation, local review on `service-pages-foundation` from `f1ac0de`. The approved homepage navigation remains the baseline. Services now opens a shared disclosure. Only Growth strategy is linked at `/services/growth-strategy/`. The other 14 entries display their supplied names without active URLs. Local only. The owner visually approved the entire current Growth Strategy page on 24 December 2026. Freeze its desktop and mobile design, including the existing Hospitality Example, FAQ accordion and final Blueprint. Require explicit owner approval before changing the design. Reusable template and publication approval remain separate.

### Standard final sections for all 15 services

The owner designated the actual Growth Strategy implementation in `pages/growth-strategy.html` and `public/css/service.css` as the definitive UI reference. Reuse its markup, typography, spacing, borders, responsive layout and accessibility for future services. Preserve each revised brief's copy, field requirements, service attribution, originating path and contact destinations.

**FAQ.** Use the light-grey outer section, amber eyebrow, left-aligned heading and one full-width accordion. The expanded question and answer share a navy background. Collapsed rows are white. Preserve amber numbering, circular plus/minus controls and keyboard access.

**Growth Blueprint.** Use the full-width navy section with two desktop columns. Keep the left consultation content, "What you'll get" and "Prefer to talk it through?" blocks, outlined Calendly button, amber WhatsApp link and full-form alternative. Where applicable use the white enquiry panel with the same field styling and amber submit button.

Apply this standard prospectively. Keep approved Lead Generation and frozen pages unchanged unless the owner separately authorises standardisation.

### PF-07 Portfolio freeze and local checkpoint

The owner gave final visual approval to PF-06R4 and the complete revised Portfolio. The implementation is frozen locally. Approval covers all 11 design units, the PF-06R2 Hero, PF-06R3 gallery and viewer improvements, PF-06R4 quality curation, the five temporary image holds and the Study 08 panel correction. The private collection shows 20 projects, including all eight detailed studies, across the existing 11 design units. Five archive projects await better authorised source imagery. Their titles are in the ignored holds-r4.md alongside manifest-r4.json. Preserve all 25 private records and prior assets. Restore only after image quality, permission and anonymisation review. WI-03 and publication remain on hold.

PF-06R was declined. PF-06R2 uses full-resolution anonymised Hero imagery and a shorter tall caption fade. PF-06R3 adds separate thumbnails, lossless native-size evidence and 16:10 archive frames. Small and shallow approved crops still need better authorised originals for larger presentation. The approved private review is available at http://localhost:8024/portfolio/. The private Hero uses full-bleed crops with gradient captions and amber selection emphasis. Study 08 now uses its existing limitations text in panel three. Preserve the revised private input pair alongside PF-06. See tests/portfolio-verification.md for recovery and results.

Historical PF-06 freeze following PF-05B owner approval. All 24 preservation and verification gates passed, including 216 private responsive cases, 36 accessibility samples and 52 existing suites. PF-07 supersedes this earlier checkpoint. WI-03 requires separate owner authorisation. Publication remains unauthorised.

PF-05B received final owner visual and editorial approval for the 11 design units, 25 white-label projects, eight studies and anonymised images. PF-06 separates reusable code from ignored private inputs. See the [verification and recovery guide](tests/portfolio-verification.md). PF-05 and earlier entries below are historical. WI-03 remains paused. Production publication is unauthorised.

Preserve the 4 landing and 7 study units, all 35 image associations, fixed study routes, exact approved titles, date wording and zero long dash punctuation. Do not substitute examples when review inputs fail. Any new content requires separate evidence, identity and approval review.

### PF-05 isolated portfolio

Four landing units cover mosaic selection, market stories, a filterable gallery and consultation. Seven detail units cover brief, challenge, methodology, execution, evidence, related work and conversion. Only qualitative evidence is eligible in these fixtures. Keep numerical displays withheld.

All eleven approved designs implemented for local review only. Browser approval, freeze and production activation remain pending. All 216 responsive samples passed and 52 existing suites passed including three unchanged mock-configuration reruns. Shared accessibility and earlier sitewide findings remain open. See the [verification register](tests/portfolio-verification.md) for sources, safeguards, evidence, limitations and restart commands.

### AU-02 About Us implementation freeze

**Owner-approved and frozen locally. Manual Git checkpoint pending.** AU-00 planning and AU-01 implementation are complete. The owner explicitly approved AU-R01 and all eleven sections. The records below this checkpoint describe earlier stages. WI-02 remains paused for owner review and WI-03 remains unauthorised. No integration, deployment or publication approval.

The approved baseline is the original master with the AU-R01 overrides. Keep the eyebrow, H1, both paragraphs and native CTA together opposite aligned portraits. Sections 01 and 09 identify Pallav as Co-Founder | Growth Consultant and Ritik as Co-Founder | Digital Consultant. Retain all four original biographies. The 2023 collaboration date does not establish agency age.

Evidence under `tests/.out/about-us/au-02/` includes acceptance.csv, responsive.json, photos.json, clearance.json, journeys.json, axe.json, performance.json, integrity.json and frozen.sha256. The 430 requirements comprise 399 passed, 25 individually owner-approved visual requirements, two inapplicable placeholder checks and four deferred publication requirements. All ten architecture principles were verified within local scope. The dedicated suite passed 22 widths, 12 keyboard journeys and 91 ordered comparisons in each scripting mode (89 original plus two approved titles). Hero gap 20px and portrait offset 0px throughout. Four full-page screenshots matched AU-R01 pixel for pixel. Axe retained only the shared region finding. All seven shared suites passed serially after correcting the evidence runner's import path. Preserve the historical AU-01 concurrent failures and serial passes without inferring permanent resolution.

Three Lighthouse runs per profile gave median desktop/mobile performance 100/97, LCP 495/2116ms, CLS zero and 383900 bytes. Accessibility and best practices scored 100 and intentional noindex yielded SEO 63. Local fixtures reproduced 99 integrated and 65 About Us preview files byte-for-byte. Production remains homepage and Growth Strategy only. Keep the loopback preview on 8016 with noindex, nofollow and an empty provider file.

The fresh baseline covered 14425 files including all eight unchanged photographic assets. The evidence directory and an inaccessible historical temporary folder were outside the comparison. The SHA-256 digest of the 17-file frozen.sha256 manifest is `b99ecca6ef56d4b6a8640635c9f2c498f138994bbdc3df7b0abe18b777c4b8fb`. Reproduce by sorting its repository-relative paths, hashing raw bytes and writing lowercase hashes followed by two spaces, path and LF in UTF-8. Review shared builder, registry and documentation dependencies with paused WI-02 before any checkpoint.

Keep AU-C01 through AU-C05 below open. Both originals remain below the preferred 1600 by 2000 resolution. Assets under public can be accessible independently of the route. Confirm permissions before publication. Physical devices, Safari, Firefox, manual screen readers, live contact journeys, production SEO, schema, analytics and wider publication safeguards remain outstanding.

### AU-R01 About Us hero and founder designations

Owner-authorised refinement after AU-01. Ready for owner review, no AU-02 freeze. The owner accepted the other section designs. This supersedes the spanning H1 and staggered hero portraits in the original master. The eyebrow, H1, both paragraphs and existing CTA now form the left column. The portraits align in the right column. Both hero captions and Section 09 identity strips now give Pallav the role of Co-Founder | Growth Consultant and Ritik the role of Co-Founder | Digital Consultant. The original client source, biographies and professional background references remain unchanged.

At 1440px the heading-to-copy gap fell from 163px to 20px and the hero from 896px to 670px. The revised labels add one line to Section 09 at 320px. No profile styling changed. Local checks passed at 22 widths, with 91 ordered comparisons in each scripting mode (89 original and two approved role overrides), 12 keyboard journeys and four shared regression suites. Only the existing shared landmark finding remains. Evidence lives under `tests/.out/about-us/r01/`. Review at http://localhost:8016/about-us/. WI-02 and WI-03 remain paused. AU-C01 through AU-C05 and all publication permissions remain open.

### AU-01 About Us isolated preview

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

### WI-02 integrated website preview

**WI-02 | Local integration implemented. Owner browser review pending.** The owner approved WI-A1 through WI-A12. All 15 service designs remain frozen. This checkpoint does not authorise publication, a commit or WI-03.

Run `node build-pages.mjs --preview-integrated` from the repository root, then `python -m http.server 8015 --bind 127.0.0.1 --directory tests/.out/website-integration-preview`. Open http://localhost:8015/. Serve only that directory. The private evidence and reference gallery in `tests/.out/website-integration/wi-02/` must stay outside the server root.

The dependency-free `service-routes.mjs` registry maps service identity, category, slug, route, source, assets, card ID, form option, conversion pattern, content policy and eligibility per mode. The builder connects six Grow, four Design and five Build services only in the integrated output. It preserves the normal homepage and Growth Strategy output, individual modes and original templates. It rejects premature activation including SEO, conflicting modes and unexpected integrated files.

`/`, `/services/growth-strategy/`, `/services/seo/`, `/services/performance-marketing/`, `/services/lead-generation/`, `/services/conversion-rate-optimisation/`, `/services/crm-automation/`, `/services/brand-strategy/`, `/services/website-design/`, `/services/ui-ux-design/`, `/services/landing-page-design/`, `/services/website-development/`, `/services/ecommerce-development/`, `/services/custom-software-development/`, `/services/mobile-app-development/`, `/services/ai-automation/`

All 16 routes returned HTTP 200. Each has one noindex, nofollow directive and 15 active service destinations. The homepage has 15 linked service headings. All 66 deferred references were activated and both existing references preserved. The crawl resolved all 577 internal occurrences. Portfolio and the hospitality summary remain disabled. The integrated build omits the restricted SEO and Website Development insights, which remain confined to their original individual previews. The Growth Strategy hospitality example remains permission-dependent.

WI-02 verified 35/35 established suites after unchanged Website Design initial-state and brand scroll retries. Twelve other tests passed. The obsolete background and single-form diagnostics failed. Four integrated suites covered routes, journeys, rendering and per-line link targeting. Results include 224/224 responsive combinations, seven menu sizes, 64 full-page comparison pairs, seven mocked forms and all 15 service booking and WhatsApp destination sets. Services 01?05 retain local forms and 06?15 retain consultation-first routing. No preselection or attribution changes. The integrated provider stub is empty. External delivery was not tested.

Generated styles preserve heading link treatment and readable Performance Marketing links on white. The 64 axe checks retained the existing floating/sticky region issue only. The 52 sequential Lighthouse runs scored 100 desktop and 91?98 mobile performance, 100 accessibility and best practices and 63 SEO under preview restrictions. AI & Automation mobile median was 92 versus 94 previously, with higher blocking time. Retain for WI-06. No confirmed new private data exposure in 83 supporting files. Public assets can remain reachable independently of HTML. See local `review.md`, `gallery.html`, `inventory.json` and `performance.json` under the evidence path above.

DEP-02 through DEP-05 are implemented and verified locally only. DEP-24 covers loopback review only. External staging and production activation remain unverified. The owner reports Render auto-deploy from master to public. Confirm the dashboard command against `node build-config.mjs` before publication. No live inspection or deployment.

Keep open the production domain, Portfolio, hospitality and historical permissions or continued exclusion, Mobile App attribution and screenshots, UI/UX claims, figures, client examples, vendor and measurement qualifications, Calendly setup and delivery, service-specific WhatsApp checks, form-specific inbox verification, preselection and attribution decisions, spam controls, production SEO, fluent Arabic review, physical devices, other browsers, screen readers, shared accessibility, historical intermittents including CRO line 317 and 960px motion, performance, privacy, legal, hosting security, Render rollback and final client approval. Preserve prior owner-verified integration results. Next proposed step after owner review is WI-03, pending separate authorisation.

### Service 15, AI & Automation (Build)

**AA-02 | 30 December 2026 | Owner-approved and design-frozen.** The owner completed a second visual and functional browser review. AA-01 functionality and the complete AA-01R responsive rendering are the final baseline for all 11 editorial sections, 16 units and 14 independent workspaces. Grow 6/6, Design 4/4 and Build 5/5 are frozen. All 15/15 services are implemented, owner-approved and design-frozen. Creative or material functional changes require express owner approval. Website-wide integration, hardening and production activation each require separate authorisation. No release is approved.

Freeze the 14px heading gap, compact Hero and independent stage statuses, separate attachment inspections, responsive editorial columns and natural panel heights. Preserve all fixtures, decision gates, local-only actions and consultation-first destinations. HANDOFF.md lists each frozen unit and verification result.

#### Earlier AA-01 and AA-01R evidence (superseded status)

**AA-01R | Presentation refinements for second owner review.** Use the available width for navy workspace headings with 14px before metadata. Display stage titles, descriptions and live statuses separately. Keep inspected content below the attachment controls. Use paired desktop introductions where appropriate, stacked reading order on smaller screens and natural panel heights. Preserve all approved content, matrices, 14 simulation states and the closing reference layouts.

**AA-01 | Isolated implementation for owner browser review.** The owner-approved design record is `client-content/service-pages-revised/UGA-15-Master-Approved-Specifications.md`. Its embedded client brief governs the wording. Eleven editorial sections contain 16 design units, including 14 independent local simulations and the reference FAQ and consultation suite. The original collection has 15 implementations and 14 frozen pages through the owner's Mobile App Development checkpoint `f8a31bb`. Service 15 needs owner visual and functional review before separate AA-02 verification and freeze. No production activation or deployment is authorised.

Build with `node build-pages.mjs --preview-ai-automation`. Serve with `python -m http.server 8014 --bind 127.0.0.1 --directory tests/.out/ai-automation-preview`. Open <http://localhost:8014/services/ai-automation/>. Keep noindex, nofollow, empty preview form configuration and deferred CRM, custom software and lead generation references.

AA-R01 keeps QT-2048 for follow-up and dispatch distinct from QTE-2048 for pricing. AA-R02 preserves the 06B dispute INV-2048 (AED 1,250). In 08B use INV-2049 for the layout change (AED 2,520), INV-2051 for the missing total (AED 1,800 plus AED 90 VAT cannot establish a payable amount) and INV-2050 linked to FIN-2050 (AED 840). Preserve the recovery IDs. These are fictional exercises.

Evidence lives in `tests/.out/ai-automation/aa-01/`. See `ledger.json` for the 778 grouped acceptance areas and `architecture.json` for AA-A1 through AA-A10. The baseline covers 239 existing files. Excluding this task's builder and four documentation files, 234 SHA-256 fingerprints matched. See the handoff for test scope and PLACEHOLDERS.md for publication dependencies.

Use the existing shared FAQ and footer. The closing consultation uses native contact links and no local form. Keep paired studios under 03, 06, 07, 08 and 09 in a continuous parent. The 14 workspaces must retain separate Reset, state, authority gates and local outputs. Never allow successful economics or a documented hold to approve live operations. Keep source evidence distinct from derived fields, access separate from authority and simulation separate from production. The master record and the owner's subsequent INV-2051 correction govern. Preserve the source documents outside public/.

### Service 14, Mobile App Development (Build)

**MA-02 | Owner-approved, frozen and committed at `f8a31bb`.** MA-01 is complete. The owner confirmed visual and functional browser approval of all 14 units across 11 sections. Preserve the approved implementation on `service-pages-foundation`. Service 14 remains preview-only. Frozen progress is 14/15 (Grow 6, Design 4, Build 4). No production integration or publication approval.

The editorial source is `client-content/service-pages-revised/UGA-14-Mobile-App-Development-Final.md`. The owner authorised the replacement contracts MA-R1 through MA-R5 in `client-content/service-pages-revised/UGA-14-Reconstructed-Interaction-Specifications.md`. The consolidation audit archives the earlier design source. Keep the private references outside production. The continuation sets 05 to white, 06 to grey and the reservation to Saturday 23 January 2027, 15:00 UAE. The notification scenario updates arrival to 16:30. All examples are fictional.

Keep each local simulation independent, including the comparison and retail fixtures. The native FAQ and consultation links remain independent of them.

- MA-A1 and MA-A2. 01 retrieves the recurring guest booking or assigned job from a current backend fixture or an unverified saved copy. Changing inputs invalidates the display.
- MA-A3. 02 reconciles the original interrupted payment. Retry preparation after decline requires held dates. No second payment is taken.
- MA-A4. 04 separates temporary capture, local save and server attachment. The original job and operation survive retries. Evidence follows the capture identity, real job changes and matching receipt fields across test runs.
- MA-A5. 03 evaluates web versus app requirements. 05 covers 54 tuples with five recommendations and six verified presets. 06 covers 33 items, 16 configurations, 12 fixture checks and independent comparison lanes.
- MA-A6. 07A and 07B share one navy editorial section. 07A models six nodes, five links, four journeys and independent stock allocation. 07B covers 24 environments, 48 role permissions, 14 lifecycle states and six event criteria.
- MA-A7. 08A tests bilingual read-back and reference integrity. 08B compares an immutable notification with the current record and gates acceptance by evidence, build, run and reviewer.
- MA-A8. 09A separates submission, external decisions and publication per platform. 09B compares fictional task cohorts and manages independent support records.
- MA-A9. Each available simulation resets locally. 10 inherits the Growth Strategy FAQ. 11 uses the consultation-first closing with static optional preparation, Calendly, WhatsApp and the homepage Blueprint. Preserve editorial and contact access without scripts.

The owner corrected the iPhone concierge preset from ISOK to ISEK (iOS, platform-sensitive, equivalent journeys, named team). MA05-V14 passed with Native iOS under rule 2. ISOK remains invalid and the controller rejection test passed. MA-A1 through MA-A9 verified locally. The 14 simulation areas include separately resettable comparison and retail examples. See HANDOFF.md for grouped verification, the 130-area register, final performance and protected-file results. Evidence is in `tests/.out/mobile-app-development/ma-02/`.

### Service 13, Custom Software Development (Build)

**CS-02 · 29 December 2026.** **Frozen — owner approved, final verification complete, awaiting manual Git checkpoint.** The owner completed all 25 visual and functional browser review items and explicitly approved all 15 design units across 11 editorial sections, 16 independent simulations and CS-A1 through CS-A8. Specification recovery is closed. The checkpoint brings the committed frozen-service count to 13/15. No publication, deployment or production route activation is authorised.

The final editorial source is `client-content/service-pages-revised/UGA-13-Custom-Software-Development-Final.md`. Approved interaction source for 06A–09 is `client-content/service-pages-revised/UGA-13-Approved-Interaction-Specifications.md`. Preserve deferred links and the isolated builder. The approved freeze includes continuous 04 and 06, CS-R01 equal desktop cards with natural stacking and CS-R02 Reset clearance of 16px above and 24px below. Preserve all copy, layouts, typography, interactions and local state boundaries. See HANDOFF.md for final evidence, open findings and checkpoint scope.

15 design units in 11 editorial sections. 16 independently resettable simulations. The original seven are 01, 03, 04A–D and 05. The nine additional controllers are 06A operations, 06B versions, 07 prototype and candidate verification, 08 reconciliation, roles and handover, 09 scope and changes. The earlier denominator of twelve counted grouped units. Scenario selectors, evidence inspectors, registers and histories are subcomponents. Section 02 and the diagrams are static. The native FAQ and consultation links are separate from simulations.

#### Architecture and acceptance boundaries

- CS-A1. Dubai office, REQ-1042 at Sharjah B, CTR-204 V3 and AED 5,000 standard limit. V1 AED 3,200 approved. V2 AED 4,600 requires a fresh decision. Alternatives AED 6,200 and AED 4,200. Keep purchasing, vehicle and narrower R1 change examples independent.
- CS-A2. Evaluate actual fixtures. Only fictional Build 0.9.1 omits current version and amount checks.
- CS-A3. Check organisation, assignment, role, site, amount, scope and time in handlers. DEL-008 active and DEL-009 expired at 20 January 2027 10:00 UAE. Expiry exclusive.
- CS-A4. Preserve exact versions, immutable approvals and authority at decision. New records invalidate release results.
- CS-A5. Validate source, record, event and revision before applying status. Preserve unrelated and historical records.
- CS-A6. AT-01.4 retains contract spending limit. AT-01.6 covers expired delegation. Require passing current execution IDs for the build and R1 plus Facilities Operations Lead. Preserve immutable prior decisions. No deployment authority.
- CS-A7. Map each requirement to work and applicable tests. Separate investment and operations. Scope review, changes and handover cannot authorise costs or certify ownership.
- CS-A8. Independent session state and resets, accessible native controls and local fictional records only. No simulation traffic, persistent storage or production authentication.

#### Interaction traceability

Tests H and P are the dedicated Custom Software Development Hero and page suites. HTML, CSS and JS are service scoped. P covers all units at fourteen widths. Reset restores local defaults only. Static content retains no-script access.

| Unit, component, source lines | Location, fixtures and transitions | Responsive behaviour and verification |
|---|---|---|
| 01 Business Rules Intelligence Engine 57–65 | #cs-engine, engine. Estimate revision unevaluated. Select and evaluate revision, Dubai authority, export mismatch or valid V2. Require new approval, deny, reconcile or show eligibility only. Change clears result. | 45/55 then stacked, 400 ms per stage. H four outcomes, reset, keyboard and motion passed. |
| 02 Software Project Starting Points 67–73 | #cs-brief. CS-01R supersedes alternating rows with three equal numbered cards. Preserve each opening phrase as H3, paragraph remainder, navy example and useful starting material. Keep the blank request, unverified module boundaries, portal task and full-width conclusion static. | Align desktop examples above 960px, then stack with natural heights. P checks copy, scenarios, order, alignment, responsive geometry and no-script output. |
| 03 Build vs Adapt Decision Studio 75–86 | #cs-compare, comparison. CRM, ORD-2048, contracts and SaaS. Start unverified except unclear SaaS boundaries. Evaluate three choices each. Invalidate only edited evidence and preserve other drafts. | Full table and 2×2 narrow selectors. P twelve recommendations and reset passed. |
| 04A Customer & Supplier Portal Studio 88–92 | #cs-develop first .cs-cap, portal. Sharjah manager, B, approval pending. Test four roles, three targets, four actions. Deny organisation, scope, role then limit. REQ-1045 unassigned. Never mutate records. | 55/45 then stacked. P 48 combinations, supplier privacy, assignment and reset passed. |
| 04B Resource Scheduling & Readiness Studio 94–96 | Second .cs-cap, scheduling. VEH-017, 20 Jan 2027. Return 10:00, 30/20/40 min, Sharjah 11:00 for two hours, inspection pass, existing reservation on. Recalculate six lanes on edits, clear verdict. Block late preparation, transfer, inspection or overlap. | 42/58 then stacked. P nine prescribed cases, adjacency, preserved transfer and reset passed. |
| 04C Operational Exception & Decision Studio 98–100 | Third .cs-cap, procurement. All overdue, PO-2084 selected. PO-2087/2091 keep own action, deadline and date. Filter, assign, record distinct activity, confirm valid revised date. Reject duplicates, preserve original risk and delivery status. | Three columns, queue above two panels, then stacked. P counts, drafts, empty filter, dates, duplicate guards and reset passed. |
| 04D SaaS Workspace & Access Control Lab 102–104 | Fourth .cs-cap, support. A administrator, no grant, 10:00 UAE, 30 min diagnostics. Grant once, advance time, test Agent 07 against three tenants and five operations. Only active A ticket diagnostics pass. Expiry and authorised revocation clear output and end access. | Three columns then two then one. P denials, late expiry, immutable session, activity, reset and portal independence passed. |
| 05 Software Discovery Blueprint 106–119 | #cs-discovery, discovery. PM-01 and unknown supplier capability. Select, previous, next or related across INT-01, FR-01, AT-01. Trace BR-03 to AT-01.2. Unknown, confirmed and unavailable never promise integration. | 2×2 to single cards. P four documents, related links, proposed tests, findings and reset passed. |
| 06A First Release Operations Engine 121–132 | #cs-release, operations. V2 draft, attach at correct site, validate contract, approve or request revision, retain evidence, prepare next draft on revision or limit block. | Continuous navy, numbered steps and stacked panels. P wrong site, four actors × two decisions, three amounts, retry, history and gate. |
| 06B Version & Authority Acceptance Lab 134–142 | #cs-versions, versions. Start V1 with APR-1042-V1. Create distinct amounts, attempt approval, inspect registers and evaluate current release. | Shared outer section. P expiry, wrong scope/site, amount and identity, rejection, preservation and independent reset. |
| 07 Release Verification Centre 144–148 | #cs-review, prototypes and verification. Initial disagreement to agreed rule. Default Build 0.9.1, AT-01.2 selected, no runs. Run selected/all, inspect and accept. | Inline mobile inspector. P 5/6 then 6/6, authority, evidence invalidation, duplicate guard, order and preservation. |
| 08 Integration & Ownership 150–156 | #cs-ownership, reconciliation, roles and handover. Invoice default, Sharjah manager and first asset. Evaluate, replace role or review independently. | Alternating rows, editorial first when stacked. P four sources plus stale input, 20 permissions, two actors, six reversible statuses and resets. |
| 09 Software Scope & Investment 158–162 | #cs-investment, scopeWorkbench and changeImpact. Start [1,0,0,1] and CR-001 pending. Correct testing only, reassess, mark or defer. | 2×2 mobile factor controls and stacked changes. P all 81 profiles, four histories and unchanged R1. |
| 10 Original Premium FAQ 164–184 | #faqs, shared Growth Strategy style and native named details. First open, opening another closes previous. | Full width. P exact five answers, keyboard and no-script passed. |
| 11 Premium Software Requirements Consultation 186–192 | #cs-consult. Calendly, WhatsApp or /#final-form with Custom web apps. No local form or transmitted simulation state. | Equal columns then stack. P exact text, encoding and fallback passed without contact. |

### Service 12, Ecommerce Development (Build)

**Owner-approved and frozen — EC-02**. Preserve the approved ten-section, twelve-unit implementation and seven architecture decisions, including the responsive layouts, background transitions, spacing and original Growth Strategy FAQ. Use the read-only `client-content/service-pages-revised/UGA-12-Ecommerce-Development-Final.md` for copy and metadata. Keep its editorial fields private. The Ecommerce fragment preserves one H1, nine H2s, seven H3s including 02B and 04B, 29 prose paragraphs including six FAQ answer paragraphs, one bold label, four ordered steps, five FAQ pairs and two tables (five header and seventeen body cells). Nine editorial links represent eight destinations, including five deferred spans, two identical Calendly links, one WhatsApp link with its final encoded space and the manual Blueprint alternative. Keep both exception paragraphs below the order list.

Retain EC-A1 through EC-A7 and the twelve-unit register in HANDOFF.md. Only `--preview-ecommerce-development` may add the local route. Keep the service directory inactive, the provider empty and all historical fragments excluded. Preserve the original FAQ and non-interactive closing diagram. The dedicated Puppeteer suites are `tests/tools/ecommerce_development_hero_test.mjs` and `tests/tools/ecommerce_development_page_test.mjs`. Both suites passed unchanged at EC-02.

Guard transitions independently of display controls. Only unreserved stock can be sold. Hold paid allocations, release expired or failed unpaid holds once, and distinguish customer choice from staff resolution. Inspection precedes resale. Keep payment and courier evidence separate, including COD discrepancies. Preserve order and attempt identity through delayed confirmations and retries. Use integer fils for money. Separate transfer events from the original export. Enforce illustrative permissions in handlers. Invalidate dependent checks on edits. Reconcile purchases by order ID before cohort comparison. Use eligible checkout starts as denominators. Keep commercial assumptions independent. The same margin calculation feeds the waterfall and accessible figures. Default contribution is AED 55,700 at baseline and AED 38,600 under the sample promotion. This excludes VAT, gateway fees, ads, overheads and unmodelled expenses.

The accepted examples use an opening cache of four units, an unresolved AED 120 COD difference, a 1200px sample catalogue width check and a fictional staff permission matrix. The model assumes delivery of all non-cancelled shipments, full merchandise refunds and recovery at original cost. Keep these examples distinct from verified merchant policies or performance.

Support the fourteen established widths, native keyboard and touch controls, status announcements, Arabic direction and isolated model identifiers, reduced motion and script-free editorial content. Refer to the retained responsive report and simulation captures for the tested states.

### Service 11, Website Development (Build)

**Owner-approved and frozen — WD-02R**. Protect all ten sections and eleven approved design units, including the H3 calculator subsection, original FAQ and static preparation panel. Preview only. Both dedicated suites passed after refinement across all 14 widths with no new axe violations. Shared landmark findings remain open. See HANDOFF.md for the approval register and evidence.

Use `client-content/service-pages-revised/UGA-11-Website-Development-Final.md` for metadata and copy. Preserve one H1, nine H2s, four H3s, 28 paragraphs including emphasis and answers, two 15-cell tables and three native FAQ pairs. Retain the two exact Calendly links with website-development attribution, the unfinished WhatsApp platform prompt and “or” before the manual `/#final-form` reference. No local form.

**Service 11 review refinements (WD-01 and WD-02, implemented, verified and owner-approved).** Give the platform row headers 24% of the table with a 9.5em control minimum above the stacked breakpoint. Use full-width, centred controls with the existing type, padding and 46px minimum height. Keep selected controls amber and the others white. Limit the shared visual gap to the lower edge of #platforms and upper edge of the adjacent #publishing, each using `clamp(20px,3.125vw,38px)`. Preserve all other section spacing.

Keep the Enterprise Engineering Studio in `pages/website-development.html` with scoped `.we` styles and vanilla JS. Use the unit order in HANDOFF.md. Only `--preview-website-development` may inject the nonpublic `pages/website-development-insight.html` at DEVELOPMENT_INSIGHT for this slug. Emit under `tests/.out/website-development-preview/` with noindex, nofollow and empty provider configuration. Reject stale production output, active directory entries and conflicting or unknown preview modes. Exclude private documents, unrelated scripts, canonicals, schema and sitemap changes.

Keep demonstration state in memory. Validate draft fields, replace outdated memberships and compare destination snapshots. Preserve original acquisition and deduplicate retries. Require evidence for bookings, calculator return paths, language and service destinations and sales receipt. Invalidate affected evidence after edits or repairs. Separate staging and public checks, authorisation and record-safe rollback. Scope changes recalculate build, migration and integration work without pricing. Preserve native FAQ behaviour and static consultation preparation.

Use responsive columns with readable stacked tables on small screens, keyboard focus, touch controls, announced results, Arabic language and direction attributes, one-time motion and immediate reduced-motion and script-free content. Run `node tests/tools/website_development_hero_test.mjs` and `node tests/tools/website_development_page_test.mjs` against port 8010 with the revised source available. Cover all fourteen widths from 320 through 1920, content, failure and recovery, isolation, axe and fallback. Retain the existing service and shared regressions.

### Service 10, Conversion Design (Design)

**Owner-approved and frozen — CD-01R**. The owner completed desktop and mobile browser review and approved the entire implementation, including all five refinements. Production publication remains unauthorised.

The freeze protects every section below, authoritative content, layout, typography, illustrations, animation, responsive composition, interactions, conversion destinations and service-specific implementation. Changes require a new explicit owner request. Keep the existing isolated builder flag --preview-landing-page-design and tests/.out/landing-page-design-preview/ output. Retain the three qualification scenarios, all four readiness checks, RTL behaviour, reset and result invalidation. The independent reservation example cannot increase the Section 04 appointment count.

**CD-01R refinement.** Preserve the approved typography, backgrounds and top-aligned alternating layouts. In 02 and 05 reduce the space taken by the visual examples and their internal padding. Keep 05 static with an inline SVG play symbol. In 03 align the tenant and owner comparisons and the investment card headings, paragraphs and property and enquiry rows. In 07 align outer panels, phone fields and receiving records on desktop. Stacked cards use their own content heights.

Section 06 retains qualification scenarios. Separate callback details (community, access, preferred date and number) from inspection details (measurements, electrical/HVAC and materials/finishes). Put the bilingual paragraph above the full-width navy lab. Default to Arabic, corrected, Business Bay and a bilingual team. Support English, incomplete context, JLT and English-only staffing independently. Any change to these four inputs clears the check. Readiness requires destination language, campaign identification, transfer of language preference and ability to reply. The incomplete English contact page can match English while still losing campaign and language context. Reset restores the lab defaults independently of qualification. This is a local illustration with no external message.

Show the Business Bay request and fictional reservation together. The request retains 20 January 2027 as a preference only. The separate DEMO-104 example is 20 January 2027 at 11:30 AM UAE time with management instructions. Close with customer and team responsibilities for enquiries, bookings and WhatsApp. These examples do not change Section 04.

Use client-content/service-pages-revised/UGA-10-Landing-Page-Design-Final.md. Retain its title, description and Home / Services / Landing page design breadcrumb. The intended canonical path is /services/landing-page-design/. Preview uses noindex, nofollow.

| Section | Approved composition | Background |
|---|---|---|
| 01 | Campaign Promise Intelligence Studio | Navy |
| 02 | Design-to-Launch Delivery Blueprint | Light grey |
| 03 | Campaign Destination Decision Blueprint | White |
| 04 | Campaign Landing Page Experience Lab | Navy |
| 05 | Campaign Context & Continuity Gallery | Light grey |
| 06 | Customer Action & Handover Studio | White |
| 07 | Campaign Launch Assurance Centre | Light grey |
| 08 | Campaign Outcome Economics Studio | White with navy calculator |
| 09 | Original Growth Strategy FAQ | Light grey |
| 10 | Premium Landing Page Consultation | Navy |

Use the fictional Google Search campaign for a Dubai office fit-out inspection. The first visit is free for eligible commercial premises in Business Bay or JLT. Start with Business Bay and confirmed access. Lease negotiations require a separate check. Use 20 January 2027 as a preference, including the approved replacement of “Next week” in the DEMO-207 phone example. Keep the owner valuation example separate.

- 01 compares the general homepage with the campaign destination. Start on the matching page.
- 04 keeps demo values across eligibility changes. Use 05012 and the sole accepted example 0500000000. “Request a visit” simulates delivery locally with a 1.2-second delay. Lock pending and completed requests, preserve failures for retry and cancel pending work on reset. Count one start at most, failed validations, one successful receipt at most and zero agreed appointments. An estimator calls to arrange a time.
- 06 separates qualification, English/Arabic WhatsApp handover and appointment expectations. CD-01R supersedes the original time with the separate DEMO-104 example at 11:30 AM UAE time on 20 January 2027.
- 08 starts at AED 6,000 and 60 submitted, 36 eligible and 18 attended. Spend ranges from AED 0 to 30,000 in steps of 100. Integer submissions range from 0 to 300. Cap children at the parent, use submitted volume for all bar lengths and N/A for zero denominators. Show three unit costs and three rates. Treat investigation prompts as questions.
- Keep the other editorial experiences static, use Growth Strategy native FAQ disclosures and retain the consultation-first close.

Both “Book a free landing page review” links use https://calendly.com/connect-uaegrowthagency/30min?utm_source=uga&utm_medium=website&utm_campaign=landing-page-design. Intended Calendly topic “Landing page review”, 30 minutes. Intake and optional homepage guidance “Is this a new launch or a live campaign? Which channel, offer and date should we plan around?”. The campaign identifies the source only.

“Send the ad and destination on WhatsApp” uses https://wa.me/917859951965?text=Hi%20UAE%20Growth%20Agency%2C%20I%E2%80%99d%20like%20to%20review%20a%20campaign%20landing%20page.%20The%20offer%20is%20 including the final encoded space. “Request a campaign Blueprint” uses /#final-form. Select Conversion design manually. Intended required fields are full name, company name, corporate email, service and project details. Retain “Get my UAE Growth Blueprint” and intended source /services/landing-page-design/. Use the five inactive data-related paths /services/website-development/, /services/crm-automation/, /services/performance-marketing/, /services/lead-generation/ and /services/conversion-rate-optimisation/.

### Service 09, UI/UX Design (Design)

UIUX-02, 2026-12-28. The owner visually approved all ten implemented sections and the complete composition in the local browser. No refinement round was required. UI/UX Design is officially frozen locally and committed at 827aec9. Production publication remains unauthorised.

The freeze covers every row below, the background sequence, all three studios and the standardised fictional appointment including alternatives. Preserve the UIUX-01 implementation and dedicated tests. Changes require separate owner approval.

Section 07 lets visitors switch English LTR and Arabic RTL, compare defect and corrected states, and copy DXB-417 with success feedback or a manual selection fallback. Re-selecting English and Corrected restores the initial view. Language and condition update the illustrative research criteria. The support-message paste and time confirmation are a moderated participant exercise. The page displays dates and times and does not collect messages, grade answers or record participant outcomes. UIUX-01 specified clear bilingual presentation for date comprehension. The interactive comprehension question belongs to Section 05.

Use the revised UGA-09-UI-UX-Design-Final.md. Preserve Home / Services / UI/UX design, the title "UI/UX Design Agency in Dubai for Apps & SaaS | UGA" and the supplied description. Reserve /services/ui-ux-design/ for eventual publication. The local preview uses noindex, nofollow.

| Section | Approved design | Outer background |
|---|---|---|
| 01 | Product Design Intelligence Studio | Navy |
| 02 | Product Problem-to-Research Matrix | Light grey |
| 03 | Editorial Case Study & Decision Blueprint | White |
| 04 | Product Design Deliverables Gallery | Light grey |
| 05 | Product Rescheduling Intelligence Lab | Navy |
| 06 | UX Research Evidence Studio | White |
| 07 | Bilingual Task Validation Studio | Light grey |
| 08 | Engineering Handover & Acceptance Blueprint | White |
| 09 | Original Growth Strategy FAQ | Light grey |
| 10 | Premium Usability Consultation | Navy |

Only 01, 05 and 07 are interactive studios. Keep 02, 03, 04, 06 and 08 editorial, 09 consistent with Growth Strategy (four FAQs, first open) and 10 a consultation with ordinary links. Keep the historical financial services account-type decision separate from the fictional appointment. Label reconstructions and research examples as illustrative.

Use DXB-417, Wednesday 20 January 2027, 10:00 AM UAE time, Dubai service centre, AED 150 throughout. Compare user, design and engineering perspectives. Offer Thursday 21 January at 2:30 PM (AED 170) or 4:00 PM (AED 150) and Friday 22 January at 11:00 AM (AED 150). Only successful replacement changes the confirmed booking. Simulate optional holds, explicit expiry, pending confirmation, loss of availability and retry locally. In the bilingual check, show reversed groups only as a labelled visual defect. Preserve DXB-417 for copying and manual selection in English and Arabic. No live booking or research data.

Use “Book a free usability review” for both Calendly links with uga / website / ui-ux-design attribution. Keep the exact encoded WhatsApp prefill including its final space. The standalone Blueprint link begins with a capital R and uses /#final-form with manual service selection. Keep Website Design, Mobile App Development, Custom Software Development and CRO contextual references inactive.

### Service 08, Website Design (Design)

WD-01 uses client-content/service-pages-revised/UGA-08-Website-Design-Final.md. Website Design — Officially frozen. The owner approved all ten implemented sections in the local browser. No refinement round was required. Technical verification is complete. Production publication is not authorised. The local checkpoint is fb082f3. Grow 6/6, Design 2/4 and Build 0/5 are frozen, for 8/15 overall.

WD-02 locks every section below in the approved order, including background sequence, typography, layouts, original illustrations, interactions, responsive treatment and consultation-first contact paths. The approved illustration shows a seated dinner for 80 guests and theatre seating for 96 (six rows of 16). Earlier planning discussed 80 theatre seats. These fictional examples imply no verified capacity, booking availability or completed client work. The Abu Dhabi venue, prices, identifiers and dates remain illustrative.

1. C, Buyer Experience Studio, navy. Suitability selected first. Three questions highlight the capacity, seating plan and enquiry cards.
2. B, Responsive Venue Experience Studio, light grey. Desktop, seated dinner and 20 January 2027 initially. Preserve arrangement and date across mobile and confirmation. Invalidate old simulations on edits. Reset to defaults. Availability requires a venue reply.
3. C, Redesign Scope Blueprint, white. Fit, experience and enquiry guide the initial scope.
4. A, Website Architecture Collection, light grey. Corporate, service and lead generation examples.
5. B, Responsive Testing Lab, navy. Date keyboard first, then telephone correction, chat clearance and laptop comparison. Before and corrected illustrations only.
6. C, Design Blueprint & Approval Gateway, white. Review, templates, approval, separate build quote, handover and conditional test enquiry.
7. B, Bilingual Experience Studio, light grey. English and Arabic with RTL and isolated codes, numbers and prices. Keep room and date independent of section 02. Translation-pending contact example only.
8. A, Website Design Scope Blueprint, white. Five versus twenty pages, five exact scope questions and separate fee categories.
9. Original Growth Strategy FAQ, light grey. Five grouped native disclosures with the first open.
10. Premium Website Review Consultation, navy. Consultation first, using the Brand Strategy closing architecture. No local submission form or booking embed.

Title “Website Design Agency in Dubai | UAE Growth Agency”. Breadcrumb Home / Services / Website design. Intended path /services/website-design/. Both “Book a free website review” links use `https://calendly.com/connect-uaegrowthagency/30min?utm_source=uga&utm_medium=website&utm_campaign=website-design`. The 30-minute topic is Website page review. Intake and optional project prompt “Which page do you send to prospects and what do you still have to explain?”

“Share the page on WhatsApp” uses `https://wa.me/917859951965?text=Hi%20UAE%20Growth%20Agency%2C%20Can%20we%20review%20our%20website%20design%3F%20The%20page%20sales%20shares%20is%20`. The alternative /#final-form requires manual Website design selection. Preserve full name, company name, corporate email, service and project details and “Get my UAE Growth Blueprint”.

### Service 07, Brand Strategy (Design)

All nine designs below were approved before implementation. The owner approved all nine rendered sections without a refinement round. Final technical verification is complete and the isolated implementation is officially frozen. Preserve the listed order, backgrounds, content, interactions, responsive layouts and consultation paths. Preview on port 8006. Committed at f5249cc. Production activation prohibited. At the Brand Strategy checkpoint, Grow 6/6, Design 1/4 and Build 0/5 were frozen, for 7/15 overall. Preserve UGA-07-Brand-Strategy-Final.md as the copy authority. The recurring occupied Dubai hotel is illustrative. No real client outcome is claimed.

1. C, Buyer Perspective Studio, navy. Buyer selected initially. Company and Buyer coordinate the four-floor hotel, access route and supporting message.
2. B, Annotated Proposal Studio, light grey. Compare both drafts. Select Buyer, Lead with, Show or Avoid directly or with bounded controls.
3. A, Three Strategic Pathways, white. Static positioning review, market launch and architecture cards.
4. B, The Buyer's Shortlist, light grey. Three illustrative suppliers switch together from claims to supporting evidence.
5. C, Insight Validation Studio, white. Delivery consistency and buyer relevance start unchecked. Four simulated decisions preserve the distinction between hypothesis and evidence.
6. C, Global-to-Local Brand Framework, navy. Simultaneous English and RTL Arabic examples, global constraints and language approval.
7. A, Brand Strategy Deliverables Collection, white. Focused brief and worked example, four possible additions, application and sign-off.
8. Original Growth Strategy FAQ, light grey. Five native grouped disclosures, first open, all can close.
9. C, Three Contact Pathways, navy. Approved Growth Strategy closing variation with Calendly dominant, WhatsApp and homepage Blueprint in one white panel. No local form or booking embed.

Intended path and canonical path `/services/brand-strategy/`. Breadcrumb Home / Services / Brand strategy. Title “Brand Strategy Agency in Dubai | UAE Growth Agency”. Description “Launching or repositioning a brand in the UAE? Review your positioning, customer research and sales messaging. Bring one proposal to a free call.” Keep production metadata and activation pending. See HANDOFF.md for verification and preview commands.

### Service 06, CRM & Automation (Grow)

The owner visually approved the complete implementation of 14/14 units in 11 main sections. Officially frozen after 16/16 passing suites and 14/14 CRM widths. At the CRM milestone, Grow 6/6 was frozen and the total was 6/15 (40%). Local implementation checkpoint b3b5628 is complete. The CRM verification records were included in f5249cc. Keep the route isolated until separate publication approval. The revised private UGA-06-CRM-and-Automation-Final.md governs all editorial text, metadata, table cells and destinations. Keep simulations fictional and local. No CRM access, data collection, provider SDK, sending or cost calculation.

1. C, The CRM Connectivity Engine. Preserve the consultation Hero and direct booking CTA. Four channel nodes surround a shared customer record. One entrance sequence, with a static fallback.
2. A, The Sales Handover Explorer. Four checkpoints from origin to action, with Record selected initially.
3. B, The Commercial Decision Balance. Improve setup or change platform. The pivot illustrates a perspective, never a price or financial recommendation.
4. A, The Intelligent Routing Studio. Cross English or Arabic with available, unavailable or elapsed acceptance. Retain purchase history and a separate leasing opportunity. A receipt leaves the human reply open. Escalation alone leaves ownership unresolved. Preserve four ordered steps.
5. One implementation services section with the following four H3 modules.
   - 05A. B, The Platform Comparison Gallery. Three equal profiles in one semantic table with platform and column headers.
   - 05B. A, The Evidence-Based Pipeline. Only the copy starts checked. Require copy, conversation and next action to progress. Reverse and reset locally.
   - 05C. A, The Data Migration Workbench. Four selectable field pairs. A shared telephone number alone cannot establish identity.
   - 05D. B, The Before & After Reconciliation. Compare an incorrect merge with a corrected two-deal sample and four checks against immutable originals.
6. A, The Intelligent Automation Control Centre. Four scenarios and an independent staff review. A confirmed meeting suppresses further booking invitations only.
7. A, The Sales Management Command Centre. Four exception categories and three independent fictional baseline definitions. No performance claims.
8. A, The Implementation & Adoption Journey. Ascending path becomes vertical on mobile. Retain four milestones, independent pilot and handover checks and online or on-site selection. UAE time, support window and languages require agreement.
9. A, The Commercial Scope Blueprint. Four native proposal disclosures and independent sample campaign-source check. No binding price or offer.
10. The Premium Accordion Panel. Original Growth Strategy FAQ structure and styling with centred CRM heading. Five native grouped disclosures, first initially open and collapsible.
11. A, The Premium Consultation Suite. Growth Strategy closing layout with three preparation choices in place of a local form. Both primary anchors book the assessment directly. Service-specific WhatsApp and homepage alternatives remain available without preparation.

Follow the consolidated service workflow in HANDOFF.md. Growth Strategy remains the original FAQ and Blueprint visual reference across all 15 pages. The approved CRM consultation adapts that layout to direct booking without a local form. Use the existing shared type, colours and container. Preserve mobile stacking, keyboard and no-script access, one-time entrances, reduced motion and text equivalents. See HANDOFF.md for preview and verification, PLACEHOLDERS.md for external checks.

### Service 05, Conversion Rate Optimisation

The owner visually approved and froze all ten sections and CRO-01 through CRO-03. Preserve the complete implementation based on the private revised UGA-05-Conversion-Rate-Optimisation-Final.md. CRO was the fifth frozen service. See HANDOFF.md for the 12-suite result through CRO-02, both final CRO suites at 14 widths and the unresolved intermittent 960px reduced-motion finding. Production publication remains unauthorised. Grow service, canonical path /services/conversion-rate-optimisation/. Keep the production origin pending.

1. The Interrupted Customer Journey (navy). A single four-stage sequence ends with two possible explanations. Keep the static fallback.
2. Beyond the Conversion Count (white). Contrast form submissions with attended viewings, checking unsuitable enquiries.
3. Interactive Customer Journey Diagnostic Studio (light grey). Default to form abandonment. Native radios select form, mobile field, delivery, WhatsApp or booking scenarios. Change the interface, focus, observed signal and first investigation together. All five remain readable without JS.
4. Evidence-to-Action Framework (navy). Distinguish measurement errors, reproducible faults and hypotheses.
5. Interactive Experiment Feasibility Studio (light grey). For independent proportions a and b with mean m, use equal allocation and a two-sided fixed-sample normal approximation at 95% confidence and 80% power. Per version round up the square of (1.959964 sqrt(2m(1-m)) + 0.841621 sqrt(a(1-a)+b(1-b))) divided by (b-a) squared. Default a=5%, relative lift 20%, b=6%, difference one percentage point. 8,158 per version, 16,316 total at 2,000 per week takes 8.158 weeks. Compare unrounded duration with the eight-week window. Equality is potentially feasible. Longer means consider an audit first. Invalid traffic suppresses timing and decision. This estimate cannot establish a winner or define early stopping.
6. Side-by-Side Booking Experiment Lab (white). Proposed test only. Identical appointment rules, no outcome. The June date and time illustrate the interface. CRO-01 applies only to the two decision cards preceding the framework. Match responsive card padding, 16px radii and top-aligned bold labels with 10px below each label. From 48rem, use equal columns and the taller natural height. Below that, stack with independent heights. CRO-02 replaces the empty record with the static Experiment Decision Framework. Record, Evaluate and Decide use equal columns from 60rem and stack below. Preserve the five evidence requirements, decorative amber connectors, proposed status and full-width concluding paragraph.
7. Audit-to-Action Blueprint (light grey). Prioritise the illustrative finding by reach, confidence and effort.
8. Implementation & Verification Centre (navy). Separate client and agency routes. Check recording once, business receipt, RTL correction, booking recovery and WhatsApp handover within agreed scope. CRO-03 places the full-width introduction directly below the heading, followed by the full-width workflow. From 60rem the audit branches horizontally to the two delivery routes and converges on the verification objective. Keep Measurement and Business handover below. Use vertical flow on smaller screens and stack the paired cards below 36rem. Preserve all three scenario illustrations and the conclusion.
9. Standard Growth Strategy FAQ (light grey). Four grouped native disclosures with the first open initially.
10. Standard Growth Strategy Growth Blueprint (navy). Preserve the original Growth Strategy UI and shared submission handler. Both CTAs target #get-your-uae-growth-blueprint. Offer Website conversion review, service CRO, source /services/conversion-rate-optimisation/, submit Get my free conversion review. Require name, business or website and phone/WhatsApp or work email. Optional prompt and booking intake: "What should visitors complete? Which page, monthly starts and completions can you share?". Keep the /#final-form fallback and exact service links from lines 28, 31 and 166.

### Service 04, Lead Generation

Use the private revised brief `client-content/service-pages-revised/UGA-04-Lead-Generation-Final.md`. Preserve lines 2 to 18 for metadata, Grow, search focus (Lead generation Dubai), offer and breadcrumb. The intended route and canonical path are `/services/lead-generation/`. Keep production origin and social URLs pending.

01. The owner approved Option A, Enquiry Intelligence. Preserve lines 58 to 66 verbatim. Use equal, vertically centred tracks from 960px, then stack copy, CTA and diagram on smaller screens. Use the available width beside the information icon for the scope paragraph below both tracks. Keep the exclusions visible.

The original SVG separates this repair request into existing account service. Only the same buyer's email and WhatsApp about one project merge into one potential opportunity requiring qualification. Another brief may count again (line 157). Retain the illustrative caption, text alternative and visible branches. The one-time CSS emphasis ends after 2.55 seconds. Reduced motion shows the complete static diagram. Verify legibility down to 320px without JS.

The owner gave final visual approval to all ten Lead Generation sections, including the restored Section 05 Before/After interaction and the corrected Section 06 wording, "Agreed advertisements or pages". Technical verification is complete. The implementation is officially frozen. The owner committed the freeze locally at 2fe41ccb0311972dd3362b5181a307cdc826470c. Production publication remains unauthorised. Keep the background sequence navy, white, light grey, white, light grey, white, navy, light grey, white, navy.

- 02 Interactive Qualification Explorer. Five radio choices default to Current status (04). Show all records without scripting.
- 03 B2B Decision Network. The three buying roles converge on one shared project. Different projects remain distinct.
- 04 Four Routes, Four Responsibilities. Show both table values on each of four cards at all times.
- 05 Lead Quality Transformation Studio. Default to Before. Native radio selection switches both the illustrative landing page and enquiry handover together. Contrast generic cleaning questions and separate records with business eligibility, relevant location details and linked records for the same request. Keep the examples non-submitting. Show both examples without JavaScript. Repeat the Hero assessment CTA.
- 06 Pre-launch Delivery Blueprint. Four timeline steps and three possible causes of missing phone data. The third step reads "Agreed advertisements or pages" in line with the revised brief, line 121.
- 07 Lead Economics Studio. Subtract included costs from acquisition allowance with a zero floor. Multiply by conversion, then acceptance without intermediate rounding. AED 2,000 less 400 at 25% and 40% gives AED 1,600, 400 and 160. Reset restores these illustrative inputs. Allow 0 to 10,000,000 AED and 0 to 100 percent with two decimals. Invalid fields suppress results. Keep separate written terms for pay per appointment.
- 08 Weekly Lead Report & Decision Desk. Of 120 illustrative enquiries, remove 15 repeats, 9 supplier pitches and 6 invalid records. Of 90 genuine opportunities, 72 reached include 48 accepted and 24 others. The remaining 18 await contact. Cumulative counts by original cohort are 48 accepted, 40 spoken to, 26 booked, 18 quoted and 8 won (16.7% of accepted). Wins may come later. Default to Awaiting contact, with Diary full and Outside coverage as alternatives.
- 09 Premium Accordion Panel. Five native disclosures, initially the first open. Allow one or none.
- 10 Premium Consultation & Blueprint. Both local CTAs reach the short shared form. Preserve the service, source, privacy instruction and alternatives in PLACEHOLDERS.md.

Defer related links until authorised. Lines 94, 109, 111, 113 and 131 reference search visibility (/services/seo/), brand positioning (/services/brand-strategy/), lead generation landing page (/services/landing-page-design/), CRM automation (/services/crm-automation/) and paid campaign performance (/services/performance-marketing/).

### Performance Marketing

**Performance Marketing, all eleven sections visually approved and frozen.** Preserve UGA-03-Performance-Marketing-Final.md as the private editorial source. The owner approved the implemented desktop and mobile layouts, illustrations, motion, interactions, accessibility and form behaviour. The freeze includes desktop centring and tighter internal spacing in Sections 02, 03 and 06, full-width conclusions in Sections 04 to 06, and the Section 09 call panel using the available width beside its icon. Preserve natural wrapping. Publication requires separate approval.

1. Two Claims, One Customer. Retain the four-second sequence and hypothetical SVG description. Remove only the visible standalone disclaimer. Both review CTAs reach #get-your-uae-growth-blueprint.
2. Campaign Decision Centre. Keep initially selected, then Change or Pause. Illustrative evidence only.
3. Advertising Channel Explorer. Google Ads initially, then Meta Ads or LinkedIn Ads. Three distinct journeys.
4. Acquisition Economics Studio. Illustrative AED 5,000 contribution times 40% gives AED 2,000 acquisition allowance. Subtract AED 500 non-media cost with a zero floor for AED 1,500 media allowance. Multiply by the 20% close rate for AED 300 per qualified enquiry. No total test budget. Four independent pre-launch checks.
5. Commercial Value Comparison. Illustrative workshop and corporate training table. No client claims.
6. The Anatomy of a Relevant Ad. Three annotations on a fictional ad and two retargeting destinations.
7. UAE Campaign Operations Centre. Sharjah initially with Tuesday available. Preserve capacity across Dubai switches. English initially with an RTL Arabic alternative.
8. Paid Media Intelligence Dashboard. Spend initially, followed by Enquiries, Sales and Decisions. Each shows verification methods and outcomes without live metrics.
9. Three Dimensions of Campaign Investment (Option C). Three columns with amber Management converge on a single commercial proposal. In Preparing for your call, the heading and paragraph fill the remaining width beside the calculator icon.
10. Premium Accordion Panel. Five native FAQs initially closed with one expanded at a time.
11. Premium Consultation and Blueprint. Paid media service form, optional campaign question and supplied contact links. Keep the shared validation, origin-only URL, service path, duplicate lock and 15-second timeout.

**SEO and AI search, owner-approved and frozen.** Visual approval covers the final design and implementation of all 12 sections. Publication requires separate approval and the checks in PLACEHOLDERS.md. Keep UGA-02-SEO-and-AI-Search-Final.md authoritative. Preserve the supplied title, description, breadcrumb, one H1 and both search visibility CTAs leading to #get-your-uae-growth-blueprint. Keep the private review notes out of the page.

1. Search Visibility Ecosystem. Preserve the approved copy, privacy note, shared grid, inline illustration and four-second reduced-motion-aware animation.
2. Interactive budget diagnostic. Four exact pairs with native radio selection, first active, investigation under the choice on mobile.
3. Layered SEO system. Three independent disclosures, first open, technical checklist, three-row keyword map and source network. Keep the separate outreach conditions.
4. Connected Local Visibility. Illustrative Dubai showroom and Abu Dhabi delivery scenarios. Dubai selected first.
5. Interactive bilingual journey. Preserve both examples and RTL Arabic semantics. Three expandable checks converge on the enquiry. Preserve the final 24px heading gap, top-aligned desktop columns, compact dashboard spacing and unchanged stacked layout.
6. From Search to Business Outcome. Two illustrative browser journeys on navy with ecommerce and B2B copy.
7. AI Visibility Intelligence. Same fictional answer for all four engines. Default to ChatGPT and Mentions. Distinguish citation source and claim accuracy. Preserve all six review parameters and the placement disclaimer.
8. Customer Journey in Numbers. Internal preview only. Engagement from other site pages establishes neither original acquisition nor sales. Follow the permission gate in HANDOFF.md.
9. Continuous Improvement Cycle. Establish, implement and review. Keep the start distinct from recurring reviews and avoid fixed deadlines.
10. Metrics versus Meaning. Four investigative comparisons, WhatsApp distinction, seasonal demand and comparable periods.
11. Premium Accordion Panel. Six exact SEO FAQs using grouped native disclosures with zero or one expanded.
12. Premium Consultation and Blueprint. Preserve the public review scope and separate private audit conditions. Retain the approved service form, manual fallback, SEO WhatsApp message and Calendly campaign.

Shared layout, form handler, Growth Strategy and homepage remain frozen. Native disclosures and CSS handle all interactive content. The SEO script only triggers one-time illustration motion when permitted.

**Final Growth Blueprint (Option A, Premium Consultation & Blueprint).** Owner-approved and frozen. Preserve #get-your-uae-growth-blueprint. Use a navy shared container with equal columns from 60rem. Use Your next step, What you'll get and Prefer to talk it through? as editorial labels. Split the offer between the introduction and one target-icon outcome. Keep the outlined Calendly action, WhatsApp message and full form fallback available on errors. The white form pairs short fields from 22rem of inner width, with full-width optional note and amber submit. Keep name and business or website required. Accept phone, email or both and validate each supplied contact. Associate Provide at least one contact method. with the fieldset. Use service and form_name from data-service and source_path from the pathname. Preserve Web3Forms configuration and origin-only page_url. A service success confirms submission only.

**Service FAQs (Option B, Premium Accordion Panel).** Owner-approved and frozen. Preserve #faqs, the Frequently asked questions eyebrow, heading and five complete pairs. Use one full-width panel of native details grouped by name with full-row summaries. Start closed, allow one or none open. Keep decorative numbers and circular plus/minus marks hidden from assistive technology. Use dark amber on white when closed and amber with white text on navy when open. Keep focus inside the row. Limit answers to 76ch and reduce indentation on narrow screens. Reuse the component with a distinct group name per accordion. No script or schema required.

**Strategy Implementation (Option C, Implementation Partnership).** Owner-approved and frozen. Keep #delivery and the heading from line 136. Split line 138 into the opening scenario, Marketing and CRM specialists rows and the full-width pale amber funding decision. Use Strategy implementation and Your strategy. Your decision. as editorial headings. Put the independent implementation sentence from line 140 on navy with the amber summary Separate estimates before approval. Keep the full conditional sentence in Delivery estimates, with paid campaign management deferred via data-related. Never promise automatic delivery. Use a static 40/60 grid from 56rem, ownership first when stacked.

**Budget Meeting Deliverables (Option B, Leadership Decision Dashboard).** Owner-approved and frozen. Keep #deliverables and Strategy deliverables. Preserve lines 117 and 119 above the full-width navy Your decision toolkit. Present lines 123 to 126 as matching raised modules in source order. Use the editorial labels Investment priorities, Budget and resources, Deferred opportunities and Ownership and review. Keep amber icons and numbers decorative. Use two columns from 48rem and one below. Keep Approve, Defer and Stop as static list items. Place line 128 in a full-width light-grey panel under the editorial heading Reduce uncertainty before spending. Keep all text contrast at least 4.5 to 1.

**UAE Market Entry (Option A, Market Entry Pathways).** Owner-approved and frozen. Keep #expansion, the UAE market entry eyebrow and revised heading. From 48rem centre the CSS fork below Your business over two equal white cards. Hide connectors when stacked. Keep Direct route and Distributor route with Sell directly and Work with a distributor respectively. Use What to consider in both. Preserve the qualified procurement comparison and evidence checks. Validate before you commit spans the grid in navy. Summarise the buyer and offer, stock or hiring commitment and bilingual preparation and support. Do not add pricing claims, enquiry assignments or a CTA.

**Investment Decisions (Option A, Dual Decision Cards).** The owner approved and froze the implementation including the revised Commercial Insight Panel and CTA. Preserve the shared wrap, eyebrow, #investment anchor and revised client memo. Present the crew and local partner as equally valid alternatives. Use the light and navy surfaces, decorative team and network icons, aligned headings and operational checks. Stack below 48rem. Keep the cards static. The previous numerical example survives in Git history at 01b46e1. Retain numerical list and bar CSS for future approved quantitative content only.

**Commercial Insight Panel.** Preserve the approved full-width treatment 24px below the cards, lightbulb and CTA row. Use "What determines the right decision?" with "The break-even point" and "Our recommendation". Preserve positive contribution, rounding up, daily capacity and grouped-site qualifications. No invented rates, rankings or calculator. Keep the existing review destination.

**Editorial Assessment Panels (Option B).** The owner visually approved and froze the layout and proportions. The hover enhancement is approved and frozen. Use the same wrap, eyebrow and responsive 40 to 64px padding as the Overview. Keep the paper background, white panels, 24px gaps and full-width heading rows with muted visual identifiers. Preserve all methodology and example text and service references. Use equal columns from 48rem for the current copy, with an amber left rule on the paper example. Stack below that breakpoint. Keep natural heights. The sole animation exception is a 200ms colour transition on fine pointers with hover support. Keep white panels at rest and on touch devices. Hover changes only the current panel to navy with white headings, soft white copy, amber labels, number and icon tile, and a raised navy example. Preserve the amber rule and icon detail. Disable transitions for reduced motion. Keep panels informational. This reusable service component is optional.

**Service comparison (Option A).** The approved direction is Wider, Structured Comparison. The owner visually approved the Overview including card styling, spacing and layout. The hero and Overview are design-frozen. Use the shared hero wrap and limit only the intro measure. Keep the H2 scale and natural wrapping. Use compact vertical spacing up to 64px per side, a 24px gap and aligned card rows from 48rem. Stack on smaller screens. Preserve the client paragraphs. The eyebrow, numbers and summary labels are approved additions. Keep the cards informational with no animation. This component is optional on future pages.

**The owner approved and froze the revised hero and unchanged Overview.** Preserve the revised hero copy, illustration, typography, proportions, spacing and CTA presentation. Option B uses a flat circular assessment with concentric outlines, team and location icons for the crew and local partner, and an amber check above the investment decision. Evaluate travel costs, contribution and capacity. Preserve all supplied hero copy. The heading scales from 36 to 58px, and the opening question sits 2px above the body size. The revised hero ends at the unchanged review CTA. These styles are local to the service hero. Keep height content-driven. From 60rem use two tracks, a 3vw column gap capped at 51px and an aspect-preserving SVG up to 572px. Stacked artwork remains capped at 440px. Allow longer headings and either CTA pattern to wrap without fixed row heights. The reusable template remains provisional. The shared Services menu uses a 16px heading-to-description gap and reserves two description lines on desktop before the first entries.

On 24 December 2026 the owner adopted all 15 Markdown briefs in `client-content/service-pages-revised/` as authoritative. Keep `client-content/service-pages/` for history only. Both directories stay private, read-only, ignored by Git and outside public/. Continue building from reviewed HTML fragments only. The hero, Assessment and Investment Decisions now follow UGA-01-Growth-Strategy-Final.md. Overview already matched. Panel 03 uses the revised practical example from line 91. The owner approved the revised Assessment copy. The approved Assessment layout and hover remain frozen. Investment Decisions is frozen. Market Entry follows lines 109 to 115 and is frozen. Deliverables follows lines 117 to 128 and is frozen. Strategy Implementation follows lines 136 to 140 and is frozen. FAQs follow lines 142 to 162 and are frozen. The final Growth Blueprint follows lines 14 to 34 and 164 to 168 and is frozen. Hospitality content reconciliation and publication permission remain open. Preserve the remaining sections, metadata and routing until separately authorised. Do not publish mixed content. The original single-page scope below is superseded for this milestone. Retain the growth card title UAE growth strategy and existing tab controls.

Use a white overlay at 70rem and above, nested category disclosures below. Services overview and the menu Blueprint action go to the homepage. Service header, mobile bar and primary review buttons target #get-your-uae-growth-blueprint. The current no-script fallback /#blueprint-form remains until the revised /#final-form and source attribution workflow is authorised. The disabled Portfolio remains unchanged. Provisional publication decisions are in PLACEHOLDERS.md.

## 1. What this is

An existing single-page marketing site for **UAE Growth Agency** (a growth partner for UAE businesses: strategy, marketing, design, technology). The file is `uae-growth-agency-cro.html` (about 3,500 lines, one file, inline CSS and JS).

The client likes the **theme** (premium, confident, gold on dark) but does **not** want a black background. We are redesigning the visual layer only.

**The job:** same content, same conversion logic, completely new visual design on a light base using the client's palette.

**The primary job of the page:** get a visitor to submit the "UAE Growth Blueprint" form (hero form and final form) or tap WhatsApp. Every design decision should make that easier, never harder.

---

## 2. Hard rules (non negotiable)

1. **No black or near-black backgrounds.** Not `#000`, not `#07080A`, not `#0B0D12`. The current site is built on these. All of them go.
2. **No "AI slop" look.** See section 5 for the exact list of banned patterns. Treat it as a checklist.
3. **Minimalist and aesthetic.** Lots of whitespace, few elements per screen, one idea per section, restrained color, strong typography. When in doubt, remove something.
4. **Do not change the copy** unless a rule below says so. Headlines, body text, stats, form labels, button text all stay as written. You may fix obvious typos and replace the spaced em dashes in visible copy with a comma or colon.
5. **Do not change the form and JS behavior.** See section 8.
6. **Palette is fixed.** Only the colors in section 3 and tints derived from them.

---

## 3. Color system (from the client's Coolors palette "Black & Gold Elegance")

| Token | Hex | Role |
|---|---|---|
| `--white` | `#FFFFFF` | Main page background, form surfaces |
| `--alabaster` | `#E5E5E5` | Alternate section background, borders, dividers |
| `--navy` | `#14213D` | All text, nav, footer, one dark feature band, primary headings |
| `--midnight` | `#0B1220` | Deep Midnight, the brand black (approved addition, 2026-12-17). Only for the hero photo overlay and the hero's dark areas; never text on light surfaces. |
| `--amber` | `#FCA311` | The single accent: CTA fill, key markers, underlines, focus ring |
| `--amber-text` | `#9F6302` | Approved addition (2026-12-17). Same hue and saturation as `--amber` (HSL 37 degrees, 98%), lightness lowered from 53% to 31.5%, the first step that reaches 4.5:1 on `--paper` (4.52:1; 4.93:1 on `--white`). Only for the section 03 eyebrow and the four card icons, never for fills. (A shade that only reached 4.5:1 on white, #A76902, is 4.12:1 on the paper card the eyebrow sits on, so it was not used.) |
| `--navy-raised` | `color-mix(in srgb, var(--white) 7%, var(--navy))` | APPROVED (2026-12-18). A derived tint, not a new hue: the node boxes in section 04b, slightly lighter than the navy band they sit on. White text on it is 20.98:1. |
| `--on-navy-soft` | `#E0E5EE` | Approved addition (2026-12-18). Soft white for the description text of a hovered section 03 ledger block on `--navy` (12.64:1). Nowhere else. |
| `--black` | `#000000` | Not used as a surface. Allowed only if the logo file itself is black. |

Derived tints (the only extras allowed, define them as tokens, do not improvise others):

```css
:root {
  --white: #FFFFFF;
  --paper: #F5F5F5;            /* alabaster mixed 40% with white, subtle section tint */
  --alabaster: #E5E5E5;
  --navy: #14213D;
  --midnight: #0B1220;         /* brand black: hero photo overlay and the hero's dark areas only */
  --navy-muted: #5A6477;       /* secondary text, navy mixed 70% with white */
  --hairline: rgba(20, 33, 61, 0.14);   /* 1px dividers and borders */
  --hairline-strong: rgba(20, 33, 61, 0.55);   /* input borders, 3:1 non-text contrast */
  --hairline-on-navy: rgba(255, 255, 255, 0.18);   /* rules on navy */
  --error: #B42318;            /* the one palette exception: form error text and borders only (6.6:1 on white) */
  --amber: #FCA311;
  --amber-deep: #E3930F;       /* hover state for amber fills */
  --amber-text: #9F6302;       /* amber hue darkened for small text and icons on light surfaces (approved 2026-12-17): 4.52:1 on --paper, 4.93:1 on --white */
  --navy-raised: color-mix(in srgb, var(--white) 7%, var(--navy));   /* approved 2026-12-18: the section 04b node boxes, a little lighter than the navy band (derived from existing tokens, no new hue) */
  --on-navy-soft: #E0E5EE;     /* approved 2026-12-18: description text on a navy block, 12.64:1 on navy; section 03 ledger hover only */
  --on-navy-muted: rgba(255, 255, 255, 0.72);
  /* Added for the hub diagram in section 04 (approved: elevation and one tint, navy at low alpha, no new hue) */
  --tint-panel: rgba(20, 33, 61, 0.06);
  --shadow-card: 0 1px 2px rgba(20, 33, 61, 0.06), 0 8px 20px rgba(20, 33, 61, 0.08);
  --shadow-card-lift: 0 2px 4px rgba(20, 33, 61, 0.08), 0 16px 36px rgba(20, 33, 61, 0.18);
}
```

### How each color is used

- **Page base is white.** Sections alternate between white and `--paper`. Use `--alabaster` sparingly (form field backgrounds, a divider band, tab track).
- **Text is navy, never black.** Body copy navy, secondary copy `--navy-muted`.
- **Amber is the one accent.** If you can see more than two or three amber things on screen at once, remove some.
- **Navy surfaces:** allowed in at most **two** places: the "How we help UAE businesses grow" section (05) and the footer. Everything else is light. (Exception approved 2026-12-18: the section 04b band, "One interconnected growth system", directly above section 05, separated from it by a 48px strip of light page background. A second exception, approved 2026-12-18: the open card of the section 06 accordion is `--navy`, one card at a time. A third, approved 2026-12-21: the small navy panel in section 08.) This is a deliberate exception: navy is part of the client's theme and is not black. Keep it a true navy `#14213D`, never darken it toward black, and flag it in the plan so we can confirm with the client.

### Contrast rules (amber is light, so this matters)

- **Never put amber text on white or alabaster.** It fails contrast (about 1.9:1).
- Amber fills carry **navy text** (about 8:1). Never white text on amber.
- Amber text is allowed only on navy surfaces.
- For amber "text emphasis" on light backgrounds, use navy text with a 2px or 3px amber underline instead.
- Body text must hit 4.5:1 minimum, large text 3:1. Verify `--navy-muted` on both white and `--paper`.

---

## 4. Typography

**Typography review, 2026-12-23.** The owner approved the entire 5c639f4 baseline, including the Calendly pill, Get in touch footer, contact details and persistent WhatsApp. The freeze continues. Only body typography and text measure changed. The owner authorised compact Services copy for CTA clearance. Approved in master 8da8f2f.

Use Urbanist 700 (--font-heading, --wt-heading) for headings. Editorial paragraphs use Open Sans 400 (--font-body, --wt-body), normal tracking and unitless line height 1.6. --text-body is 1rem below 48rem and 1.125rem from 48rem (16/25.6px and 18/28.8px at default settings). This replaces earlier size notes for ordinary copy, including the separate --text-lede and --step-desc sizes. Keep --measure at 33em for longer reading. Short stacked leads and Industries use available width and text-wrap pretty without forced breaks or nowrap. The old 44rem balanced Industries lead wrapped even at 1920.

Preserve the inherited 17px UI base, display summaries on growth cards, 500-weight inline emphasis, compact tags, forms, controls, numbers, captions and footer. The diagnostic echoes a selection at 16/24px to prevent CTA drift. The UAE panel uses 17/25.5px to preserve the 760px composition. Services uses the standard scale except at widths 64rem and up with height through 56.1875rem, or widths 64rem through 85.3125rem with height through 68rem. There the intro stays 16/24px and cards 15/22.5px (--text-small), or 14/20.3px through 55rem high. Preserve M7's accepted short-window scrolling. No layout or button changes.

Two families, clearly distinct, both self-hosted in `public/fonts` (no third-party request), `font-display: swap`, with metric-matched fallbacks so the swap does not move layout. Only the weights used are shipped. Both are SIL Open Font License 1.1 from the Google Fonts repo, cut from the variable files as static instances and reduced to Latin; the OFL licence files and a `README.txt` with sources sit next to the font files.

- **Headings:** `Urbanist` Bold 700, sentence case (never forced to uppercase). Used for h1 to h4, the large statements, numerals and stats. File: `Urbanist-700-latin.woff2`.
- **Body:** `Open Sans` Regular 400 for body copy, anything under 16px, and the step summary. **Open Sans Medium 500** for buttons, form labels, case labels and `<strong>`/`<b>`. Files: `OpenSans-400-latin.woff2`, `OpenSans-500-latin.woff2`. No Light weight: Open Sans Light was tested at 14 to 17px and fails (at 1x pixel density its strokes are under a pixel wide, so almost none of the text's pixels reach full colour and muted text peaks at 3.2 to 4.0:1).

```css
--font-heading: 'Urbanist', 'Urbanist Fallback', system-ui, -apple-system, 'Segoe UI', sans-serif;
--font-body: 'Open Sans', 'Open Sans Fallback', system-ui, -apple-system, 'Segoe UI', sans-serif;
--wt-heading: 700;  --wt-body: 400;  --wt-ui: 400;  --wt-strong: 500;
--track-xl: -0.02em;  --track-l: -0.015em;  --track-m: -0.01em;
```

`font-synthesis: none` is set, so no weight is ever faked. Fallback faces are Arial Bold sized to Urbanist's average letter width, and Arial (400) or Arial Bold (500) sized to Open Sans, with ascent, descent and line gap overridden from the real files; Liberation Sans, Arimo and Helvetica are listed after Arial as metric-compatible stand-ins. Preloaded: Urbanist 700, Open Sans 400 and 500 (all used above the fold). Neither font has Arabic glyphs; an Arabic version would need its own font pairing.

Type scale (fluid):

| Use | Size | Notes |
|---|---|---|
| Hero h1 | `clamp(2.25rem, 4.2vw, 3.5rem)` | heading font, 700, line-height 1.08, letter-spacing -0.02em |
| Section h2 | `clamp(1.75rem, 3vw, 2.625rem)` | heading font, 700 |
| h3 | `1.25rem` | heading font, 700 |
| Body | `var(--text-body)` (16px or 18px), line-height 1.6 | body font, 400, max line length 33em (about 70 characters) |
| Lede | Same as editorial body | Allow natural wrapping within available space |
| Small / meta | `0.9375rem` | body font, 400, `--navy-muted` (muted text is never below 5.47:1) |

Typography rules:

- Sentence case everywhere. **No tracked-out ALL CAPS eyebrow labels.** The current site has one above almost every heading. Delete them. Keep a small label only where it carries real information (for example the industry name on a case study).
- **Do not highlight a single word or phrase in a headline** with color, gradient or weight. The current `.grad` and `.thin` spans in headlines go away. Headlines are one color, one weight. If a headline has two sentences, a line break is enough.
- Left-align headlines and body copy. The current site centers nearly everything. No section is centred any more: section 15 became two columns on 2026-12-22 (see its row in section 6).
- No gradient text anywhere.

---

## 5. Banned patterns (the anti-slop checklist)

Before finishing each ticket, scan your output against this list. If any item is present, fix it.

**Banned:**

- Black or near-black backgrounds, or dark sections beyond the two allowed in section 3
- Gradient text, gradient backgrounds, gradient washes, gradient borders
- Glow effects: `box-shadow` with colored blur, `text-shadow` glows, pulsing rings (the WhatsApp button currently pulses, remove it)
- Glassmorphism, backdrop blur panels, frosted cards (one exception: the hero supporting-line panel keeps its 6px backdrop blur, approved by the user on 2026-12-22)
- Pill eyebrow badges with a dot (`.eyebrow-badge`), and all-caps tracked section labels
- Content chopped into a grid of identical rounded cards with identical shadows
- Emoji or generic icon sets used as decoration (no rocket, no sparkle, no lightbulb)
- Numbered markers like 01 / 02 / 03 on content that is not a real sequence. Numbers are fine for the **process** and **growth model** steps only, because those are genuine sequences.
- "Big number + small label + gradient" stat cards
- Fade-and-slide-up on every section, and hover lift on every card
- Stock photo with a colored gradient overlay
- Spaced em dashes in labels or headings, arrow glyphs appended to every link ("Read more →")
- Lorem ipsum or invented content
- More than one border-radius value applied uniformly to everything

**Wanted:**

- Generous whitespace. Section padding `clamp(72px, 10vw, 136px)`.
- Structure from **hairline rules** (`1px solid var(--hairline)`) and alignment, not from boxes. Pain points, differentiators, services and industries should be **rows or columns separated by hairlines**, not cards.
- Asymmetric editorial layout on a 12-column grid: a headline occupying about 7 or 8 columns with supporting text in the other 4 or 5, instead of centered stacks. Sections 05, 07, 09, 11 and 13 are the approved exception (2026-12-21): the lead sits directly under its heading, both flush left.
- Big confident type doing most of the visual work.
- One memorable moment per page (the hero), with everything else quiet.
- Radius hierarchy: `0` for sections and panels, `6px` for buttons and inputs, nothing else. No pills. Approved exceptions (Ticket 12): the six step cards in section 05 (`.stage`) are rounded with `--radius-panel`, 24px from 768px up and 16px under it. The service selectors, cards and icon boxes in section 07 are rounded too (the user's briefs of 2026-12-21 asked for rounded cards and 10 to 12px icon containers); the 10px used on all three was approved on 2026-12-21. Its capability tags use `--radius-ui`. Section 08's navy panel and icon boxes are rounded too (approved 2026-12-21; the 10px value is the implementer's pick).

---

## 6. Layout concept

```
HERO (white)
+--------------------------------------------------------------+
| Logo      Growth Model  Services  Why UAE ...   Phone [Button]|
|                                                              |
|  Built for businesses that     +---------------------------+ |
|  want to grow in the UAE.      |  Get your free UAE Growth | |
|  (huge Urbanist, left aligned) |  Blueprint (form)         | |
|                                |  white surface, hairline  | |
|  intro paragraph               |  border, no shadow glow   | |
|  [Amber CTA]  text link        +---------------------------+ |
+--------------------------------------------------------------+
TRUST (single quiet row, hairline top and bottom, white; the Trusted by logo strip was removed)
  9+ years | 165+ projects | 150+ clients | 50+ markets | 25+ specialists
```

General rhythm: white, paper, white, paper. One navy band (growth model). Content width max `1320px` (`--max`), side padding `clamp(20px, 5vw, 64px)`.

### Section by section direction

The client cancelled the three internal case studies and approved external Portfolio navigation. The team implemented and locally tested the revision on `navigation-portfolio-refactor` from `99eefc0`. The owner approved it on 2026-12-23 after a visual and functional review of the local preview. Production deployment of this revision is unconfirmed. Section 11 was removed. The diagnostic now leads directly into Industries with the existing hairline divider. Keep subsequent section numbers stable.

Approach (#growth-model), Services (disclosure with #services overview), Expertise (#differentiation), Industries (#industries), Process (#process), then Portfolio with a decorative external arrow. Contact us remains a separate action. Both menu layouts share the same markup. Native fragment navigation preserves history, respects reduced motion and offsets the sticky header including its border. Targets accept focus without adding Tab stops. Portfolio stays muted, disabled and outside the Tab order until the client supplies the external URL. See PLACEHOLDERS.md for activation. Do not create internal portfolio or case study pages.

Keep remaining sections in order. Keep every `id` (`#blueprint`, `#growth-model`, `#services`, `#differentiation`, `#why-us`, `#picker`, `#industries`, `#process`, `#blueprint-form`, `#final-form`). You can simplify the markup inside each section freely.

| # | Section | Direction |
|---|---|---|
| Nav | Header | White, hairline bottom border, sticky. Logo left, links center or right, phone and "Get Blueprint" button right. Mobile: simple menu, CTA stays visible. |
| 01 | Hero | Full-bleed photo hero (a decorative Dubai skyline in `public/img/hero/`, AVIF, WebP and JPEG at 640 to 2560px, no metadata, `alt=""`, preloaded, `fetchpriority="high"`, never lazy; it is the LCP element). A `--midnight` overlay, darker on the copy side, keeps white text at 4.5:1 or more against the lightest pixel behind it (large text 3:1). Above 64rem: short amber bar (3rem x 3px) above the headline, headline and supporting text left, a translucent `--midnight` panel behind the supporting line (with a 6px backdrop blur, approved by the user on 2026-12-22), amber pill CTA with navy text, plain white underlined text link as the secondary action, and the form card on the right over the photo. At 64rem and below: the photo sits behind the copy block only (no 100vh) and fades into `--midnight`; the form card sits below it on `--midnight`. The form card is a white panel (1px navy border, `--radius-panel`) with the light-surface tokens, inputs on `--paper` with hairline border, amber focus ring. Content, fields, ids and the form wiring are unchanged. Photo source: Unsplash (free licence, commercial use allowed); photo page URL: to be added when the client contact supplies it (not recorded yet). Unsplash does not license the brands in the photo, so three signs in the source image are blurred out before the files are made: the "Ellington Properties" tower banner, the "Dusit Thani" lettering and a small banner on the left (the original file is not in the repo). On phones (up to 40rem) the browser is told to pick a smaller file (sizes), with a 480px AVIF, to keep mobile LCP down. This is a second dark surface beside section 05 and the footer; the dark hero and the `--midnight` token were approved by the user on 2026-12-17. |
| 02 | Trust | One horizontal band: the heading "UAE focus. Global experience." on the left and the five stats across the rest of the container. Stats set in the display face (2.25rem), labels small and muted, separated by vertical hairlines. From 70rem the five stat tracks are sized to their labels and spread edge to edge (equal gaps, the last label ends on the container's right edge, the same edges as the hero and the sections below); below 70rem they are five equal columns (below 48rem a two-column grid). Section padding is clamp(var(--space-6), 4vw, var(--space-7)), the same above and below. Stats count up from 0 once, when the row first reaches 40% on screen (1.6s ease-out, 100ms stagger; no animation with reduced motion or no JS). The "Trusted by" logo strip (five chips and a carousel) was removed on the user's request; `public/img/trust/` (README only) was deleted with the user's approval. Below 48rem (two columns) the fifth stat takes the full row, number and label on one baseline, so none sits alone. |
| 03 | UAE market (section id `market`) | One rounded paper card (same recipe as the growth step cards: `--paper`, 1px `--hairline`, `--radius-panel`, `--step-pad`; full width above 1024px, capped at 56rem from 56rem up to 1024px). Inside, in this order: eyebrow "Understanding the UAE market" (sentence case in the HTML, uppercase and 0.08em tracking in CSS, `--amber-text`), the h2 "A growing market doesn't guarantee a growing business.", the intro "As more businesses enter the UAE, competition for visibility, customer trust and sales becomes increasingly demanding." (33em line length), four small cards in a grid (`.pain__cards`: 2 x 2 from 768px, one column below; gap 24px, 16px on phones), and a full-width `--amber` panel (navy text, `--radius-ui`) with the label "The real challenge" (uppercase in CSS) above "Don't just be another business online. Be the business customers choose.". Card copy: More competition / More brands fighting for the same attention.; Rising acquisition costs / Greater pressure to generate profitable leads.; Smarter customers / More research and comparison before buying.; Higher expectations / Seamless experiences and immediate responses. The small cards are white, 1px `--hairline`, `--radius-ui`, `--shadow-card`, with a 24px `--amber-text` line icon top left (megaphone, trend-up arrow, two people, lightning bolt), the title (h3, one level below the card's h2) and the descriptor in `--fg-muted`. They are not links: not focusable, no pointer cursor. Hover (cards only, `(hover: hover) and (pointer: fine)` only): the card lifts 4px, `--shadow-card` becomes `--shadow-card-lift`, the border goes from `--hairline` to `--hairline-strong`, and the icon makes one small move (megaphone rotates -8 degrees, arrow moves 2px up and right, people and bolt scale 1.1 and 1.12); `transform`, `box-shadow` and `border-color` only, 150ms (`--dur-ui`, `--ease`); the other cards are not dimmed and nothing changes on the panel. With `prefers-reduced-motion: reduce` the lift and the icon move are not applied and the global rule cuts the remaining transitions to 0.01ms. Source of the copy: the user's brief of 2026-12-17, replacing the earlier heading, paragraph and punchline ("Growing in the UAE is full of opportunity..."), which remain only in `reference/uae-growth-agency-cro.html`. Exceptions to the banned patterns in section 5, approved by that brief for this card only: an all-caps tracked eyebrow and panel label, a 2 x 2 grid of identical rounded cards, and a hover lift. Icons: Phosphor Icons 2.1.1, regular weight, MIT licence (same set and licence as the rest of the sprite, `public/assets/icons/LICENSE`); `i-megaphone-simple` was already in the sprite, `i-trend-up`, `i-users` and `i-lightning` were added to both `public/assets/icons/sprite.svg` and the inline sprite in `index.html` (30 symbols at that time; 42 now, and the sprite file and the inline copy match). Below the card, the ledger (heading "Does any of this sound familiar?", an h3 at 52 to 56px from about 1300px up, 34px on phones, 32px above the blocks; six challenges, copy unchanged) is two columns by three rows from 48rem and one column below, all six blocks the same height (`grid-auto-rows: 1fr`). Each block (`.pain__list li`) is transparent at rest, 24px padding, 24px radius, a thin 1px `--hairline` bottom divider (an `::after`, so no border changes shape), a 48px circle in `--amber` holding a 24px navy outline icon, sitting on the heading row to the left of the h4 (16px gap; the description runs full width under both) (Phosphor 2.1.1 regular, MIT, same sprite: target, chart-line-up, funnel, browser, clock, share-network), a decorative 01 to 06 number top right (24px in) (CSS counter, `--fg-muted`), heading 20 to 22px at 700 and description 17px at line height 1.65. Hover (fine pointer only: `(hover: hover) and (pointer: fine)`): only that block fades over 320ms ease-in-out to `--navy` with a white heading, `--on-navy-soft` description, `--amber` number and a transparent divider; sizes, padding and positions never change (no scale, shadow or lift); not links, no pointer cursor, not focusable; all content is always visible and touch devices get no hover. The global reduced-motion rule cuts the transition to 0.01ms. Exception to the earlier "no cards or icons for the six pain points" line and to the banned-pattern list, approved by the user's brief of 2026-12-18. The headings and descriptions use the full block width (no `--measure` cap, no balance). Sized so that the heading and all six blocks fit under the sticky nav in a 1920 x 852 viewport (754px from the heading's top to the list's bottom, 779px available). It fits at 1920, 1680, 1536, 1440 and 1366 wide; at 1280 x 852 it is 54px too tall, and the user approved leaving it as it is (2026-12-18). The section background stays white (the paper intro card above needs it). The six pain paragraphs (`.pain__list p`) use `text-wrap: pretty` so none ends on a one-word last line at any width. |
| 04 | The growth gap (section id `positioning`) and 04b, one interconnected growth system (`growth-system`) | Redesigned from the user's brief of 2026-12-18; the old heading, the five "only if" sentences, the "This is where UAE Growth Agency is different" paragraph, the "We connect into one growth system" slash list and the five-card hub diagram are removed. **Part 1** (`section--paper`, two columns from 48rem, one column below): left, an uppercase eyebrow "The growth gap" with a small amber dot (`--amber-text`), the h2 "More marketing isn't the answer." (navy) / "A better growth system is." (`--amber-text`), the paragraph "We connect strategy, marketing and technology to turn fragmented activities into measurable business growth." and the link "Explore our growth model" with an arrow-up-right icon; right, five hairline-separated rows, each ONE link to `#growth-model` (number in `--amber-text`, small `--fg-muted` label, bold navy line, arrow-right icon at the right end): 01 More traffic / The right customers, 02 More leads / Higher conversions, 03 Better websites / Better customer decisions, 04 CRM systems / Smarter follow-ups, 05 Automation / Time saved. Revenue created. **Part 2** (navy band, full width, a 48px strip of light page background before the navy section 05): amber uppercase eyebrow "One interconnected growth system" with the same dot; a large `--amber` circle (navy text "Business growth", thin 1px amber ring, 22% of the stage) with a small round arrow-down button at its foot linking to `#growth-model` (accessible name "Continue to the growth model", 44px target); eight identical node boxes (a tint a little lighter than the navy, 1px `--hairline-on-navy` border, `--radius-ui`, amber dot, white text) arranged 3 / 2 / 3 on a fixed 2:1 stage (max 62rem) and joined to the circle by eight dashed lines (decorative SVG, `aria-hidden`): top Market strategy, Customer acquisition, Brand; middle Digital experience, Conversion; bottom Technology, Automation, Measurement. Below 48rem: the circle on top, the nodes as a two-column grid, no lines. Hover is the site's existing link hover only (the nav underline that turns amber, 2px, on a row's bold line; the case-link underline on the explore link; a colour swap on the arrow button), no lift, scale or new animation; under reduced motion the global rule zeroes the transitions. Exceptions approved by the user for this section only: uppercase tracked eyebrow labels, a set of identical node boxes (both in section 5) and a navy surface in a third place (section 3, with the light strip separating it from section 05). Icons: Phosphor 2.1.1 regular, MIT (arrow-up-right, arrow-right, arrow-down added to the sprite). Derived tint `--navy-raised` for the node boxes is proposed and awaits the user's approval. Approved 2026-12-18: `--navy-raised` as a token, and the kb2 desktop tab-order test allows three upward jumps instead of two (the "Explore our growth model" link in the left column comes before the first row in the right column). |
| 05 | Signature growth model | **Navy section.** Six steps (still an ordered list, 01 to 06, same order and copy) as rounded cards that stack as the page scrolls. Each card is a flat `--paper` surface with a 1px `--hairline` border and `--radius-panel` (24px, 16px under 768px), with navy text and `--navy-muted` for the small text (AA on the card); no gradient, glow, blur or shadow. Cards are large and airy (Ticket 13): inner padding 56px on desktop, 40px at 768, 24px on phones; the numeral is large (about 63px at 1440, Urbanist Bold), the title is the hero (about 44px, Urbanist Bold), the summary is 19 to 21px (Open Sans 400), the description 19 to 20px at line height 1.55 (Open Sans 400), and the tag list 14 to 16px with wide separators (Open Sans 400); all sizes are `--step-*` tokens in `:root`. From 900px up the card is two columns (numeral and title block on the left, with the title block pinned to the bottom of the card; description and tags on the right, with a clear gap); below 900px it is one column in the order number, label, title, summary, description, tags. Card height per width band (all six equal): 504px at 900px and up, 520px at 768 to 899, 536px at 600 to 767, 584px at 500 to 599, 632px at 420 to 499, 688px at 380 to 419, 800px under 380. **Stacking is pure CSS (`position: sticky`, no JavaScript):** card n sticks at `--stack-header` (nav height) + `--stack-gap` + n x `--stack-step` (16px each, 8px under 768px), so a strip of every earlier card stays visible and the next card slides up over it. All cards in a width band share one `min-height` (at or above the tallest card's content at the band's narrowest width), so a card fully covers the one under it and nothing is cut off. Stacking is only on where the lowest card plus the deepest offset fits the viewport: from 700px tall on desktop (900px and up, and 768 to 899), 688px tall at 600 to 767, 732px at 500 to 599, 784px at 420 to 499, 840px at 380 to 419 and 952px under 380; otherwise the cards flow normally with a gap between them. An empty `::after` spacer (`--stack-rest`) after the last card lets the finished stack rest on screen before it scrolls away. The only overflow ancestor is `body` (`overflow-x: hidden`, propagated to the viewport), which does not break sticky. No animation of its own, so reduced motion changes nothing. Heading stack (the user, 2026-12-21): the lead sits directly under the h2, both flush left, 10px apart, 16px `--fg-muted`; the text is unchanged. |
| 06 | Core message / the six-stage journey (section id `core-message`) | Redesigned from the user's brief of 2026-12-18. Paper background. Order: eyebrow "The connected growth journey" (sentence case in the HTML, uppercase 0.08em in CSS, `--amber-text`, small amber dot), the unchanged h2 "One UAE growth partner. From first search to final sale." (36px on phones up to 60px, `clamp(2.25rem, 4vw, 3.75rem)`), the unchanged lead, then the six stages (Find, Attract, Convert, Follow up, Build, Scale) as an ordered list of cards, then a progress line (six 3px segments, done = navy, current = amber) with "Six capabilities. One growth partner." **Accordion** from 72rem (below that: vertical, tap to open, one open at a time): one row, six equal-height cards (26.5rem = 424px), 10px gap, 16px radius, the open card 45% of the row and the other five 11% each (flex 45 : 11 with a zero basis), the first open in the markup. Closed card: white, 1px `--hairline`, navy text, number top left, 20px `i-arrow-up-right` top right, illustration centred (scaled 0.6), title at the bottom (18 to 20px). Open card: `--navy` surface, white text, amber number, illustration full size, title 30 to 36px, one-sentence description (15 to 16px), the services as outlined pill tags (12px, 1px white 45% border, nowrap). Tags keep today's sentence case (AI search, Web design, Custom software, Continuous optimization); descriptions are the user's new copy. The description and tags of closed cards stay in the HTML (`visibility: hidden`, never `display: none`). Interaction: a hover-capable pointer opens a card after a 90ms hover-intent delay; leaving the row keeps the last open card; click, tap, Enter and Space open at once; Arrow keys, Home and End move between cards and Tab onto a card opens it (keyboard only); nothing switches automatically. Each card has one empty `button` over the whole card (named by its h3, `aria-expanded`, `aria-controls`) so the focus ring (2px navy outline plus a 3px amber inset band, drawn inside the card edge because the card clips) follows the card. Timing: card widths and text-block height 550ms, background and colour 380ms, illustration 450ms, content fades in after a 250ms delay (350ms), all `cubic-bezier(0.22, 1, 0.36, 1)`; the open card's text block has its final width from the first frame so nothing re-wraps. **Illustrations**: six inline SVGs (viewBox 240, 1.5px non-scaling strokes, faint grid, amber highlights): Find a radar with a clockwise beam that lights its points (4s); Attract a hexagon core with orbital rings and particles drawn in (3.6s); Convert a browser with a cursor that clicks the CTA, a ripple and a check (4.6s); Follow up a node network with travelling signals and message bubbles that appear in turn (4.8s); Build three isometric layers that assemble (4.6s); Scale growing bars and a line that draws itself (4.6s). Only the open card's drawing animates (it restarts when the card opens); a drawing is paused while the row is off screen; with reduced motion nothing animates and each drawing shows its finished picture. **Exceptions approved 2026-12-18 (this section only):** navy surface on the open card (a fourth navy place, `--navy` only), glow (a 3px amber `drop-shadow` on the amber points of the open card's drawing, no box-shadow glow), six wireframe illustrations (spec section 9), six equal cards in a row, and the uppercase eyebrow. Palette: site tokens only (`--amber` #FCA311, `--paper`, `--white`, `--navy`); the brief's #F5A623 and #F5F5F3 were not used. Icons stay navy or white (the brief's amber arrow was not followed; the user approved the white arrow). Decisions 2026-12-18: the section is approved as built; the layout shift caused by the cards' width animation on hover (about 0.12 in Chrome's layout-shift API at 1440; load and scroll are 0) is accepted. The lead paragraph sits under the heading, flush left, at the normal line length. |
| 07 | Services (section id `services`) | A service explorer, redesigned from the user's three briefs of 2026-12-21 (the second asked for a calmer, less text-heavy layout; the third re-set the heading only). White. Order: the unchanged h2 with the unchanged description directly under it (both flush left, 10px apart, 16px `--fg-muted`, one line on desktop, 24px above the selectors; the third brief replaced the side-by-side heading), three equal category selectors (Grow, Design, Build), the chosen category's service cards, then the button "Get your UAE Growth Blueprint" linking to `#blueprint`. **Selectors** are the tabs: each holds a two-colour icon, the name and the category's existing one-line description (moved from the old pillar heading). Selected: `--navy` fill, white text, `--amber` bottom strip; others white with a hairline border. **Cards** are vertical: icon, title (18px), one-line description (15px), then three capabilities as light-grey 13px tags and a "+X capabilities" button that shows the rest (X = the number hidden); on an open card the button reads "Show fewer". Three columns on desktop, fewer on narrower screens; 16px gap, 22 to 24px padding, white, 1px `--hairline`, restrained corners, no shadow; hover (hover-capable only) turns the border `--amber` and the icon box pale amber, nothing moves. From 48rem every card is the same height in all three categories (equal rows; on a hover pointer the three panels share one grid cell), so the section height and button position do not change between categories; a category with fewer services leaves empty space. **Capabilities**: all are in the HTML. An opened card grows its own row and the page scrolls. Without scripting every capability is listed and there are no buttons (`@media (scripting: enabled)`). **Icons**: 18 original two-colour line drawings (32-unit box, navy 1.8 stroke, amber accents), 34px in a 56px `--paper` box on cards and 30px in 52px on the selectors; symbols `d-*` in both `public/assets/icons/sprite.svg` and the inline sprite. Service names are not links: no service pages exist. **Fit**: the briefs ask for the section and its button in one desktop viewport where practical, with natural scrolling on smaller screens. Measured (`tests/tools/t10.mjs`, 22 window sizes, and a sweep of every height from 721 to 1100px): at 1366, 1536 and 1920 wide the button is in view under the sticky nav at every one of those heights; at 1280 wide too, except a 1px cut at 780 and 781px. From 721 to 760px high the spacing closes up once more (the user, 2026-12-21): at 1536 x 737 there is 27px of window under the button, and the gap above the selectors is 14px (12px under 1366 wide) against approximately 24px in the third brief; no type, icon or button size changes. In windows 720px high or less the page scrolls to reach the button (at 1280 x 720 it ends 39px below the edge, at 1366 x 650 93px below). At 1024 wide it is cut off from 721 to 835px and from 881 to 1054px high (accepted at 1024 x 768); below 64rem wide the section scrolls. **Behaviour (unchanged):** Grow is shown on load; hovering a selector switches after a 90ms hover-intent delay; click and tap switch at once; moving into the cards keeps the category; leaving the explorer returns to Grow after 300ms; 200ms opacity crossfade, instant with reduced motion; full tab keyboard pattern; inactive panels `visibility: hidden` and `inert`. Touch or under 48rem: tap switches and stays, inactive panels `display: none`. **Exceptions approved 2026-12-21 (this section only):** cards in place of hairline rows, a navy selected state, identical cards in a grid, two-colour icons with amber accents inside a grey box (including a four-point spark on SEO & AI search), and the amber hover border. Palette: site tokens only; the brief's #14233B, #F5AA20 and #F3F5F8 were not used. **Also approved 2026-12-21:** the three capabilities shown first (SEO & AI search: Technical SEO, Local SEO, AI search visibility; CRO: Website analysis, Forms optimization, Continuous A/B testing; AI & automation: AI assistants, Customer automation, Workflow automation; the other twelve cards, the first three of their list); "Show fewer" on an open card; leaving a category closes its opened cards; moving onto the button under the cards counts as leaving the explorer, so it returns to Grow; in windows 880px high or less (from 64rem wide) tighter spacing and a 48px icon box, against about 56px in the second brief; in windows 720px high or less the icon stays on top, as the second brief asked, and scrolling to the button is accepted; under 780px high a 20px gap above the selectors (the third brief said approximately 24px) and tighter heading lines; the 4 to 5px of padding under the button that fell below the edge at 1536 x 745 (gone since the 721 to 760px step); a section of about 800 to 840px in taller windows (the second brief said 680 to 740px); the 10px radius; selector icons above the text under 62rem and beside it from 62rem; the button cut off at 1024 x 768. The 4px amber strip, three columns from 64rem and two from 48rem, and the visually hidden h3 in each panel were listed on the same line and are approved with it. |
| 08 | UAE differentiation (section id `differentiation`) | Redesigned from the user's brief and answers of 2026-12-21 (a mockup was mentioned but not received; built from the written description). White, hairline on top. From 64rem two columns, about 40 and 60, gap 48 to 64px; below that the left column stacks above the rows. **Left, in order:** kicker "The UAE advantage" (`__kicker`), the unchanged h2, the lead "A strategy that works in another market cannot always be copied into the UAE. Local market understanding makes the difference.", the skyline drawing, then a navy panel: "Global expertise. Local understanding." over "Built around how the UAE discovers, decides and buys.". **Right:** an unordered list of six factors, hairline between rows; each row has a two-colour icon in a `--paper` box, the name (h3), one 15px line, and a number 01 to 06 on the far right (decoration only, `aria-hidden`). Factors and lines: Heavy competition / Stand out when multiple businesses compete for the same customer.; International audiences / Connect with diverse cultures, expectations and buying behaviours.; English and Arabic experiences / Make discovery and customer journeys accessible across languages.; Mobile-first decisions / Connect Google, websites, social media, calls and WhatsApp.; Reputation and trust / Build digital credibility before customers make contact.; Fast response expectations / Turn enquiries into opportunities while customer intent is high. The seventh factor (Rapid business growth) and the closing block were removed by the user. **Skyline:** plain flat-topped towers, an amber outline circle and a rising amber arrow, inline SVG, `aria-hidden`, starting at the text's left edge; no landmark and no building that can be identified. **Icons:** six two-colour line drawings in section 07's style (32-unit box, navy 1.8 stroke, amber accents), symbols `u-*` in both sprites; Heavy competition is a target with an arrow (the user's follow-up). **Fit and spacing** (the user's follow-up of 2026-12-21, after the first build's 600 to 680px target left about 250px spare on a 1920 x 1080 screen): padding, gaps and rows grow with window height, up to a 760px section; the six rows fill the same height as the left column, level with it top and bottom; heading, lead, drawing and panel are evenly spaced. With 127px of browser and taskbar taken off the screen height, section height and space left under it are: 1366 x 768: 541px, 27px; 1536 x 864: 650px, 14px; 1920 x 1080: 760px, 120px; the user's own 852px window: 760px, 19px. 1366 x 768 stays tight on purpose. **Exceptions approved 2026-12-21 (this section only):** uppercase for the kicker and the panel's first line, tracked 0.08em as in sections 03, 04 and 06; the navy panel; the decorative numbers; tighter section padding; 15px descriptions; the second skyline (the hero is the first); rounded corners on the panel and icon boxes; amber accents in the icons and more than two or three amber things on screen. **Implementer's choices (approved by the owner's design freeze of 2026-12-21, see HANDOFF.md section 7):** the kicker is `--amber-text` because `--amber` on white is 2.0:1; 10px corners; the numbers are `--alabaster`; the icon drawings and the layout of the skyline; stacking below 64rem; the 704px compact rule; how fast the spacing grows between the two, and the 14px left under the section. |
| 09 | Why UAE Growth Agency | Approved 2026-12-21 on `why-uga-ecosystem` as an exception to the visual freeze. Keep the paper section, original heading and paragraph flush left with 10px gap and 16px lead. A white rounded diagram contains three outlined differentiators with the existing icons, a circular navy Connected expertise hub and Attract, Convert, Retain outputs. Six curved paths, amber particles, concentric rings, viewport entrance, hover highlights and a navy rounded outcome bar are approved here. Closing copy is "Connected strategy. Connected execution. Sustainable growth." Remove the three descriptions and repeated statistics here only. Preserve section 02. Pause/resume control, offscreen suspension and static reduced motion. Implementation choices include a vertical layout below 64rem, 4.5s path travel and 26s orbit. |
| 10 | Growth diagnostic (`picker`) | Approved Section 10 exception to the freeze. Keep the existing heading, ten quoted challenges, ordered recommendations, CTA, reassurance and hooks. Add the supplied instruction and two numbered panel labels. Numbered white selectors with chevrons turn navy with amber accents on selection. The navy result has a decorative inline scan drawing, category, selected statement, checked service rows and the existing amber link. Short stagger on entry and a fade with 4px travel on change only. Reduced motion suppresses both. Implementation choices: two columns from 900px, sticky result from 736px tall in that layout, otherwise normal flow. Below 900px focus moves to the category with the result in view. Escape returns from the panel to the selected challenge. WhatsApp stays visible. No new form fields. |
| 11 | Retired | Client cancelled the homepage section and individual pages. Original content preserved in Git at `99eefc0:public/index.html`. |
| 12 | UAE industries | Approved cinematic showcase on master f092973. Preserve #industries, #industries-title, lead, exact seven names and descriptions. Real estate opens first. The only visible navigation is a segmented row of seven Urbanist 700 names, 16 to 18px. Use a 12px gap below the canvas, light grey strip, 6px corners, navy text and a 220ms pale amber hover. Selected text is white over a navy background that slides and resizes over 360ms. No icons, arrows, numbering, progress or underline. Keep the active name in view, support Home, End and arrow keys, and suppress motion when requested. User-selected photos, a left-weighted navy readability overlay, uppercase Industry expertise label, amber rule, circular keyboard and swipe navigation, subtle entrance and short crossfades are Section 12 exceptions. No autoplay. Keyboard, swipe and reduced motion supported. Below 48rem the photo sits above navy text. The index can scroll below 64rem. Unenhanced articles retain the complete copy. |
| 13 | Process | Growth staircase approved on master 8d019bc. Preserve #process and the ordered list with its complete copy. First five stages use paper, navy numbers and headings, and muted body text. The sixth uses navy, amber numbers and light text. All have a 3px amber top edge and 6px corners. From 75rem use six equal columns with 10px gaps, 1.5rem rises and a shared baseline. From 48rem use two rows of three without a return path. Below 48rem stack naturally with an amber vertical connector. The decorative SVG tracks stage positions via ResizeObserver. Reveal once on entry with 12px travel, 540ms fades, 120ms stagger and a synchronised line and nodes completing in 1.56s. Fine-pointer hover darkens 01 to 05 over 240ms without resizing. Keep all steps readable without scripts, hover or motion. WhatsApp stays visible. Heading stack (the user, 2026-12-21): the lead sits directly under the h2, both flush left, 10px apart, 16px `--fg-muted`; the text is unchanged. |
| 14 | CTA section | Owner-authorised navy conversion section. Approved by the owner on 2026-12-22; in master as `87f1eff`. From 60rem use a 52/48 split, left proposition and amber icons, right white panel. Below 60rem use the DOM order of proposition, panel then assessment. Preserve the original heading, pitch, all 13 areas grouped under Visibility & acquisition, Conversion & positioning and Systems & automation, and both approved CTAs. The owner visually approved the revised enquiry on 2026-12-23. See section 8 for the current contract. Keep #final-form and the original hero destinations. Reveal units once over 480ms with 10px travel and 100ms category stagger. Skip on reduced motion and immediately show the form on direct targeting or interaction. Confirm the one-business-day commitment before launch. |
| 15 | Final close | Redesigned from the user's brief and mockup of 2026-12-22. **Approved by the user 2026-12-22** (branch `final-close`). `section.finale` on `--paper`. Two columns from 56.25rem (the grid breakpoint), one column below with the text first and the card second. **Left:** kicker "Your next move" (`--amber-text`; sentence case in the HTML, uppercase 0.08em in CSS like the other `__kicker` elements), h2 in three lines "Get found." / "Get chosen." / "Grow." ("Grow." in `--amber-text`), then "Strategy, marketing, design and technology. Connected around one goal: your growth." **Right:** a navy card (`--navy`, 6px radius, no shadow): kicker "Built for your business" (`--amber`), h3 "Your UAE Growth Blueprint." in two lines, three checks (Identify growth opportunities; Discover gaps in your digital presence; Build a clear roadmap for growth) drawn in CSS like section 10's check, each inside a thin ring (see the exception below), and the amber button "Get your growth blueprint" with the sprite arrow `i-arrow-up-right`, linking to `#blueprint` as the old button did. Three faint diagonal lines in the card's top right corner are a decorative inline SVG (`aria-hidden`, behind the text, stroke `--hairline-on-navy`). No new token, icon, animation or script. **Exceptions approved by the user 2026-12-22:** the change from the only centred section to two columns, and "Grow." in `--amber-text` (an exception to the section 4 rule against colouring one word of a headline). **Ring exception approved by the user 2026-12-22:** a 1px `--amber` ring, 22px across, around each of the three check marks, as in the mockup. It is `border-radius: 50%` on `.finale__list li::before` (CSS and existing tokens only, no new icon), so it is the one rounded shape that breaks the 0 or 6px radius rule, and it applies only to these three marks. **Not as in the mockup:** kicker tracking is the site's 0.08em, the button arrow is a sprite icon and not an emoji. Measured contrast: "Grow." and the left kicker 4.52:1 on paper, card kicker and button label 7.90:1, card text 15.97:1, intro text 5.47:1. **Accepted by the user 2026-12-22 (no change):** the fixed mobile bar and the WhatsApp button pass over the card and the footer text while the page scrolls, as they do over every other section (at rest, at the bottom of the page, nothing overlaps); and the footer location line wraps at 320px with the middot at the end of a line and "Technology" alone on the next. |
| Footer | Footer | Navy surface. Redesigned 2026-12-22 from the user's mockup. **Approved by the user 2026-12-22.** Left: `assets/brand/logo-light-600.png` (it already contains the words UAE Growth Agency, so they are not repeated), still a link to `#top`. Right, in white, two lines: "Strategy · Marketing · Design · Technology" and "Dubai & Abu Dhabi, UAE" (was "...United Arab Emirates"). Below a hairline: "© 2026 UAE Growth Agency. All rights reserved." in 72% white; `main.js` still sets the year. Padding is 48px above and below (was 64px). **Changed 2026-12-22 on the user's decision:** the 3px double rule above the footer is removed (footer only; `--rule-double` is still used by the trust band), and the footer's `background-clip: padding-box` went with it. The logo link to `#top`, the kicker spacing and the left column position are kept. |
| Floating | WhatsApp | Always visible. Keep the small navy button with a white icon and label, no pulse animation, no green. |
| Mobile | Sticky CTA bar | Keep. White bar, hairline top border, amber button with navy text. |


---

Section 13 implementation notes (2026-12-22). The ordered list stays in the HTML with no new focus targets. The SVG is hidden from assistive technology and can be omitted without losing information. The grid reserves the final layout before animation. The 24px rise at the default font size equals one body line. At 1440px the shortest stage measured 329px and the tallest 449px. The 42 viewport and loading combinations in tests/tools/staircase_test.mjs passed. Full-scroll CLS was zero on both master and the feature. Desktop Lighthouse performance remained 100. Mobile medians varied from 94 to 98 on the branch and 95 to 97 on master. See HANDOFF.md for the existing Section 10 regression check findings. The staircase has been approved.

Section 14 checks (2026-12-22). Local mock tests of both forms passed including 15-second timeout and JS-disabled URL privacy. The final panel, labels and navigation passed at 12 widths with loaded and blocked fonts. Zero full-scroll CLS in 15 measurements per build. Repeat Lighthouse desktop 100 on master and 99 on branch, mobile median 98 on both. At that time the one-day commitment, recipient delivery and physical device testing were open. See section 8 for subsequent delivery evidence. Read HANDOFF.md for test limitations.

## 7. Motion

- No scroll-triggered entrance animation on sections.
- **One** orchestrated moment: a short hero load sequence (headline, then paragraph, then form, 400 to 600ms total, ease-out, opacity and a small translate).
- Interaction feedback only: button hover (color change, 150ms), tab switch, picker selection, form loading and success states.
- Respect `prefers-reduced-motion: reduce` (disable the hero sequence entirely).
- Remove the WhatsApp pulse.

---

## 8. Functionality to preserve (do not break)

The existing JS must keep working. Keep these hooks exactly:

- **Tabs (07):** `.tab-btn` buttons (`role=tab`, `aria-controls`, `aria-selected`, roving `tabindex`) in `.tabs-nav` (`role=tablist`); `.tab-panel` elements (`role=tabpanel`, `aria-labelledby`, `tabindex=0`) in `.tab-panels`, both inside the hover wrapper `#svc-menu`. The shown panel is set with `aria-hidden` (`false` for the active panel, `true` plus `inert` for the others), not the `hidden` attribute, so the panels can stay in the layout on desktop. Ids: `tab-grow`, `tab-design`, `tab-build`, `panel-grow`, `panel-design`, `panel-build`.
- **Growth diagnostic (10):** `#pbtns` containing `.pbtn` buttons with `data-l="a|b|c"`, `aria-pressed` state, and results rendered into `#levers` as `<li>`. The selection transfers to the live region only. The CTA remains `#blueprint`. Neither master nor this branch forwards a choice to Web3Forms.
**Section 14 enquiry, 2026-12-23.** Master 8da8f2f is the approved frozen baseline including typography and contacts. Only the final form and supporting logic changed on blueprint-form-refinement. The owner visually approved the five required fields, service catalogue and responsive layout on 2026-12-23, including retention of the current validation and submission behaviour. The refinement subsequently merged at `8c246e2`. Visual approval establishes neither functional test results nor live delivery. The five required fields are Full name (name), Company name (company_name), Corporate email (email), Service required (service) and Project details (project_details). First four in pairs from 27rem of usable card width, stacked below. Four-row resizable textarea spans the full card content width. Preserve the primary button, or, Calendly and confidentiality text.

Grow, Design and Build choices in order: Growth strategy, SEO & AI search, Paid media, Lead generation, CRO, CRM & automation, Brand strategy, Website design, UI/UX design, Conversion design, Web development, Ecommerce, Custom web apps, Mobile apps, AI & automation, Other. IT consulting and agency partnerships are unconfirmed and omitted. Use a disabled empty prompt and validate against the original enabled options. Trim required values, reject blanks and malformed email, allow public domains, focus the first invalid field and associate the live error. The final POST replaces business, contact, phone and growth_priority with company_name, email, service and project_details alongside name and existing safe metadata. The hero keeps its original fields and validation. Preserve the request lock, 15-second abort, retention, origin-only page_url, no referrer and JS-disabled safeguards.

No CAPTCHA or booking widget. The final form uses the [documented Web3Forms honeypot](https://docs.web3forms.com/getting-started/customizations/spam-protection/spam-protection). The hidden botcheck checkbox is excluded from keyboard and screen readers with autocomplete off. Omit when unchecked and forward on when checked. Web3Forms marks this method deprecated. It is a limited signal, with no assurance of spam rejection. Revisit CAPTCHA only with approval if spam warrants it. Verify existing account enforcement privately before live testing. Escalate any CAPTCHA requirement without disabling it. Spam controls and CAPTCHA enforcement remain unverified. The later live enquiry confirmation does not cover bookings.

- **Forms:** `#hero-form` (message in `#hero-msg`), `#final-form` (message in `#final-msg`). Hero fields remain `name`, `business`, `phone`, `email`. Message classes `.msg`, `.msg--ok`, `.msg--err`. Keep EMAIL_CONFIG and field mappings. The owner approved the shared H2 and M1 to M3 changes (in master as `87f1eff`). Both forms require JavaScript with disabled submit until wired, POST markup and a no-script notice. Validate contact format and focus errors with associated live messaging. Send only the origin for page_url with no referrer. Lock each form while pending. Abort after 15 seconds with no retry or data loss. A timeout does not establish non-delivery. Only reset unchanged fields after confirmed API success. See HANDOFF.md for measurements and limitations.
- Anchor links, `tel:` link, WhatsApp link with prefilled text, sticky mobile CTA.
- `lang="en"`, page title, meta description.

### Known issues: flag these in your plan, do not silently fix

1. H1 merged into master at 42c323a. The owner manually verified the telephone integration. Show "Contact us" beside the existing phone icon in both menus. Use "Contact us by phone at UAE Growth Agency" as the accessible name so it includes the visible label. Keep the business number only in telephone and WhatsApp destinations, never in visible copy, tooltips or accessible names. Customer input hints are unaffected. Keep tel:+917859951965 on the shared menu only. The customer's +971 format hint stays unchanged.
2. Official WhatsApp destination https://wa.me/917859951965 with the original encoded text. The owner explicitly supplied the +91 number for both channels. Footer email and Calendly. The owner manually verified the WhatsApp integration.
3. Resolved. Failure preserves entered values and shows an error.
4. Resolved. Check HTTP status and explicit success before resetting. The owner approved the Web3Forms implementation after testing a live enquiry on the successfully deployed Render site. The client confirmed receipt at connect@uaegrowthagency.com. The submitted form was not identified, so neither Hero nor Section 14 has individual live verification. The old hardcoded key was removed. Both forms use WEB3FORMS_ACCESS_KEY through the established local .env and Render environment configuration.
5. Resolved locally. See the branding specification below.
6. Resolved. `main.js` writes the year with `textContent`.

---

## 9. Imagery

### Section 12 photograph source and delivery

All seven JPGs were supplied by the owner in `public/images/industries/`. Original provenance and licensing were not independently verified. The owner requested local preservation of the originals without adding them to Git. Production uses WebP with metadata removed, a desktop variant and an 800px-wide phone variant. The source spelling `real-eastate.jpg` maps to `real-estate.webp`. Original aspect ratios are preserved to pixel rounding. Office and shop imagery use local SVG filters on the page for incidental marks and lettering. No external images or runtime dependencies. Avoid publishing the local untracked JPGs via manual folder upload.


- Remove all gradient overlays on images.
- Historical only, superseded by Section 11 removal. The three Unsplash stock photos (dashboard, fintech, hotel-style image) read as generic. Preferred approach: make each case study **type-led** (large Urbanist title, challenge and outcome text, a tiny abstract data motif drawn in inline SVG using navy and amber, hairline strokes only). If the client later supplies real screenshots, they slot in with no overlay and a 1px hairline frame.
- If you keep any photo, it must load lazily with explicit `width` and `height` and a meaningful `alt`.
- No decorative illustrations, blobs, gradient orbs or mesh backgrounds.

---

## 10. Technical requirements

- **Static site, no framework, no Tailwind.** The only build step is `node build-config.mjs` on Render. See PROJECT_CONTEXT.md section 7 for local .env setup. All forms use the generated public key without a hardcoded fallback. Plain HTML, CSS, JS (it deploys as a static site on Render).
- Split the single file for maintainability:
  ```
  public/index.html
  public/css/styles.css
  public/js/main.js
  public/assets/   (brand and icons)
  public/fonts/
  public/img/hero/
  public/images/industries/
  ```
  Keep the form and email JS in `js/main.js` unchanged in behavior.
- CSS: use custom properties for every color, font and spacing value. No hard-coded hex values outside `:root`. The hardening branch consolidates the existing translucent values in :root without changing their colour. Mind specificity: avoid generic selectors like `.section` and `.cta` colliding with each other, especially for padding and margins between sections.
- Semantic HTML: one `h1`, ordered headings, `header`, `main`, `section`, `footer`, `nav` with `aria-label`.
- Accessibility: visible keyboard focus (2px amber outline with navy offset ring where needed), tap targets at least 44px, labels on all inputs, contrast per section 3.
- Responsive: design **mobile first**. Test at 360, 768, 1024, 1440 widths. No horizontal scroll at any width.
- Performance: no layout shift from fonts or images, lazy-load images, preconnect for fonts. Target Lighthouse 90+ on performance, accessibility, best practices, SEO.
- Remove the unused CSS from the old design. Do not leave dead dark-theme rules behind.

---

## 11. Working agreement (how to run this)

Work in **tickets**, in order. Do not start the next ticket until I say so.

**Ticket 0: Audit and plan (no code).**
Read the HTML. List the sections you found, the JS hooks, the known issues from section 8, and your proposed token set. Then write a short design plan with a layout sketch of the hero and one other section. Review your own plan against section 5: if any part looks like what you would produce for any generic agency site, revise it and tell me what you changed. Wait for approval.

**Ticket 1: Foundation.** File split, tokens, fonts, base styles, grid and spacing, buttons, inputs, form styling, focus states.

**Ticket 2: Nav, hero, trust band.**

**Ticket 3: Sections 03 to 06** (pain, positioning, growth model on navy, core message).

**Ticket 4: Sections 07 to 09** (services tabs, differentiation, why us).

**Ticket 5: Sections 10 to 12** (picker, case studies, industries).

**Ticket 6: Sections 13 to 15, footer, WhatsApp button, sticky mobile CTA.**

**Ticket 7: QA pass.** Responsive check at all four widths, contrast check, keyboard walkthrough, both forms submit and show correct messages, tabs and picker work, no black backgrounds anywhere (search the CSS for `#000`, `#0`, `rgb(0`), Lighthouse run, dead CSS removed.

### After every ticket

Give me a **copy-pasteable summary** I can drop straight into my notes, in this format:

```
TICKET N: <name>
What was built:
- ...
What changed (files and notable decisions):
- ...
Open questions / flags:
- ...
```

Keep the summary plain text. Do not use em dashes.

### Review checklist you must run before saying a ticket is done

- [ ] No black or near-black background anywhere in this ticket's scope
- [ ] No item from the banned list in section 5
- [ ] No amber text on a light background
- [ ] Copy unchanged
- [ ] JS hooks and ids intact
- [ ] Looks right at 360px and 1440px

---

## 12. Definition of done

A visitor lands on a bright, calm, editorial page in white, alabaster, navy and amber. It feels premium and confident, clearly the same brand as the dark version, and nothing about it looks like a template. The hero form is above the fold on desktop, every CTA is obvious, both forms work, and the whole thing is fast and accessible.

## Approved brand assets and placement checks (2026-12-22)

Owner approved the overall branding at `7327c53`. The owner approved and froze the refinements at `17a32c4`. In public/assets/brand/ keep logo-dark.png and logo-light.png (2172 x 724) and favicon.png (1254 square) unchanged. Serve transparent PNG copies made with Pillow Lanczos, keeping full artwork and aspect ratios. Use logo-dark-600.png on white in the sticky nav and logo-light-600.png on navy in the footer. Both reserve 600 x 200, link to #top with accessible name "UAE Growth Agency home" and empty image alt to avoid repetition. Header loads eagerly at up to 198 x 66 (previously 180 x 60) in the same 72px bar. At 440px and narrower use an 8px gap and compact CTA padding with unchanged typography and 44px targets. At 383px and below offset the logo by 6px to account for the transparent edge. At widths 390, 360 and 320 the header logo measured 173.8, 160.3 and 120.3px wide respectively. Footer stays lazy at 15rem (240 x 80px, previously 200 x 66.7). Visible logo widths already span about 93% and 91% of the PNGs, so both remain intact. Use favicon-16.png, favicon-32.png and favicon-48.png as sized image/png icons and favicon-180.png for Apple touch. The old public/assets/uga-logo.png is unused. Keep it until removal is approved.

Favicon refinement. The visible mark spans about 837 x 843 of 1254 square pixels at alpha >= 8. Centred Lanczos sampling boxes from original favicon.png are (169,161,1089,1081) for browser PNGs and (119,111,1139,1131) for Apple, excluding only alpha 0 or 1 out of 255. Approximate coverage by height before raster rounding went from 67% to 92% and 83% respectively. Extra Apple margin protects the corners. Four files total 29,218 bytes, previously 21,796. See tests/.out/brand/favicon-comparison.png for native sizes.

Local Chrome with public/ as the static root. Run node tests/tools/brand_test.mjs with the site served. All 18 refinement widths from 320 to 1920 passed, including both sides of the header breakpoints. Verified keyboard focus, home links, sticky positioning, menu open and Escape, image proportions and four decoded PNG responses (HTTP 200). No observed layout shift, broken images or console errors. Previews in tests/.out/brand/. Live Render, browser tab artwork, physical devices and Apple home screen remain unverified.

## Technical hardening from 42c323a

The owner approved the Contact us label and froze the site. These targeted rules supersede older notes on the same subjects. No redesign is authorised. Keep the short-window exceptions, ledger overrun, journey hover shift, end-of-page scroll overlaps and 320px footer wrap.

- H3. The navigation remains a disclosure. Close the menu as focus enters another control outside the menu and toggle. Do not capture Tab or redirect normal forward or reverse navigation. Escape restores toggle focus.
- M5. Each service tab uses its two visible spans in order for aria-labelledby, with whitespace between the spans. Do not repeat its subtitle as a second accessible description.
- M4. The six UAE factor numbers are decorative and redundant. Render data-number through .diff__num::before inside the aria-hidden span. Keep the existing pale colour only for decoration. Each factor must remain understandable through its heading and description alone.
- M7. The owner authorised compact spacing at affected desktop sizes. The added rules beside .services__cta adjust gaps and padding, including capability tags, at 1024-1239px wide for heights 721-847 and 881-960px, with extra compression up to 1099px wide on short windows. Retain intermediate spacing through 1056px high up to 1050px wide. At 1240-1365px wide allow for the transitions at 761-766 and 780-784px high. Preserve the original 1024 x 768 layout and all heights through 720px. Preserve type, icon placement, copy and native scrolling. Measure the collapsed explorer at the section anchor. Expanded capabilities can require scrolling.
**Client contacts, 2026-12-23.** Official address connect@uaegrowthagency.com implemented locally as Email us in the footer. Keep Contact us and the business digits hidden in visible copy. The owner corrected the intended lead recipient to the official footer mailbox and created a Web3Forms form for it. Both forms use WEB3FORMS_ACCESS_KEY. Live receipt is confirmed for an unspecified form. Domain restrictions and spam controls remain open. The owner manually verified the telephone, WhatsApp and Calendly integrations. This confirmation covers only the owner's manual tests. The visual freeze remains in force. The external Portfolio URL replaces the former three case destinations. Domain and share metadata remain open.

**Calendly and footer, 2026-12-23.** Approved in 5c639f4. The footer groups logo, services/location and Get in touch, stacking in that order on mobile before copyright. Email us and Let's talk use matched icons and amber hover/focus. The logo mark is the foreground path from the official calendly.com header, served locally from public/assets/icons/calendly.svg with a CSS mask. Both Let's talk and Book a Free Growth Call open https://calendly.com/connect-uaegrowthagency/30min in a new tab with noopener noreferrer. No widget or form submission. The final form keeps the primary amber submit, then or, the outlined secondary pill with arrow and the existing confidentiality statement. No duration or additional copy. Only the shared navigation retains a telephone link. The public event returned HTTP 200 with Strategy & Consultation Call - Pallav Mehta metadata. Calendly slot availability, completed bookings and notifications were not separately confirmed.

**M8, approved design decision.** Keep WhatsApp fixed and visible across all sections and open navigation. This supersedes historical automatic concealment for Section 08, diagnostic, industries, process and forms. Only the mobile Blueprint bar yields near forms. Separate overlap risk remains as content moves behind the link. Short dropdowns reserve space and overlapping keyboard-focused main controls scroll clear with owner approval. Check touch and virtual keyboards on real devices before release.
- The owner approved naming existing alpha values. Hero overlays use --midnight-24, -52, -60, -64 and -76. Journey art uses --white-90, --white-45 and --amber-55. Suffixes denote opacity percentages. The hero fallback uses --midnight. No new hue or opacity.
- Keep the Portfolio developer marker contained in the menu. See PLACEHOLDERS.md for both outstanding items.
