# BL-04 | Public article design specification

**BL-04-PREVIEW** | The owner accepted the integrated presentation of all nine units and all fifteen editorial decisions are represented in the [frozen preview](tests/blog-preview/README.md). BL04-D09 retains immutable historical attribution alongside separately published, versioned profiles for the same author. Persistent enforcement remains pending.

## 1. Document purpose and status

This is the authoritative record of the nine approved visual directions. The owner supplied the design review selections in BL-04-FINAL. The owner approved the BL-04-FINAL report, consolidated specification, all 9/9 visual directions, all 15/15 editorial defaults and revised hybrid BL04-D09. Documentation finalised and design frozen. Zero editorial approvals outstanding. Public blog and CMS implementation have not started. BL-05 awaits explicit design exploration authorisation. Measurements and technical mechanisms remain subject to verification. No approval date or unseen mockup detail is inferred.

[BL-03](BLOG_PUBLIC_DESIGN_SPECIFICATION.md) is approved in the working tree. The initially pending BL-03 records were committed at 288680512f6f901d6a0e103b680c23efd7d5299f during baseline review. This seven-document checkpoint is the pre-edit baseline. Preserve the seven selections, particularly S04 Option B on listings, and the three resolved decisions. [Architecture](BLOG_ARCHITECTURE.md) is approved for planning only.

## 2. Scope and exclusions

Applies to the future public /blog/{article-slug}/ page. The listing, category and author archives, shared shell, conversions, private Portfolio, SEO-02 safeguards and frozen pages remain protected. No routes, screens, scripts, templates, migrations, dependencies, tracking, publishing, hosting or indexing changes. No BL-05 start. BL-06 and BL-07 require separate authority. SEO-03 through SEO-07 and WI-03 remain paused.

## 3. Owner approval register

Evidence for every row is the owner's explicit selection through the BL-04 design review conversation as consolidated in section 7 of BL-04-FINAL. Separate original review transcripts, measurements and interactive mockups were not available for independent comparison. Unselected alternatives have no approval.

| ID | Design unit | Option | Approved design | Status |
|---|---|---|---|---|
| BL-04-S01 | Article Hero, Breadcrumbs and Reading Metadata | A | The Editorial Statement | Owner approved. |
| BL-04-S02 | Featured Image and Editorial Introduction | A | The Cinematic Editorial | Owner approved. |
| BL-04-S03 | Reading Layout, Sticky TOC and Reading Progress | A | The Editorial Reading Room | Owner approved. |
| BL-04-S04 | Rich Text Typography and Standard Content Blocks | A | The Editorial Standard | Owner approved. |
| BL-04-S05 | Advanced Content Blocks, Tables, Callouts and Media | A | The Editorial Intelligence System | Owner approved. |
| BL-04-S06 | Inline Conversion CTAs | A | The Insight-to-Action Bridge | Owner approved. |
| BL-04-S07 | FAQ and Sources | A | The Editorial Reference Desk | Owner approved. |
| BL-04-S08 | Author Biography and Article Closing | A | The Editorial Signature | Owner approved. |
| BL-04-S09 | Related Articles and Next-Reading Experience | A | The Curated Editorial Collection | Owner approved. |

## 4. Existing UGA design system

[Shared CSS](public/css/styles.css) defines navy #14213D, amber #FCA311, white #FFFFFF, --amber-text #9F6302 for appropriate light surfaces and --paper #F5F5F5. BL-03-D01 confines #F4F5F7 to the blog. Reuse self-hosted Urbanist 700 headings and Open Sans 400/500 body and labels, existing fallback metrics, spacing scale, .wrap content cap 1320px, gutters clamp(20px, 5vw, 64px) and section padding clamp(64px, 8vw, 112px). Keep the approved bilingual marks, navigation, sticky header, footer and floating WhatsApp behaviour from the [existing site](public/index.html).

Proposed trial values only: reading measure 720-800px, desktop contents rail 220-260px, gap 40-64px, desktop/mobile body 18px/16px, line height 1.7-1.85 and roughly 60-80 characters per line. Verify together at actual widths. Do not impose fixed heights or force wrapping to meet them.

## 5. Complete article template composition

Shared header, S01 hero, S02 figure and introduction, S03 reading frame containing S04 text, S05 advanced blocks and contextual S06 placements, S07 FAQ then references, S08 signature and closing, S09 next reading, shared footer. Keep the same meaningful source order without scripting. S03 is a layout around content. S06 is inserted at editorial positions. Neither requires a duplicate standalone section. Omitted sections leave no empty wrapper, divider, heading or anchor.

## 6. S01 | Article hero and reading metadata

Compact navy, left aligned. Visible linked breadcrumbs precede an amber category label with a restrained accent, prominent white Urbanist H1, short description, public byline and reading metadata. Use restrained amber edge detail without orbital illustration. Allow title, long names, dates and reading time to wrap independently. Use the released primary category, approved author archive link, semantic publication date, optional genuinely meaningful update date and estimated duration. No fabricated identity or date. Collapse optional separators with their fields. One H1 independent of SEO title. Initial HTML and BreadcrumbList share the same visible journey.

## 7. S02 | Featured image and editorial introduction

A wide container-bound figure follows the hero. Preserve the photograph's proportions and important content. Supply intrinsic dimensions, responsive sources and appropriate above-fold priority. Separate contextual alt, optional caption and credit. Use figcaption when useful. Never serve a private original. Follow with a narrower introduction, amber vertical accent, optional kicker, prominent lead and supporting paragraphs. Keep the hero summary distinct from the opening prose. Do not print the same text twice. Preserve originals and allow non-destructive focal adjustment where feasible. The structured opening is optional. Exact ratios and fields await verification (D03-D04). Defensive fallback never waives required image checks.

## 8. S03 | Reading layout, TOC and reading progress

Desktop uses a sticky left contents rail with nested indentation, amber active marker plus non-colour indication, and readable right column. Centre the column if disabled or ineligible. Derive links from the same published heading tree as the article. Persist unique heading IDs across safe edits, handle duplicate labels and exclusions, allow custom contents heading and honour article settings. Links and navigation must be present in initial HTML. On mobile use a labelled keyboard-operable disclosure with accurate expanded state and a working native or always-visible fallback.

Offset sticky controls and hash targets by the measured header clearance. Allow a long rail to scroll independently with visible focus and a keyboard exit. Constrain stickiness to the reading region and release before S08. Keep the thin progress line visually associated with the header through article-owned layout. Do not edit shared header behaviour. Exclude biography, related articles and footer. Recalculate after reflow and disclosure changes. Hide misleading progress without scripting or meaningful scroll distance. Avoid live announcements on every scroll. Begin at the introduction or first content block and finish after the last editorial block, FAQ or sources. Exclude closing navigation too. Default to H2/H3, optionally H4. Hide insufficient contents. The exact threshold and remaining-time display remain open.

## 9. S04 | Rich text typography and standard blocks

Use the shared type hierarchy with a consistent paragraph rhythm, stronger separation before sections and close association of headings with following content. Render semantic paragraphs, H2 through H6 in logical order, strong and emphasised text, underline, strikethrough, highlight, superscript and subscript. Keep underline distinct from links. Default to left alignment and retain supported alternatives (D05). Use real ordered, unordered and nested lists with readable indentation, meaningful anchor text, blockquotes, thematic dividers, inline code and preformatted code blocks. Wrap long words and URLs. Preserve whitespace in code with accessible local overflow when needed. No page overflow. Retain contrast and visible focus. Sanitise all structures. Editing commands and toolbar design belong to later phases.

## 10. S05 | Advanced content blocks

| Block | Presentation and behaviour |
|---|---|
| Standard and comparison tables | Semantic captions, row/column headers and explicit associations for complex cells. Preserve comparisons at narrow widths with labelled keyboard-scrollable local overflow. Never clip cells or lose headers |
| Images | Reuse S02 dimensions, accessibility, captions, credits, authorised variants and focal safeguards at content width |
| Information, key takeaway, warning and summary | Distinct meaningful labels, restrained UGA emphasis and the same article typography. Communicate meaning without colour alone |
| Pros and cons | Named groups with semantic lists, stacked in logical order on narrow screens |
| Video | Approved YouTube identifiers only, titled responsive frame, keyboard controls, accessible media alternatives and safe link fallback. No autoplay, arbitrary iframe markup or unsupported scripts |
| Documents | Controlled validated PDF download with descriptive title and type. Embedded viewing requires approved isolation, keyboard access and download fallback |
| Other client blocks | Reuse S03 contents, S06 buttons/banners, S07 references and FAQ, S09 related links. Preserve editorial placement without repeating sections |

Block fields, colour variants and embed mechanics require BL-05/06 agreement. These directions do not approve individual undocumented variants.

## 11. S06 | Inline conversion CTAs

Use contextual UGA editorial banners or buttons with headline, brief description and clearly prioritised action. Keep consultation first. [Book a Free Growth Call](https://calendly.com/connect-uaegrowthagency/30min) remains primary. "Explore our services" targets /#services. Reuse existing approved colour combinations and safe destinations. Stack actions when constrained. Use links for navigation and buttons for actions, with focus equivalence and restrained motion. No new forms, newsletter, CRM or floating widgets.

Support reusable templates, text, alignment, colours and placement. D06 requires the resolved configuration in the article revision. Changing a live CTA requires an authorised article update. Draft edits must never change live CTAs. Review limits, override permissions and variants in BL-05. Coordinate closing choice with S08 to avoid repeating a consultation prompt.

## 12. S07 | FAQ and sources

Render ordered published questions as semantic headings with answers in initial HTML. Respect enable, order and presentation settings. For accordion mode use keyboard-operable labelled controls, unique panel associations, visible focus and accurate disclosure state. Ensure all answers remain available without JavaScript. Expanded mode shows answers directly. No public question submission. D08 sets accessible accordion as the default with expanded presentation available.

Follow with structured sources and further reading. Require meaningful titles and validated crawlable links, optional publisher and relevant metadata, consistent numbering and stable citation targets where used. Omit absent sections independently. Never fabricate evidence. Exact source fields remain open. Emit FAQPage only when eligible and consistent with available published questions and answers. No promise of enhanced search appearance.

## 13. S08 | Author biography and article closing

Use a compact blog-neutral biography panel, restrained amber accent, circular individual photo or public initials, and approved brand identity for an organisational author. Display public name, designation, short biography, optional expertise labels and verified professional links, and link to /blog/author/{author-slug}/. End with a subtle editorial marker and context-aware close. Keep long profiles readable in a stacked layout.

Use one approved public identity for hero, biography, archive and Person or Organization graph. Reuse the publisher identity when it is the author. Never manufacture credentials, contact data or portraits. Use a short article biography and support a detailed archive biography under the hybrid policy in section 18. Default to continue-reading navigation. Allow a configured consultation invitation or minimal ending while avoiding repeated inline appeals.

## 14. S09 | Related articles and next-reading experience

Full-container #F4F5F7 discovery area with amber editorial eyebrow, heading direction "Your next perspective." and balanced cards. Retain consistent image proportions, category, article title, optional short summary, public author and reading metadata, clear links and a Growth Journal return path at /blog/. Use restrained focus and hover. Balance three or two cards, constrain a single desktop card and stack vertically on mobile. No placeholders, automatic carousel, external recommendation engine or added tracking. Omit a disabled or empty collection. Keep an independent return link to /blog/ even when hidden.

The revision owns selections, ordering, exclusions, mode, enabled state and limit. At read time resolve stable keys to current approved URLs and public metadata. Exclude self, duplicates, exclusions, private, draft, withdrawn, trashed and future-only content. For scheduled updates retain only the currently eligible live version. Check related visibility independently from indexing and XML. Use native links in initial HTML.

Default to three hybrid recommendations. Fill after eligible manual picks with genuinely relevant automatic matches. Retain manual-only and automatic-only modes. Proposed automatic tie-breaks are primary then secondary category overlap, publication date and stable ID. Filter before limiting and show fewer rather than irrelevant matches. The configurable ceiling awaits verification. A public noindex article can qualify if independent related visibility permits. Indexing and sitemap inclusion remain separate. Invalidate affected cards, inbound references and category candidate sets on publish, unpublish, slug, metadata, trash, restoration or visibility changes. Restoration alone cannot make an article public.

## 15. Responsive design requirements

Verify actual inner widths of 1920, 1440, 1280, 1024, 961, 960, 959, 768, 767, 441, 440, 390, 375 and 320 CSS pixels, matching the [existing viewport set](tests/tools/crm_automation_hero_test.mjs). At large widths keep the capped hero and media independent of the readable text measure. At intermediate widths collapse the rail before it compresses the text. On mobile place disclosure before body, stack CTA, profile and cards, and retain natural reading order. Test threshold neighbours, long names, zoom, nested lists, hash navigation, rotated devices and media resizing. No page-level horizontal overflow or overlap with shared controls. Exact thresholds remain open.

## 16. Accessibility and motion requirements

Target WCAG 2.2 AA. Use meaningful main, article, labelled navigation and footer landmarks, skip navigation, logical heading levels, labelled controls and current states. Verify keyboard order, unobscured visible focus, touch spacing, screen-reader names and disclosure feedback, zoom, forced colours and readable links. Check contrast on actual surfaces, especially the amber eyebrow on neutral. Preserve the accent using the accessible text variant where required. Never rely on colour or hover alone. Respect reduced motion with static transitions and instant anchor navigation. Keep prose, TOC links, FAQ, sources, CTAs and recommendations usable without JS. No compliance claim before testing.

## 17. SEO and structured data requirements

Retain [SEO-02](seo.mjs) as authority. Initial HTML must include complete published content, one H1, independent SEO title and description, canonical policy, robots, social metadata and crawlable links. Use verified origin and released article path, consistent trailing slashes, historic redirects and current canonical. Preserve /blog/, /blog/category/{category-slug}/, /blog/author/{author-slug}/ and BL-03 search /blog/?q={query}. Never derive URLs from untrusted hosts.

Generate Article or BlogPosting linked to WebPage, WebSite and existing /#organization publisher. Match visible BreadcrumbList, byline Person or Organization, ImageObject and applicable FAQPage and VideoObject to the same released content. Use genuine first publication and significant modification dates. No duplicate graph identities or invented evidence. Review remains noindex,nofollow without production graph or canonical activation. The current production function couples visibility to indexing. BL-07E needs an approved isolated blog extension for publicly readable noindex articles. XML requires separately opted-in, canonical, indexable public HTTPS 200 URLs. Private previews require authentication. Preserve private Portfolio denial and no global sitemap changes.

## 18. Publication and revision consistency

Use one immutable publication snapshot for content, SEO, dates, FAQ, references, media usage, CTA choices and related configuration. Autosave and scheduled replacement leave live output unchanged until authorised promotion. Resolve current release eligibility for referenced destinations independently. Version caches for page, fragments, graph, links and affected listings together. Reconcile missed invalidations and never serve withdrawn content from stale fragments.

### BL04-D09 | Approved hybrid author identity

Keep the original author relationship, attribution snapshot, historical revisions, timestamps and publication audit evidence immutable. Historical revision views use that release's snapshot. A profile correction cannot reassign authorship or automatically change article dates. Apply the meaningful article modification policy separately.

Maintain independently versioned public profiles with distinct working and explicitly published versions, history and audit evidence. Separate these from private CMS accounts. Only authorised editorial roles may publish a profile. Never expose working edits, private emails, account or authentication identifiers, telephone numbers or recovery details.

For the same author, an explicitly published correction may propagate to associated public articles. Where applicable resolve the latest authorised public version consistently for hero byline, biography, author archive, relevant article cards and author structured data. Invalidate dependent public caches on publication and prevent mixed versions or stale identity across HTML and metadata. Recheck warmed caches and ensure historical views remain stable.

BL-05 and BL-06 must define permissions, review workflow and exact version and storage mechanics. Transactional publication, dependency tracking, invalidation and recovery must be designed and verified with BL-07. No schema or code is established here.

### Cross-component requirements

Resolved at requirements level only. Implementation and tests remain pending.

| Boundary | Required behaviour |
|---|---|
| Hero and opening | Distinct summary and optional structured introduction without repetition |
| CTA templates and releases | Snapshot resolved configuration. Only an authorised article update changes a published CTA |
| Inline and closing conversion | Default to continue-reading and suppress redundant consultation prompts |
| FAQ and sources | Render each ordered collection once. Exact placement controls remain open |
| Historical and current author | Apply BL04-D09 above without reassigning the author |
| Related content | Freeze configuration with the revision and check public and related eligibility at display time |
| No recommendations | Omit collection and retain independent journal navigation |
| Progress and header | Keep progress article-owned within the approved reading boundary, preserving shared header behaviour |
| Amber | Retain decorative amber and use contrast-verified text colours on the actual background |

## 19. Component dependencies and reusable architecture

| Consumer | Shared input and responsibility |
|---|---|
| Shell, hero, figure, opening | Existing shell, spacing and type tokens, released metadata and authorised responsive media resolver |
| Hero, bio, archive and graph | Same approved public identity and canonical link resolver |
| Body, contents, progress | Single sanitised heading tree and stable IDs, measured header clearance, conditional final editorial boundary |
| FAQ, citations, CTA and closing | Ordered released blocks, validated links and visibility controls, repetition checks |
| Related cards and BL-03 discovery | Reuse public article projections, media fallbacks and link validation. Keep the approved balanced article collection distinct from the listing mosaic |

## 20. Missing-content and defensive rendering states

Collapse absent kicker, caption, update, expertise and credit with labels and separators. Preserve the short summary if no structured introduction exists. Use only cleared media fallbacks or omit unavailable media, report missing required assets and block invalid releases. Never resolve missing author data from login records. Recover missing portrait as in S08. No eligible headings means no rail. Omit absent FAQ, sources and disabled CTA independently. Flag unsafe URLs, broken references and unsupported nodes before publication. Suppress unsafe output on legacy records. Unknown or withdrawn public routes get real missing responses, approved tombstones or redirects. Temporary failure gets a safe 503, never fabricated content.

## 21. CMS configuration dependencies

Proposed exploration sequence only. No screens or control designs are approved. Apply BL04-D01 through BL04-D15 to future controls, including separate author profile publication and historical previews.

1. Admin login, MFA and password recovery.
2. Administrative shell, sidebar and navigation.
3. Dashboard.
4. Blog post management.
5. Article editor workspace.
6. Rich-text toolbar and advanced content blocks.
7. Media library and image configuration.
8. TOC, FAQ and sources management.
9. CTA templates and related article configuration.
10. SEO editor and search preview.
11. Social metadata and structured data.
12. Publishing, scheduling and validation.
13. Revision history and responsive preview.
14. Author and category management.
15. Redirects and sitemap administration.
16. Blog settings, security and account management.

No analytics or ranking dashboards, AI writing, newsletter, CRM, public registration, comments, messaging or rating features. Resolve applicable section 24 decisions before relying on them in workspace design.

## 22. Security and content sanitisation requirements

Enforce server-side access and object permissions before loading private revisions or media. Validate structured documents, sanitise clipboard and restricted source imports and final HTML, encode text and JSON-LD, reject raw scripts, event handlers, arbitrary styles, executable uploads and unapproved embeds. Validate internal references, protocols and destinations. Preserve approved link titles, targets and nofollow, sponsored or UGC annotations where applicable. Use safe new-tab attributes. Restrict media to scanned, authorised non-executable assets. Never expose credentials, administrative usernames, private email or telephone, draft content, notes or private caches. No public account creation, comment endpoints or author messaging.

## 23. Future testing and acceptance criteria

All groups pending. Capture release identity, fixtures, viewport, expected and actual results, screenshots, failures and retests. Preserve all nine client scenarios in R25 including existing-site regression.

| Test | Future acceptance evidence |
|---|---|
| T01 Article template and metadata | Correct sequence, unique H1, byline, date semantics and meaningful updates in initial source |
| T02 Featured images and media | Cleared variants, reserved dimensions, focal crops, independent caption, credit and alt, safe fallback |
| T03 Rich text and advanced blocks | Every supported mark, nesting, table, callout, link, document and embed round-trips safely at narrow widths |
| T04 TOC and progress | Stable duplicate heading IDs, exclusions, long and absent rail, mobile disclosure, sticky limits, optional ending and reflow |
| T05 CTA | Verify exact targets, focus, snapshot isolation, responsive placement and closing repetition |
| T06 FAQ and sources | Both presentations, keyboard, initial answers, absent groups, ordered citations, schema parity |
| T07 Author | Person and organisation, initials, permissions, profile update consistency across all surfaces |
| T08 Related | Modes, 0/1/2/3 and maximum, ordering, exclusions, noindex policy, withdrawal, aliases and return path |
| T09 Responsive | All fourteen inner widths plus transitions, no page overflow or floating control collisions |
| T10 Accessibility | Manual keyboard, touch, zoom, assistive technology, contrast, reduced motion and JS-disabled reading plus automated checks |
| T11 SEO | Source, canonical, social, graph, disclosure content, status, indexing and XML decisions |
| T12 Publication | Draft, scheduled update, release, rollback, withdrawal, restoration and cache invalidation across dependencies |
| T13 Security | Role negatives, sanitisation, media confinement, link and embed restrictions, no private byline fields |
| T14 Performance | Compare served baseline and repeat lab runs. Check bounded batched recommendation queries, responsive assets and layout shifts |
| T15 Existing website | Compare protected fingerprints, shell behaviour, WhatsApp, mocked forms, routes, Portfolio confidentiality and SEO denials |

Reuse local fonts, minimal JS and initial server HTML. No public editor runtime, animation libraries or automatic carousels. Prioritise the measured lead image, lazy-load eligible below-fold assets, reserve media space and invalidate caches on dependent changes. Field p75 targets LCP <=2.5s, INP <=200ms and CLS <=0.1 require real-user evidence separate from laboratory measurements.

## 24. Owner-approved editorial decisions and technical dependencies

All fifteen decisions are Owner Approved under BL-04-FREEZE section 5 and the revised D09 policy in section 6. Zero editorial approvals remain. Short D references above refer to this register. The verification column identifies future work.

| ID | Approved decision | Status and approval evidence | Components | Dependency | Verification |
|---|---|---|---|---|---|
| BL04-D01 | Reading progress begins at the editorial introduction, or the first article content block when no introduction exists. It ends after the final editorial content, FAQ or sources section, whichever forms the actual editorial boundary. Exclude author biography, article closing navigation, related articles and the shared footer from reading progress. | Owner Approved (BL-04-FREEZE) | S02/S03/S07 | 07C/D | T04 vary first and final blocks |
| BL04-D02 | Use H2 and H3 headings by default. Support optional H4 inclusion. Automatically hide the TOC when insufficient eligible headings exist. Preserve stable unique anchors and accessible navigation. The exact eligibility threshold remains an implementation detail requiring verification. | Owner Approved (BL-04-FREEZE) | S03 | 06G/07D | T04 vary levels and exclusions |
| BL04-D03 | Support non-destructive focal-point adjustment where technically feasible. Preserve original media. Do not treat focal-point adjustment as permission for destructive cropping or replacement of original assets. | Owner Approved (BL-04-FREEZE) | S02 | 06H | T02 compare native and cropped variants |
| BL04-D04 | Support an optional structured editorial opening. Maintain a distinct purpose from the hero description. Do not require duplicated introductory content. | Owner Approved (BL-04-FREEZE) | S01/S02 | 06F/G | T01 omit and populate without repetition |
| BL04-D05 | Use left-aligned editorial body text by default. Preserve other supported client-required alignment capabilities. | Owner Approved (BL-04-FREEZE) | S04 | 06G | T03 verify default and allowed overrides |
| BL04-D06 | Capture the resolved CTA configuration within the article revision. Editing a reusable CTA template must not silently modify existing published articles. Published CTA changes require an authorised article update. | Owner Approved (BL-04-FREEZE) | S06 | 06F/07D | T05 change template after release |
| BL04-D07 | Use continue-reading navigation by default. Support configurable consultation invitations and minimal editorial endings. Avoid unnecessary duplication of inline conversion CTAs. | Owner Approved (BL-04-FREEZE) | S06/S08 | 06G/07D | T05 compare all endings with and without CTA |
| BL04-D08 | Use an accessible accordion by default. Support an expanded presentation option. Published answers must remain available in initial HTML. | Owner Approved (BL-04-FREEZE) | S07 | 06G/07D | T06 compare disclosure and expanded modes |
| BL04-D09 | Preserve immutable historical attribution. Allow explicitly published versioned public profile updates for the same author under section 18. | Owner Approved (BL-04-FREEZE) | S01/S08/graph | 06E/F/07I | T07 publish correction and check warmed caches |
| BL04-D10 | Use a short biography within the public article. Support a more detailed biography within the public author archive. | Owner Approved (BL-04-FREEZE) | S08/archive | 06E/07B | T07 compare both biography lengths |
| BL04-D11 | Use hybrid recommendations by default. Prioritise manually curated eligible articles. Fill remaining positions with genuinely relevant eligible automatic recommendations. Preserve manual-only and automatic-only configuration modes. | Owner Approved (BL-04-FREEZE) | S09 | 07D | T08 compare manual, automatic and mixed order |
| BL04-D12 | Display three related articles by default. Support a controlled configurable maximum. The exact upper limit remains subject to future administrative design and implementation verification. | Owner Approved (BL-04-FREEZE) | S09 | 06E/07D | T08 exercise configured cap |
| BL04-D13 | Do not fill empty recommendation positions with unrelated articles. Display fewer recommendations when insufficient relevant eligible articles exist. | Owner Approved (BL-04-FREEZE) | S09 | 07D | T08 supply only unrelated candidates |
| BL04-D14 | A publicly accessible noindex article may appear in related recommendations when its independent related-article visibility permits it. Do not treat noindex as access control. Private, draft, unpublished, trashed and not-yet-published scheduled articles must remain excluded. | Owner Approved (BL-04-FREEZE) | S09/SEO | 07D/E | T08 vary indexing and related flags independently |
| BL04-D15 | Hide the related article section when disabled or when no eligible recommendations exist. Preserve an appropriate independent route back to the Growth Journal. | Owner Approved (BL-04-FREEZE) | S08/S09 | 07D | T08 verify zero results and return link |

Technical details still open include numerical measures and thresholds, crop ratios, minimum TOC headings, remaining-time behaviour, permitted block configurations and colour variants, embed handling, source metadata fields, CTA placement limits and overrides, profile version storage, transactional publication, cache dependencies and enforcement of meaningful dates. Retain hosting, licensing, mail, storage, backup, scheduling, release and historical regression dependencies in [placeholders](PLACEHOLDERS.md).

## 25. Client requirement traceability

Use [checklist](DEVELOPMENT_CHECKLIST.md) original R identifiers and line references. Ranges include existing rows only. Client requirements documented, architecture planned, visual directions approved, editorial defaults approved, implementation and verification pending. This mapping adds design context without changing source rows.

| Client rows | Design coverage | Later work and checks |
|---|---|---|
| R00-R03, R18, R19.1085-1088, R19.1104 | S01 and shell, route and breadcrumb continuity | BL-07A/C/H, T01/T11/T15 |
| R07, R10-R12, R19.1089-1093 | S01-S02 summary, dates, identity, metadata and graph | BL-06I, BL-07C/E/F/G, T01/T11 |
| R13, R19.1094, R19.1098 | S02/S05 media, captions and variants | BL-06H, BL-07C/D, T02/T13 |
| R16, R19.1095 | S03 navigation, progress is an owner design addition | BL-06G, BL-07C/D, T04 |
| R08-R09, R19.1096-1097 | S04/S05 formatting, blocks and links | BL-06G, BL-07D/H, T03/T13 |
| R17, R19.1099, R19.1103 | S06/S09 CTA and related content | BL-06F/G, BL-07D/I, T05/T08 |
| R07, R15, R19.1100-1101 | S07 FAQs and references | BL-06G, BL-07D/F, T06 |
| R14, R19.1102 | S08 and S01 public author identity | BL-06E/F, BL-07B/C/F, T07 |
| R04-R06, R22-R24 | Editor dependencies and release consistency across units | BL-05 planning, BL-06, T12 |
| R19.1108-1116, R20-R21, R25-R26 | Prohibitions, performance, verification, delivery | BL-07J, BL-08/09, T09-T15 |

Listing-specific R19 rows remain mapped under BL-03. Client section labels and examples are context, not separate features. The 918 references include constraints and examples. Existing repeated references across this table express shared responsibilities.

## 26. Design freeze and change-control policy

Preserve the nine selected directions. Material visual or editorial policy changes require renewed explicit owner approval. Record the affected unit, rationale, alternatives and evidence before changing it. Technical refinement is allowed only during authorised development within approved intent and client requirements. Track decisions, implementation, measured verification and release separately. BL-05 requires separate explicit owner authorisation. No production readiness or deployment approval is implied.
