# Handoff: UAE Growth Agency website

## BL-05-FREEZE | Owner-approved, complete and frozen

All 16 Option A directions, specialist surfaces and 48 defaults are approved. [Consolidation and verification](BLOG_ADMIN_DESIGN_CONSOLIDATION_REPORT.md) covers cross-module review, 918 mapped references and unchanged protected inventories. T01–T20 remain open. Keep R01 and R02 open through BL-08. Five of nine blog milestones are complete. Await separate owner authorisation before BL-06A. No CMS or public integration work has started.

## BL-04-PREVIEW | Integrated Public Blog Preview

The corrected preview is frozen after 11/11 original and 2/2 alignment approvals. The saved final run passed 258/258 including 112/112 alignment checks. Keep [R01 and R02](PLACEHOLDERS.md) open for article implementation and BL-08. The [freeze record](tests/blog-preview/README.md) preserves the eleven checks, fingerprints and prior evidence. The manual Git checkpoint is ready. Production blog and CMS implementation have not started. Deployment remains unauthorised.

### Historical BL-05 exploration sequence

The original planning labels below are retained for continuity. The approved [S01–S16 register](BLOG_ADMIN_DESIGN_SPECIFICATION.md) governs design and specialist scope.

- BL-05-S01 | Admin login, MFA and password recovery.
- BL-05-S02 | Administrative shell, sidebar and navigation.
- BL-05-S03 | Dashboard.
- BL-05-S04 | Blog post management.
- BL-05-S05 | Article editor workspace.
- BL-05-S06 | Rich-text toolbar and advanced content blocks.
- BL-05-S07 | Media library and image configuration.
- BL-05-S08 | TOC, FAQ and sources management.
- BL-05-S09 | CTA templates and related article configuration.
- BL-05-S10 | SEO editor and search preview.
- BL-05-S11 | Social metadata and structured data.
- BL-05-S12 | Publishing, scheduling and validation.
- BL-05-S13 | Revision history and responsive preview.
- BL-05-S14 | Author and category management.
- BL-05-S15 | Redirects and sitemap administration.
- BL-05-S16 | Blog settings, security and account management.

## SEO-02 owner approval and implementation freeze

The owner approved SEO-02 based on the completion report. The implementation is frozen. All previous design freezes, publication restrictions and preview safeguards remain in force. Production canonical activation is pending. Review output retains noindex, nofollow. The full historical browser and Lighthouse regression matrices remain outstanding. Render is temporary review hosting. Hostinger is the intended production environment. Its plan, runtime support, hostname, TLS, redirect behaviour and deployment method remain unconfirmed. Previous hosting or sequencing instructions are historical where they conflict. No production infrastructure changed.

The owner confirmed receipt of the complete client Blog Management System specification. BL-01 is complete and owner-approved. The modular hybrid direction is approved. [BL-02 architecture](BLOG_ARCHITECTURE.md) and [development checklist](DEVELOPMENT_CHECKLIST.md) are planning records. Fastify, Node.js, MariaDB, Tiptap and storage remain provisional pending hosting, dependency and owner approval. BL-02 architecture planning is approved. All seven selections in the [BL-03 public design specification](BLOG_PUBLIC_DESIGN_SPECIFICATION.md) are owner-approved and frozen, including S04 Option B. The owner approved the BL-03 report and consolidated documentation. BL-03-D01 through BL-03-D03 are resolved. The [BL-04 article specification](BLOG_ARTICLE_DESIGN_SPECIFICATION.md) is final. The owner approved the BL-04-FINAL report, consolidated specification, all 9/9 visual directions, all 15/15 editorial defaults and revised hybrid BL04-D09. Documentation finalised and design frozen. Zero editorial approvals outstanding. Public blog and CMS implementation have not started. BL-05 is owner-approved, complete and frozen. BL-06 through BL-09 are pending. Blog frontend and backend implementation have not started. Implementation and deployment remain unauthorised. BL-01 through BL-09 precede SEO-03 through SEO-07. Keep those SEO phases paused until the blog is implemented, verified and approved. WI-03 remains independently paused. See [the roadmap and metadata contract](project_spec.md#seo-02-metadata-and-blog-roadmap).

The current builders use seo.mjs in review mode only. All 26 planned pages remain non-indexable in the complete private preview. Both normal Render output pages and the shared copies in individual previews now use noindex, nofollow too. Do not deploy these review outputs as a public release. No live canonical origin, schema, social image, Google integration, sitemap or crawler file was activated. Keep private Portfolio data isolated and preserve all previous release and permission gates.

Final freeze verification passed. The metadata suite covered 115 generated documents, 17 in-memory static page projections, seven synthetic future records and nine private route denials. The 16-route integration suite passed with 83 assets and 682 links. Two isolated normal builds produced the same 94 files. All 188 PF-07 private output hashes still match. The 18-file local Git checkpoint remains owner-controlled. No production release was authorised. See tests/README.md for reproduction.

## Service pages

### PF-07 Portfolio freeze and local checkpoint

The owner gave final visual approval to PF-06R4 and the complete revised Portfolio. The implementation is frozen locally. Approval covers all 11 design units, the PF-06R2 Hero, PF-06R3 gallery and viewer improvements, PF-06R4 quality curation, the five temporary image holds and the Study 08 panel correction. The private collection shows 20 projects, including all eight detailed studies, across the existing 11 design units. Five archive projects await better authorised source imagery. Their titles are in the ignored holds-r4.md alongside manifest-r4.json. Preserve all 25 private records and prior assets. Restore only after image quality, permission and anonymisation review. WI-03 and publication remain on hold.

PF-06R was declined. PF-06R2 uses full-resolution anonymised Hero imagery and a shorter tall caption fade. PF-06R3 adds separate thumbnails, lossless native-size evidence and 16:10 archive frames. Small and shallow approved crops still need better authorised originals for larger presentation. The approved private review is available at http://localhost:8024/portfolio/. The private Hero uses full-bleed crops with gradient captions and amber selection emphasis. Study 08 now uses its existing limitations text in panel three. Preserve the revised private input pair alongside PF-06. See tests/portfolio-verification.md for recovery and results.

Historical PF-06 freeze following PF-05B owner approval. All 24 preservation and verification gates passed, including 216 private responsive cases, 36 accessibility samples and 52 existing suites. PF-07 supersedes this earlier checkpoint. WI-03 requires separate owner authorisation. Publication remains unauthorised.

PF-05B received final owner visual and editorial approval for the 11 design units, 25 white-label projects, eight studies and anonymised images. PF-06 separates reusable code from ignored private inputs. See the [verification and recovery guide](tests/portfolio-verification.md). PF-05 and earlier entries below are historical. WI-03 remains paused. Production publication is unauthorised.

Use http://localhost:8024/portfolio/ for the revised private rendering. Run `python -B tests/tools/portfolio_review.py build`, then `audit` and `serve` with the same script. Do not run earlier ignored generators or serve a parent folder. Preserve both private input directories independently of Git.

### PF-05 isolated portfolio

Open http://localhost:8017/portfolio/ and study-01/ through study-08/ beneath it. Run `node build-portfolio.mjs --preview-portfolio` then `python -m http.server 8017 --bind 127.0.0.1 --directory tests/.out/portfolio-preview`. Await owner visual and functional review before any next phase.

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

**Frozen units.** All 14 simulations passed local verification and are frozen individually. The final two units retain the Growth Strategy references.

| Unit | Approved scope | Register areas |
|---|---|---:|
| 01 | Enquiry assessment, six Hero paths | 32 |
| 02 | AI vs rules decisions | 36 |
| 03A | Sales operations and clarification | 48 |
| 03B | Bilingual reference checks | 44 |
| 04 | Pilot acceptance | 52 |
| 05 | Architecture, permissions and redaction | 54 |
| 06A | Knowledge search and source conflicts | 48 |
| 06B | Customer service escalation | 50 |
| 07A | Incident containment and restart | 56 |
| 07B | Value assessment | 60 |
| 08A | Ownership and portability | 54 |
| 08B | Invoice recovery and duplicate prevention | 58 |
| 09A | Pilot and rollout scope | 56 |
| 09B | Usage and running costs | 58 |
| 10 | FAQ, approved and frozen | 32 |
| 11 | Consultation, approved and frozen | 40 |

**Local evidence.** See `tests/.out/ai-automation/aa-02/`. All 18 embedded hashes matched. `ledger.json` reconciles 778 grouped areas with methods, results and evidence. These combine source review, grouped controller and browser assertions and rendered comparison. They are not 778 standalone automated tests. AA08B-V11/V12 use the corrected invoices below. AA10-V05 normalises the numbering separator. See `architecture.json` for AA-A1 to AA-A10. All 53 editorial checks passed. Rule, interaction and responsive reports matched AA-01 and AA-01R byte for byte.

All three dedicated and 32 previous suites passed on the first run. The Hero and page checks, interaction matrices, resets, negative paths, RTL, touch, keyboard focus, status regions, reduced motion and static editorial fallback passed locally. Browser teardown logged already-exited processes. No browser console errors were found. All 14 widths passed geometry, hit and clipping checks. Axe retained the shared WhatsApp and mobile sticky region findings. The CRO line 317 colour mismatch did not recur. Its cause and other historical intermittencies remain open.

All 60 comparable page and workspace captures and 24 target views matched AA-01R exactly. See `{width}.png`, `{width}-{unit}.png` and `after/` at 1440, 768, 390 and 320. The four complete layouts were visually reviewed. The normal build in an isolated copy reproduced only the existing homepage and Growth Strategy output. No routes changed. HTTP 200 was confirmed locally. Of 247 fresh fingerprints, 243 matched after documentation, including all implementation files, the original register, client references and editor settings. Only the four project records changed during AA-02.

**Sequential Lighthouse runs.** Compare with the AA-01R medians below. SEO reflects intentional noindex. Retain mobile LCP and desktop layout shift for hardening.

| Profile | Performance | Accessibility | Best practices | SEO | Agentic browsing | LCP ms | CLS | FCP ms | Speed index ms | TBT ms | Bytes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| desktop 1 | 100 | 100 | 100 | 63 | 100 | 602 | 0.0191 | 602 | 602 | 0 | 436840 |
| desktop 2 | 100 | 100 | 100 | 63 | 100 | 556 | 0 | 556 | 556 | 0 | 436840 |
| desktop 3 | 100 | 100 | 100 | 63 | 100 | 560 | 0 | 560 | 560 | 0 | 436840 |
| desktop median | 100 | 100 | 100 | 63 | 100 | 560 | 0 | 560 | 560 | 0 | 436840 |
| mobile 1 | 89 | 100 | 100 | 63 | 100 | 2447 | 0 | 2447 | 2447 | 278 | 436840 |
| mobile 2 | 94 | 100 | 100 | 63 | 100 | 2444 | 0.0061 | 2444 | 2444 | 78 | 436840 |
| mobile 3 | 97 | 100 | 100 | 63 | 100 | 1972 | 0.0061 | 1972 | 1972 | 98 | 436840 |
| mobile median | 94 | 100 | 100 | 63 | 100 | 2444 | 0.0061 | 2444 | 2444 | 98 | 436840 |

#### Earlier AA-01 and AA-01R evidence (superseded status)

**AA-01R | Presentation refinements for second owner review.** The second owner browser review is pending at http://localhost:8014/services/ai-automation/ after rebuilding with `node build-pages.mjs --preview-ai-automation`. Keep all 16 units and 14 independent simulations isolated. No freeze or route activation.

The inherited heading width cap and inline metadata left headings cramped. Full-width workspace headings now have a 14px metadata gap. Compact Hero controls and status groups reduced the 1440px workspace from 1,141 to 727px and the space below the CTA from 541 to 128px. Separate description and status elements prevent concatenation. WhatsApp previously emitted message text alongside inline controls. All three selections now render below the selector. Paired introductions and naturally sized panels reduce unused space. The FAQ and consultation suite retain their original markup.

See `tests/.out/ai-automation/aa-01r/comparisons.html` and the four full captures at 1440, 768, 390 and 320px. All three dedicated suites passed. Rule and interaction outputs match AA-01. Retain its 778-area register. Of 32 existing suites, 31 passed initially. CRO line 317 again showed amber instead of grey and passed unchanged on rerun. Cause unknown. Keep earlier intermittent findings for hardening.

AA-01R verification covered 14 widths without overflow or clipped controls. All 240 protected fingerprints matched. Axe retained only shared region findings. Three Lighthouse runs per profile gave desktop/mobile median performance 100/93, LCP 675/2631 ms and CLS 0.019/0. Accessibility and best practices scored 100, SEO 63 with intentional noindex. Console checks passed. Monitor mobile LCP and the small desktop shift during hardening.

**AA-01 | Isolated implementation for owner browser review.** The owner-approved design record is `client-content/service-pages-revised/UGA-15-Master-Approved-Specifications.md`. Its embedded client brief governs the wording. Eleven editorial sections contain 16 design units, including 14 independent local simulations and the reference FAQ and consultation suite. The original collection has 15 implementations and 14 frozen pages through the owner's Mobile App Development checkpoint `f8a31bb`. Service 15 needs owner visual and functional review before separate AA-02 verification and freeze. No production activation or deployment is authorised.

Build with `node build-pages.mjs --preview-ai-automation`. Serve with `python -m http.server 8014 --bind 127.0.0.1 --directory tests/.out/ai-automation-preview`. Open <http://localhost:8014/services/ai-automation/>. Keep noindex, nofollow, empty preview form configuration and deferred CRM, custom software and lead generation references.

AA-R01 keeps QT-2048 for follow-up and dispatch distinct from QTE-2048 for pricing. AA-R02 preserves the 06B dispute INV-2048 (AED 1,250). In 08B use INV-2049 for the layout change (AED 2,520), INV-2051 for the missing total (AED 1,800 plus AED 90 VAT cannot establish a payable amount) and INV-2050 linked to FIN-2050 (AED 840). Preserve the recovery IDs. These are fictional exercises.

Evidence lives in `tests/.out/ai-automation/aa-01/`. See `ledger.json` for the 778 grouped acceptance areas and `architecture.json` for AA-A1 through AA-A10. The baseline covers 239 existing files. Excluding this task's builder and four documentation files, 234 SHA-256 fingerprints matched. See the handoff for test scope and PLACEHOLDERS.md for publication dependencies.

**Validation on 29 December 2026.** The 18 embedded source hashes matched. The ten architecture principles were reviewed across the 16 units. All 53 client blocks were checked in order with card and contact markup accounted for. The local register maps 778 requirements to grouped source inspection, rendered review and test results. The grouped record reports 778 covered, zero failed or blocked. It does not establish 778 independent executable test results. See `group-verdicts.json`, `review-notes.json`, `rules.json`, `interactions.json`, `inspections.json`, `responsive.json`, `reference.json`, `faq-widths.json`, `protected.json` and the three `*-release.log` files. Keep the register with its matching implementation and logs. Reassess verdicts after changes.

Run `node tests/tools/ai_automation_hero_test.mjs`, `node tests/tools/ai_automation_interactions_test.mjs` and `node tests/tools/ai_automation_page_test.mjs` against the served preview. They passed along with the local supplemental inspection. Rule checks include 81 pilot aggregates, 144 permission cases, 15 warranty boundaries, 72 restart and 72 economic combinations, 13,122 handover combinations, 48 resumption predicates, 270 scope configurations and 12 cost fixtures. Default costs were AED 1,175 monthly and AED 14,100 annualised. The balanced extraction and drafting examples returned AED 2,500 and AED 4,100 monthly net time value respectively. All scenarios are local and fictional.

All fourteen widths from 320 to 1920 passed geometry and control checks. Axe at 1440, 768, 390 and 320 reported only the shared WhatsApp region and mobile sticky region. Keep these open. Sixty PNGs cover the page and studios at these four widths. Three Lighthouse runs per profile yielded median desktop/mobile performance 100/91, accessibility 100/100, best practices 100/100 and SEO 63/63 due to preview noindex. Median LCP was 586/2425 ms, CLS zero, transfer 430,696 bytes. See desktop1–3.json and mobile1–3.json.

**Retain for website-wide hardening.** The 32 existing suites passed 29 initially and 32 after unchanged reruns. CRO at line 317 observed an amber versus grey reference control. Brand at line 79 returned ok false at 1920 with zero shift. Both resemble historical findings. Mobile App Development Hero at line 133 reported a refused resource connection. The Mobile App Development suites used copies redirecting evidence only. See regression/ and rerun/. Causes remain unconfirmed. During AA-01, a zero-animation assertion failed immediately after keyboard use. A separate probe found no active animation. The same assertion passed after scoped reduced-motion CSS. Retain that observation without assuming a cause. Earlier scoped heading order and contrast findings were corrected and retested. Preserve all historical findings.

### Service 14, Mobile App Development (Build)

**MA-02 | Owner-approved, frozen and committed at `f8a31bb`.** MA-01 is complete. The owner confirmed visual and functional browser approval of all 14 units across 11 sections. Preserve the approved implementation on `service-pages-foundation`. Service 14 remains preview-only. Frozen progress is 14/15 (Grow 6, Design 4, Build 4). No production integration or publication approval.

The editorial source is `client-content/service-pages-revised/UGA-14-Mobile-App-Development-Final.md`. The owner authorised the replacement contracts MA-R1 through MA-R5 in `client-content/service-pages-revised/UGA-14-Reconstructed-Interaction-Specifications.md`. The consolidation audit archives the earlier design source. Keep the private references outside production. The continuation sets 05 to white, 06 to grey and the reservation to Saturday 23 January 2027, 15:00 UAE. The notification scenario updates arrival to 16:30. All examples are fictional.

Run locally from the repository root.

```powershell
node build-pages.mjs --preview-mobile-app-development
python -m http.server 8013 --bind 127.0.0.1 --directory tests/.out/mobile-app-development-preview
```

Open http://localhost:8013/services/mobile-app-development/ with noindex, nofollow and empty form configuration. Run `node tests/tools/mobile_app_development_hero_test.mjs` and `node tests/tools/mobile_app_development_page_test.mjs` from another terminal. Evidence lives in `tests/.out/mobile-app-development/` including responsive.json and full and section screenshots at 1440, 768 and 390.

The owner corrected the iPhone concierge preset from ISOK to ISEK (iOS, platform-sensitive, equivalent journeys, named team). MA05-V14 passed with Native iOS under rule 2. ISOK remains invalid and the controller rejection test passed.

| Units | MA-02 coverage |
|---|---|
| 01 recurring tasks | Eight states at each width, authoritative and cached outcomes, invalidation and Reset |
| 02 interrupted payment | Three provider outcomes, expiry, fresh availability, blocked and prepared retries, one booking and no repeat charges |
| 03 product decision | 72 combinations, three presets and four recommendations |
| 04 field capture | FT01–06, capture-bound evidence, real job transitions, five separate mismatch injections, restart, failed save, lost reply, same-operation recovery and run history |
| 05 platform selection | 54 tuples, six rules, five outcomes. BOEK Flutter, ISEK Native iOS, AODK Native Android, BODK separate native, AXEK and BSMU investigation. MA05-V14 and independent ISOK rejection passed |
| 06 scope | 15 baseline and 18 optional items, 16 configurations, 64 directed transitions, 12 standard and fault checks, review retention, independent prototype and integration lanes |
| 07A architecture | Six nodes, five connections, four ordered journeys with failure paths, two stock outcomes and repeat allocation protection |
| 07B amendment | Three profiles, 24 environments, 48 permissions across four roles, 14 states and AC01–06. Checked denial, stale approval, atomic failure, single commit, receipt fields and explicit acceptance |
| 08A bilingual | Four device/language pairs, Arabic direction, isolated reference, read-back combinations, mocked clipboard and manual fallback |
| 08B lifecycle | Eight configurations, 16 acceptance cases, immutable notification, latest version, offline recovery and duplicate-charge block |
| 09A store | Two records, 128 gate states, eight submission permissions, twelve scope cases, six external outcomes, repeated revisions and separate publication |
| 09B health | Four source rows, six filters, aggregate rates, zero and invalid inputs, three independent tickets and 72 combinations through closure and reopening |
| 10 FAQ | Growth Strategy style comparison in equivalent states, first open, single open, collapse, keyboard and native fallback |
| 11 consultation | Exact Calendly campaign, WhatsApp prefill and manual /#final-form handoff, Mobile apps option and static preparation. No live contact |

MA-A1 through MA-A9 passed the local checks. Recurring booking and field data, mobile tasks, payment identity, durable simulated saves, feasibility evidence, backend authority, bilingual release review, store ownership and independent local interactions are preserved. Marina Residence DXB-2048 remains Saturday 23 January 2027, 15:00 UAE, with the newer notification scenario record at 16:30. No external operational activity.

Count 14 independently exercised simulation areas. The twelve main controllers cover 01–09 including both halves of 07, 08 and 09. The additional comparison in 06 and stock example in 07A have their own resets. The two comparison lanes share one reset. Analytics and ticket controls share the dashboard reset. FAQ and native contact links are separate. The supplementary run checked each area's visible state change, neighbouring outputs, reset and unchanged destinations. New runs retained earlier evidence or archived records where specified. Clipboard responses were mocked. No physical device or fluent-language verification is implied.

#### MA-02 final verification

Evidence root `tests/.out/mobile-app-development/ma-02/`. Hero, full-page, independent controller and production-isolation checks passed. The MA-02 runner copies change only relative imports and evidence paths to preserve MA-01. Initial Hero CLS 0. The normal build was intercepted, emitting only Growth Strategy. The mobile route, service link and sitemap entry remain inactive. The preview uses noindex, nofollow, empty form configuration and four deferred references. No build or deployment to production.

All 30 existing suites passed on their first MA-02 runs. No unchanged reruns were needed for those suites. See results.txt and the individual logs. Retain historical Brand Strategy connection refusals, CRO colour checks, shared brand width, navigation geometry, SEO, Blueprint, Arabic release assertion and Custom Software Development layout shifts for hardening. Their underlying causes remain unconfirmed.

The supplementary FAQ comparison initially looked for an already expanded Growth Strategy row. Opening the reference row before comparing equivalent states fixed the harness. Some browser shutdown logs reported already exited Windows processes. The corrected supplement passed again with a clean exit (supplement-rerun.log). The dedicated suites exited successfully. No implementation changes.

The page register in phase2/register.json covers 20 + 30 + 40 + 16 + 24 reconstructed areas with zero outstanding failures. coverage.md maps them and the 60 Section 08, 68 Section 09, 14 FAQ and 26 closing areas to grouped evidence and source review. These are coverage areas, not counts of separately executed tests. See matrices.json, controllers.log, page.log, hero.log, workspaces.json, editorial.json, faq-contact.json and isolation.json.

All 14 widths (1920, 1440, 1280, 1024, 961, 960, 959, 768, 767, 441, 440, 390, 375, 320) passed responsive geometry, proportions, stacking, expanded states, RTL, sticky clearance and automated accessibility checks against the existing baseline. Keyboard, touch emulation, status regions, reduced motion, no-script and console checks passed. Shared .wa__text and mobile .sticky region findings remain open. See responsive.json and phase2/{1440,768,390,320}-full.png. Used software rendering because earlier GPU captures repeated tall content. Reviewed through the footer without that artefact. Complete physical-device, Safari, Firefox, manual screen-reader and fluent Arabic review separately.

MA-02 compared 1,181/1,181 unchanged files with zero unexpected changes. This includes previous MA evidence, client documents, editor settings, all current service sources and tests, the builder, shared files and prior previews. Aggregate SHA-256 `2575f9102180525f06005fe194d16c840bd67505dd4f8422110d83af10d4ad47`. See protected-before.json and comparison.json. The MA-01 correction had its own 1,027/1,027 comparison.

Only the four project documents changed for MA-02 outside ignored evidence. The manual checkpoint also includes the existing builder, service HTML, CSS, JS and both service test files. Exclude .vscode, private sources, generated previews, evidence and credentials. Keep the publication dependencies in PLACEHOLDERS.md open.

#### MA-02 Lighthouse

Six sequential local measurements after the regression browsers exited. The reports desktop1.json through mobile3.json are in the MA-02 evidence root. LCP is rounded to milliseconds.

| Run | Performance | Accessibility | Best practices | SEO | LCP ms | CLS | Bytes |
|---|---:|---:|---:|---:|---:|---:|---:|
| Desktop 1 | 100 | 100 | 100 | 63 | 537 | 0 | 424294 |
| Desktop 2 | 100 | 100 | 100 | 63 | 542 | 0 | 424294 |
| Desktop 3 | 100 | 100 | 100 | 63 | 531 | 0 | 424294 |
| Desktop median | 100 | 100 | 100 | 63 | 537 | 0 | 424294 |
| Mobile 1 | 94 | 100 | 100 | 63 | 2414 | 0 | 424294 |
| Mobile 2 | 95 | 100 | 100 | 63 | 2411 | 0 | 424294 |
| Mobile 3 | 94 | 100 | 100 | 63 | 2411 | 0 | 424294 |
| Mobile median | 94 | 100 | 100 | 63 | 2411 | 0 | 424294 |

Compared with MA-01 Phase Two, median scores, CLS and bytes were unchanged. Rounded median LCP went from 557 to 537 ms desktop and 2430 to 2411 ms mobile. No material regression. Intentional preview noindex fails the crawlability audit. These local scores do not establish production performance.

#### Historical MA-01 preset correction

The correction rerun passed all six presets, 54 combinations, six rules and five architecture outcomes. The independent controller, Hero, production-isolation and full-page checks passed, including all 14 responsive widths and the other workspaces. No remaining failures in the 130-area grouped register. Shared landmark findings remain open. The correction baseline matched 1,027 protected files after excluding the authorised specification edit. That edit alone differed among the earlier 942 baseline files. See `tests/.out/mobile-app-development/ma05-v14/phase2/` for register.json and 05-2.png. The historical shared regression and Lighthouse results below were not rerun for this correction.

#### Historical Phase Two evidence before MA05-V14 correction, 29 December 2026

Preserved 01–03, 08A/B, 09A/B, 10 and 11. Section 04 now binds FT01 to one capture, distinguishes real job transitions and tests separate receipt field substitutions. Section 05 evaluated 54 configurations and five recommendation types, with five valid presets. Section 06 exercised 16 configurations, all 64 directed switch changes, 33 item mappings, 12 standard and fault probes, review retention and separate comparison lanes. Section 07A covered four journeys with success and failure and both stock outcomes. Section 07B exercised 24 environments, 48 permission cells, 14 states, invalidation, single commits, receipt recovery, AC01–06 and acceptance. MA-A1–A4 and A6–A9 exercised, MA-A5 was pending the preset correction.

The Hero suite passed including intercepted normal build isolation, all 14 widths and initial CLS 0. At this earlier checkpoint the page and --controllers-only tests failed the preset assertion. The 130 verification areas use grouped checks. All 14 widths passed geometry, RTL, sticky clearance and scoped accessibility checks. Supplemental browser checks passed expanded-state proportions and overflow. Retain the shared landmark findings and the earlier intermittent issues below. Existing suites passed 27/30 initially and 30/30 after unchanged reruns. Brand Strategy had connection refusals, CRO observed a button colour difference and shared brand reported ok false at 1920 with zero shift. Causes remain unconfirmed.

Evidence under `tests/.out/mobile-app-development/phase2/` includes before and software-rendered full captures at 1440, 768, 390 and 320, stage screenshots, logs and six Lighthouse reports. Prefer *-software.png over the initial GPU captures that repeated tall content. The iOS example is manually selected. Desktop performance 100/100/100 with LCP 543/557/585 ms. Mobile 97/94/94 with LCP 2117/2430/2438 ms. Every run measured zero CLS, accessibility and best practices 100, SEO 63 with noindex and 424,294 transferred bytes. Fresh phase2-baseline.json matched all 942 protected files including the builder and client sources. No live integration checks.

#### Historical partial preview results before Phase Two

Both dedicated Chrome suites passed after scoped contrast and native control corrections. The Hero passed eight input combinations at each of fourteen widths and recorded initial CLS 0. The page suite exercised payment success, decline, expired holds and unresolved lookup, 72 product combinations, FT01–06, four device/language pairs, mock clipboard success and failure, eight lifecycle configurations and sixteen acceptance decisions. Store coverage included 128 gate states, eight authority cases, twelve scope cases and six review outcomes. Dashboard coverage included six filters and 72 ticket combinations, rejection, reopening and reset. Counts overlap.

Widths 1920, 1440, 1280, 1024, 961, 960, 959, 768, 767, 441, 440, 390, 375 and 320 passed geometry, RTL and sticky clearance checks. Keyboard, touch emulation, reduced motion, native FAQ and no-script editorial/contact checks passed. Axe retained shared region findings for .wa__text and mobile .sticky. No new violations or console errors observed. Screen reader speech remains unverified. Production builder writes were intercepted. Only Growth Strategy was emitted in normal mode. Preview-only guard tests passed. The 939 protected files matched the fresh pre-edit SHA-256 inventory in extended-before.json. The older interrupted before.json was unusable.

All 30 existing suites passed after reruns. On first pass, 27 passed. CRO page observed an amber versus grey button difference. Website Development and Conversion Design (landing_page_design) Hero tests detected changing directory fingerprints during concurrent MA edits. All three passed unchanged on rerun. The protected inventory matched independently. Keep historical intermittent findings open. An additional Arabic release display/acceptance assertion failed once, then passed with diagnostic output enabled and on an unchanged rerun. Exact cause unconfirmed. Retest during recovery and sitewide hardening. Supplementary checks also exercised Escape in the shared directory, three consecutive metadata revisions and simulated publication of S4.

Lighthouse ran sequentially after regression browsers closed. Desktop performance 100/100/100 with LCP 512/518/514 ms. Mobile 97/96/95 with LCP 2154/2277/2270 ms. All six reports (desktop1–3.json and mobile1–3.json) measured zero CLS, 380,600 transferred bytes, accessibility 100, best practices 100 and SEO 63 with intentional noindex. These are local measurements of the partial page.

The partial preview was not frozen. The MA-02 decision above supersedes that earlier status.

### Service 13, Custom Software Development (Build)

**CS-02 · 29 December 2026.** **Frozen — owner approved, final verification complete, awaiting manual Git checkpoint.** The owner completed all 25 visual and functional browser review items and explicitly approved all 15 design units across 11 editorial sections, 16 independent simulations and CS-A1 through CS-A8. Specification recovery is closed. The checkpoint brings the committed frozen-service count to 13/15. No publication, deployment or production route activation is authorised.

Branch `service-pages-foundation` at `dec4bdd24d2c4d91826dd0b9f52a60b8f30e2985` (Ecommerce Development). Preserve CS-R01 compact numbered cards (previously CS-01R) and CS-R02 Reset spacing, confirmed in place. Use `client-content/service-pages-revised/UGA-13-Approved-Interaction-Specifications.md` with `client-content/service-pages-revised/UGA-13-Custom-Software-Development-Final.md`. Preserve the typographic punctuation of the editorial source.

15 design units in 11 editorial sections. 16 independently resettable simulations. The original seven are 01, 03, 04A–D and 05. The nine additional controllers are 06A operations, 06B versions, 07 prototype and candidate verification, 08 reconciliation, roles and handover, 09 scope and changes. The earlier denominator of twelve counted grouped units. Scenario selectors, evidence inspectors, registers and histories are subcomponents. Section 02 and the diagrams are static. The native FAQ and consultation links are separate from simulations.

Run `node build-pages.mjs --preview-custom-software-development` then `python -m http.server 8012 --bind 127.0.0.1 --directory tests/.out/custom-software-development-preview`. Open http://localhost:8012/services/custom-software-development/. The preview has noindex, nofollow, empty form configuration and disabled production navigation. Normal generation still writes only Growth Strategy.

#### CS-02 final evidence

Final CS-02 evidence is in `tests/.out/custom-software-development/cs-02/`. The retained CS-01 images, logs, reports and manifests remain in the parent directory. The evidence-only capture helper redirects PNG and responsive JSON writes for both Service 13 suites. Neither suite nor the implementation was edited during CS-02.

- All 25 owner checks are complete. The frozen scope retains continuous Sections 04 and 06, exact authoritative wording, all 15 units, CS-A1–A8, CS-R01 compact cards, CS-R02 Reset spacing of 16px above and 24px below, AT-01.4 contract limit and AT-01.6 expired deputy.
- Both dedicated suites passed on first execution. Checked historical and current versions, applicable authority, expiry and incorrect scope, immutable decisions, candidate evidence and rerun invalidation, four reconciliation scenarios plus an older revision, 20 role-operation pairs, six handover assets, all 81 profiles and four independent change histories. `independence.json` records each Reset returning its indicator to the initial value with 15 other active indicators unchanged. Build 0.9.1 passed five and failed AT-01.2 as intended. Build 0.9.2 passed all six. No real transactions or submissions.
- `responsive.json` and the fresh screenshots cover 1920, 1440, 1280, 1024, 961, 960, 959, 768, 767, 441, 440, 390, 375 and 320px in Chrome. All fourteen passed geometry and RTL checks. Keyboard and visible focus, touch emulation, reduced motion, mobile evidence placement, no-script content and native FAQ, exact contact destinations and simulation isolation passed. Axe flagged only the existing shared region findings for .wa__text and below 768px .sticky. See 1440-full.png and 390-full.png for the complete page.
- Matched all 850 original files and all 853 extended files against retained manifests. Extended SHA-256 `d921166a7786f3f41c1a19716da471f7c86a05c7a847f3a4833f4405162dc2d3`. Production generation with writes intercepted produced only Growth Strategy. Navigation remains disabled, four contextual links deferred, noindex/nofollow and empty form config preserved. Served HTML, CSS, JS and config matched the preview. Whitespace and credential-pattern checks passed. Git still warns of future LF to CRLF conversion in build-pages.mjs.
- The established 30-suite inventory comprised twelve service Hero/page pairs plus Growth Strategy, navigation, Blueprint forms, hardening, brand and contact. Initial 28/30. Navigation line 35 saw menu visibility false with zero overflow. CRO page line 317 saw amber instead of light grey in a reference-style comparison. Both passed unchanged on rerun, bringing the final result to 30/30. Causes remain unconfirmed. SEO passed first time. Local browser teardown sometimes reported already-exited processes and the local regression server logged aborted connections. Do not infer a cause for the assertions from these messages. See results.txt, rerun-results.txt and individual logs.

#### CS-02 performance and open findings

Three sequential runs per device after regression browsers finished. See `cs02-desktop1.json` through `cs02-desktop3.json`, matching mobile reports, `performance-diagnostics.json` and `hero-observations.json`. Every run scored 100 accessibility, 100 best practices and 63 SEO with intentional noindex.

| Device and run | Performance | FCP and LCP (ms each) | TBT (ms) | CLS |
|---|---:|---:|---:|---:|
| Desktop 1 | 100 | 550.3 | 0 | 0 |
| Desktop 2 | 100 | 510.7 | 0 | 0 |
| Desktop 3 | 100 | 547.7 | 0 | 0.0444 |
| Desktop median | 100 | 547.7 | 0 | 0 |
| Mobile 1 | 97 | 2127.6 | 68 | 0 |
| Mobile 2 | 97 | 2121.4 | 6 | 0 |
| Mobile 3 | 97 | 2120.8 | 32.5 | 0 |
| Mobile median | 97 | 2121.4 | 32.5 | 0 |

Mobile cleared the 90 target. Partial, continuation and CS-02 performance medians were 97, 92 and 97. Partial to complete transferred bytes increased from 369,223 to 428,894 across 14 requests. The completed page had the same payload in both rounds. Mobile main-thread medians were 1211, 1605 and 1463ms respectively. The Hero paragraph was the mobile LCP element. Continuation render delays ranged from 239 to 612ms versus 199 to 231ms here. The higher CS-02 median TBT versus 8.5ms in the continuation did not coincide with worse performance. Timing and loading variation warrant monitoring. No isolated cause established for the earlier five-point decline.

Desktop run 3 attributed CLS to the Hero business rules card, matching the earlier 0.0444 observation. One of four additional cache-disabled Chrome loads recorded a 0.0439 shift. As the interactive state appeared, the rules card grew from 119 to 274px and its top moved from 370 to 397px. These measurements suggest initialization timing contributes. They do not isolate every cause. Keep this open for sitewide hardening. No material freeze blocker identified. No performance changes made.

#### Manual checkpoint inventory

The owner completed the following ten-file checkpoint at e386827. CS-02 changed the four documentation files only. Keep .vscode/settings.json, client-content, credentials and tests/.out excluded.

1. `HANDOFF.md`
2. `PLACEHOLDERS.md`
3. `PROJECT_CONTEXT.md`
4. `project_spec.md`
5. `build-pages.mjs`
6. `pages/custom-software-development.html`
7. `public/css/custom-software-development.css`
8. `public/js/custom-software-development.js`
9. `tests/tools/custom_software_development_hero_test.mjs`
10. `tests/tools/custom_software_development_page_test.mjs`

#### Retained CS-01 continuation record

The continuation extends pages/custom-software-development.html, public/css/custom-software-development.css, public/js/custom-software-development.js and tests/tools/custom_software_development_page_test.mjs. Existing builder and Hero tests remain unchanged. PROJECT_CONTEXT.md records status, project_spec.md records interaction coverage and PLACEHOLDERS.md retains release dependencies.

The accepted scope includes wrong-site rejection, retry, revision, delegation, immutable history and M1 evidence invalidation after rerunning AT-01.2. AT-01.4 remains contract limit and AT-01.6 covers expired delegation. Preserve reconciliation, permission replacement, handover reversal and the scope coverage correction. The narrower hypothetical R1 in Change Impact Studio is fixed. No work is authorised.

Historical CS-01 evidence under `tests/.out/custom-software-development/`

- 30 distinct suites passed after reruns. Both Service 13 suites passed on the completed preview. Eleven earlier service Hero/page pairs and six shared suites (service, navigation, blueprint_forms, hardening, brand, contact) passed. First SEO page run reported three console errors at line 296. Unchanged retry passed, cause unknown. See current-results.txt and retry-results.txt. Local server also logged aborted browser connections. No attribution to SEO established.
- Validated four identities for both decisions, expiry boundary and wrong delegation scope, current amount and version, 5/6 vs 6/6 actual candidate runs, historical record comparison, candidate-specific rerun invalidation, four updates plus stale revision, 4 × 5 permissions, six assets, all 81 scope configurations and four change histories. No persistent storage or simulation traffic. Fixed duplicate evidence ID and no-script reset visibility. Browser tests resolve lazy logos before measuring interaction requests. Existing normal builder executed with writes intercepted, emitting only Growth Strategy. Preview remains noindex/nofollow with empty form configuration.
- Chrome checks passed at 1920, 1440, 1280, 1024, 961, 960, 959, 768, 767, 441, 440, 390, 375 and 320px. Includes RTL geometry, touch emulation, reduced motion, keyboard and focus, static copy, deferred links, FAQ and consultation. See responsive.json, 1440-full.png, 390-full.png and `<width>-<unit>.png` for 06A, 06B, 07, 08 and 09 at 1440, 1024, 768, 390 and 320. Interaction images include approval-success, revision-blocked, expired-rejected, defect, accepted, reconciled, change-deferred and reset.
- The 850 original protected files still match. Continuation baseline adds the recovered source, unchanged builder and unchanged Hero suite. All 853 hashes matched, aggregate SHA-256 `d921166a7786f3f41c1a19716da471f7c86a05c7a847f3a4833f4405162dc2d3`. See continuation-before.json and continuation-after.json.
- Earlier partial results were 10/15 units and seven simulations with a 30-suite pass after resumption. CS-R01 reduced Section 02 height from 1268 to 1077px at 1440 and 1365 to 1160px at 1024. CS-R02 remains 16px above and 24px below Reset. Both reconfirmed for layout in the completed suite.
- Lighthouse final-desktop*.json and final-mobile*.json. Performance 100/100/100 desktop and 97/92/92 mobile. Mobile median declined from the partial 97 to 92. Median FCP and LCP 525ms desktop and 2602ms mobile. TBT medians 0ms and 8.5ms. Desktop CLS 0.0444 in the first run (Hero area), then 0 twice. Mobile CLS 0 throughout. Cause of variability unconfirmed. All runs accessibility 100, best practices 100 and SEO 63 with intentional noindex. Recheck stability on target devices.

Keep the shared .wa__text and mobile .sticky landmark findings and historical homepage T10 overflow, SEO form clearance and console errors, navigation geometry, Blueprint context interruption, CRO 960px reduced motion and button-colour findings open for sitewide hardening. No live submissions. Also retain the aborted local connections and Service 13 performance variability for the sitewide audit.

### Service 12, Ecommerce Development (Build)

**Owner-approved and frozen — EC-02**. The owner reviewed the complete Commerce Operations Studio in the isolated browser preview and accepted all twelve units across ten main editorial sections, all seven architecture decisions, the responsive compositions, background transitions, rendered spacing refinements and illustrative operating assumptions. No further design round is required. Keep the implementation protected. Production publication remains unauthorised.

**Progress** 12 of 15 services frozen (80%). Grow 6/6, Design 4/4, Build 2/5. Custom Software Development, Mobile App Development and AI and Automation remain. This measures implementation approval only.

Run `node build-pages.mjs --preview-ecommerce-development` then `python -m http.server 8011 --bind 127.0.0.1 --directory tests/.out/ecommerce-development-preview`. Open http://localhost:8011/services/ecommerce-development/. Keep the existing Website Development preview separate.

Owner-approved architecture decisions EC-A1 through EC-A7

1. EC-A1 uses two direct Calendly links, the exact WhatsApp prompt and homepage Blueprint. No local form, real purchases, integrations or analytics.
2. EC-A2 keeps manual Ecommerce selection on the frozen homepage. Defer automatic selection, service guidance and origin attribution.
3. EC-A3 preserves ten sections, twelve units and both nested H3 subsections.
4. EC-A4 uses port 8011, an allowlisted build, noindex/nofollow and an empty provider script. Production activation and stale output are guarded.
5. EC-A5 keeps five references inactive. Fictional stock flow needs no historical fragment.
6. EC-A6 uses scoped CSS, inline SVG and independent local vanilla JS demonstrations with explicit actions, deterministic reset and one-time motion.
7. EC-A7 retains the foundation branch and eleven frozen pages. Ten files comprise the Ecommerce HTML, CSS, JS, hero and page tests, builder and four project documents. Exclude editor settings, credentials, client files and generated evidence from any later checkpoint.

All twelve units below are owner-approved and frozen under EC-02. Units 01 through 08 comprise ten independent simulations, including nested H3 units 02B and 04B.

- 01 Commerce Operations Engine contrasts cached display with a fresh stock decision.
- 02A Shared Inventory Control Centre separates physical units, reservations and sales.
- 02B Order Lifecycle Command Centre follows six paths with staff, customer and inspection decisions.
- 03 Commerce Platform Comparison Studio traces nine proposed checks across platforms and difficult orders.
- 04A UAE Shopping Experience Lab preserves variants and delivery choices in English and Arabic.
- 04B Payment & Fulfilment Command Centre separates payment, delivery, money collection and settlement.
- 05 Checkout Reliability Lab handles duplicate taps, delayed confirmations, declines and line refunds.
- 06 Commerce Migration Workbench keeps the export separate from later events and requires reconciliation.
- 07 Merchant Operations Workspace uses five illustrative staff roles and four handover exercises.
- 08 Commerce Intelligence Dashboard compares order IDs, eligible cohorts and an independent contribution model.
- 09 Original Premium Accordion Panel retains the original Growth Strategy FAQ architecture, five native single-open disclosures and six answer paragraphs.
- 10 Premium Ecommerce Consultation Suite retains consultation-first routing, optional static preparation and the static order diagram.

EC-02 final verification

Both unchanged Ecommerce suites passed again. See `tests/.out/ecommerce-development/ec02-hero.log` and `ec02-page.log`. All fourteen widths passed. Individual browser actions changed only their intended simulation and the Arabic storefront mirrored its columns. The editorial inventory, metadata, conversion destinations, disabled references and isolated preview were rechecked. No implementation changes, staging or commit were part of EC-02.

The six-file SHA-256 was `704dd1d592697ed2b552107798c44ab15be81f9228a7bf987212b6c6033a1c8c` before and after verification. Hash the five Ecommerce implementation and test files plus build-pages.mjs using the sorted path, NUL and raw digest method below. Both original EC-01 manifests and the private source matched the current tree. The 26 other suite results and Lighthouse measurements below are retained EC-01 evidence.

EC-01 implementation evidence

All 26 existing suites and both dedicated suites passed. The first browser probe found mismatched table IDs and preparation label contrast. Both were corrected. The new page suite first checked the prepaid refund decision at event five. The corrected test verifies captured payment on return at five and the separate fee and refund review at six. The next run exposed negative zero on a zero-cost deduction. Currency formatting now shows zero. Both suites passed again after compacting tablet storefront and operational layouts.

All 14 widths passed with English and RTL states, active exceptions and no page overflow. Keyboard, touch, script-free content, reduced motion, console and builder checks passed. Axe reported the inherited .wa__text landmark issue and .sticky below 768px. No new page findings. Screenshots and logs are indexed in `tests/.out/ecommerce-development/evidence.json`. See responsive.json, ec-hero.log, ec-page.log and results.txt in the same directory. Local Lighthouse performance, accessibility, best practices and SEO were 100/100/100/63 on desktop and 96/100/100/63 mobile median. Mobile performance was 95, 96 and 96. Reports are lh-desktop.json and lh-m1.json through lh-m3.json. The crawlability deduction is intentional. Field performance remains unverified.

Protected manifests in `tests/.out/ecommerce-development/before.json` and `after.json` match across 785 files. SHA-256 of sorted UTF-8 relative paths with forward slashes, NUL and binary SHA-256 raw file digests is `c57f70348e2180b820f0d7055816042f3ac8efb6d89cc61dcd3d58271bccdc43`. The unchanged client source SHA-256 is `2f85715f539cad236ad9a1e29af77a1e02cde684a9cee5cf385306feb62f3d39`. Builder changes are reviewed separately. Keep shared landmark and historical intermittent findings open for hardening. See PLACEHOLDERS.md for external verification.

### Service 11, Website Development (Build)

**Owner-approved and frozen — WD-02R**. The owner approved the entire Enterprise Engineering Studio implementation, including WD-01 and WD-02. Production publication remains unauthorised.

**Progress** 11 of 15 service pages owner-approved and frozen (73.3%). Grow 6/6, Design 4/4, Build 1/5. Ecommerce Development, Custom Software Development, Mobile App Development and AI and Automation remain. These figures track implementation only.

From the repository root run `node build-pages.mjs --preview-website-development` followed by `python -m http.server 8010 --bind 127.0.0.1 --directory tests/.out/website-development-preview`. Open http://localhost:8010/services/website-development/. Use only the loopback preview for the restricted example.

**WD-01 platform alignment.** Implemented, verified and owner-approved. Automatic column sizing and character wrapping split WordPress. At 1440px the first column grew from 112.3 to 172.7px. WordPress, React or Next.js and Headless CMS measured 92.3 × 62px and Webflow 84.9 × 46px before the change. All four now measure 152.7 × 46px. WordPress went from two lines to one. All labels fit one line across 14 widths. Typography, table content, behaviour and the 60/40 desktop split are preserved.

**WD-02 section spacing.** Implemented, verified and owner-approved. Only the adjoining padding of 03 and 04 changed. Measured gaps in pixels fell from 152 to 76 at 1920, 144 to 76 at 1440, 128 to 76 at 1280, 102.4 to 64 at 1024, 80 to 48 at 768 and 80 to 40 at 390 and 320. See `tests/.out/website-development/refinements/` for before.json, after.json and paired captures at 1920, 1440, 960, 768, 390 and 320.

Seven owner-approved architecture decisions

1. Lead with direct Calendly booking. Retain WhatsApp and the homepage Blueprint with no local enquiry form.
2. Keep the homepage form frozen. Visitors select Web development manually. Defer automatic selection, intake guidance and attribution.
3. Preserve ten sections and eleven units from `client-content/service-pages-revised/UGA-11-Website-Development-Final.md`. Section 05B remains an H3 within 05.
4. Use only the dedicated noindex preview on port 8010 with an empty provider configuration. Inject `pages/website-development-insight.html` only there. Historical insurance work is separate from proposed calculator checks. Permission remains outstanding.
5. Keep all five contextual references inactive.
6. Preserve static HTML, scoped CSS, vanilla JavaScript and inline SVG without new dependencies.
7. Continue on `service-pages-foundation` and protect the homepage and ten earlier frozen services.

Approved units and implemented behaviour

- 01 Website Engineering Studio highlights content, engineering and delivery.
- 02 Development Pathway Explorer compares new sites, CMS rebuilds and extensions.
- 03 Platform Architecture Comparison steps through four publishing models and integrated or separate CMS delivery.
- 04 Connected Publishing Studio filters projects and compares revisions at three destinations after publishing.
- 05A Business Integration Engine matches contacts, retries failed mappings and distinguishes requests from reservations.
- 05B Integration Reliability Lab tests the guide, calculator and return path by device, including recovery.
- 06 Bilingual Migration Control Centre traces old links and checks language and service parity.
- 07 Release Assurance Command Centre blocks missing sales receipts, requires an explicit decision and protects new records on rollback.
- 08 Development Scope Studio compares presets, initial work, ongoing components and support boundaries.
- 09 Original Premium Accordion Panel uses the shared service FAQ.
- 10 Premium Technical Consultation Suite pairs contact choices with static preparation guidance.

Verification and release notes

At implementation, all 26 suites passed after one unchanged CRO page rerun. Its opening run compared amber with light grey on a closing control. Cause unconfirmed. Keep earlier intermittent findings for hardening. Both new suites passed at 14 widths. During development the reduced-motion assertion counted negligible shared transitions and was corrected to check durations over 1 ms. Local text contrast and entrance opacity were corrected. An initial mobile Lighthouse run reported local resource refusals. Final browser checks had no console errors. Axe still reports shared .wa__text at all widths and .sticky below 768. No new page violations.

After WD-01 and WD-02, both dedicated suites passed with keyboard, touch, reduced motion, fallback, clean console, preserved content and isolation. No overflow or new axe findings at 1920, 1440, 1280, 1024, 961, 960, 959, 768, 767, 441, 440, 390, 375 and 320px. Finalisation verified retained evidence without repeating the full suite or audits.

Implementation-stage local Lighthouse (performance, accessibility, best practices, SEO) scored 100/100/100/63 desktop and 97/100/100/63 mobile median. Mobile performance was 96, 97 and 97. FCP and LCP were each 0.47s desktop and 2.16s mobile median. TBT and CLS were zero. Noindex is intentional. These lab results do not establish production field performance. Evidence is under `tests/.out/website-development/`.

Protected SHA-256 matched the original baseline `48251146667d96a8b30ac5fbeeef51627330a75b77eb7cbdc372e4124ac26491`. Approved implementation SHA-256 is `3a13a37c99f3d5c3adb209f4ad46ec89e377bc63b0829f363a6e82a46bedb2ea`. Sort the seven repository-relative paths lexically using forward slashes. Feed each UTF-8 path, one NUL byte and the binary SHA-256 digest of its raw working-tree bytes into a single SHA-256. Include build-pages.mjs, both Website Development fragments, the service stylesheet and script and both dedicated test modules.

The owner authorised one local eleven-file checkpoint from `0b5e271` excluding editor settings, private content, credentials and generated evidence. See PLACEHOLDERS.md for outstanding permissions, external contact checks, device testing, commercial terms and separate production authorisation.

### Service 10, Conversion Design (CD-01R)

**Owner-approved and frozen — CD-01R**. The owner completed desktop and mobile browser review and approved the entire implementation, including all five refinements. Production publication remains unauthorised. Baseline 827aec9 includes the UI/UX Design checkpoint. See project_spec.md for the complete design, source and contact contract and PLACEHOLDERS.md for release dependencies.

#### CD-01R owner-requested refinement

The owner accepted the refined 02 Delivery Blueprint, 03 Destination Decision, 05 Campaign Continuity, 06 Customer Action and Handover and 07 Launch Assurance alongside the preserved 01 Campaign Promise, 04 Inspection Lab, 08 Outcome Economics, 09 Growth Strategy FAQ and 10 Landing Page Consultation. All ten sections are frozen. Further changes require an explicit owner request.

Finalisation reused the verified CD-01R evidence below without repeating browser or Lighthouse cycles. All 224 handover checks passed (16 combinations at each of 14 widths). No new page-specific axe violations were found. Shared region findings remain on .wa__text at all widths and .sticky below 768px. Preserve earlier intermittent investigations. Fresh checks confirmed source integrity, syntax, protected files, credentials, whitespace and preview isolation. The production route remains disabled. Use the same isolated URL and commands below. Only the page fragment, scoped stylesheet, handover script, dedicated page suite and four project documents changed in this round. Keep the CD-01 evidence below as history.

The 14px sibling margin offset comparison cards. Intrinsic illustration sizes, nested padding, flow margins and top-aligned grids with independent track heights made short editorial columns look empty. The previous three side-by-side handover examples omitted the full-width lab. Compact rows now support 02 and 05. Grid and subgrid align the direct comparisons in 03, 06 and 07. A vector play symbol replaces the font character. No font sizes were reduced.

At 1440px, rounded section heights in CSS pixels changed from 1077 to 881 (02), 1180 to 1085 (03), 1264 to 920 (05), 1690 to 1831 (06) and 1000 to 922 (07). Section 06 now exposes the readiness controls and both booking examples. Investment card top/bottom offsets fell from 14/43 to 0/0, inner mockup bottom difference from 58 to 0 and launch panel bottom difference from 87 to 0. Stacked mobile panels retain natural heights.

See tests/.out/landing-page-design/cd01r/ for before/after geometry, screenshots, logs and four local Lighthouse reports. The page suite initially used a single-element selector for a collection. The corrected suite and Hero passed at all 14 widths, including alignment, keyboard, touch emulation, reduced motion, no-script behaviour and axe with only the shared landmark findings. The separate readiness sweep covered 16 configurations at each width. Hero, inspection demo, calculator, FAQ and consultation source sections remain unchanged. Protected SHA-256 remained 52ec9f1aa558bcf8d7bd5f2f798b92cec3f099158efd813cf1d85eb395893220.

CD-01R final results were 24/24 passing. All 22 previous suites passed first time. Additional touch, keyboard and control clearance checks passed at 1920, 1440, 1024, 768, 390 and 320px. Local Lighthouse performance/accessibility/best practices/SEO scored 100/100/100/63 desktop and 97/100/100/63 mobile median. Mobile performance 97, 97, 94. FCP, LCP and Speed Index each measured 537ms desktop and 2126ms mobile median. TBT was zero desktop and mobile median, with one 72ms run. CLS was zero throughout. Intentional noindex failed crawlability.

From the repository root run

```text
node build-pages.mjs --preview-landing-page-design
python -m http.server 8009 --bind 127.0.0.1 --directory tests/.out/landing-page-design-preview
```

Open http://localhost:8009/services/landing-page-design/. The dedicated builder isolates pages/landing-page-design.html and public/css/landing-page-design.css plus public/js/landing-page-design.js under tests/.out/landing-page-design-preview/. Provider configuration is empty. The four studios do not send or store customer data.

Run node tests/tools/landing_page_design_hero_test.mjs and node tests/tools/landing_page_design_page_test.mjs with that server. Retain local logs, segmented captures, individual sections, comparison states and Lighthouse reports under tests/.out/landing-page-design/.

Verification covered the 18 Markdown headings including FAQ questions, 29 non-link prose, ad, quoted and answer blocks, 12 table cells including two headers, four FAQ pairs and nine link occurrences including five deferred references. Verified the closing sentence separately. Reviewed desktop and mobile screenshots for all ten sections, including segmented long captures, campaign states, RTL and calculator boundaries. The two dedicated suites passed at 1920, 1440, 1280, 1024, 961, 960, 959, 768, 767, 441, 440, 390, 375 and 320px. Keyboard, touch emulation, reduced motion, no-script content, reference FAQ geometry, local request interception and simulated state checks passed. Axe retained only shared .wa__text and .sticky region findings.

Initial Hero keyboard checks exposed overlapping destination visibility. Disabled transitions on the switched views. Corrected new test selector usage and replaced the repeated illustration in the generic site with the general enquiry mockup after the hidden-art check. Screenshot review prompted native range tracks and select arrows. Both dedicated suites passed on final runs. All 22 earlier suites passed on first runs (eight Hero/page pairs from SEO through UI/UX, service, navigation, blueprint_forms, hardening, brand and contact). The local server logged a connection abort during contact, with no failed assertions. Cause unconfirmed. Preserve earlier investigations.

Normal builder writes were intercepted. Only Growth Strategy is generated normally and all eight earlier preview flags passed. Protected SHA-256 before and after CD-01 matched 52ec9f1aa558bcf8d7bd5f2f798b92cec3f099158efd813cf1d85eb395893220. No production activation or live contact actions.

Final local Lighthouse reports (final-*.json) supersede the preliminary lh-*.json captures. Desktop performance/accessibility/best practices/SEO 100/100/100/63, mobile median 95/100/100/63. FCP/LCP/Speed Index were 463/463/539 ms desktop and 2417/2417/2417 ms mobile. TBT 0 and 40 ms respectively. CLS zero throughout. Mobile performance 95, 97, 95 with TBT 42, 0, 40 ms. Intentional preview noindex failed crawlability. These are local measurements.

### Service 09, UI/UX Design (UIUX-01)

UIUX-02, 2026-12-28. The owner visually approved all ten implemented sections and the complete composition in the local browser. No refinement round was required. UI/UX Design is officially frozen locally and committed at 827aec9. Production publication remains unauthorised. Nine of 15 services are implemented and frozen (Grow 6/6, Design 3/4, Build 0/5). All nine are committed.

The owner confirmed "I LIKE THE DESIGN, APPROVE". The freeze covers the ten sections listed in project_spec.md, their background sequence, all three studios and the fictional DXB-417 record and alternatives. The historical financial services case remains separate.

UIUX-02 rechecked the retained 20 existing suite results including both CRO failures and the unchanged passing retry. Both UI/UX suites passed again at 14 widths with screenshot writes suppressed to preserve the original evidence. This supports 22/22 final passes. Rechecked four FAQ pairs, metadata, breadcrumb, offer, links, content, keyboard, touch emulation, reduced motion, script fallback and axe. The shared region findings persist. Reviewed representative retained screenshots and all four local Lighthouse reports. All three mobile performance runs scored 97. See UIUX-01 below for metrics, corrections and unresolved history.

Section 01 starts with User perspective. The three choices switch explanations with exactly one highlight. Section 05 preserves the original until success, disables repeat confirmation during the 1.4-second local simulation, and supports optional holds, explicit expiry, failure, unavailable-slot exclusion, recovery, direct success, keeping the original and reset during pending. Verified prices, three synchronised records and comprehension feedback.

Section 07 lets visitors switch English LTR and Arabic RTL, compare defect and corrected states, and copy DXB-417 with success feedback or a manual selection fallback. Re-selecting English and Corrected restores the initial view. Language and condition update the illustrative research criteria. The support-message paste and time confirmation are a moderated participant exercise. The page displays dates and times and does not collect messages, grade answers or record participant outcomes. UIUX-01 specified clear bilingual presentation for date comprehension. The interactive comprehension question belongs to Section 05.

The served preview HTML, CSS, script and empty provider configuration matched disk (HTTP 200). Builder checks intercepted writes for production and the seven earlier previews. No production changes or live provider actions. Publication dependencies remain in PLACEHOLDERS.md.

Before and after UIUX-02 the SHA-256 of the approved implementation was c169ae4481509f796922ea3d5c79777d8eb8f098ba638cd60f1fbea481272aa3. Hash each UTF-8 relative path followed by its raw file bytes in order, using forward slashes and one continuous digest. Use build-pages.mjs, pages/ui-ux-design.html, public/css/ui-ux-design.css, public/js/ui-ux-design.js, tests/tools/ui_ux_design_hero_test.mjs and tests/tools/ui_ux_design_page_test.mjs. The separate protected-file digest matched the UIUX-01 baseline below.

#### UIUX-01 implementation evidence

The owner approved the ten section designs and composition before implementation. See project_spec.md for the approved order and PLACEHOLDERS.md for release dependencies.

From the repository root run

```text
node build-pages.mjs --preview-ui-ux-design
python -m http.server 8008 --bind 127.0.0.1 --directory tests/.out/ui-ux-design-preview
```

Open http://localhost:8008/services/ui-ux-design/. The builder isolates pages/ui-ux-design.html and public/css/ui-ux-design.css plus public/js/ui-ux-design.js from normal page generation. The preview has empty provider configuration, noindex, nofollow and no canonical or structured data. Production output retains only Growth Strategy under services. Seven previous preview modes and normal output passed isolation checks.

Run node tests/tools/ui_ux_design_hero_test.mjs and node tests/tools/ui_ux_design_page_test.mjs against this server. Evidence lives in tests/.out/ui-ux-design/. Checked 50 text blocks, ten authoritative table cells, eight link occurrences and 14 widths from 320 to 1920. Reviewed desktop and mobile sections and studio states. Split tall captures to avoid Chrome repeating content. Removed a transient overlap between Hero highlights and corrected lab label contrast during testing. Keyboard, touch emulation, reduced motion, script fallback, simulated clipboard success and denial, failed and successful replacement, reset and expiry passed. No provider actions. Shared axe region findings remain for .wa__text and mobile .sticky.

All 22 suites passed on final runs. These comprise both UI/UX suites, the seven earlier Hero/page pairs from SEO through Website Design, service, navigation, blueprint_forms, hardening, brand and contact. CRO page failed twice at the 390px closing button comparison (amber versus grey in Growth Strategy). A separate probe found both enabled and amber. The isolated unchanged rerun passed. Cause unconfirmed. Retain this alongside earlier intermittent findings for hardening. Protected baseline SHA-256 matched 212eb570eb26d21d7892436430ed88edf757fd4558e975c0f35aa33139589e21.

Local Lighthouse performance, accessibility, best practices and SEO were 100/100/100/63 desktop and 97/100/100/63 mobile (three-run medians). FCP/LCP/Speed Index in ms were 507/507/524 desktop and 2123/2123/2123 mobile. Both summaries had zero TBT and CLS. Individual mobile runs included 38.5 ms TBT and 0.0289 CLS. Intentional noindex failed crawlability.

### Service 08: Website Design (WD-02)

Website Design — Officially frozen. The owner approved all ten implemented sections in the local browser. No refinement round was required. Technical verification is complete. Production publication is not authorised. The local checkpoint is fb082f3. Grow 6/6, Design 2/4 and Build 0/5 are frozen, for 8/15 overall.

WD-02 confirmed the WD-01 source and test versions predate the final screenshots and Lighthouse reports. The source fragment and scoped assets match the served preview on port 8007. Rechecked 53 text blocks, 12 scope cells, ten link occurrences, all 20 section screenshots for presence, four Lighthouse reports, production isolation and file hygiene. Reused the final WD-01 browser results below (20/20 suites ultimately passed, 14/14 widths). No implementation changes or live provider checks. The combined SHA-256 for HTML, CSS, JS, both tests and builder matched before and after documentation edits at 4c2895aa69ddb7fd08afe7bf7e3c379a03351ccc78e13dc5384487245c3ff787.

The approved illustration shows a seated dinner for 80 guests and theatre seating for 96 (six rows of 16). Earlier planning discussed 80 theatre seats. These fictional examples imply no verified capacity, booking availability or completed client work.

```powershell
node build-pages.mjs --preview-website-design
python -m http.server 8007 --bind 127.0.0.1 --directory tests/.out/website-design-preview
```

Review http://localhost:8007/services/website-design/. build-pages.mjs combines pages/website-design.html with the shared shell. The page loads public/css/website-design.css and public/js/website-design.js. Run node tests/tools/website_design_hero_test.mjs and node tests/tools/website_design_page_test.mjs with the server running. Retain tests/.out/website-design/ for section shots, full-1440.png, full-390.png, Hero states, lab comparisons, RTL examples, Lighthouse JSON and regression logs.

- Both WD suites passed after corrections. Verified 53 authoritative non-table text blocks, 12 table cells, ten link occurrences and the original FAQ geometry. All 14 established widths passed from 320 to 1920px, including breakpoint neighbours. Keyboard, touch, reduced motion, no-script examples, state independence, RTL isolation and CTA clearance passed. Axe reported only the shared .wa__text and mobile .sticky region findings. Fixed a transient selection border, low-contrast captions and a selector hiding decorative room images in visible panes. Corrected the section-count test selector.
- All 18 earlier suites ultimately passed. Initial SEO page run reported four console errors. A retry was interrupted. Unchanged resumed SEO suite exited 0 with a local server shutdown exception after completion. A local connection abort was logged during the shared checks. Contact exited 0. Keep these findings for hardening. The causes remain unconfirmed. No changes to historical tests.
- Lighthouse desktop / median of three mobile runs. Performance 100/93, accessibility 100/100, best practices 100/100, SEO 63/63 (intentional noindex). FCP and LCP 0.57s/2.59s, Speed Index 0.70s/2.59s, TBT 0ms/0ms, CLS 0/0.0005. Mobile performance 93, 93, 95.
- HTML, CSS and JS matched the served preview. Empty provider config, noindex and nofollow. Captured normal builder writes included Growth Strategy alone. Six previous flags remained available. Production directory, canonical, sitemap, navigation and structured data remain inactive for Website Design. Protected source and earlier preview SHA-256 matched before and after at dd1a1e0387a044f40ec51272c576f474b47f8868dae4576283246757e9233f7c. No live contacts tested.

### Service 07: Brand Strategy

Service 07 — Brand Strategy is officially frozen as an isolated implementation. The owner approved all nine designs in advance and all nine rendered sections in the browser (“approved! IT IS PERFECT”). No refinement round was required. Final technical verification is complete. Preserve the section order, backgrounds, content, responsive layouts, four interactions, original Growth Strategy FAQ and consultation-first Three Contact Pathways. Production activation remains prohibited.

At the Brand Strategy checkpoint, Grow 6/6, Design 1/4 and Build 0/5 were frozen, for 7/15 overall. Brand Strategy and CRM freeze documentation were committed at f5249cc. CRM implementation was committed at b3b5628.

The freeze review matched the source fragment and scoped assets to the tested preview, rechecked 58 text blocks and eight destinations, and confirmed the retained test files and four Lighthouse reports. The evidence below remains applicable without a repeat matrix. Combined SHA-256 for the Brand Strategy fragment, CSS, JS, both suites and builder before and after documentation updates was 4d699b9ad3fbc42a99ce06dc57acf24ab5d7135e8210cd04eb4532a744f1ff09.

```powershell
node build-pages.mjs --preview-brand-strategy
python -m http.server 8006 --bind 127.0.0.1 --directory tests/.out/brand-strategy-preview
```

Open http://localhost:8006/services/brand-strategy/. Reuse the server if running. Source files are pages/brand-strategy.html, public/css/brand-strategy.css and public/js/brand-strategy.js. build-pages.mjs handles the isolated mode and rejects premature activation. Run node tests/tools/brand_strategy_hero_test.mjs and node tests/tools/brand_strategy_page_test.mjs with the server running. Evidence is in tests/.out/brand-strategy/.

- Final local implementation checks passed 18/18 suites. All 16 earlier suites passed on the first run. Both new suites passed after correcting the Hero state transition, scope width, hierarchy, preview caption contrast, checkbox appearance and test setup. Development runs exposed touch positioning, background-tab and no-script timing, axe reload and text matching issues. Historical SEO clearance, navigation geometry, Blueprint context and CRO reduced-motion findings remain open.
- Passed 14 widths from 320 to 1920px including 959/960/961, 767/768 and 440/441. Compared 58 brief blocks and eight links. Checked both Hero views, four annotations with bounded navigation, both supplier modes, four independent check combinations, Arabic RTL, native FAQ geometry, keyboard, touch, reduced motion, no-script content and contact clearance. Axe reported only shared .wa__text and mobile .sticky region findings.
- Served HTML, CSS and JS matched generated assets with HTTP 200. Empty provider configuration, noindex and nofollow retained. Growth Strategy alone was generated in the normal fixture. Five other preview modes, conflict, unknown flag, stale route and premature activation guards passed. No external contact tests. Combined protected SHA-256 before and after matched at 78d6bfb07087202ff82caafa06ffef90ad3b3cd8efe289be6dbd195653fc2cc2.
- Lighthouse desktop and three-run mobile median scored 100/97 performance, 100/100 accessibility, 100/100 best practices and 63/63 SEO (intentional noindex). FCP and LCP 0.53s/2.14s, Speed Index 0.58s/2.14s, TBT 0ms/0ms and CLS 0/0.004.

### Service 06: CRM & Automation

CRM design and rendered implementation: owner visually approved all 14 units across 11 main sections.
Service 06 — CRM & Automation: officially frozen. Preserve all approved content, visual treatments, interactions and conversion paths. Local implementation checkpoint b3b5628 is complete. The CRM verification records were included in f5249cc.

Base 80b1073 on service-pages-foundation. All six Grow pages are frozen (6/6), bringing the total at the CRM milestone to 6/15 (40%). Production publication remains unauthorised. See project_spec.md for all approved options and PLACEHOLDERS.md for release dependencies.

```powershell
node build-pages.mjs --preview-crm-automation
python -m http.server 8005 --bind 127.0.0.1 --directory tests/.out/crm-automation-preview
```

Open http://localhost:8005/services/crm-automation/. Reuse the server if running. The source is pages/crm-automation.html with public/css/crm-automation.css and public/js/crm-automation.js. The explicit build-pages.mjs branch uses empty provider configuration and noindex, nofollow. On this route only, inherited #blueprint buttons use /#final-form. Booking goes directly to Calendly. No CRM form or new provider connection. Private briefs and restricted SEO content stay excluded.

Run node tests/tools/crm_automation_hero_test.mjs and node tests/tools/crm_automation_page_test.mjs against that server. Evidence in tests/.out/crm-automation/ includes full-1440.png, full-390.png, width-section screenshots, arabic-escalated.png, gate-open.png, reconciled.png, booking-suppressed.png and onsite.png.

**Final CRM evidence.** The dedicated Hero and full-page tests both passed on the approved implementation. The two previously deferred checks ran successfully. The 16/16 local suites passed: CRM, CRO, Lead Generation, Performance Marketing and SEO Hero and page suites, plus service, navigation, blueprint_forms, hardening, brand and contact. Logs are under tests/.out/crm-automation/freeze-{hero,page}.log and tests/.out/crm-freeze-*.log. The previously intermittent SEO clearance, navigation geometry, Blueprint execution context and CRO 960px reduced-motion findings remain open for site-wide hardening.

- The regenerated isolated route, CSS and JS returned HTTP 200 and matched generated files. The empty configuration, noindex, nofollow, deferred links, disabled CRM directory entry and exclusion of private content were verified. No production CRM route, canonical, sitemap entry or structured data. Normal generation in a fixture produced Growth Strategy alone. Four earlier modes passed. Invalid and conflicting modes, stale CRM output and premature activation were rejected.
- Keyboard focus indicators were checked on 59 visible controls and links at 1440, 960, 390 and 320px. No new axe violations. Preserve the shared region findings. No claim of full WCAG conformance. Physical devices, Safari, Firefox, manual assistive technology and fluent Arabic review remain open.
- Final Lighthouse, one desktop and median of three mobile runs (lh-freeze-*.json in the CRM evidence directory). Performance 100 / 97, accessibility 100 / 100, best practices 100 / 100, SEO 63 / 63. FCP, LCP and Speed Index each measured 0.58s desktop and 2.12s mobile. TBT 0ms and CLS 0 on all runs. Mobile performance scores 93, 97, 97. Versus the earlier measurements, desktop LCP rose from 0.51s by about 0.07s. The mobile median was unchanged to two decimals. Intentional noindex was the only failed weighted SEO audit.
- SHA-256 fingerprints before and after verification matched. CRM HTML, CSS, JavaScript, both tests and builder: eee755cd871ddbb4ac0428678ff769b46054568886c4c24e66686514cd5d7e41. Protected files: 91346fa21324eba10ed00e21d87fe700e713994c26830d9c6b57a991abe25401. These local combined fingerprints include paths. No implementation or test changes were made during finalisation.

**Implementation history.**

- Chrome Hero and full page passed at 1920, 1440, 1280, 1024, 961, 960, 959, 768, 767, 441, 440, 390, 375 and 320px. The Hero run covered one-time animation, no script, isolation, stale output and conflicting flags. An earlier page run (page8.log) followed final status wrapping, mobile selector and FAQ alignment changes. It checked all 11 headings, 35 paragraphs including FAQ answers, 4 modules, 12 cells, 4 ordered steps, 8 references, 6 routing cases, 8 evidence combinations, state independence, geometry, CTA clearance, reduced motion, keyboard, emulated touch, no script and intercepted contact clicks. No real submissions. Axe retained only shared region findings on .wa__text and mobile .sticky.
- Prior probes found checkbox appearance, table contrast, reduced-motion visibility transitions and interactive wrapping shifts. Scoped fixes restored checkmarks and label contrast, disabled reduced-motion transitions and reserved space for variable results. The first Hero harness timed out awaiting browser frames with scripts disabled. The revised harness waits for page load in that mode. Page assertions were corrected for rendered case and hidden controls.
- All 12 existing service and shared regression suites plus brand and contact passed. Protected fingerprints matched for frozen services, homepage, shared assets, earlier previews, client files and editor settings. Historical SEO clearance, navigation geometry, Blueprint context and CRO 960px findings remain open for hardening.
- Lighthouse before the last wrapping and presentation changes (lh-final-*.json): desktop 100/100/100/63, mobile median 97/100/100/63 for performance, accessibility, best practices and SEO. Desktop LCP 0.51s, mobile median 2.12s. CLS and TBT zero. Only weighted SEO failure was intentional noindex. An automatic approval review usage limit prevented an additional Hero and Lighthouse run after the last changes. Both checks were subsequently completed as recorded above.

**Performance Marketing approved and frozen.** The owner visually approved the complete implementation on service-pages-foundation, based on 47f482c. The freeze covers all eleven sections listed in project_spec.md, the revised Hero without a separate caption, the SVG description, client copy, original illustrations, calculators, dashboards, animations, controls, enquiry behaviour, accessibility treatments and responsive layouts. It includes both spacing reviews below. Obtain explicit approval before changing any frozen implementation. Publication remains unauthorised.

**Owner checkpoint.** Performance Marketing was committed and frozen at 608e96e25a28d829636d269bed178457fdad638b on service-pages-foundation. Leave merging to the owner after all 25 services are approved.

**Service 04 final freeze, 2026-12-25.** The owner gave final visual approval to all ten Lead Generation sections, including the restored Section 05 Before/After interaction and the corrected Section 06 wording, "Agreed advertisements or pages". Technical verification is complete. The implementation is officially frozen. The owner committed the freeze locally at 2fe41ccb0311972dd3362b5181a307cdc826470c. Production publication remains unauthorised.

- Section 05 reuses native radio controls. Before is the default. Selecting After switches both the landing page and handover to one commercial cleaning request. Both examples remain visible without JS. Inspect `tests/.out/lead-generation-page/{1440,390}-{before,after,delivery}.png`.
- Section 06 step 03 now reads "Agreed advertisements or pages". Tests compare the exact label and the untouched explanatory paragraph against line 121.
- The expanded page suite checks coordinated content, inactive states, stable dimensions, keyboard focus, mouse, emulated touch, reduced motion, no-script access, non-submitting examples and both CTA destinations. Initial checks caught inherited transitions. Scoped styling eliminates the delay.
- Latest verification passed 10/10 Chrome regression suites and 14/14 responsive widths. Axe retained only the shared region findings for .wa__text and mobile .sticky. Calculator, report, FAQ, mocked form and build isolation checks passed. Protected fingerprints matched. Preview returned HTTP 200 with noindex, nofollow and empty provider configuration. Live delivery, physical devices, other browsers, manual assistive technology and publication remain pending. See PLACEHOLDERS.md.

**Final website-wide hardening audit.** Retain both intermittent findings. The SEO page form clearance and navigation menu geometry checks initially failed. Both passed on unchanged isolated reruns. Their exact causes remain unconfirmed. Recheck both during the audit.

**Service 05, 2026-12-25. Conversion Rate Optimisation approved and frozen.** The owner visually approved all ten sections and all three final refinements on service-pages-foundation from 2fe41cc. Preserve the complete design, content, responsive behaviour, interactions and integrations. Further changes require explicit authorisation. CRO was the fifth frozen service. See the Service 06 freeze above. CRO remains preview-only. Live delivery and publication are outstanding.

- CRO-01 aligned the two Section 06 decision cards with matching responsive padding, 16px radii and separate labels with 10px below them.
- CRO-02 replaced the empty experiment record with the static Experiment Decision Framework. Record, Evaluate and Decide converge on Evidence before release. All five evidence requirements and the proposed-test qualification remain intact.
- CRO-03 removed the Section 08 .cr-two.cr-balanced wrapper. It centred the introduction beside a taller diagram in both source and preview. The full-width introduction now follows the heading, then the full-width workflow branches from audit to client or agency delivery and converges on verification. The two supporting cards and three detailed scenarios remain intact.
- Chrome measured the heading-to-paragraph gap dropping from 222.5 to 23.1px at 1920 and 1440, 189.0 to 16.9px at 1024 and 238.8 to 15.4px at 768. At 1440 the introduction and figure each widened from 644 to 1312px. See delivery-{1920,1440,1024,768,390,320}.png in the screenshot directory below.

**Final verification.** The 12-suite run through CRO-02 passed. After CRO-03, both targeted CRO suites passed at all 14 widths listed below. The dedicated Hero suite passed directly. The initial page run at 960px reported four Hero animations under reduced motion where zero were expected. The unchanged full-page rerun passed. The exact cause remains unconfirmed. Retain this finding alongside SEO, navigation and Blueprint forms for website-wide hardening. See tests/.out/cro03-hero.log, cro03-page.log and cro03-retry-page.log. No executable files changed after the successful rerun.

The tests check framework content and geometry, Section 08 ordering, width, spacing and mobile stacking, both interactive workspaces, Growth Strategy reference styles and mocked forms. Axe retained only the shared region findings for .wa__text and mobile .sticky. Protected-file fingerprints matched for the homepage, frozen services, shared assets and previous previews. The isolated preview returned HTTP 200. Production activation remains blocked. See PLACEHOLDERS.md for separate publication requirements.

```sh
node build-pages.mjs --preview-conversion-rate-optimisation
python -m http.server 8004 --bind 127.0.0.1 --directory tests/.out/conversion-rate-optimisation-preview
```

Open http://localhost:8004/services/conversion-rate-optimisation/. Run `node tests/tools/conversion_rate_optimisation_hero_test.mjs` and `node tests/tools/conversion_rate_optimisation_page_test.mjs` in another terminal. Screenshots are in tests/.out/conversion-rate-optimisation-page/. Review both Hero interpretations, five diagnostic scenarios, planning assumptions, the proposed booking example and bilingual verification example. The local build uses an empty provider configuration and noindex, nofollow. Directory activation or stale production output blocks the build.

**Earlier CRO-01 verification.** All 12 Chrome suites passed on the first run. The prior SEO, navigation and Blueprint form findings did not recur. Their causes remain unconfirmed for the final hardening audit. Both CRO suites passed at 1920, 1440, 1280, 1024, 961, 960, 959, 768, 767, 441, 440, 390, 375 and 320px. The page suite now measures the decision cards against the brief and checks typography, wrapping, padding, radii, alignment, clipping, equal desktop geometry and natural stacked heights. At 1440px both are 644px wide with 32px insets. See decision-{1440,1024,768,390,320}.png and {1920,1440,390,320}.png in the screenshot directory above.

Hero axe passed. Only the known shared region findings remain on the page (.wa__text and mobile .sticky). Growth Strategy FAQ and Blueprint reference styles, interactions, calculator boundaries, mocked submissions and fixed control clearance passed. The closing contact sentence remains split into the three original link labels and destinations in the Blueprint layout with CRO selection guidance. Protected files matched the baseline. At CRO-01 only Section 06 CSS changed in the rendered implementation. The isolated preview returned 200 with empty provider configuration and indexing disabled. Production exclusion, conflicting modes and stale route checks passed. Keep all publication gates open.

**Initial CRO evidence.** All 12 Chrome suites passed, including an unchanged isolated rerun of blueprint_forms after a destroyed browser execution context during validation. Cause unconfirmed. Prior SEO and navigation issues did not recur. CRO covered 14 widths from 320 to 1920, mouse, keyboard, emulated touch, reduced motion, no JS, reference styles and mocked form outcomes. Screenshot review prompted scoped icon and label contrast fixes. Full-page axe retained shared region findings for .wa__text and mobile .sticky. Protected file and previous preview fingerprints matched. See PLACEHOLDERS.md for outstanding checks.

**Global reference.** For all 15 services use the actual Growth Strategy FAQ and final consultation UI as the reference going forward. Preserve service-specific content and behaviour. Any retrofit to approved pages requires separate authorisation. See project_spec.md.

**Future service workflow.** Read the complete authoritative brief. Explore and approve each section design, then approve the complete composition. Implement in one consolidated Codex session. Conduct the owner browser review and one consolidated refinement pass where needed. Run final regression and freeze after approval. Leave the manual Git checkpoint to the owner.

```sh
node build-pages.mjs --preview-lead-generation
python -m http.server 8003 --bind 127.0.0.1 --directory tests/.out/lead-generation-preview
```

Open http://localhost:8003/services/lead-generation/ and run `node tests/tools/lead_generation_hero_test.mjs` in another terminal. Also run `node tests/tools/lead_generation_page_test.mjs`. Screenshots are under tests/.out/lead-generation-hero/ and tests/.out/lead-generation-page/.

**Complete page checks, 2026-12-25.** All ten Chrome suites passed locally (the nine below plus Lead Generation page). All fourteen widths passed. Initial checks exposed reset contrast and radio styling issues, a resize transition and a short-screen clearance failure. Corrected the controls and CTA text, waited for stable viewport geometry and checked all widths again. Full-page axe retained only the shared region findings on .wa__text and mobile .sticky. Covered reduced motion, no JS, the calculator, report, selections, FAQ, mocked form states and isolated production fixture. Require physical devices, Safari, Firefox, manual assistive technology and separately authorised live contact tests. Leave ports 8000 through 8002 unchanged.

**Local evidence, 2026-12-24.** All nine suites passed, including both SEO and both Performance Marketing suites, service, navigation, Blueprint forms, hardening and Lead Generation Hero. Hardening missed mobile menu focus once and passed unchanged in isolation. Hero checks covered 14 widths from 320 to 1920, copy, layout, motion, keyboard focus, no JS, isolation and axe (zero scoped violations). Document scans retained shared region findings on .wa__text and on mobile .sticky. No live delivery or manual accessibility certification.

**Performance Marketing Section 09 follow-up.** The owner separately authorised widening the Preparing for your call panel text. Its flex child now fills the space beside the calculator icon and only that paragraph drops the shared 33em cap. At 1440/1920px the paragraph grew from 594px to 1208/1216px and wrapped from three lines to two. Panel height fell from about 178px to 149px. All 14 widths were measured without horizontal overflow. See tests/.out/pm-call-width/ for the captures. The owner approved this follow-up as part of the freeze. Publication gates remain open.

**Performance Marketing spacing review.** The owner requested more balanced desktop layouts in Sections 02, 03 and 06 and wider conclusions in Sections 04 to 06. Scoped CSS centres each pair at 60rem and above and trims panel padding. In Sections 02 to 06, only the three standalone conclusions override the shared 33em reading measure. The comparison retains its amber inset. The desktop decision and channel rows stay stable across all states. At 1440px the respective section heights for 02 to 06 changed from 799/842/1338/1091/1245 to 741/772/1309/1033/1120px. At 1920px they changed from 819/861/1368/1114/1272 to 757/787/1339/1056/1142px. The three conclusions wrap to 1/2/1 lines at both widths. Compare local screenshots in tests/.out/pm-spacing/index.html. The owner approved these refinements. Publication checks remain open.

Regenerate with `node build-pages.mjs --preview-performance-marketing`. If needed run `python -m http.server 8002 --bind 127.0.0.1 --directory tests/.out/performance-marketing-preview`. Review http://localhost:8002/services/performance-marketing/. Run `node tests/tools/performance_marketing_hero_test.mjs` and `node tests/tools/performance_marketing_page_test.mjs`. Screenshots are under tests/.out/performance-marketing-page/. Local preview configuration is empty. Use only intercepted requests.

**Final freeze verification, 24 December 2026.** Regenerated the isolated Performance Marketing preview. All eight Chrome suites passed with existing assertions intact. The Hero suite confirmed production exclusion, conflicting mode rejection and stale-output protection. Both Performance Marketing suites passed at 14 widths from 320 to 1920px. There were 82 client text checks, 16 calculator cases, eight location/capacity/language combinations, four report categories, five FAQs and two CTA targets. Six invalid form cases, three mocked contact combinations and four failures including the real 15-second timeout passed. No live delivery test. Main axe scans returned zero violations. Full-document axe at 1440px repeated the shared floating WhatsApp region finding. Earlier local Lighthouse desktop/mobile performance was 100/97, LCP 508/2128 ms, CLS and TBT zero, accessibility and best practices 100, SEO 63 with preview noindex. These are local measurements.

Source and generated-page hashes matched before and after verification. The known homepage t10 discrepancy was outside this run. Protected page checks passed using node tests/tools/ with seo_hero_test.mjs and seo_page_test.mjs against the SEO preview and service_test.mjs, navigation_test.mjs, blueprint_forms_test.mjs and hardening_test.mjs against loopback with dummy configuration. Protected hashes matched. Isolated normal builds produced only Growth Strategy with matching HTML. Neither unpublished route, client documents nor restricted insurance content appeared in the normal generated pages.

Keep both preview flags separate. Normal builds use active directory links only. Keep the Performance Marketing stale route guard, disabled destinations, Hospitality restrictions and preview-only SEO insurance fragment. The homepage, Growth Strategy, SEO and shared assets remain frozen. Do not publish preview output. Follow PLACEHOLDERS.md before release.

**SEO and AI search, owner-approved and frozen.** On 24 December 2026 the owner visually approved all 12 sections, including the final Section 05 spacing refinement. Preserve the complete design and implementation unless the owner authorises a change. The local preview is based on ed75ea1. Keep service-pages-foundation separate from master until all 25 service pages are complete and approved. The owner handles the push. No release or menu activation is authorised. Preserve the approved Hero, homepage, Growth Strategy and Hospitality restrictions.

From the repository root run `node build-pages.mjs --preview-seo`, then `python -m http.server 8001 --bind 127.0.0.1 --directory tests/.out/seo-preview`. Open http://localhost:8001/services/seo/. If that server is already running, regenerate only. Run `node tests/tools/seo_hero_test.mjs` and `node tests/tools/seo_page_test.mjs` in another terminal. Use only mock submissions. The preview configuration is empty. The full suite uses an in-memory dummy key, blocks external requests and tests the build gate with a simulated directory entry. Evidence is in tests/.out/seo-hero/ and tests/.out/seo-page/ including the full page and sections at 1440, 390 and 320px.

**Verification.** Local Chrome checked 88 source text units, seven Hero widths, 13 page widths, native keyboard and emulated touch navigation, 12 platform and mode combinations, six FAQs, both page CTAs, three valid contact combinations, five invalid cases, four failed request scenarios including the 15-second timeout, and disabled JavaScript. At 320, 390, 768, 1024, 1280, 1440 and 1920px axe found no main content violations. The document-level region finding also occurs on Growth Strategy for the floating WhatsApp text and, at 320 and 390px, the mobile bar. Do not alter frozen controls without approval. The approved Hero markup and CSS, shared files, homepage and Growth Strategy hashes matched their starting values. Growth Strategy, navigation, homepage forms and hardening passed. Homepage t10 retained 354 passes and the single existing 16px excess at 1440 by 900. See PLACEHOLDERS.md before any release.

Local Lighthouse on the isolated SEO preview scored 100 desktop and 96 mobile for performance. Desktop/mobile LCP was 505/2269 ms, with zero CLS and zero blocking time on both. Both scored 100 for accessibility and best practices and 63 for SEO with intentional noindex. These are local lab results.

**Restricted project.** Keep pages/seo-insight.html outside public/. The default builder replaces the SEO_PROJECT_PREVIEW comment with an empty string. Only the SEO preview reads the fragment. After written client permission, record its date, scope and evidence in PLACEHOLDERS.md, then obtain owner authorisation for publication. In a separate reviewed change, allow the fragment for the seo slug in the production build, update the exclusion test to assert the authorised output and inspect both builds. Keep acquisition and sales limitations beside the figures. Route activation is a separate decision.

Service pages foundation, local review on `service-pages-foundation` from `f1ac0de`. The approved homepage navigation remains the baseline. Services now opens a shared disclosure. Only Growth strategy is linked at `/services/growth-strategy/`. The other 14 entries display their supplied names without active URLs. Local only. The owner visually approved the entire current Growth Strategy page on 24 December 2026. Freeze its desktop and mobile design, including the existing Hospitality Example, FAQ accordion and final Blueprint. Require explicit owner approval before changing the design. Reusable template and publication approval remain separate.

**24 December 2026. Final Growth Blueprint approved and frozen.** The owner chose Option A, Premium Consultation & Blueprint. UGA-01-Growth-Strategy-Final.md lines 14 to 34 and 164 to 168 keep the heading, service, submit label and five fields. The new optional question asks for the investment and alternative. The free review identifies the assumption most likely to change the decision. It replaces the senior specialist recommendation, evidence and one-business-day reply. The service confirmation also drops that timeframe. Confirm commercial scope and timing separately. Do not extend the homepage receipt evidence to the service form.

The homepage fallback /#final-form supports manual Growth strategy selection only. No automatic transfer of form data or source. Calendly uses the same event with the supplied campaign query. Confirm the external booking topic Growth investment review and intake question with the owner. WhatsApp uses the same number and the supplied service message. No booking, message or real submission was made.

**Blueprint completion audit.** The optional prompt is now "Which investment are you considering, and what is the alternative?" Name and business or website are required. Supply phone/WhatsApp, work email or both. Validate every supplied contact. The service form retains the Web3Forms handler, generated configuration, subject and origin-only page_url. Both form_name and service are Growth strategy. The added source_path is /services/growth-strategy/ without query or fragment. The homepage forms are unchanged.

Local Chrome evidence in tests/.out/consultation/ includes seven widths from 320 to 1920px and eight additional form states. At 1440px the equal columns span 1312px including the gap. Height fell from 954 to 705px. At 1024px paired inputs measure 180px and the section is 701px high. The layout stacks below 60rem and short fields stack below 22rem of form space. Section axe scans, focus, emulated touch, contact validation and mocked payload checks passed. The tests cover sending, duplicate prevention, acceptance, reset, errors, retry, retention and missing configuration. They resolve the service URL against the base and disable caching for the missing configuration case. Service, navigation, homepage form and layout, contact and hardening suites passed. Homepage t10 retained 354 passes and the known 16px excess at 1440 by 900. No live service receipt was tested. Physical devices and independent browsers remain open.

**FAQ implementation approved and frozen.** The owner selected Option B, Premium Accordion Panel. UGA-01-Growth-Strategy-Final.md lines 142 to 162 retain the title, count and first three pairs. Question 04 replaces the direct sales and distributor comparison with implementation scope and a separate UGA fee. Question 05 keeps the timing question and replaces the answer with market count, interviews and deadline priorities. No fixed turnaround. No FAQ links or FAQPage data. Keep all six existing service references deferred.

Local Chrome evidence in tests/.out/faq/ covers 320, 390, 768, 1024, 1280, 1440 and 1920px. The first question is the longest. The second has the longest answer. At 1440px the accordion spans 1312px and the section measures 632px collapsed and 760px with answer 02 open. Section axe checks passed collapsed and with each answer open. Chrome verified full-row activation, one or zero open, Tab and Shift+Tab, Enter and Space, focus rings, reduced motion and accessibility-tree state. Touch was emulated at 320 and 390px. Physical devices, screen reader speech and other engines remain unverified. The owner approved all five pairs, white and navy states, numbering, indicators, native single-open grouping, initial closed state, responsive layout and keyboard accessibility.

**Strategy Implementation approved and frozen.** The owner selected Option C, Implementation Partnership. The heading and enquiry scenario match UGA-01-Growth-Strategy-Final.md lines 136 and 138. Line 140 replaces the developer-only assessment and blanket quotation with independent implementation and a conditional separate estimate for paid campaign management or a technical change before approval. Keep the performance marketing reference inactive. The third row uses Delivery estimates because the revision names no delivery team. Confirm scope separately. The owner approved the 40/60 composition, navy ownership panel, Marketing, CRM specialists and adapted Delivery estimates rows, Separate estimates before approval, independent implementation, conditional wording, deferred Performance Marketing reference, decision strip, responsive behaviour and accessibility. The existing Hospitality design is frozen. Content reconciliation and publication permission remain open.

Local Chrome captures in tests/.out/delivery/ cover 320, 390, 768, 1024, 1280, 1440 and 1920px. Section axe checks passed across these widths with no overflow or clipping. At 1440px the shared width is 1312px. Both columns measure 348px high. At 320px the section stacks with all qualifications visible. The six deferred related references include the new performance marketing destination.

**Budget Meeting Deliverables approved and frozen.** The owner approved Option B, Leadership Decision Dashboard, as the direction. The existing heading, introduction, four questions with answers and conclusion matched UGA-01-Growth-Strategy-Final.md lines 117 to 128 after punctuation normalisation. The navy toolkit replaces four independent white cards. The full-width insight replaces the narrow paragraph. Local Chrome captures in tests/.out/deliverables/ cover 320, 390, 768, 1024, 1280, 1440 and 1920px. Section axe checks passed at every width. At 1440px the content widened from 976 to 1312px and height fell from 1107 to 1065px. At 320px the stacked layout leaves 222px for text and increases height from 1524 to 1760px. The owner approved the complete dashboard, its four modules, labels, outcomes, insight panel, wording, responsiveness and accessibility. Keep metadata, template and publication reviews open.

**UAE Market Entry owner-approved and frozen.** The owner selected Option A, Market Entry Pathways. The revised section at #expansion follows UGA-01-Growth-Strategy-Final.md lines 109 to 115. It replaces the repeated maintenance example and dotted route. The direct card puts the sales operation cost first in the margin comparison so that it stands alone. The distributor and launch text retain the supplied qualifications. CSS branches from Your business to matching white cards at 48rem. Smaller screens keep route labels with their stacked cards and hide the connector. The navy validation panel summarises the first buyer group and offer, stock or extra staff, and English and Arabic support. No new CTA.

Local Chrome before and after captures at 320, 390, 768, 1024, 1280, 1440 and 1920px are in tests/.out/market-entry/. At 1440px content widened from 976 to 1312px and height changed from 1024 to 1033px. Section axe checks passed at all seven widths. Preserve the frozen hero and illustration, Overview, Assessment including Panel 03 and hover, Investment Decisions and Market Entry.

**Investment Decisions approved and frozen.** The owner approved the light-grey and navy cards, operational copy, break-even reasoning, conditional recommendation, full-width Commercial Insight Panel and review CTA. The owner selected Option A, Dual Decision Cards with the full-width Commercial Insight Panel. The implementation follows UGA-01-Growth-Strategy-Final.md lines 93 to 107. Costs, rescheduling, partner fees and complaint handling are shown as two alternatives without rankings. The approved panel styling now carries the complete break-even test, capacity condition and conditional recommendation. The review CTA and #investment anchor remain intact. The old campaign disclaimer, bars and deferred advertising reference are gone. Numerical markup remains in Git history at 01b46e1. The optional numerical CSS is retained for supplied quantitative comparisons only.

Local Chrome screenshots at 320, 390, 768, 1024, 1280, 1440 and 1920px are in tests/.out/dual-decisions/. The section at 1440px changed from 1193 to 1110px high. Keyboard CTA and section axe checks passed at all seven widths. The page remains mixed and must not be published.

**Assessment content approved and frozen.** The owner approved and froze the revised hero copy, strategic illustration, typography, proportions, spacing and CTA presentation. The unchanged Overview is confirmed and frozen. The approved Assessment design and hover treatment remain frozen. Only the third In Practice paragraph changed to match UGA-01-Growth-Strategy-Final.md line 91. Source and regenerated HTML match the starting working tree outside this paragraph, including the uncommitted hero. Local comparison captures are in tests/.out/panel-reconciliation/. The owner approved the revised Panel 03 example and full Assessment Framework including hover.

**Revised hero approved.** The owner adopted all 15 files in `client-content/service-pages-revised/` as authoritative. Keep `client-content/service-pages/` for historical reference only. Neither private directory is an input to the builder. Use reviewed HTML fragments. The page mixes revised and previous content. Do not publish.

The hero uses UGA-01-Growth-Strategy-Final.md lines 57 to 63. Keep the previous design approval as a baseline. The adapted SVG interprets the memo on lines 93 to 105 with the crew and local partner, travel costs, contribution and capacity. The old supporting sentence is gone. At 1440px the hero remains 765px high and the illustration remains 572 by 603px. Before and after captures at seven widths are in tests/.out/hero-reconciliation/. The service test checks exact copy, CTA and accessible SVG labels in place of the retired sentence metrics.

Obtain separate authorisation for Hospitality Example including permission and the disabled summary. SEO metadata and service-specific live verification remain pending. All release gates remain open until separately resolved.

**Earlier Commercial Insight Panel design approval.** The owner selected Option A. The reusable commercial-insight component spans the campaign grid 24px below the disclaimer. At 1440px the conclusion widened from 823 to 1312px and the complete section grew from 1068 to 1193px. Local Chrome checks at 320, 390, 768, 1024, 1280, 1440 and 1920px confirmed alignment, matching Assessment body type, no overflow, CTA navigation and focus. The columns and CTA row stack below 48rem. The campaign and disclaimer captures matched byte for byte. Both original paragraphs, the deferred performance marketing reference and ten values were verified. The service and navigation suites passed. Homepage t10 retained its documented 1440 by 900 fit failure with 354 checks passing. Evidence is in tests/.out/commercial-insight/. The later crew decision memo supersedes this campaign example.

**Historical campaign card approval, superseded by the decision memo.** The owner selected Option B (Side-by-side Campaign Cards). At #investment the reusable campaign-grid replaces the table and duplicate results banner. Campaign B stays navy with an amber outcome. At 1440px the shared wrap widened usable content from 976 to 1312px, padding fell from 112 to 64px per side and section height fell from 1334 to 1068px. Local Chrome captures in tests/.out/investment-comparison/ cover 320, 390, 768, 1024, 1280, 1440 and 1920px. Stacking adds height on phones. The service test now checks both cards, all five labelled values per campaign, row alignment, bar ratios and the disclaimer in place of table selectors. Client copy, figures, service reference and review CTA checked against the source. Template and release approval remain open.

**Assessment hover approved and frozen.** The owner approved and froze the Editorial Assessment Panel layout, typography, spacing, proportions, icons and content columns. The requested exception allows only a 200ms colour transition on the hovered panel with a fine hover pointer. The white resting state stays unchanged. Touch screens retain the original colours and reduced motion disables transitions. See tests/.out/assessment-hover/ for local captures.

**Approved assessment layout.** The owner selected Option B (Editorial Assessment Panels). The reusable service-assessment section preserves the three headings, six paragraphs and five inactive service references in client order. Equal columns from 48rem accommodate long examples. Below this width the text stacks. No animation added. At 1440px the shared wrap increased usable width from 976 to 1312px and padding fell from 112 to 64px per side. Local Chrome evidence at seven widths from 320 to 1920px is in tests/.out/assessment/. Template and release approval remain open.

**Overview visually approved.** The owner approved the comparison styling, spacing and layout. The hero and Overview are design-frozen. The owner selected Option A (Wider, Structured Comparison). The optional service-comparison component is implemented at #overview. No animation added. Chrome checks at 320, 390, 768, 1024, 1280, 1440 and 1920px confirmed hero alignment and anchor clearance. At 1440px the usable width increased from 976 to 1312px, vertical padding dropped from 112 to 64px per side and height fell from 767 to 678px. Stacked cards are taller on mobile. Local captures are under tests/.out/overview/.

**Proportion review.** The owner accepted Option B, the palette, type hierarchy, copy, CTA and supporting line width. The owner visually approved the refined hero, including its illustration, typography, spacing and proportions. At 1440px in Chrome the breadcrumb gap changed from 57.6 to 37.4px, bottom padding from 86.4 to 57.6px, column gap from 57.6 to 43.2px and SVG from 440 by 464px to 572 by 603.2px. Top padding remains 26px. Hero height changed from 780.1 to 765px. No minimum height was present. No shared token or homepage edits.

The two pages share container edges, Urbanist headings, Open Sans body, amber actions and 6px form cards. The photo hero uses a pill CTA and a 12-column grid with a form. The service hero uses a standard button and two flexible columns. At 1024px the homepage stacks while the service stays split. Review homepage form stacking at tablet widths only if the owner wants earlier form visibility. No blanket spacing changes recommended. See tests/.out/proportions for matched local captures and measurements.

**Previous refinement.** The owner selected Option B for the Growth Strategy hero. The local implementation replaces the rectangular flowchart with a circular comparison and checkmark. The Services descriptions now sit 16px below the category headings. The hero heading caps at 58px and the supporting line uses the full column with a 12px gap. The later direction acceptance above supersedes the earlier illustration and hierarchy review status. The reusable template remains provisional.

Local refinement checks in Chrome passed at 320, 390, 768, 1024, 1119, 1120, 1280 and 1440px. All three menu descriptions had a 16px gap. Desktop first rows aligned after reserving two line heights. The supporting sentence had a 12px gap and wrapped only at 320 and 390 in this sample. Navigation, branding, hardening and mocked homepage and service submissions passed. See tests/.out/hero-refined-<width>.png and directory-<width>.png. The earlier t10 baseline failure remains open.

The client brief ends at the capability tags requirement in section 10. The homepage card keeps its approved name, copy and capabilities. Only its heading links to the page. The earlier single-page descriptions below are historical. See PROJECT_CONTEXT.md for the build and PLACEHOLDERS.md for release gates. Do not release the service page until the owner approves it and the applicable gates are resolved.

Local Chrome checks on service-pages-foundation. The service suite passed at 320, 390, 768, 1024, 1119, 1120 and 1440px with mocked submissions. Checked mobile menu scrolling at 390 by 550, the service overview return, local CTA targets, responsive table, FAQ and failure retention. Reviewed desktop and mobile screenshots. Navigation, brand (18 widths), keyboard (103), icons (41), hardening, contact, mocked homepage Blueprint forms, jsapp (390), and t6app (375 and 1440) passed. Spacing tightens between 1120 and 1200px to retain the 198px logo. Services t10 passed 354 checks and failed one at 1440 by 900. The section extends 16px beyond the available 827px while the CTA ends at 825px. Same measurement on f1ac0de. Keep this baseline issue separate from the service release. No physical devices, production deployment, live delivery, full Lighthouse or screen reader checks for this revision.

## Current status | Production readiness | 2026-12-23

**Web3Forms approved, 2026-12-23 [owner].** The owner approved the Web3Forms implementation after testing a live enquiry on the successfully deployed Render site. The client confirmed receipt at connect@uaegrowthagency.com. The submitted form was not identified, so neither Hero nor Section 14 has individual live verification. The old hardcoded key was removed. Both forms use WEB3FORMS_ACCESS_KEY through the established local .env and Render environment configuration. See PROJECT_CONTEXT.md section 7 for the build workflow. The browser identifier remains public. Earlier test records describe their original scope.

**Section 14 enquiry, 2026-12-23.** Master 8da8f2f is the approved frozen baseline including typography and contacts. Only the final form and supporting logic changed on blueprint-form-refinement. The owner visually approved the five required fields, service catalogue and responsive layout on 2026-12-23, including retention of the current validation and submission behaviour. The refinement subsequently merged at `8c246e2`. Visual approval establishes neither functional test results nor live delivery. The five required fields are Full name (name), Company name (company_name), Corporate email (email), Service required (service) and Project details (project_details). First four in pairs from 27rem of usable card width, stacked below. Four-row resizable textarea spans the full card content width. Preserve the primary button, or, Calendly and confidentiality text.

Grow, Design and Build choices in order: Growth strategy, SEO & AI search, Paid media, Lead generation, CRO, CRM & automation, Brand strategy, Website design, UI/UX design, Conversion design, Web development, Ecommerce, Custom web apps, Mobile apps, AI & automation, Other. IT consulting and agency partnerships are unconfirmed and omitted. Use a disabled empty prompt and validate against the original enabled options. Trim required values, reject blanks and malformed email, allow public domains, focus the first invalid field and associate the live error. The final POST replaces business, contact, phone and growth_priority with company_name, email, service and project_details alongside name and existing safe metadata. The hero keeps its original fields and validation. Preserve the request lock, 15-second abort, retention, origin-only page_url, no referrer and JS-disabled safeguards.

No CAPTCHA or booking widget. The final form uses the [documented Web3Forms honeypot](https://docs.web3forms.com/getting-started/customizations/spam-protection/spam-protection). The hidden botcheck checkbox is excluded from keyboard and screen readers with autocomplete off. Omit when unchecked and forward on when checked. Web3Forms marks this method deprecated. It is a limited signal, with no assurance of spam rejection. Revisit CAPTCHA only with approval if spam warrants it. Verify existing account enforcement privately before live testing. Escalate any CAPTCHA requirement without disabling it. Spam controls and CAPTCHA enforcement remain unverified. The later live enquiry confirmation does not cover bookings.

**Local pre-merge verification, 2026-12-23.** Chrome passed blueprint_forms_test with mocked requests, enquiry_test and contact_test at 12 widths each, blueprint_layout_test at 16 widths with normal and blocked fonts, kb2 (103 checks) and hardening_test (50 checks including targeted axe checks). Rebuilt two-card fixtures passed in rt_dump at 390px (jsapp 32), 375px (t6app 54 and ioapp 9) and 1440px (t6app 45). These focused checks exclude real delivery, booking, deployment and full release benchmarking.

**Typography review, 2026-12-23.** The owner approved the entire 5c639f4 baseline, including the Calendly pill, Get in touch footer, contact details and persistent WhatsApp. The freeze continues. Only body typography and text measure changed. The owner authorised compact Services copy for CTA clearance. Approved in master 8da8f2f.

Use Urbanist 700 (--font-heading, --wt-heading) for headings. Editorial paragraphs use Open Sans 400 (--font-body, --wt-body), normal tracking and unitless line height 1.6. --text-body is 1rem below 48rem and 1.125rem from 48rem (16/25.6px and 18/28.8px at default settings). This replaces earlier size notes for ordinary copy, including the separate --text-lede and --step-desc sizes. Keep --measure at 33em for longer reading. Short stacked leads and Industries use available width and text-wrap pretty without forced breaks or nowrap. The old 44rem balanced Industries lead wrapped even at 1920.

Preserve the inherited 17px UI base, display summaries on growth cards, 500-weight inline emphasis, compact tags, forms, controls, numbers, captions and footer. The diagnostic echoes a selection at 16/24px to prevent CTA drift. The UAE panel uses 17/25.5px to preserve the 760px composition. Services uses the standard scale except at widths 64rem and up with height through 56.1875rem, or widths 64rem through 85.3125rem with height through 68rem. There the intro stays 16/24px and cards 15/22.5px (--text-small), or 14/20.3px through 55rem high. Preserve M7's accepted short-window scrolling. No layout or button changes.

On client-contact-refinements from 5c639f4, Chrome at 12 widths verified 85 editorial elements per width and zero unexpected shifts in the static pass. M7 passed all 16 scenarios. Uniform 18px had failed 12. The 375px hover harness, small diagram type and shadow assertions also fail with baseline CSS. The retired one-form Blueprint suite fails ten assertions on both versions. Use current mocked and layout suites. A 320px Measurement label reaches about 7px into the gutter, remains inside the viewport and predates this pass. Desktop Content architecture text stays inside its SVG. No case changes. Local ignored evidence is in tests/.out/type/index.html and measurements.csv. See tests/README.md. The following contact notes are historical.

**Client contact refinements** on `client-contact-refinements` from master and origin/master at `df413b2`. See section 7. Local only.

**Client contacts, 2026-12-23.** Official address connect@uaegrowthagency.com implemented locally as Email us in the footer. Keep Contact us and the business digits hidden in visible copy. The owner corrected the intended lead recipient to the official footer mailbox and created a Web3Forms form for it. Both forms use WEB3FORMS_ACCESS_KEY. Live receipt is confirmed for an unspecified form. Domain restrictions and spam controls remain open. The owner manually verified the telephone, WhatsApp and Calendly integrations. This confirmation covers only the owner's manual tests. The visual freeze remains in force. The external Portfolio URL replaces the former three case destinations. Domain and share metadata remain open.

**Calendly and footer, 2026-12-23.** Approved in 5c639f4. The footer groups logo, services/location and Get in touch, stacking in that order on mobile before copyright. Email us and Let's talk use matched icons and amber hover/focus. The logo mark is the foreground path from the official calendly.com header, served locally from public/assets/icons/calendly.svg with a CSS mask. Both Let's talk and Book a Free Growth Call open https://calendly.com/connect-uaegrowthagency/30min in a new tab with noopener noreferrer. No widget or form submission. The final form keeps the primary amber submit, then or, the outlined secondary pill with arrow and the existing confidentiality statement. No duration or additional copy. Only the shared navigation retains a telephone link. The public event returned HTTP 200 with Strategy & Consultation Call - Pallav Mehta metadata. Calendly slot availability, completed bookings and notifications were not separately confirmed.

**M8, approved design decision.** Keep WhatsApp fixed and visible across all sections and open navigation. This supersedes historical automatic concealment for Section 08, diagnostic, industries, process and forms. Only the mobile Blueprint bar yields near forms. Separate overlap risk remains as content moves behind the link. Short dropdowns reserve space and overlapping keyboard-focused main controls scroll clear with owner approval. Check touch and virtual keyboards on real devices before release.

**Final visual approval and design freeze [owner].** The owner officially approved the entire website at `17a32c4`. This covers the navigation, Sections 01 through 15 including 04b, all redesigns, footer, floating controls and responsive layouts. It includes the final bilingual header and footer logos, sizing, spacing, favicon artwork and Apple touch variant. No visual review remains open. Do not redesign or change any approved visual detail without explicit owner approval. Preserve the documented exceptions and accepted behaviours, including the Section 15 and footer scroll overlaps and 320px wrap.

**Navigation and Portfolio, 2026-12-23.** The client cancelled the three internal case studies and approved external Portfolio navigation. The team implemented and locally tested the revision on `navigation-portfolio-refactor` from `99eefc0`. The owner approved it on 2026-12-23 after a visual and functional review of the local preview. Production deployment of this revision is unconfirmed. Section 11 was removed. The diagnostic now leads directly into Industries with the existing hairline divider. Keep subsequent section numbers stable.

Approach (#growth-model), Services (disclosure with #services overview), Expertise (#differentiation), Industries (#industries), Process (#process), then Portfolio with a decorative external arrow. Contact us remains a separate action. Both menu layouts share the same markup. Native fragment navigation preserves history, respects reduced motion and offsets the sticky header including its border. Targets accept focus without adding Tab stops. Portfolio stays muted, disabled and outside the Tab order until the client supplies the external URL. See PLACEHOLDERS.md for activation. Do not create internal portfolio or case study pages.

**Owner approval, 2026-12-23.** The owner approved the desktop and mobile labels, order, appearance and spacing, the Portfolio arrow and unavailable state, smooth internal scrolling, sticky-header clearance, mobile menu closure and the appearance of Contact us. The review also confirmed complete removal of the homepage case study section, the Growth Diagnostic to Industries transition and preservation of the existing design. No further design or functional changes were requested.

**Local Chrome verification.** navigation_test passed at 320, 390, 768, 1119, 1120 and 1440px, including intermediate scroll positions, reduced motion, focus, history, anchor clearance and the 10 to 12 transition. Reviewed local screenshots. Passed hardening, contact, heading, typography, t16, kb2 (103), mocked Blueprint forms, t5app (29 mobile and 28 desktop) and t6app (54 mobile and 45 desktop). Checked generated configuration in memory. No live submission, external Portfolio navigation, physical device test or deployment.

The original Insurtech, Fintech and Hospitality Technology text, diagrams and metrics are preserved in `99eefc0:public/index.html` under `#cases`. This supersedes earlier case requirements. The retired fragment has no replacement destination.

The owner has approved branding and the contact label. Previous pending reviews are superseded.

### Approved branding and earlier verification

**Branding history, 2026-12-22.** Branch `brand-assets` from local master `a80787a`, including the approved final close and footer. At branch creation origin/master tracked `87f1eff`, eight commits behind local master. Owner handles merges, pushes and branch deletion. Existing approvals including scroll overlap and 320px footer wrapping stand.

Owner approved the overall branding at `7327c53`. The owner approved the final refinements at `17a32c4`. In public/assets/brand/ keep logo-dark.png and logo-light.png (2172 x 724) and favicon.png (1254 square) unchanged. Serve transparent PNG copies made with Pillow Lanczos, keeping full artwork and aspect ratios. Use logo-dark-600.png on white in the sticky nav and logo-light-600.png on navy in the footer. Both reserve 600 x 200, link to #top with accessible name "UAE Growth Agency home" and empty image alt to avoid repetition. Header loads eagerly at up to 198 x 66 (previously 180 x 60) in the same 72px bar. At 440px and narrower use an 8px gap and compact CTA padding with unchanged typography and 44px targets. At 383px and below offset the logo by 6px to account for the transparent edge. At widths 390, 360 and 320 the header logo measured 173.8, 160.3 and 120.3px wide respectively. Footer stays lazy at 15rem (240 x 80px, previously 200 x 66.7). Visible logo widths already span about 93% and 91% of the PNGs, so both remain intact. Use favicon-16.png, favicon-32.png and favicon-48.png as sized image/png icons and favicon-180.png for Apple touch. The old public/assets/uga-logo.png is unused. Keep it until removal is approved.

Favicon refinement. The visible mark spans about 837 x 843 of 1254 square pixels at alpha >= 8. Centred Lanczos sampling boxes from original favicon.png are (169,161,1089,1081) for browser PNGs and (119,111,1139,1131) for Apple, excluding only alpha 0 or 1 out of 255. Approximate coverage by height before raster rounding went from 67% to 92% and 83% respectively. Extra Apple margin protects the corners. Four files total 29,218 bytes, previously 21,796. See tests/.out/brand/favicon-comparison.png for native sizes.

Local Chrome with public/ as the static root. Run node tests/tools/brand_test.mjs with the site served. All 18 refinement widths from 320 to 1920 passed, including both sides of the header breakpoints. Verified keyboard focus, home links, sticky positioning, menu open and Escape, image proportions and four decoded PNG responses (HTTP 200). No observed layout shift, broken images or console errors. Previews in tests/.out/brand/. Live Render, browser tab artwork, physical devices and Apple home screen remain unverified.

Earlier regression evidence at `7327c53`. Real-time t6app at 1440, 783 and 375 passed 44, 44 and 53 checks respectively. Replaced footer 240/121 ratio with the new 3/1 and file path, and eight DOM flags with six (metadata is comment-only). The harness expands URLs, so compare their suffixes. t14c_ovf checks the new image selector in place of the wordmark. Zero groups in 561 widths per font mode. kb2 reported 100 passes and the known BODY focus flag. No full Lighthouse run. The six referenced files originally totalled 125,877 bytes (133,299 after refinement) versus 1,517,049 bytes of source PNGs. Browser icon choice affects transfer.

Written 2026-12-21 for a coding agent that has not seen this project. Status lines corrected 2026-12-22 against master `87f1eff`; sections dated 2026-12-21 are historical snapshots. "The owner" means the person who gives you tasks.

**Before branding** (historical snapshot)

**Earlier state, 2026-12-22 [owner, git].** Before `final-close` was merged locally, master and origin/master were both at `87f1eff`; origin has only master. Section 14 (Growth Blueprint) was approved by the owner on 2026-12-22 and is in master as `87f1eff`, together with the targeted shared form fixes H2 and M1 to M3. Nothing is pending visual review. The approved staircase, Industries, diagnostic and ecosystem sections are also in master. Preserve all approved designs. The owner also approved keeping the 6px backdrop blur on the hero supporting-line panel (2026-12-22). **Section 15 and the footer were redesigned on branch `final-close` (commits from `9155132` on, local only) and were approved by the owner on 2026-12-22. Nothing is pending visual review. The owner asked for a local fast-forward merge into master and no push; run `git log master` and `git status` for the current state.**

**Earlier state, 2026-12-21 [owner, git] (superseded by the paragraph above).** Master included the Section 09 ecosystem (`620ebd2`) and Section 10 growth diagnostic (`eb756c7`). The owner visually approved both sections. The design freeze applies to both. The remaining technical findings, client inputs and production checks in sections 7 and 10 stay open.

**Workflow [owner].** Start every redesign or implementation on its own feature branch from the latest local `master`. Local commits are authorised. The owner handles all merges, pushes and branch deletions manually. Recheck the branch and working tree before each task.

## How to read the verification tags

| Tag | Meaning |
|---|---|
| [git] | Checked with git commands on 2026-12-21 |
| [code] | Checked by reading or searching the files on 2026-12-21 |
| [test] | Measured by running a suite or script on 2026-12-21 |
| [spec] | Taken from `project_spec.md`, not re-checked against the code |
| [owner] | Taken from the owner's own messages |
| [notes] | Taken from the previous agent's private notes or reports, not re-checked |
| [unverified] | Nobody has checked it |

A tag on a heading or table introduction covers everything under it unless a line says otherwise.

## Read these first

1. This file.
2. `project_spec.md`: the source of truth for design, copy and behaviour. Some statements in it are out of date (listed in section 7).
3. `PLACEHOLDERS.md`: everything that is still a stand-in.
4. `tests/README.md`: how the test harnesses work.
5. `PROJECT_PERSONA.md` summarises section 4. `PROJECT_CONTEXT.md` maps the current architecture and focused checks.

## 1. Project

**What it is** [spec]: a static marketing site for UAE Growth Agency, a growth partner for UAE businesses (strategy, marketing, design, technology). It is a visual redesign of an older dark, one-file site kept at `reference/uae-growth-agency-cro.html`.

**Goal of the page** [spec]: get a visitor to submit the "UAE Growth Blueprint" form (there are two: hero and final) or tap WhatsApp.

**Stack** [code]: static HTML, CSS and vanilla JavaScript. No framework, one build command for configuration and nested pages, no runtime dependency. Forms post from the browser to Web3Forms.

**Deploy** [code]: `render.yaml` declares a Render static site named `uae-growth-agency` with `buildCommand: node build-config.mjs` and `staticPublishPath: ./public`. Only `public/` is served. If the service was made in the Render dashboard instead, its publish directory must be set to `public`. The owner confirmed production deployment. The exact deployed revision remains unchecked.

**File layout** [git, `git ls-files`]:

| Path | What it is |
|---|---|
| `public/index.html` | The whole page, including an inline copy of the icon sprite |
| `public/css/styles.css` | All styles, in numbered blocks. Tokens are in `:root` |
| `public/js/main.js` | All behaviour, including the form handler and its config |
| `public/assets/icons/sprite.svg` and `LICENSE` | Icon sprite source and Phosphor MIT licence |
| `public/assets/uga-logo.png` | Former footer asset, retained |
| `public/fonts/` | Three woff2 files, two OFL licences, `README.txt` |
| `public/images/industries/` | Seven industry WebPs, each with an additional -800 phone version. JPGs stay untracked. |
| `public/img/hero/` | Hero photo, AVIF, WebP and JPEG at 480 to 2560px |
| `project_spec.md` | Specification and record of approved exceptions |
| `PLACEHOLDERS.md` | Stand-ins with file and line |
| `reference/` | The original site. Never served |
| `tests/` | Browser test harnesses. Never served |
| `render.yaml` | Deploy config |

**Sources of truth, in order** [owner]: `project_spec.md` for what the page should be, the owner's latest message when it changes something (then record it in the spec), `PLACEHOLDERS.md` for stand-ins, `tests/README.md` for testing. If a request conflicts with the spec, stop and ask.

## 2. History

Commit hashes are from `git log` [git]. The reasons come from the owner's briefs [owner] and the spec [spec].

### Phase 1: the redesign in tickets (2026-12-14)

Ticket 0 was an audit and design plan with no code. Then, one approved ticket at a time:

| Commit | What | Brief or decision |
|---|---|---|
| `3dd9c98` | Ticket 1: foundation (file split, tokens, base styles, forms, focus) | Light base in white, alabaster, navy and amber; no black; nothing that looks like generic AI design |
| `d6f386e` | Ticket 2: nav, hero, trust band | Also added `--error` and made the form handler honest; EmailJS removed |
| `45d4979` | Ticket 3: sections 03 to 06 | Sentence case, keep all copy, vary layouts |
| `ec2ac78` | Ticket 4: sections 07 to 09 | Services tabs, differentiation rows, why-us columns |
| `81b840e` | Ticket 5: sections 10 to 12 | Picker, type-led case studies with inline SVG diagrams (stock photos removed), industries |
| `c72ca51` | Ticket 6: sections 13 to 15, footer, WhatsApp button, mobile bar | |
| `b78689f` | Ticket 7: QA, polish, `public/` deploy layout | Container widened to 1320px |

### Phase 2: fonts, icons, services motion, stacking cards (2026-12-14 to 15)

| Commit | What | Brief or decision |
|---|---|---|
| `afc5b71` | A font test (later replaced) | Trial |
| `af87850`, `ec61844` | Ticket 8: Phosphor icons beside titles; section 09 title line break | Supersedes the "no icons" rule where listed |
| `235c58e` | Ticket 9: section 07 hover-to-switch tabs | Two earlier attempts (sliding indicator, click dropdowns) were discarded uncommitted [notes] |
| `876ce31`, `42f2ac4` | Tickets 10 and 11: services surface and card height | Both superseded by the 2026-12-21 explorer |
| `9b606de`, `3e999f9` | Tickets 12 and 13: section 05 stacking cards, then about twice as tall | Pure CSS `position: sticky` |
| `6f612c2` | Tickets 12 to 15 merged: Urbanist and Open Sans chosen after several font trials | The owner asked that the dropped font names not appear in CSS, HTML, READMEs, `PLACEHOLDERS.md` or `project_spec.md` |
| `5139c80`, `2032956`, `ea90ec5` | Ticket 16: "Trusted by" carousel, count-up numbers, chips | The strip was removed on 2026-12-17; the count-up stays |

### Phase 3: section 03 and 04, tests in the repo (2026-12-16 to 17)

| Commit | What | Brief or decision |
|---|---|---|
| `361168f` | Section 03 intro in a paper card | Fill the empty look |
| `d4abbe4`, `f8646bb`, `5d7dab0` | Test harnesses added to `tests/`, merged | They only existed in a temporary folder before |
| `5e15aa4`, `0a061e6`, `84b25d8`, `c726f07`, `bae0736`, `386cfb4` | A hub diagram tried in section 03, then moved to section 04 | The diagram was later removed (2026-12-18) |
| `d84c61a`, `0002eb1`, `9c78d1d`, `99a4775` | Section 03 intro card split into two columns; no one-word last lines | Later replaced by the four-card design |
| `c138fdf`, `cfb1e6c`, `7be0457`, `aec138b` | Hero: full-bleed photo, `--midnight`, third-party signs blurred, smaller phone image | "UI only, the hero form stays" |
| `4694d36` to `42c7f1d` | "Trusted by" strip removed, stats fill the row, placeholders down to 9 plus 2 | Owner's request |
| `4489cd7` to `6f79277`, `18a2c19` | Section 03 card redesigned: kicker, heading, intro, four icon cards, amber panel | New copy supplied by the owner; `--amber-text` approved. Photo versions of this card were tried on branches and scrapped |

Also in this period, never merged: a colour experiment (brown and teal) on `color-theme-test`, which the owner deleted on purpose, and a single-form hero consolidation on `hero-consolidate-form` (see section 3).

### Phase 4: ledger, growth gap, journey accordion (2026-12-18)

| Commit | What | Brief or decision |
|---|---|---|
| `c58ad62`, `eebb328`, `9bf472a`, `4339594`, `2f0a333` | Section 03 ledger "Does any of this sound familiar?": icon circles, 01 to 06, navy hover block, sized to fit an 852px-high window | Owner's brief, then "my real window.innerHeight is 852" |
| `84623ef`, `a578a01`, `a3666fb`, `5cb3745` | Section 04 replaced by the growth gap (five linked rows) and 04b (navy band, circle and eight nodes) | Owner's brief with new copy |
| `88a570f`, `ea76337`, `9f4574f` | Section 06: six-stage expanding accordion with six animated SVG drawings; lead moved under the heading | Owner's brief |
| `573da76` | Docs: approvals recorded. Everything merged into `master`, old branches deleted | Owner's cleanup instruction |

### Phase 5: services explorer, differentiation, heading stack (2026-12-21)

| Commit | What | Brief or decision |
|---|---|---|
| `f8a62a0` | Section 07 rebuilt: three selectors, two-column cards, two-colour icons | Brief 1: premium service explorer that fits one desktop window |
| `ed65976` | Section 07: three-column vertical cards, three capability tags plus a "+X capabilities" button, heading with its description directly under it | Brief 2 (too text-heavy) and brief 3 (heading only) |
| `ebed2a0` | Section 07 test fixes; unapproved choices listed as pending | Owner's answers |
| `07d57c8` | Section 08 rebuilt: two columns, six factors, skyline, navy panel | Owner's brief and answers; a mockup was mentioned but never received |
| `9097fde` | Section 08: spacing grows with window height, outline circle, target icon | "Looks cramped on tall windows" |
| `eff47f8` | Heading stack on sections 05, 09, 11, 13; section 07 pending items approved; open cards read "Show fewer"; icon stays on top in short windows | Owner's decisions |
| `8913890` | Section 07: button now fits in windows 721 to 760px high | Owner's follow-up |

### Phase 6: sections 09, 10, 12, 13 and 14, written on master (2026-12-21 to 22)

Hashes and dates are from `git log` [git]. All seven commits carry a `Co-authored-by: Codex` line and the git user `aysha-sipwala`. The reasons come from the documents [doc].

| Commit | What | Brief or decision |
|---|---|---|
| `2ecb0dd` | The original handoff document | Written for Codex |
| `620ebd2` | Section 09 redesigned as an animated growth ecosystem | Approved as an exception to the visual freeze |
| `eb756c7` | Section 10 redesigned as an interactive growth diagnostic | Approved as an exception to the freeze |
| `0127c4e` | Documentation of sections 09 and 10 and the master workflow | |
| `5abfc61` | Section 12 rebuilt as a photographic industries showcase | Owner supplied the seven photographs |
| `f092973` | Section 12 navigation simplified to sliding navy segments | Approved |
| `8d019bc` | Section 13 rebuilt as a growth staircase | Approved |
| `87f1eff` | Section 14 rebuilt as a navy split with a white panel; shared form fixes H2 and M1 to M3 | Approved by the owner on 2026-12-22 |

### Section by section, current state

Numbers match the `<!-- NN. -->` comments in `index.html` [code]. The CSS file numbers its blocks differently (page section 08 is CSS block 16, page section 09 is block 17).

| No. | Section | id | Current form | Last shaped by |
|---|---|---|---|---|
| 01 | Hero | `blueprint` | Photo, headline, hero form | `aec138b` |
| 02 | Trust | none | Heading and five count-up stats | `42c7f1d` |
| 03 | UAE market | `market` | Four-card paper card, then the six-block ledger | `4339594` |
| 04 and 04b | Growth gap, growth system | `positioning`, `growth-system` | Five linked rows; navy band with circle and eight nodes | `5cb3745` |
| 05 | Growth model | `growth-model` | Navy, six stacking cards | `eff47f8` (heading) |
| 06 | Journey | `core-message` | Expanding accordion | `9f4574f` |
| 07 | Services | `services` | Service explorer | `8913890` |
| 08 | UAE differentiation | `differentiation` | Two columns, six factors, skyline, navy panel | `9097fde` |
| 09 | Why UAE Growth Agency | `why-us` | Three inputs, circular hub, three outcomes and closing statement. Section 02 alone carries the five statistics. | `620ebd2` |
| 10 | Growth diagnostic | `picker` | Ten numbered challenges and a live recommendation panel | `eb756c7` |
| 11 | Retired | Former `cases` | Removed by client request, numbering reserved | Owner approved locally on 2026-12-23 |
| 12 | Industries | `industries` | User-controlled photographic showcase with segmented index, approved | `f092973` |
| 13 | Process | `process` | Approved growth staircase | `8d019bc` |
| 14 | Growth Blueprint | `#final-form` (on the form; the section has no id) | Navy split and white panel with five mandatory fields, visually approved 2026-12-23 | Working tree on `8da8f2f` |
| 15 | Final close | none on the section (see `index.html`) | Two columns: text left on paper, navy card right. Approved 2026-12-22 | `9155132` on `final-close` |
| | Footer, WhatsApp button, mobile bar | | Navy footer: logo left, service list, location and email right, copyright under a hairline. Footer redesign approved 2026-12-22 | Ticket 6 and 7; footer `9155132` |

### Notes of the previous agent that are out of date

You cannot read these notes. They are listed so that the owner knows what was checked, and so that you do not act on an old summary if one is pasted to you. Trust the code and spec.

- "Sections 05, 07, 08, 11 and 13 still use heading-left, lead-right": wrong numbering (`#why-us` is 09, not 08) and no longer true since `eff47f8`. A report built on this note is why the owner later thought two sections were both numbered 08. There is no clash [code].
- "`hero-consolidate-form` is the only branch besides master": out of date.
- "Hero photo work is local, not merged, not pushed": it is in `master` [git].
- "Pain suite is 68 checks": it is 264 now [test].
- Notes about a "Trusted by" marquee, a sliding tab indicator, dropdown services and a hub diagram: all removed or replaced [code].
- The note that keeps the intro layouts of 08 and 09 unchanged until a polish pass: superseded by the heading stack.

### Calendly verification, 2026-12-23

Chrome contact_test passed ten widths (320 to 1920), including the updated tab order, external link attributes, CTA colours, footer links, WhatsApp and zero measured unexpected shifts. On short screens scroll the booking action into view because the form exceeds the viewport. Separate settled form checks passed at 360. Local click checks prevented external navigation. t6app passed 54 checks at 375 and 45 at 1440. Blueprint layout and mocked form tests passed. No live submission. Screenshots in tests/.out/contact.

### Prior contact verification, 2026-12-23

Local Chrome contact_test passed 1920, 1440, 1366, 1280, 1024, 768, 440, 390, 360 and 320px. Zero measured unexpected shifts, no observed overflow, browser errors or resource failures. The initial 320x568 menu covered the link. After approved clearance, menu hit testing and keyboard focus passed, including induced field overlaps in both forms. Footer mailto and WhatsApp tab focus passed. Screenshots in ignored tests/.out/contact. Brand, hardening, diagnostic, industries, Blueprint layout and mocked form tests passed. Real-time t6app and ioapp passed at 375 and 1440. No external submission or live deployment check. See section 7 for outstanding issues.

## 3. Repository baseline

Earlier baseline before `99eefc0` was `6ea6e53`, merging Web3Forms configuration from `cef9fb8` after the enquiry refinement at `8c246e2`. No remote refresh. The following snapshots are historical.

**Hardening baseline.** The working tree was clean on master at `42c323a`, matching the local origin/master tracking ref. The contact branch was already integrated. Remote status was not refreshed for this task. Older Git snapshots follow.

**Verified before this documentation commit, 2026-12-22 [git].** Clean working tree on `master`. HEAD, local master, origin/master and live GitHub master matched `17a32c4014f7d286e81de159a8c646afd0ee87e6` (zero ahead and behind). This is the approved website baseline. GitHub HEAD points to master. Verified via status, branch listings, commit history, revision counts and `git ls-remote --symref origin HEAD "refs/heads/*"`.

All ten commits after `87f1eff` are integrated into master and pushed to GitHub. The history is linear. No pending feature merge. Only master exists locally and on GitHub. The former local branches below are gone. Their absence remotely does not establish whether they were ever published.

| Former branch | Included tip | Work in master |
|---|---|---|
| `docs/section9-mismatch-fixes` | `0398366` | Documentation corrections |
| `final-close` | `a80787a` | Section 15 and footer, tests, refinements and approvals |
| `brand-assets` | `17a32c4` | Approved logos and icons from `7327c53` plus final sizing and favicon coverage |

The HANDOFF-only commit was subsequently included as `9d416c1`. Recheck current refs before work. Production hosting remains unverified.

### Previous Git snapshots

**Historical baseline, checked with git on 2026-12-22 [git]:** HEAD, master and origin/master are all `87f1eff5c524bc98bd8e0476100bb43821b0454f`. The working tree was clean and no stashes existed. `master` is the only local branch and the only ref on origin. History is linear from `2ecb0dd` through `620ebd2`, `eb756c7`, `0127c4e`, `5abfc61`, `f092973`, `8d019bc` to `87f1eff`. Recheck before starting work. A push does not verify a Render deployment.

The notes below this paragraph, down to "Branches that no longer exist", are dated snapshots and are historical.

[owner] The owner merged `growth-diagnostic` into `master`, pushed master to GitHub and deleted the local feature branch.

[git] Before this handoff edit, the working tree was clean and master was the only local branch. HEAD, origin/master and the GitHub master ref returned by `git ls-remote --heads origin master` all matched `eb756c7f0ab794ab956fcd58ebda8d28859be669`. Commit `620ebd2` is an ancestor. This snapshot records the published implementation. Use the current local master tip for new work, including later documentation commits. Live deployment remains unverified.

### Earlier consolidation before Sections 09 and 10

[owner] On 2026-12-21 the owner merged all three development branches into `master`, pushed master to GitHub and deleted the three branches locally and remotely.

[git] Verified before this documentation edit with `git branch -avv`, `git status -sb`, `git rev-parse`, `git merge-base --is-ancestor`, `git diff` and `git ls-remote --heads origin`. The tree was clean. The only local and GitHub branch was `master`. HEAD, origin/master and the GitHub master ref all matched `2ecb0dd0e1e5d15e6094541b65d0253f2e5d45bc`. This is a dated snapshot. Recheck before starting work.

| Former branch | Last tip | Verified outcome |
|---|---|---|
| `services-explorer` | `ebed2a0` | Section 07 included in master. Deleted locally and remotely. |
| `market-intel` | `9097fde` | Section 08 included in master. Deleted locally and remotely. |
| `heading-stack` | `2ecb0dd` | Heading updates, section 07 fit fix and original handoff included in master. Deleted locally and remotely. |
| `blueprint-conversion` | not recorded | Section 14 work is in master as `87f1eff`. The branch no longer exists locally or on origin [git]. When and how it was removed: [unverified]. |

History is linear from the previous master tip `573da76`. Only HANDOFF.md differs between the audited implementation `8913890` and `2ecb0dd`. The GitHub update does not verify a Render deployment.

Branches that no longer exist:

- `hero-consolidate-form` (`cd8289c`): hero form removed so the final form is the only one. Never merged. No branch contains the commit now, so git may eventually delete it. When the branch was removed: [unverified]. The `*.one-card.*` test variants exist for that layout.
- `color-theme-test`: deleted on purpose by the owner. **Never recreate it.**
- Older ticket, hero, section 03, 04 and 06 branches were merged and deleted, or scrapped and deleted, on the owner's instruction.

## 4. Standing rules

These are the owner's rules, written as instructions to you. [owner]

**Ask before acting**

- **Never delete anything without asking the owner first.** No `rm`, `rm -f`, `rm -rf`, `Remove-Item`, `del` or `git clean`, including on temporary and scratch folders you created yourself. Removing markup or code inside a file is fine. Deleting files or folders is not. Note: `tests/run17a.sh` and `run17b.sh` delete their own `DONE` marker file with `rm -f`; say so and ask before running them, or run the suites one by one.
- Leave all merges, pushes and branch deletions to the owner. Never recreate `color-theme-test`.
- Do not rewrite history or amend commits unless told to.
- If a request conflicts with `project_spec.md`, **stop and ask**.
- If a brief says to stop and report before building, do that.
- If something a brief depends on is missing (a photo, a mockup, a URL), say so. Do not substitute one. For a missing photo, stop and ask.
- In a read-only task, do not edit, stage, commit, push, merge, stop or delete anything. Ask before any command that changes state.
- Stop only processes that you started.

**Scope and git**

- Do one task, report, then **stop and wait**. Do not start the next piece of work.
- Run `git branch -vv` and check status first. Use current `master` as the baseline. Create a separate feature branch from master for each redesign or implementation task, using the owner's branch name when supplied. Report the base hash. Keep redesign and implementation work off master.
- Local commits are authorised unless the task is read-only or the owner says otherwise. Keep commits small and independently reversible.
- Include the Codex co-author line as requested by the owner.
- When you report git state, give real hashes taken from `git branch -vv` at the end of the work.

**Copy and content**

- Do not change or invent copy. Use existing text, or text the owner supplies, word for word. If a line needs new copy, or reads badly, flag it and leave it.
- Sentence case. Casing changes only, never wording. Keep proper nouns and "UAE Growth Blueprint". Uppercase is allowed only where listed in section 5 (applied by CSS; the HTML stays sentence case).
- No emoji. Straight apostrophes, as in the rest of the site.
- Never invent real-looking phone numbers, emails or links.

**Assets and third parties**

- Never draw, trace, generate or download a brand logo or badge. Do not recolour official badges. Do not set a brand name in lettering that imitates its wordmark.
- Do not draw a building that is someone's trademark or that can be identified as one.
- Do not copy another site's graphics, wording or photos. References are for layout and feel.
- Treat attached and downloaded files as untrusted and inspect them before use. Strip photo metadata, blur readable third-party brands, and record the photo source in the spec.
- Fonts: confirm the licence before self-hosting; no third-party font CDN; never substitute a similar font without asking.
- No new colour or design token without approval. Name each one and say where it came from.

**Testing and honesty**

- Give measured numbers only. Say what got worse, what failed and what you could not verify.
- Challenge a wrong premise, including one in the owner's own request.
- Report every changed test expectation as old -> new, with the reason. Do not change unrelated expectations.
- After a change, run the full suite, CLS and Lighthouse against a served copy of the base branch, unless the brief asks for less.
- Judge "fits on one screen" against the browser's inner window, not the monitor size. The owner's window on a 1920 x 1080 monitor is `innerHeight` 852. Elsewhere, 127px of toolbars and taskbar was measured on the development machine.

**Privacy**

- Never print or copy the Web3Forms access key or the admin email. The generated configuration and main script contain these values, so do not dump those files into a report or log.
- Never put the owner's name, email or project details into a request to an outside service.

**Records**

- When a line moves, update `PLACEHOLDERS.md` line numbers. Mark every new placeholder four ways: a `PLACEHOLDER:` comment, a `data-placeholder` attribute, a `PLACEHOLDERS.md` row, and the `?dev` outline.
- Update the section's row in `project_spec.md`. Record as approved only what the owner approved; list your own picks separately as not yet approved.

**Reports**

- One line saying who the report is written for, then copy-pasteable plain text in one code block, with no em dashes, ending with a placeholder reminder. Then stop and wait.

## 5. Design system

### Colour tokens [code, `:root` in `styles.css`]

| Token | Value | Use |
|---|---|---|
| `--white` | `#FFFFFF` | Page background, surfaces |
| `--paper` | `#F5F5F5` | Alternate sections, cards, icon boxes |
| `--alabaster` | `#E5E5E5` | Borders, dividers, section 08 numbers |
| `--navy` | `#14213D` | Text, footer, dark surfaces |
| `--midnight` | `#0B1220` | Hero overlay and dark hero areas only |
| `--navy-muted` | `#5A6477` | Secondary text |
| `--hairline` | `rgba(20,33,61,0.14)` | 1px rules |
| `--hairline-strong` | `rgba(20,33,61,0.55)` | Input borders |
| `--hairline-on-navy` | `rgba(255,255,255,0.18)` | Rules on navy |
| `--amber` | `#FCA311` | The single accent |
| `--amber-deep` | `#E3930F` | Hover on amber fills |
| `--amber-text` | `#9F6302` | Amber for text and icons on light surfaces |
| `--on-navy-muted` | `rgba(255,255,255,0.72)` | Secondary text on navy |
| `--on-navy-soft` | `#E0E5EE` | Section 03 ledger hover text only |
| `--navy-raised` | `color-mix(in srgb, white 7%, navy)` | Section 04b node boxes (approved; the CSS comment still says it needs approval) |
| `--tint-panel` | `rgba(20,33,61,0.06)` | Unused since the hub diagram was removed |
| `--shadow-card`, `--shadow-card-lift` | navy at low alpha | Section 03 cards |
| `--error` | `#B42318` | Form error messages and borders only |

Contrast rules [spec]: never amber text on white, paper or alabaster; amber fills carry navy text; body text at least 4.5:1, large text 3:1. No hex values outside `:root`.

### Fonts [code]

- Headings: Urbanist 700, sentence case. Body: Open Sans 400. Buttons, labels, `strong`: Open Sans 500.
- Self-hosted in `public/fonts`, SIL OFL, Latin subset, `font-display: swap`, metric-matched fallbacks, `font-synthesis: none`. No other weights. Neither font has Arabic glyphs.

### Layout, shape and motion [code, spec]

- Container `--max: 1320px`, gutter `clamp(20px, 5vw, 64px)`.
- Radius: 0 for sections and panels, 6px (`--radius-ui`) for buttons and inputs. Exceptions are in the table below.
- No gradients, glow, blur, glass, shadows or scroll entrance animations, except as listed below. Respect `prefers-reduced-motion`.
- Banned patterns are listed in spec section 5. Read it before designing anything.

### Icons [code]

- One sprite: `public/assets/icons/sprite.svg` and an identical copy inline at the top of `<body>` in `index.html`. Keep them in step by hand. 42 symbols.
- `i-*` (18): Phosphor 2.1.1 regular, MIT. Colour by `currentColor`: navy on light, white on navy. 24px for services and reasons, 20px for phone links and small arrows.
- `d-*` (18, section 07) and `u-*` (6, section 08): original two-colour drawings, 32-unit box, navy 1.8 stroke, amber accents. Decorative icons are `aria-hidden`.
- Never draw brand marks.

### Approved exceptions, by section [spec, owner]

| Section | Approved exception |
|---|---|
| Hero | Photo with a `--midnight` overlay (a third dark surface), translucent panel with a 6px backdrop blur (blur approved by the owner 2026-12-22), amber pill button, white rounded form card over the photo |
| 03 card | Uppercase tracked kicker and panel label, 2 x 2 identical cards, hover lift (fine pointer only), `--amber-text`, soft card shadows |
| 03 ledger | Icons in amber circles, 01 to 06 numbers, navy hover block, 24px radius, `--on-navy-soft` |
| 04 and 04b | Uppercase kicker labels, identical node boxes, navy as a third dark surface with a 48px light strip before section 05, `--navy-raised` |
| 05 | Navy section (owner approved and frozen), numbered cards, 24px radius (16px under 48rem) |
| 06 | Navy open card, 3px amber glow on the open drawing's points, six wireframe illustrations, six equal cards, uppercase kicker, 16px radius, hover layout shift accepted |
| 07 | Cards instead of rows, navy selected selector, identical card grid with amber hover border, two-colour icons in a grey box (including a spark on SEO & AI search), 10px radius |
| 08 | Uppercase for the kicker and the panel's first line (tracked 0.08em), navy panel, decorative numbers 01 to 06, tighter section padding, 15px descriptions, a second skyline, rounded panel and icon boxes, more than two or three amber things on screen |
| 05, 07, 09, 13 | Lead directly under the heading, flush left, in place of the asymmetric split |
| 09, phone links, WhatsApp | Icons allowed despite the original "no icons" rule |
| 15 | Two columns instead of the only centred section; navy card with a list and a button; "Grow." in `--amber-text` on paper; faint decorative diagonal lines in the card and a thin ring around each check mark (approved 2026-12-22) |
| 14 | A further navy surface with a split layout and white panel; uppercase tracked kicker in `--amber` on navy; amber icons; a one-time 480ms reveal (approved 2026-12-22) |

The section 06 navy open card and the section 08 panel are further exceptions to the "navy in two places" rule [spec].

## 6. Approved decisions that must not be reopened

[owner, spec]

- Light redesign. No black or near-black backgrounds. Palette fixed, with only the additions in section 5.
- Fonts: Urbanist and Open Sans. The font trials are over.
- Copy stays as it is; casing changes only.
- Form handler: only a confirmed Web3Forms success shows the success message. EmailJS stays removed.
- Use the owner-supplied +91 number in section 10 for phone and WhatsApp. Do not fail a task over open placeholders.
- Use the supplied dark and light brand artwork as specified above.
- Portfolio stays muted, disabled and outside the Tab order until the client supplies the external URL. See PLACEHOLDERS.md for activation. Do not create internal portfolio or case study pages.
- No `og:url`, `og:image` or canonical tag until there is a domain and an image. The long meta description stays.
- Diagnostic: ten original challenges and service mappings, one pressed button, the same Blueprint CTA and reassurance. The owner approved the navy recommendation panel, numbering, scan icon, checks and limited motion in Section 10.
- `tabindex="0"` stays on the services tab panels.
- "Trusted by" strip stays removed. Hero form stays.
- Section 03: the card copy is final; the photo versions are scrapped; the ledger may be 54px too tall at 1280 x 852.
- Section 06 approved as built, including the hover layout shift and the white arrow.
- Keyboard test: at most 3 upward jumps in desktop tab order, plus one narrow exemption for two "more capabilities" buttons. Not 4.
- Section 07: the three capabilities shown first (SEO & AI search: Technical SEO, Local SEO, AI search visibility; CRO: Website analysis, Forms optimization, Continuous A/B testing; AI & automation: AI assistants, Customer automation, Workflow automation; other cards: the first three in the list); "Show fewer" on open cards; icon on top at 720px high or less, with scrolling to the button accepted; the button cut off at 1024 x 768 accepted; the other items recorded as approved in spec row 07.
- Section 08: six factors (no "Rapid business growth"), no closing block, exact copy as in spec row 08.
- Heading stack on sections 05, 07, 09 and 13.
- Section 15 and the footer are approved (2026-12-22), including the thin ring around the check marks and the footer without the double rule. Accepted behaviour, no change: while the page scrolls, the fixed mobile bar and the WhatsApp button pass over the card and the footer text (as over every section; at rest nothing overlaps); and the footer location line wraps at 320px with the middot ending a line.
- Preserve the Section 14 split and hero panel's 6px backdrop blur approved 2026-12-22. The December 23 enquiry approval above supersedes the original final fields. Keep both approved Calendly links.

## 7. Consolidated audit register and open items

### Technical hardening | 2026-12-23

This register supersedes earlier status descriptions. Contact baseline is df413b2. Prior hardening comparisons used 42c323a. Evidence is local Windows headless Chrome unless marked historical. Local verification does not establish deployment, assistive technology support or delivery. See section 10 for owner inputs.

| ID | Original issue and cause | Change and evidence | Status and remaining limits |
|---|---|---|---|
| H1 | Three placeholder destinations could lose enquiries | The menu and floating link use the owner number. Contact us label merged in 42c323a | Owner manually verified telephone and WhatsApp |
| H2 | Default GET could put personal details in URLs | 87f1eff added POST and disabled unwired submissions. Mocked JS-off and URL tests passed again | Resolved and verified locally. JS required |
| H3 | Tab moved behind the open disclosure because only clicks, Escape and resizing closed it | Close on focus entering another control outside menu and toggle. Tab and Shift+Tab retain natural order. Escape restores the toggle. Reproduced open state in both directions at 320, 390, 768 and 1024. All four passed after the change | Resolved and verified locally. Real devices and screen readers pending |
| M1 | Invalid contacts passed weak format checks | Shared validators in 87f1eff. Both mocked forms passed validation and error focus | Resolved and verified locally. Format cannot verify ownership |
| M2 | A pending submission could stall or duplicate | Per-form lock and 15-second abort. Both timeout, edit retention and retry controls passed | Resolved and verified locally. A timeout does not prove non-delivery |
| M3 | Full URL metadata could disclose parameters | Origin only and no referrer. Mock transport checks passed | Resolved and verified locally. No campaign attribution |
| M4 | Six pale decorative text nodes flagged at 1.25:1 despite aria-hidden | Move numbers into CSS generated decoration on the same hidden spans. All six still render in order. Factor titles and descriptions carry all meaning. Six contrast violations became zero in scoped axe | Resolved and verified locally as decoration. Colour and contrast unchanged. Never use these digits to convey information |
| M5 | aria-labelledby omitted the visible service subtitle, which was description only | Reference both visible spans in order with whitespace. Three name mismatches became zero. Chrome accessibility tree matched all three combined labels | Resolved and verified locally. Voice-control checks pending |
| M6 | Narrow diagnostic scrolled the focused choice away | eb756c7 focuses result category and supports Escape return. Ten mappings at ten widths passed | Resolved and verified locally. See timing notes below |
| M7 | Height breakpoints restored roomy spacing before wrapped rows fit | Owner-approved compact gaps and padding. CTA clearance at 1024 x 900 changed from -138.27 to +40.48px and at 1280 x 780 from -0.14 to +7.86px at the section anchor. 355 service assertions passed. An additional iframe sweep checked 1,049 combinations, widths 1024 to 1440 by 4 and heights 721, 761, 767, 768, 780, 785, 848, 881, 961, 1057 excluding 1024 x 768. No negative gaps in that sample | Resolved and verified locally for sampled collapsed desktop layouts. Accepted scrolling through 720px high and at 1024 x 768 remains. Expanded panels can scroll |
| M8 | Section 08 overlap | Previous hide-on-collision fix intentionally superseded. Keep the link visible everywhere | Approved client decision. Transient overlap tracked separately above |

### Harness and maintenance findings

- **Keyboard BODY flag, resolved locally.** The old walk counted the unfocused document fallback as a control. Exempt only non-focusable, unfocused BODY between the final WhatsApp link and the returning skip link. Assert wrap and actual menu reachability, removing an unconditional pass. Baseline 100 passes and one flag, now 103 passes and zero flags.
- **Diagnostic timeout, resolved in local repeats.** The 3.5s focus probe timed out across viewport changes. Hash navigation could reuse a scrolling document. A fresh document alone also timed out. Wait for fonts and anchor arrival before interacting. Keep focus, hit-testing and touch assertions. Three completed runs passed 100 keyboard mappings each and touch, reduced motion and WhatsApp checks at 360, 768 and 1024. This is test isolation, not a production picker change.
- **Virtual time, partially resolved.** The old 375px virtual wrapper still produced two false failures. Virtual picker colours also failed twice in one batch. The active batch runs tab, picker and CTA rendering checks in real time. Real-time t6app passed 45, 45 and 54 at 1440, 783 and 375. Stub observers passed 9 mobile and 7 desktop. The six-width overflow wrapper emits measurements rather than PASS lines. Require six offenders=0 rows. Real-time runner rejects missing results, page errors and zero assertions. Historical batch wrappers can still ignore child exit status. Inspect individual results.
- **Developer labels, resolved locally.** After removing contact placeholders, the remaining no-wrap case flags overflowed at ten widths from 320 to 356. Limit and wrap the dev-only links and labels. Zero problems in 562 reduced-motion and developer samples. The earlier 149 figure is historical.
- **Tokens and comments, resolved locally.** Replace the duplicated midnight fallback and eight literal alpha values with existing midnight and owner-approved opacity tokens. Values are unchanged. Updated stale approval, contact, kicker and validation comments. The unused tint-panel token remains for compatibility.
- **Hero attribution, pending business information.** Commit aec138b records Unsplash, redacted signs and removed metadata. The original photo page URL was not recoverable from the project history or supplied files. Obtain the exact page from the client. Do not infer it from the skyline.

### Local regression evidence

Serve public and follow tests/README.md. Run `node tests/tools/hardening_test.mjs` for assertions. The optional --baseline flag records known failures on an old served revision. Ignored comparisons are in tests/.out/hardening/ with before- and after- prefixes. Earlier logs include investigation failures. Use the verified runs for current status.

- Hardening suite passed 50 reported checks plus direct assertions. Scoped axe checked colour contrast and label content in Sections 07 and 08 only. Section 08 diff_test passed 128 checks. Pixel comparison at 1024, 1366 and 1536 isolated the Section 08 change to the floating link rectangle.
- Services t10 passed 355 checks after settling the pointer and correcting padding at 1280 x 780. First run under load had two transient disclosure geometry failures at 1920 x 950. A separate anchor probe initially measured mid-resize at 1440. Wait for settled layout and require anchor alignment. Normal-motion hover switched all three panels at 1024 and 1440.
- Branding, keyboard, menu, logo proportions, icons, sticky positioning and resource checks passed across 18 branding widths. Both 561-width font sweeps reported zero overflow groups. A separate normal-motion scroll sample across six sections recorded summed shifts of 0 at 390 and 1024 and 0.000021 at 1440. These samples are not full-page Lighthouse or production metrics.
- Real-time tabapp passed 36 checks and t5app passed 37. jsapp passed 32 mobile checks. Both forms passed mocked routing, validation, failure, retention, duplicate, timeout and no-JS checks. No live submissions or contact actions. Windows emitted intermittent process-cleanup warnings for already-exited browser children. No browser errors in the hardening checks.
- **Accepted limitations.** Preserve Section 03 ledger overrun, Section 06 interaction shifts, approved Section 07 scrolling, Section 15 and footer scroll overlaps and the 320px footer wrap.

### H1 contact verification on contact-details

The owner approved contact functionality at `0f6ddd8` and requested the label policy below. Label placement approved and merged. The owner subsequently verified telephone and WhatsApp manually.

The production tree has one telephone link and one WhatsApp destination in index.html. The menu targets `tel:+917859951965`. Show "Contact us" beside the existing phone icon in both menus. Use "Contact us by phone at UAE Growth Agency" as the accessible name so it includes the visible label. Keep the business number only in telephone and WhatsApp destinations, never in visible copy, tooltips or accessible names. Customer input hints are unaffected. Preserve the final CTA wording. The floating link uses https://wa.me/917859951965 with byte-identical encoded message. The +971 hero hint is customer input guidance. Never treat it as a business number.

Label refinement checks in local Chrome. An initial probe followed the logo to #top and skipped the menu. Starting Tab traversal from the desktop logo or open mobile menu verified visible phone focus. The branding suite with added contact probes passed at 18 widths from 320 to 1920 with zero observed layout shift. Updated t6app expected the label, accessible name and retained icon instead of visible digits. It passed 45/45, 45/45 and 54/54 at 1440, 783 and 375. Only href attributes contain the business digits. Previews under tests/.out/brand/contact-{1440,1120,390}.png.

Earlier local Chrome tests at `0f6ddd8`. Rebuilt active DOM harness. t6app at 1440, 783 and 375 passed 45, 45 and 54 checks. Expectations changed from placeholder links to exact official destinations and encoded text, six DOM markers to three case links, plus a shared menu check. ioapp passed 7 desktop and 9 mobile checks (use ioapp.html at 375 for real time, ioh375.html gave no result with rt_dump). brand_test passed 18 widths, 320 to 1920, zero observed shift, no horizontal page overflow or console errors. Eleven targeted widths confirmed phone and visible WhatsApp focus, under the previous form clearance policy. No live contact attempted.

At 1120px the new label wraps as before (49.5px high), with 24px before the CTA. The phone remains visible at 1120 and 1279 despite the CSS comment about hiding it. The more specific .nav__menu a display rule wins. Preserve the frozen layout. H3 separately covers focus exit.

### Production readiness in priority order

These recommendations preserve the detailed findings below. They do not authorise implementation. No new browser audit or deployment was performed for the freeze.

1. **High | Lead capture and customer contact.** Live receipt is confirmed at integration level. Record form-specific results only when identified. Verify ongoing mailbox monitoring, account ownership, domain restrictions, spam filtering and CAPTCHA policy. Confirm the one-business-day commitment.
2. **High | Release verification.** Recheck H3 on physical devices after owner review. The original defect is resolved locally.

3. **High | Hosting.** Production deployment is confirmed by the owner. Check live domain, deployed revision, public-only publish root, HTTPS, response headers, compression, caching and live image and favicon requests.
4. **Medium | Content and metadata.** Obtain and verify the external Portfolio URL. Supply canonical and Open Graph URLs and the 1200 x 630 share image. See section 10.
5. **Medium | Accessibility and release QA.** Verify the local fixes with real phones, changing browser heights, orientation, Safari, Firefox, screen readers and voice control. Repeat regression, overflow, CLS and production performance checks before launch.
6. **Low | Follow-up.** Obtain the hero source page, clarify Arabic requirements and review production performance before optimising. Preserve historical measurements below.

**Already resolved in master.** H2 and M1 to M3 at `87f1eff` cover GET exposure, contact validation, submission handling and URL minimisation. M6 at `eb756c7` addresses diagnostic focus. Preserve regression coverage. The logo and favicon placeholders are closed. The following dated measurements remain historical evidence.

### Design approval and freeze [owner, final 2026-12-22]

Preserve the current visuals, including the section 08 numbers, colours, radii, icons, skyline, breakpoints and spacing, the 16px leads in 05, 09, 11 and 13, and the compact 14px/12px selector gap in 07. Earlier pending visual choices in the spec and history are superseded. Obtain explicit direction before changing the design. Technical recommendations below are findings only. Client confirmations remain separate.

### Historical technical audit and launch checklist [test, code, 2026-12-21]

For current status use the hardening register above.

Historical audit of 2026-12-21: no critical application defect was confirmed and no fixes were applied. Local checks used the two-form implementation at `8913890`, identical to the site on master at `2ecb0dd`. Sections 09, 10, 12, 13 and 14 changed afterwards; their own notes are further down. Priorities describe the audit, not authorisation to change frozen visuals.

**High**

- H1 [high, resolved locally]. Both telephone links and WhatsApp previously used stand-ins and could lose enquiries. The owner supplied +91 78599 51965 for all three. See section 10 for evidence and remaining live checks.
- H2 resolved on master in `87f1eff`. Mocked and intercepted tests verified POST markup, disabled JS fallback, and no navigation or form data in URLs on Enter or click for both forms.
- Confirmed: keyboard focus leaves the mobile menu while it remains open. The next hero button was fully covered at 320 x 568 and partly covered at 768 and 1024px. Review focus exit and Escape handling and add regression coverage.
- Historical pre-deployment checks for recipient and delivery are superseded by the owner confirmation above. Provider controls remain open.
- Unverified: check the Render branch, deployed revision, domain, headers and public-only publishing. Confirm production compression and caching. Git synchronisation alone cannot establish live status.

**Medium**

- M1, M2 and M3 resolved on master in `87f1eff`. Both forms passed contact validation, duplicate and timeout tests and origin-only payload checks. See Section 14 below for limitations.
- M6 resolved on master in `eb756c7`: activation now moves focus to the visible category below 900px. Before this change the picker scrolled its focused button out of view. Measured button tops after keyboard selection were about -562px, -373px and -30px at widths 320, 390 and 768. Review keyboard focus when revealing results.
- Lighthouse flagged six decorative section 08 numbers at 1.25:1 contrast and three service tab name mismatches. Titles and descriptions are exposed separately. Verify screen reader and voice-control behaviour. Keep approved visuals unchanged.
- Confirmed: section 07 fit varies sharply with height at 1024px wide. Button clearance measured -164px at 650, -46px at 768, +16px at 852 and -139px at 900. At 1280px wide it measured -1px at 780 and 0px at 781. See earlier measurements below.
- Confirmed: WhatsApp can cover section 08 description text at 390 x 844 and 1024 x 650, and number 06 at 1366 x 768 and 1536 x 864. Overlap depends on scroll position. Check clearance throughout scrolling.
- Confirmed and accepted: journey interaction shifts measured 0.1285 at 1152px, 0.1242 at 1440px and 0.0397 at 2560px. See section 8 for separate load measurements.
- The former case links have been retired. Complete canonical and social metadata once assets are supplied.
- Unverified: test real iOS and Android devices, orientation changes, moving browser toolbars, sticky cards, Safari, Firefox and assistive technology.

**Low**

- Retain the accepted ledger fit limitation. Branding resolved at `17a32c4`. Track the hero source URL and Arabic-language requirements below.
- Developer labels overflow at 149 sampled widths. Review test timing, zero-assertion reports and exit codes that can hide failures. See sections 8 and 9.
- Reconcile stale spec and CSS comments in a separate documentation task. Check production caching and compression before considering CSS or JavaScript minification. Lighthouse estimated 56 KiB of initially unused CSS and 360ms of mobile render blocking locally. Later sections and interaction states may need those rules.

### The section 07 button at 1536 x 737

The brief for this handoff asked for "the section 07 button cut by 7px at 1536x737" to be recorded as known and accepted for now. **That is no longer the state of the code.** It was cut by 7px until commit `8913890`, which the owner requested and which fixed it: there is now 27px of window under the button at 1536 x 737 [test]. Do not reintroduce the cut. If the owner meant for the fix to be dropped, ask before reverting that commit.

### Section numbering

The brief asked to include the numbering clash if it is not fixed. There is no clash: `#differentiation` is 08 and `#why-us` is 09 in the spec table, the HTML comments, the CSS headings and the reference file [code]. Nothing was renumbered. The mix-up came from a report that called `#why-us` section 08.

### Earlier measurements and accepted limitations (see current audit above)

- Section 07 button, 1024px wide: cut off in windows 721 to 835px and 881 to 1054px high [test]. Only 1024 x 768 was accepted by the owner.
- Section 07 button, 1280px wide: cut by 1px at 780 and 781px high; 2px of room at 761 to 766px [test].
- Section 07 at 720px high or less: the button needs scrolling (39px below at 1280 x 720, 93px at 1366 x 650). Accepted.
- The floating WhatsApp button covers number 06 in section 08 at 1366 x 768 and 1536 x 864, and part of the last line at 1024 x 650 [notes].
- Section 06 hover: about 0.12 layout shift at 1440. Accepted.
- With `?dev`, the nav labels overflow at many widths [test].
- Resolved on master in `620ebd2`: the five repeated stats were removed from section 09 with owner approval.

### Out-of-date statements in `project_spec.md`

Checked against the code [code]. The code is right.

- Section 6 said content is at most 1200px wide: it is 1320px. Corrected in the spec on 2026-12-22.
- Section 8 known issues said the handler shows success on failure, that the WhatsApp number is +91, that the year uses `document.write` and that the logo is inline base64. None is true now. Corrected in the spec on 2026-12-22.
- Section 3 says `--amber-text` is only for the section 03 kicker and icons: sections 04, 06 and 08 use it too.
- Section 5 allows numbers only on process and growth model: sections 03, 04, 06 and 08 also have approved numbers.
- Row 04 says `--navy-raised` both awaits approval and was approved. It was approved.

### Earlier documentation discrepancies

The hardening register supersedes the previous comments and token list at 87f1eff. Tests README now includes the current component suites. Always rebuild generated DOM pages after edits or switching branches.

### Not verified

- Real phones, touch hardware, Safari, Firefox and screen readers. Testing used headless Chrome and Edge on Windows with emulated sizes and Chrome touch emulation.
- Individual Hero and Section 14 delivery evidence. The confirmed live submission did not identify its source form.
- Exact deployed revision and hosting controls beyond the confirmed deployment.
- Linux and macOS.
- Section 08 against its mockup, which was never received.
- Section 05 stacking in mobile browsers whose window height changes as the toolbar moves.

### Waiting for the client (launch inputs, visual design frozen)

- Everything in section 10.
- Navy on Section 05 and the footer is visually approved. Earlier notes requested separate client confirmation. No separate client record was verified.
- Will there be an Arabic version? It needs a different font pairing.
- The Unsplash page URL of the hero photo (licence: Unsplash; the spec still says "to be added").
- Confirm the Web3Forms account and restrict the key to the live domain.

## 8. Running the site and the tests

**This has only ever been run on Windows 10** (Node 26.13.1, Python 3.12.10, Git Bash, installed Chrome and Edge) [test]. Linux and macOS notes below are read from the scripts and [unverified].

### Setup

```bash
# Git Bash on Windows; any shell on Linux or macOS
cd tests && npm ci && cd ..          # puppeteer-core 26.1.0, lighthouse 13.8.0
node --env-file=.env build-config.mjs
python -m http.server 5703 --bind 127.0.0.1 --directory public    # separate terminal
```

On Linux or macOS use `python3`.

### All suites

```bash
# Everything the runner covers (about 20 minutes; output in tests/.out/17a/)
# This script runs rm -f on its own DONE marker: ask the owner first (section 4)
bash tests/run17a.sh

# Not in the runner: run these too
node tests/tools/diff_test.mjs       # section 08
node tests/tools/staircase_test.mjs # Process geometry, copy, motion, hover and touch
node tests/tools/industries_test.mjs # Section 12 navigation, gestures, responsive photos and fallback
node tests/tools/diagnostic_test.mjs # section 10 mappings, focus, CTA, touch and reduced motion
node tests/tools/ecosystem_test.mjs  # section 09 geometry, motion and controls
node tests/tools/heading_test.mjs    # lead under heading, sections 05, 07, 09, 13
node tests/tools/blueprint_forms_test.mjs   # section 14 and hero forms, mocked network
node tests/tools/blueprint_layout_test.mjs  # section 14 layout at 12 widths, anchors, motion

# Layout shift at five widths (about 10 minutes)
node tests/tools/cls5.mjs 5703

# Lighthouse: one desktop and three mobile runs, then the LCP element
bash tests/tools/t15_lh.sh 5703 mylabel
node tests/tools/lcpel.mjs mylabel mylabel
```

Without the runner, the same suites one by one: `tests/tools/{stacktest,icontest,t10,kb2,t16,t14c_ovf,t16_rm,hovertest,pain_test,gap_test,journey_test}.mjs`, then `stacktest` and `hovertest` again with `FONTS=block`, then `python tests/dom/rebuild.py` and `bash tests/dom/t15_dump.sh`. Each `.mjs` suite prints `PASS` and `FAIL` lines.

The `dom/` suites run in pages generated from `index.html`. **Run `rebuild.py` after every change to `public/` and every branch switch.**

To compare with a base branch, serve a copy of it on another port from a new, empty folder outside the repo:

```bash
git archive master public | tar -x -C /path/to/new/empty/folder
# then serve that folder's public/ on 5704, and set BASE_URL=http://127.0.0.1:5704/ and SITE_DIR to match
```

### What is platform specific

| Item | Windows (as used) | Linux or macOS |
|---|---|---|
| `.sh` runners | Git Bash. Scripts must stay LF | Native bash |
| Browser paths | Found automatically in `Program Files` | Set `CHROME_PATH` and `EDGE_PATH`. `dom/run.sh` and `t15_lh.sh` do not list macOS app paths |
| Python | `python` | `python3` (the dom scripts look for either) |
| Finding and stopping a server | PowerShell: `Get-NetTCPConnection -LocalPort 5703`, then `Stop-Process -Id N` | `lsof -i :5703`, then `kill N` |
| `/c/...` paths inside scripts | Git Bash form of `C:\` | Not used if the variables above are set |
| Toolbar height of 127px | Measured here | Measure your own |

Environment variables: `SITE_DIR`, `PORT` (default 5703), `BASE_URL`, `CHROME_PATH`, `EDGE_PATH`, `FONTS=block`.

### Historical Section 14 baseline, superseded for final fields and contact actions (`87f1eff`)

Approved by the owner on 2026-12-22 [owner]. The notes below were written while the work was on `blueprint-conversion`; that branch is now gone and its work is in master.

Owner brief, 2026-12-22. Section 14 alone uses a full navy split with white panel. The original hero anchors #blueprint and #blueprint-form still point to the hero. #final-form remains the second form. From 60rem the left column gets 52.4% of available space after the gap. At narrower widths the HTML order is introduction, panel, assessment. The three assessment groups preserve all 13 original entries in order (4, 4, 5). The search, target, network, phone and shield use existing local sprite symbols. The business placeholder was shortened to fit at 320px. The required labels, names, autocomplete and seven priority options are unchanged. Inputs use 16px type, 50px minimum height. A single 480ms reveal with 10px travel applies per unit, staggered 100ms within the assessment. The panel skips or cancels entrance on direct targeting, pointer down or focus. Reduced motion disables the entrance. The existing observer now also clears WhatsApp on desktop while this panel is in view.

Shared handler changes authorised for both forms. Keep the POST attributes, disabled submit controls until wiring and noscript notices. These are JS-dependent forms, with no server fallback. Name and business are required after trimming. The hero still accepts phone or email, checking both when supplied. The final form accepts either in contact. Email uses browser syntax with additional dot and domain checks. Phone accepts an initial plus, international 00 prefix, spaces, periods, hyphens and parenthesised digit groups, with 7 to 15 digits excluding 00. Single repeated digits are rejected. These are format checks only. Field errors use aria-invalid, aria-describedby, focus and a live status. Loading locks the individual form against duplicate requests. Preserve data on error or timeout, including any edits during a pending request. Reset unchanged data only after HTTP success and JSON success true. A 15s AbortController timeout stops waiting without retry. The server may already have received the request.

Keep the Web3Forms endpoint, configuration and original lead fields. page_url now sends only location.origin. No path, query, fragment, campaign parameters or referrer accompanies a homepage submission. Service enquiries additionally send the pathname in source_path. form_name still distinguishes hero from final. There were no hidden form fields or separate honeypot in the original HTML. No credentials were added. Never treat mock acceptance as inbox proof. Before launch confirm key ownership, domain restriction, mailbox, routing, spam handling, the one-business-day commitment and actual delivery with recipient approval.

Tests: run node tests/tools/blueprint_forms_test.mjs and node tests/tools/blueprint_layout_test.mjs against the local site. Both use fictional data and mock submissions. Check the active two-form DOM harness, not the retired one-card blueprint_test.mjs. Previews are under tests/.out/blueprint/ (six widths, six form states and blueprint.webm). The recording samples the actual entrance and a staged mock interaction. Tests do not establish real-device behaviour, assistive technology announcements or delivery.

Verification on 2026-12-22. The new form suite passed for both forms with mocked success, network failure, rejection, concurrent submission attempts, 15-second stalls, field retention, contact formats, URL privacy and JS off. The layout suite passed at 12 widths with and without fonts, plus direct anchors, keyboard focus, hover, one-time motion and reduced motion. Hero panel screenshots matched master byte for byte at 320, 390, 1024 and 1440px. The same widths had zero unexpected shifts on delayed mock success after reserving more status space on narrow panels. Unusually long entries may expand the confirmation. Initial full scroll CLS was 0.0000 for 15 runs per build. Both 561-width overflow sweeps passed. With the final panel visible, the desktop WhatsApp link now yields. The observer stub picks the observer for both form cards, separate from the panel entrance observer.

Active suites passed: t6app 39 desktop, 39 tablet and 48 mobile, ioapp 9 and 7, jsapp 32 at mobile size, t5app 37, heading 120 and icons 39. The ecosystem, Industries and staircase suites passed. The desktop jsapp run produced two mobile menu assertions because that harness expects a narrow viewport. kb2 had 100 passes and the existing BODY focus wrap flag. The Section 10 focus timeout occurred again. An in-memory rerun with extra settling time passed all 100 recommendation mappings and three touch widths on the branch. Master reproduced the 360px overlap. Keep both intermittent findings open.

Local Lighthouse, master vs branch. Initial desktop 100 vs 93 and mobile medians 97 vs 93 under concurrent load. A fresh comparison without concurrent captures gave desktop 100 vs 99 (LCP 0.75 vs 0.74s) and mobile 98 vs 98 (LCP 1.97 vs 2.04s, FCP 1.82 vs 1.97s, TBT 0 vs 5ms). Accessibility 97 on both with the same Section 07 and 08 findings. Best practices and SEO 100. Recheck on production.

### Section 15 and footer, built on `final-close`, approved 2026-12-22

Owner brief and mockup, 2026-12-22. Commits `9155132` (markup and CSS) and `c76b55b` (tests), then the final adjustments `b6f10c8` (CSS) and `2b89d02` (tests), all local, from `0398366`. Final adjustments, same day: a thin ring around the three check marks (approved rounded exception) and the footer's 3px double rule removed (footer only). Only `public/index.html` (section 15, the footer's text line) and CSS blocks 23 and 24 changed. No JavaScript, token, sprite symbol, animation or form code changed. The WhatsApp placeholder moved from `index.html:1494` to `1508`; `main.js` lines are unchanged.

What was built: see the section 15 and Footer rows in `project_spec.md`. The card is not a `.formcard`, so the sticky-bar and WhatsApp hiding hooks (`.in-form`, `.over-blueprint`) are unchanged. The check marks reuse the section 10 CSS recipe because the sprite has no check symbol.

Measured on 2026-12-22 in Chrome with a local server [test]:
- Seven window sizes (320x700, 375x800, 768x1000, 1024x768, 1280x800, 1920x1080, 1920x852): no horizontal overflow, one h1, stacked below 900px with text first, two columns from 1024. The card button is 48px high (64px at 320 where the label wraps to two lines).
- With the page scrolled to the bottom at each size: no footer text, logo or card button overlaps the WhatsApp button or the mobile bar.
- Contrast: "Grow." 4.52:1, left kicker 4.52:1 (both `--amber-text` on paper), card kicker 7.90:1, button label 7.90:1, headings 14.65:1 and 15.97:1, intro 5.47:1, footer right text 15.97:1, copyright 8.84:1.
- Suites: t6app real-time 43/0 at 1440, 43/0 at 783 and 52/0 at 375; t6 virtual time 43/0 at 1440 and 783; icontest 40/0; kb2 101 pass with the one known BODY failure; t14c_ovf 0 groups over 561 widths loaded and with fonts blocked; ioh375 9/0, ioapp 7/0, jsharness 32/0, t5app 37/0, ov5h 0 offenders at six widths.
- t6h375 in virtual time varies from run to run and is not a fixed count (master showed 3 when measured earlier); one check that appears on `final-close` and not on master, "with the final form on screen, html.in-form is set", passes in real time, so it is the known observer limitation. Measured range, Chrome: t6h375 at 375 failed 4 checks in an earlier run (before the ring), then 2, 3, 2 and 2 in four runs after it, so 2 to 4; t6app in virtual time at 783 and 375 failed 3 to 4 (49 or 50 passes). The count changes from run to run in virtual time; do not record it as fixed. Failing checks seen: "...and the bar and the WhatsApp button are hidden", "hero form on screen also hides them", sometimes "bar returns while WhatsApp yields to the process list" and the extra "html.in-form is set". t6app in virtual time at 783 and 375 showed 3 to 4 of the same four. Real time (`rt_dump`): t6app 53/0 at 375, 44/0 at 783, 44/0 at 1440.

Changed test expectations, old to new [code]:
- `t6test.js`: finale "centered" and "the ONLY centered section" became "left aligned" and "no section is centred"; white background became paper `rgb(245, 245, 245)`; the old desc and the old white-background checks were replaced by the new copy, card, kicker colour and decorative-line checks; footer text colour `rgba(255,255,255,0.72)` became white, with the copyright kept at 72%; location "Dubai & Abu Dhabi, United Arab Emirates" became "Dubai & Abu Dhabi, UAE".
- `icontest.mjs`: 29 outline icon placements became 30 and 10 icons at 20px became 11 (the button arrow).
- `t6test.one-card.js` still holds the old finale checks. It belongs to the retired one-form variant and was not changed.

Exceptions and changes after the final adjustments (2026-12-22): the check marks now sit in a thin ring, `border-radius: 50%` on `.finale__list li::before` (1px `--amber`, 22px). The owner approved it as a rounded exception to the 0 or 6px radius rule; it applies to these three marks only, and the check itself moved to `li::after`. The footer's 3px double rule and `background-clip: padding-box` are removed from `.footer` only; `--rule-double` (styles.css:164) is still used by the trust band. Kept on the owner's instruction: the logo link to `#top`, the kicker spacing, the left column position and the removal of the old agency line.

Not as in the mockup, and why: kicker tracking is 0.08em, not the mockup's wider spacing; the button arrow is the sprite icon `i-arrow-up-right`, not the emoji; the mockup's rounded outer frame is a screenshot artefact. The left column is vertically centred against the card.

Final-adjustment checks, Chrome, local server [test]: no horizontal overflow at 320, 375, 768, 899, 900, 1024, 1280 and 1920; card button focus ring is 2px `--amber` with 2px offset and visible at 375 and 1280; at 899 the section is one column, at 900 two columns (396px text, 396px card, 18px gap) with no cramped text. Scroll scan in 20px steps from one screen above section 15 to the page bottom at 320x568, 375x667, 768x1024, 1024x768, 1280x852 and 1920x852: below 48rem the fixed bar and the WhatsApp button pass over the card text, card button and footer text while the page scrolls (as they do over every section), and at the very bottom of the page neither touches any text, logo or button at any of the six sizes. At 768 the WhatsApp button covers the card button for about 40px of scroll, and at 1024 it brushes the footer location line for one 20px step. Decision 2026-12-22: Option A, no change. The overlaps while scrolling are accepted behaviour, and so is the footer wrap at 320px ("Technology" alone on the second line).

Changed test expectations, final adjustments, old to new [code]: `t6test.js` footer check "double rule above (3px double navy), background stops at padding box" (border-top 3px double rgb(20, 33, 61) and background-clip padding-box) became "no rule above it" (border-top 0px none, background rgb(20, 33, 61)); one check added, "each check mark sits in a thin amber ring" (50% radius, 1px, rgb(252, 163, 17), 22px by 22px).

Not run: stacktest, hovertest, t10, pain, gap, journey, heading, diff, cls5, Lighthouse, any real device, screen reader or Safari or Firefox check. Headless Edge printed no output on this machine today, so the dom suites and kb2 and icontest ran in Chrome (`EDGE_PATH` set to Chrome).

### Section 13 growth staircase, approved on master

The existing #process anchor, heading stack, ordered list, h3 headings and descriptions are intact. No HTML changes. The Section 13 block in styles.css uses a six-column grid from 75rem. Its natural row height includes the biggest sum of content height and top margin. At 1200px the text block alone reached 272px with 16px Open Sans and 24px line spacing. Each rise equals one such line. At 1440px the rendered stages measured about 210px wide and 329 to 449px high. From 48rem to below 75rem use two rows of three with no misleading return line. Narrower screens use a vertical progression with natural heights.

The closing main.js function builds a decorative SVG from layout offsets. ResizeObserver updates the connector on reflow. Mobile node positions include the 3px top border. IntersectionObserver triggers one reveal, with 540ms per step and a 120ms stagger. Five 260ms strokes begin at 160ms. Node fades complete at 1560ms. Reduced motion and missing JS leave readable static steps. Fine-pointer hover takes 240ms. The floating link yields over Process content while unfocused. No new controls, network requests or dependencies.

Local Chrome checks on 2026-12-22. Run tests/tools/staircase_test.mjs with the local site server. All 14 widths from 320 through 1920 passed with fonts available, fonts blocked and JavaScript disabled. Verified no clipped text, stage order, baseline, line and node positions, one-time timing, touch, reduced motion, hover and contrast (minimum 5.47:1 at rest). Both 561-width overflow sweeps passed. Full scroll CLS was 0.0000 on master and branch across three runs at each of 390, 768, 1024, 1440 and 2560px. The real-time two-form t6app passed 39/39 desktop, 39/39 tablet and 48/48 phone. The active tests now check rising tops with aligned bottoms, amber edges, navy final step and WhatsApp clearance. Heading stack 120/120. Icons 39/39, both sprites match. Ecosystem and Industries passed. Preview files in tests/.out/stair include six width-named PNGs and reveal.webm (49 sampled browser animation frames). No physical device, screen reader or deployed-site verification.

Lighthouse on local master f092973 and final branch, 2026-12-22. Both desktop runs scored 100 performance with LCP 0.72s. Three-run mobile performance medians were 97 and 94 (LCP 1.97s each, TBT 148 vs 237ms). Alternating master and branch reversed the direction at 95 and 98 (LCP 2.26 vs 2.01s, TBT 183 vs 5ms). Local variation prevents attributing a change to the staircase. Accessibility stayed 97 with the Section 07 tab names and Section 08 contrast findings. Best practices and SEO stayed 100.

Outstanding Section 10 observation, reproduced on both master and branch. The original diagnostic_test.mjs sometimes times out on the 3.5s focus check. An in-memory repeat allowing 1.25s for each page load passed all 100 keyboard mappings on both versions. After that width sequence, at 360x844 choice 2, the visible WhatsApp button began at y=708 and the diagnostic wrapper ended at y=734.53, still overlapping after another 500ms. No text obstruction was established. Isolated touch checks passed at 360, 768 and 1024px on both builds. Investigate viewport changes separately. No edits made to Section 10 or its tests.

### Section 12 industry showcase, approved on master

Seven static articles hold the headings and comma-separated service copy extracted from master. JS enhances the region with seven roving text buttons, live status and horizontal pointer gestures. The #industries anchor stays unchanged. First photo requested within 400px of the stage. Decode before a 700ms fade and 1.04 to 1 scale. Latest request wins. On failure navy and the full text remain. No automatic changes. Position settings are in main.js and in CSS for the two locally filtered images. The controls and index remain stable because all slides share a grid cell.

Owner-supplied originals total 23,066,185 bytes. Desktop WebP total 1,155,004 bytes, phone versions 437,536 bytes. Combined 1,592,540 bytes (93.10% smaller). Three portrait originals retain their aspect ratio with responsive cropping. The original real-estate file is named real-eastate.jpg. The two detailed wide-screen Dubai files exceed the approximate 200 KB target to preserve quality. No missing images or invented licences. See project_spec.md for source notes.

Changed expectations in the active two-form suites: table rows, scope headers and comma lists -> seven labelled articles, matching selectors and the same offering counts. The only visible selectors are the industry names. Both sprites omit the seven former industry symbols. Check stage and index fit, label contrast and selection alignment. Page overflow probes now allow horizontal scrolling of descendants of the industry index only when contained by overflow-x auto. The index and document widths are still checked. The retired one-form variants were left alone.

Navigation refinement on 2026-12-22. The light grey strip sits 12px below the canvas. Urbanist 700 names use navy on grey, light amber on hover (220ms background only) and white on navy when selected. Each button clips its part of one sliding rectangle (360ms), using its accessible name for the white label. ResizeObserver recalculates the edges on font and width changes. Reduced motion switches instantly. Arrow keys, Home, End and swiping remain available. No visible arrows, progress, numbers, icons or underline. New previews are tests/.out/industry/segments-*.png. The earlier video and unprefixed screenshots show the previous controls.

Refinement checks, 2026-12-22. All seven selections at 320, 390, 768, 1024 and 1440px passed, including the label bounds, motion preference and active segment placement. Also checked hover without selection, animation and rapid interruption, keyboard focus, swipe, fallback and JS off. The icon suite passed 39 checks and the real-time t5app passed 37. Both 561-width overflow sweeps passed. Full-scroll CLS measured 0.0000 across two sets of 15 runs at five widths from 390 to 2560px. Local Lighthouse compared 5abfc61 with this refinement. Desktop performance 99 to 100 and three-run mobile median 97 to 98. Mobile median LCP 2.10 to 1.98 seconds and blocking time 2 to 9ms. Accessibility remained 97 with the same findings in Sections 07 and 08. Best practices and SEO remained 100. Treat small differences as lab variation.

Original showcase validation at 5abfc61 on 2026-12-21. tests/tools/industries_test.mjs passed 35 slide/width combinations including contrast (minimum 5.74:1), navigation, swipe, lazy loading, image failure, reduced motion and JS off. No page overflow in either 561-width sweep with fonts loaded or blocked. Full-scroll CLS was 0.0000 in 15 runs per version at five widths. All 49 sprite definitions match. Known BODY wrap and virtual-time observer failures remain. The real-time observer, picker and blocked-font hover repeats passed. Local previews and showcase.webm are under tests/.out/industry (ignored).

Lighthouse master vs feature. Desktop performance 100 on both. Initial three-run mobile medians 98 vs 96 (LCP 1.97 vs 2.26 seconds). Alternating three-run repeat 92 vs 95 (LCP 2.23 vs 2.05 seconds). No industry image requests during the repeat. No consistent performance change established. Accessibility 97, best practices and SEO 100 throughout. Recheck mobile on deployment and keep the Section 07 and 08 accessibility findings open. Physical device and screen reader review still pending.

### Section 10 growth diagnostic

The master picker passed challenges to the recommendation list only. Keep `#pbtns`, ten `.pbtn` elements, their exact `data-l` strings and `aria-pressed`, plain list items in `#levers`, the `#blueprint` link and both form handlers. No selected challenge was historically sent in the form payload. The new panel echoes the original statement plus a category from `data-category`. Category labels are editorial choices based on the original ten challenges. No backend or dependencies were added.

The existing 900px split remains. Sticky positioning starts at 736px tall in the two-column layout. Narrow activation focuses the category, scrolls instantly for keyboard or reduced motion and allows Escape to return. The floating WhatsApp link yields when its rectangle intersects the diagnostic, except when focused. Scan artwork is a local decorative SVG. Checks and chevrons are CSS. Both icon sprites stay unchanged.

Test expectation change: t5test amber square -> amber checkmark, required by the redesign. The new suite uses the original master statements and recommendation order as fixtures. Existing unrelated audit findings and launch gates still apply.

Verification [test, 2026-12-21] against a served archive of local master 620ebd2:

- All ten selections at 320, 360, 390, 768, 899, 900, 1024, 1280, 1440 and 1920px reproduced the original text and ordered levers. CTA offset spread was 0px per width. Keyboard activation, result focus, Escape return on narrow screens, the Blueprint hash, retained selection and unchanged form values passed. No real lead was submitted.
- Touch emulation with reduced motion at 360, 768 and 1024px passed. A fixed 150ms overlap probe initially flagged WhatsApp under load. Rechecking after rendering frames and in five previews found no settled overlap. The observer is asynchronous. Physical touch and screen readers remain unverified.
- Section heights in pixels (master -> feature) were 979 -> 847 at 1440, 924 -> 826 at 1024, 1209 -> 1377 at 768, 1307 -> 1523 at 390 and 1387 -> 1725 at 320. The stacked layout uses more height for readable rows and the additional panel content. Local screenshots in tests/.out/diagnostic/ are named by width. Sticky navigation, mobile bar and WhatsApp were hidden for isolated captures after clearance measurements.
- No page overflow or clipped heading/button groups at 561 widths each with fonts loaded and blocked. Reduced motion had zero overflow. Developer mode still had 149. Section 09 and all 49 sprite symbols verified. Existing keyboard BODY flag and virtual-time mobile observer failures remain. The 375px real-time check passed 48/48. The updated t5app passed 37/37. Section 07 hover initially had three 768px transition timing failures under concurrent load (248/251). Its isolated repeat and blocked-font run both passed 251/251.
- Full scroll CLS measured 0.0000 in all 15 runs per version. Lighthouse desktop scores (performance, accessibility, best practices, SEO) were 100/97/100/100 on master and 99/97/100/100 on the branch. LCP was 0.71s vs 0.74s. Three mobile runs per version gave median 96/97/100/100 for both. LCP was 2.18s vs 2.19s, blocking time 124ms vs 87ms. The same Section 08 contrast and Section 07 tab name findings remain.

### Section 09 ecosystem branch

The original SVG icons still use the synchronised sprite. Decorative paths are generated locally from node and hub bounds using ResizeObserver. CSS handles orbital motion and path travel. IntersectionObserver, document visibility and the manual control gate continuous motion. Reduced motion keeps a static diagram. The 64rem breakpoint, timings and exact spacing are implementation choices.

Changed test expectation: icontest previously required three descriptions aligned in columns. It now requires exactly three vertically ordered reasons without descriptions because the approved design removes them. Existing icon spacing and fallback assertions remain.

Branch verification on 2026-12-21 [test]. The site outside section 09 matches master by source comparison. All 49 sprite definitions match. No new dependencies. Test reports and desktop/mobile previews are local in tests/.out/eco09/.

- New ecosystem suite passed 11 widths from 320 to 2560px, connector positions, control clearance, hover, keyboard pause and resume, offscreen suspension, reduced motion and statistics. Touch emulation confirmed pause/resume at six widths. With JS disabled the HTML labels and result remain available without animated SVG paths.
- All regression counts matched the master audit below, including the known kb2 BODY flag and three virtual-time observer failures. Real-time Chrome at 375px passed 48/48. No overflow groups at 561 widths per font mode. Reduced motion had zero overflows. The same 149 developer-mode widths overflowed.
- Master and branch each measured 0.0000 CLS in 15 full-scroll runs. Lighthouse desktop performance/accessibility/best practices/SEO was 100/97/100/100 on both. Desktop LCP was 0.74s master and 0.72s branch. Initial mobile medians were 98 vs 96 performance, 1.97s vs 1.98s LCP and 33 vs 68ms blocking time. Three additional alternating mobile comparisons gave 97 vs 98 performance, 1.96s vs 1.97s LCP and 119 vs 0ms blocking time. Mobile performance varied. Accessibility, best practices and SEO stayed 97/100/100. Existing contrast and label flags remain in 08 and 07.
- No physical device or assistive technology sign-off. All other launch and audit items remain open. Floating site controls can cross the diagram during scrolling. Preview captures hide fixed controls for inspection only.

### Historical audit of the master baseline

**Completed local audit, 2026-12-21 [test].** The earlier incomplete run is superseded. Two-form suites ran from isolated copies against public/. No real email was sent.

| Suite | Pass / fail |
|---|---|
| stacktest, loaded and blocked | 104 / 0 each |
| icontest, t10, kb2, t16 | 40 / 0, 313 / 0, 100 / 1 (known BODY flag), 61 / 0 |
| hovertest, loaded and blocked | 251 / 0 each |
| pain, gap, journey | 264 / 0, 188 / 0, 176 / 0 |
| diff_test, heading_test | 117 / 0, 120 / 0 |
| jsharness, tabapp, t5app | 32 / 0, 36 / 0, 37 / 0 |
| t6 at 1440, 783, 375 | 39 / 0, 39 / 0, 45 / 3 in virtual time |
| ioh375, ioapp | 9 / 0, 7 / 0 |

The 375px real-time Chrome check passed 48 / 0. An intermittent tab failure cleared on Edge repeat and Chrome real-time verification (36 / 0). The six ov5h geometry rows showed zero offenders. Its generic assertion count is zero, so inspect the geometry rows directly.

- Final overflow sweep: zero groups at 561 widths per font mode from 320 to 1440px. A first-run 320px journey warning cleared after settling and on repeat. Reduced motion had zero overflow at 281 widths. Only ?dev had overflow (149 widths).
- Touch emulation passed menu, journey, services, expansion and picker checks at 320, 390, 768 and 1024px.
- CLS over load and full scroll was 0.0000 in all 15 runs, three each at widths 390, 768, 1024, 1440 and 2560.
- Isolated Lighthouse scores (performance, accessibility, best practices, SEO) were 99/97/100/100 desktop and 98/97/100/100 mobile median. Desktop FCP/LCP were 0.55s/0.83s and mobile 1.82s/1.97s. TBT and CLS were zero in all four isolated runs. Hero AVIF was the LCP element. The earlier concurrent batch reached 309ms mobile TBT, so run benchmarks separately.
- Local ignored outputs include tests/.out/review2ecb/ and tests/.out/lh_isolated2ecb_*.json. These will not travel with a clone.

Changed test expectations on `heading-stack`, old -> new [code]:

- `t10`: button must fit at 1366 x 650 and 1280 x 720 -> scrolling accepted there.
- `t10`: window sizes 19 -> 22 (added 1536 x 737, 1366 x 721, 1280 x 721).
- `t10`: gap above the selectors in windows 721 to 760px high, 20px -> 14px (12px under 1366 wide).
- `t10`: new checks: icon above the title; "Show fewer" on an open card and the label restored on close; at least 8px under the button from 721 to 760px high (1280 wide and up).
- `heading_test.mjs` is new.

### Historical comparison only: former `market-intel` (`9097fde`)

[test, run on 2026-12-21 before `heading-stack` was created]

| Suite | Pass / fail |
|---|---|
| stacktest, and with fonts blocked | 104 / 0, 104 / 0 |
| icontest | 40 / 0 |
| t10 | 250 / 0 |
| kb2 | 100 / 1 (known) |
| t16 | 61 / 0 |
| Overflow every 2px | 0 offending groups, loaded and blocked |
| t16_rm | 149 known `?dev` problems |
| hovertest, and blocked | 251 / 0, 251 / 0 |
| pain, gap, journey | 264 / 0, 188 / 0, 176 / 0 |
| diff_test | 117 / 0 |
| jsharness, tabapp, t5app | 32 / 0, 36 / 0, 37 / 0 |
| t6app at 1440, 783, 375 | 39 / 0, 39 / 0, 45 / 3 (known) |
| ioh375, ioapp, ov5h | 9 / 0, 7 / 0, 0 offenders |
| CLS at 390, 768, 1024, 1440, 2560 | 0.0000 |

Lighthouse (performance, accessibility, best practices, SEO): desktop 100, 97, 100, 100 with LCP 0.71s; mobile median 98, 97, 100, 100 with LCP 1.96s and TBT 0. The earlier `services-explorer` measured 100 in all four on desktop and 98, 100, 100, 100 on mobile (LCP 1.97s).

## 9. Flaky tests and traps

### Historical flaky or standing failures

These describe pre-hardening runners. See section 7 for the updated checks.

- `kb2`: one standing failure, "every tab stop shows a focus ring ... BODY". The tab walk passes through `<body>`. Not a defect.
- `t6h375`: 2 to 4 failures, varying from run to run (measured 2026-12-22), because the real IntersectionObserver does not fire in virtual time. `ioh375` covers the same logic.
- `t16_rm`: 149 known problems from the `?dev` labels.
- `tabapp` ("never-active panel not visible", "active panel is tabbable"), `t5app` picker colours and the `hovertest` crossfade frame check can fail once. Re-run; confirm in real Chrome with `node tests/tools/rt_dump.mjs tabapp.html 1440` before calling it a defect.
- Lighthouse and timing checks are noisy on the development machine. Always compare with a served copy of the base, alternating runs.
- A dom suite reporting `PASS 0 FAIL 0` or `NO RESULT` is broken, not green.

### Traps already hit

- **Banned words** [code, `tests/dom/t6test.js`]: the page body must not contain `eyebrow` anywhere (comments and class names included), `→` or `&rarr;`, or a class containing the word `chips`, `grad`, `thin`, `center`, `measure`, `cta-band`, `process-card`, `bento` or `ind-card`, even as part of a hyphenated name. Small labels above headings use `__kicker`.
- **Reduced-motion transitions:** the global reduced-motion rule gives every element with no declared transition a 0.01ms transition on all properties. A transformed, absolutely placed element that appears at a breakpoint animates for one frame and trips the overflow sweep. Add `transition: none`.
- **Line endings** [git]: files are stored with LF. With `core.autocrlf=true` (this machine) the site and root files are CRLF in the working copy; `tests/` is forced to LF. Scripts that edit text must keep the existing endings.
- **Two sprites:** change `sprite.svg` and the inline copy together. `icontest` counts symbols.
- **Sticky stacking (05)** breaks if any ancestor gets `overflow` hidden, auto or scroll. Card heights depend on the fonts.
- **Animating `flex-grow` counts as layout shift** (section 06).
- **Test variants:** some expectations depend on whether the page has one form or two (see `tests/README.md`). If the form count changes, update the matching variant in the same commit.
- **Exact copy and line numbers** are asserted in several suites. Change them together with the page.
- **Section 07 breakpoints:** 45rem is 720px, 721px is 45.0625rem, 760px is 47.5rem, "under 780px" is 48.6875rem, 880px is 55rem. The button's position is sensitive to a few pixels; `t10.mjs` holds the window sizes and the 8px rule.
- `main.js` has two functions called `setOpen` (nav menu and services cards), each in its own scope.
- **Hidden elements:** services tab panels use `aria-hidden` plus `inert`, not `hidden`. Overflow checks must skip `.visually-hidden`.
- **Screenshots:** hide the sticky nav with `visibility: hidden`, not `display: none`, or the page shifts. For pixel captures of section 03 use a tall window and `captureBeyondViewport: false`.
- **Fit targets:** monitor sizes are not window sizes. Measure the window.

## 10. Placeholders

See PLACEHOLDERS.md for activation. Use ?dev to inspect the Portfolio marker. Metadata remains comment-only.

| File and line | What it is | Needed | Status |
|---|---|---|---|
| `public/index.html:152` | Disabled Portfolio item | Client external URL and verification | Open |
| `public/index.html:17` | Comment only: `og:url`, `og:image`, canonical | Live domain and a 1200 x 630 image | Open |
| `WEB3FORMS_ACCESS_KEY` | Local and Render setup established | Verify provider restrictions, CAPTCHA policy and spam filtering | Open |
| Web3Forms | Intended recipient and production receipt confirmed | Source form unspecified | Approved at integration level |

Two placeholders and the one-business-day commitment remain open. Track provider controls and individual form evidence separately in PLACEHOLDERS.md.
