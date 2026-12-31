# Public blog design specification | BL-03

**BL-04-PREVIEW** | The owner approved both empty-state and sorting alignment corrections and accepted the integrated presentation of all seven units, including S04 Option B. The [frozen visual reference](tests/blog-preview/README.md) preserves the selections below. Fixture search and pagination confer no production approval.

## 1. Purpose and scope

Authoritative record for the listing, discovery, pagination, public archives, search and supporting states. The owner approved the completion report and this consolidated specification. All seven designs are formally frozen. BL-01 and BL-02 planning are approved. Stack and production hosting remain conditional. Neither public nor backend implementation has started. Article detail belongs to BL-04, administration to BL-05. See the [BL-04 article specification](BLOG_ARTICLE_DESIGN_SPECIFICATION.md) for approved detail directions. Implementation, deployment and indexing remain unauthorised.

Read with [architecture](BLOG_ARCHITECTURE.md), [requirements](DEVELOPMENT_CHECKLIST.md), [site contract](project_spec.md) and [release dependencies](PLACEHOLDERS.md). The local client specification remains untracked. Conceptual copy below preserves the approved direction. Final editorial values, mock data, dimensions, breakpoint assignments and algorithms identified as proposals need separate verification. No design illustration or screenshot is required as production data.

## 2. Owner approval register

| ID | Design unit | Option | Approved design |
|---|---|---|---|
| BL-03-S01 | Blog Hero | A | The Growth Journal |
| BL-03-S02 | Featured Article | A | The Editorial Lead |
| BL-03-S03 | Category Navigation | A | The Editorial Index |
| BL-03-S04 | Article Discovery Grid | B | The Dynamic Editorial Mosaic |
| BL-03-S05 | Pagination | A | The Editorial Pager |
| BL-03-S06 | Conversion Section | A | From Insight to Impact |
| BL-03-S07 | Archives, Search and Empty States | A | The Editorial Continuum |

S04 must use Option B. A uniform three-column layout, Option A, random masonry or a substituted design requires a new owner decision.

## 3. Existing design system

Verified in [shared CSS](public/css/styles.css), [homepage](public/index.html) and public/fonts. Reuse navy #14213D, amber #FCA311, white #FFFFFF, self-hosted Urbanist 700 headings and Open Sans 400 body and 500 labels. Retain existing font fallbacks and swap behaviour. Use the original bilingual dark and light logo assets, existing header, navigation, sticky behaviour, footer, persistent WhatsApp action and primary/secondary button treatments. Preserve their links, anchors, keyboard states and stacking order.

The approved blog neutral #F4F5F7 occurs in [CRM](public/css/crm-automation.css) and [Ecommerce](public/css/ecommerce-development.css). Shared --paper is #F5F5F5. Keep the blog surface scoped and leave the shared token unchanged. Prefer white editorial space, restrained separators and the existing spacing scale. Avoid generic templates, repeated sales prompts, excessive rounding, heavy shadows, gratuitous gradients, decoration, arrows, carousels, pop-ups and new animation libraries.

## 4. Page composition

Shared header > S01 > S02 when eligible > S03 > S04 > S05 when needed > S06 > shared footer. The opening navy introduction leads into white editorial discovery, then exploration and a single navy conversion close. S07 adapts these components to supporting routes and genuine empty states. Preserve this reading order in markup, keyboard navigation and responsive layouts. Do not add a shared navigation entry in this milestone.

## 5. Frozen units

### S01. The Growth Journal

Navy asymmetric hero, left-aligned editorial hierarchy with prominent search beneath the description. Right artwork uses concentric outlines, sparse amber particles, a restrained rising motif and minimal annotations. Keep decorative orbitals subordinate to the headline. No stock illustration. Conceptual copy in order:

- THE UGA GROWTH JOURNAL
- Ideas that move business forward.
- Fresh perspectives on strategy, digital experiences and the technology shaping tomorrow's businesses.

Accent the closing word or phrase in amber. Compact desktop split, then text, full-width search and compact artwork on mobile. The suggested 440-500px desktop height excludes the header and is a visual starting range only. Grow with copy and zoom. Use a labelled GET search with a real submit button and keyboard submission, independent of scripting. Apply section 9 to motion.

### S02. The Editorial Lead

White section with large editorial image on the left and article information on the right. Use an amber accent, conceptual labels “THE SPOTLIGHT” and “Featured insight.”, category, prominent linked headline, short description, author, publication date, reading time and “Read the full article”. On narrow screens place image before information. Wrap titles naturally. Restrained image enlargement inside the frame, headline emphasis and small reading-link transition on interaction. Provide equivalent focus visibility.

Resolve the manually selected article through the authorised workflow against the current eligible release. If absent or disallowed, omit the whole section and its spacing. Never supply a random replacement. A missing image alone can use the approved fallback rules. The Spotlight is distinct from the mosaic lead.

### S03. The Editorial Index

“Find your next perspective.” introduces a low-weight horizontal list of archive links, real counts, current collection summary and optional confirmed sort controls. Amber underline plus accessible current state, subtle hover and visible focus. “All insights”, Strategy, SEO, Marketing, Design and Technology are examples only. The CMS supplies production taxonomy. Preserve long labels, including wrapping within an oversized item. On mobile allow local horizontal scrolling, visible continuation, keyboard access and active-item discovery without scrolling the document sideways.

Use durable URLs for refresh, back and forward. Retain valid query and sort context, reset the page on collection changes, and distinguish empty collections from missing paths. Stickiness is optional pending collision tests with the shared header, mobile menu and WhatsApp. No sort menu until options are approved.

### S04. The Dynamic Editorial Mosaic

Option B is mandatory. Desktop uses three underlying tracks. The navy lead occupies tracks one and two, a supporting white or neutral article occupies track three, and later supporting articles follow in source order. Strong imagery, restrained borders, clear typographic hierarchy and consistent gutters. No artificial row fillers or reordering. The first eligible ordered discovery record is the proposed lead, styled in place and consumed once. Keep the separately featured record out of initial discovery unless a different policy is approved.

Each card supports a responsive image, category, headline, short description, public author, publication date, reading time and crawlable destination. Keep information visible at rest. Use a clear native article link and separate sibling links for other destinations. No nested controls. Restrained image zoom and headline colour changes must leave layout stable. Entrance effects optional only under section 9.

Tablet uses two tracks with a proposed full-row lead. Mobile uses one track, preserving the lead's navy treatment and sequence. Allow natural height. See section 10 for sparse results, missing assets and long content.

### S05. The Editorial Pager

Compact secondary navigation with Previous, numbered links, Next, range and total. Navy active number with amber accent, explicit current page, non-interactive ellipses for distant ranges. Omit unavailable directions or expose them as genuinely inactive. Hide the pager on zero or one page. Keep the first page on its base route and use distinct crawlable URLs thereafter. Preserve valid author, category, search and approved sort parameters. No infinite scroll or load-more replacement.

Use an authorised positive page size. Six was illustrative. Apply deterministic ordering and a stable unique secondary key before slicing. Proposed order is publication time descending then immutable article key descending. Search ranking needs its own stable tie-break. Derive range from offset plus actual returned records, never padded slots. Out-of-range requests return 404. Verify adjacent pages under an unchanged snapshot.

### S06. From Insight to Impact

Navy split close with the hero's orbital growth language, editorial copy and existing CTA hierarchy. Conceptual copy:

- LET'S PUT KNOWLEDGE TO WORK
- Turn insights into impact.
- Reading about growth is a great start. Let's explore what the right strategy, design and technology could do for your business.

Accent “impact” in amber. Primary “Book a Free Growth Call” uses [the existing Calendly destination](https://calendly.com/connect-uaegrowthagency/30min), confirmed in both homepage booking and footer link markup. Recheck generated link behaviour and safe external attributes at integration. Secondary “Explore our services” links to the approved homepage target /#services. The homepage contains both #services navigation and the matching section. No invented /services/ landing route.

Keep actions in priority order before compact artwork on narrow screens. No newsletter, new forms, registrations, pop-ups, additional lead systems, unverified promises or statistics. Leave WhatsApp and footer intact.

### S07. The Editorial Continuum

Retain the shared shell, compact navy hero, subtle orbital art, visible breadcrumbs, appropriate S03 controls, S04 mosaic and S05 pager. Use the same typography, focus and surface rules throughout. Do not automatically repeat the Spotlight outside the primary listing.

| Surface | Header and controls | Body and recovery |
|---|---|---|
| Category | Collection H1, description, breadcrumbs, search, current category | Eligible category articles, distinct count, archive metadata and pager |
| Author | Public photograph or initials, name H1, designation, public biography, approved professional links and breadcrumbs | Attributed public releases, count, author metadata and pager. Never join login fields into the public view |
| Search | Results H1, retained labelled field, safely escaped query summary, count, applicable category and sort context | Matching eligible releases and pager. Exclude from indexing and XML |
| No matches | “No matching insights.” with retained field, lightweight branded search artwork and helpful explanation | Try another search, Explore all insights and relevant category shortcuts |
| Valid empty category or author | Retain collection identity and “More perspectives are on the way.” | Branded illustration, explain no articles currently published, alternative topics and return to all insights |
| New empty blog | Shared header and full S01, “Our story is just beginning.” | Purposeful empty message, S06 and footer. Omit Spotlight, empty grid, misleading counts and pager |

## 6. Responsive contract

Shared .wrap has a 1320px content ceiling with inline gutters clamp(20px, 5vw, 64px). Shared section padding uses clamp(64px, 8vw, 112px). The shared twelve-column helper changes at 56.25rem. Other existing bands include 48rem, 64rem, 70rem and 75rem. These are observed conventions. The following mapping is proposed for implementation verification, with [existing responsive tests](tests/tools/crm_automation_hero_test.mjs) providing the sample widths.

| Band and sample CSS widths | Proposed behaviour |
|---|---|
| Large desktop 1920 | Centre capped content, generous bookends, split Spotlight, 2+1 mosaic and full pager |
| Standard desktop 1440, 1280 | Fluid gutters, split bookends, horizontal controls, three mosaic tracks |
| Small desktop 1024 | Retain split and 2+1 if legible, wrap controls before squeezing titles |
| Tablet 961, 960, 959, 768 | Two tracks, proposed full-row lead, compact or stack split content as fit requires. Keep search before art |
| Large mobile 767, 441, 440 | Single column, image before Spotlight text, local category scroll and compact pager |
| Standard mobile 390, 375 | Full-width search group, stacked CTAs, range on its own line and smaller number window |
| Small mobile 320 | Wrap words and long tokens, stack submit if needed, retain current and adjacent links without clipping or fixed heights |

Propose three tracks from 64rem, two from 48rem and one below. Test both sides of thresholds, including the shared header transitions. Use existing fluid heading scale, preserve body readability and avoid shrinking text to fit. Start with 16:9 Spotlight and 16:10 card frames, adjust to approved crops and preserve source proportions. Use focal positioning, no distortion. Reserve image space and keep labelled controls reachable above floating UI. Check anchor offsets, mobile menu closure and focus clearance at zoom. Exact ratios, gaps, dimensions and transitions remain proposals.

## 7. Component inventory

Conceptual components only. A through F below refer to the public projections in section 8.

| Component | Input and responsibility | States and adaptation |
|---|---|---|
| Shared header and footer | Approved shell and links | Existing desktop/mobile menu and persistent action clear content |
| Blog hero | E introduction and search | Full, empty, stacked, paused |
| Compact archive hero | C collection or F query | Long headings wrap, art compacts |
| Breadcrumbs | Ordered public ancestors and current title | Current text, wrapping links |
| Search form | F query, action, scope and label | Idle, populated, invalid, retry. Full width on narrow views |
| Featured article | Selected A with B and D | Split, stacked, fallback image or omitted |
| Category navigation | C labels, hrefs, counts and current key | Active, empty and local scrolling |
| Count and sort toolbar | F total, range, approved choices | Wrap controls, hide unapproved options |
| Standard card | A, B, D | Neutral, focused, long and image fallback |
| Mosaic lead | First designated A, B, D | Navy, spanning or stacked |
| Collection grid | Ordered A list and F | Three, two or one track, sparse or omitted |
| Pagination | F current page, links and bounds | Full, compact, unavailable or hidden |
| Author identity | B attribution | Photo, initials, wrapping name and biography |
| Empty state | C or F and E recovery text | New blog, empty archive or no matches |
| Missing-image fallback | D and approved brand asset | Reserve frame or use text-first variant |
| Conversion section | E message, approved targets and art | Split, stacked, paused |
| Loading state | F pending navigation | Optional stable region and announced progress |
| Recoverable error | Safe status, retained context and retry URL | Inline retry or full error response, readable at 320px |

## 8. Dynamic content and ordering

Consume [BL-02 release snapshots](BLOG_ARCHITECTURE.md) through these conceptual projections. No new tables.

- A. Stable article and live revision keys internally, canonical public slug and href, display title, excerpt, primary and other published categories, public author, featured asset, published timestamp, reading time and resolved flags for public, feature, listing, search, indexing and sitemap eligibility.
- B. Approved public byline, profile slug, photo or derived initials, designation, biography and approved links. No account fallback. Apply BL04-D09 to archives and cards. Resolve the latest applicable explicitly published profile for the same author while retaining immutable historical snapshots. Never expose working profile edits.
- C. Public collection slug, name, description, URL, active state and distinct eligible article count.
- D. Released asset URL, width, height, aspect ratio, authorised responsive sources, alternative text and optional focal position.
- E. Approved copy, CMS defaults, selected Spotlight identity, CTA targets, page size and permitted sort values.
- F. Normalised query and scope, actual ordered result slice, valid context links, total, range, page number and failure state.

Resolve access and published release before querying results or counts. Count a multi-category article once per collection. Keep listing and search eligibility explicit, independent of indexing. Proposed default for an unfiltered listing is to reserve the eligible Spotlight before counting and slicing the entire discovery sequence, and render it only on page one. Keep it discoverable on relevant independent archives and searches. Label discovery totals distinctly from all published counts. Confirm this policy before implementation. If Spotlight is the only article, show it once and omit empty discovery UI. Bind counts and cards to the same content generation and invalidate affected collections on release changes.

## 9. Interaction and motion

Native forms and anchors must work without JavaScript. Enhancements may replace results only after successful navigation. Preserve meaningful URLs, history, scroll and focus on back/forward. Announce updated counts without announcing the full grid. Show focus equivalents for hover. Keep zoom within image bounds and avoid moving hit areas. Use lightweight SVG and transform/opacity changes. Provide keyboard-operable pause/resume with exposed state for qualifying continuous motion in either bookend or archive. Default to static if controls cannot function. Reduced motion removes orbital travel, zoom and entrance animation without hiding content.

## 10. State rules

| Condition | Required response |
|---|---|
| Missing or withdrawn Spotlight | Omit section and spacing, recalculate eligible discovery |
| One or two discovery articles | Show lead alone or lead plus support, then stop. No duplication or filler. Leave incomplete later rows in source order |
| Missing or failed image | Approved branded fallback with appropriate alt or omit image cleanly until cleared. No draft substitute or broken icon |
| Missing author photo | Initials from approved public name, hidden from assistive technology when redundant |
| Long headline, name, query or category | Wrap naturally, break long unspaced tokens, preserve full meaning and link target |
| Empty or whitespace-only query | Proposed labelled prompt retaining field and clear action, no broad accidental query. Direct search state noindex |
| Zero matches, valid empty taxonomy, new blog | Use distinct S07 states. No sample records |
| Invalid page, nonexistent category or author | Real 404 with safe route back to the blog |
| Temporary database or service failure | Real 503 with retry and navigation. No false zero counts, no private error details |
| Enhanced request pending or failed | Keep previous results identified, set busy state and announce progress. Optional skeleton only after interaction. Clear busy state, offer retry and avoid stale response replacement |
| Reduced motion or no scripting | Static artwork, complete content and native search, archive and pager navigation |

## 11. Accessibility

Target WCAG 2.2 AA. Preserve skip navigation and semantic header, main, article, labelled navigation, search and footer landmarks. One meaningful H1 per route, sequential section and card headings. Use visible or programmatic search labels, native buttons, named pager directions and current-page semantics. Maintain DOM order, visible unclipped focus, no traps, keyboard-reachable local scroll and no hover-only information. Mark decorative artwork with empty alt or exclude from the accessibility tree. Describe informative photos in context. Announce results politely, identify errors and associate corrections with fields.

Verify normal text 4.5:1, large text and meaningful control boundaries 3:1 where applicable. Primary amber on white is insufficient for ordinary text. Use navy or evaluate existing --amber-text #9F6302 on the actual surface. Pair amber accents with text, shape or current semantics. Verify at least 24px target size or applicable spacing exception, aiming for 44px where practical. Test screen readers, touch, zoom, reflow to 320px, forced colours, motion controls and sticky/floating overlap.

## 12. Performance

Deliver headings, real results, links, metadata and controls in initial server HTML. Minimal progressive JavaScript, no public editor runtime, framework migration or animation library. Reuse local fonts with existing fallback metrics. Use explicit dimensions, responsive sizes, WebP and supported AVIF plus fallback. Prioritise the measured above-fold LCP candidate, lazy-load below fold, avoid preloading every card and prevent layout shifts. Test lab results against a served baseline separately from field p75 targets of LCP <=2.5s, INP <=200ms and CLS <=0.1. No performance evidence exists for these unbuilt designs.

## 13. SEO and routes

[SEO-02](seo.mjs) currently recognises listing, article and archive paths. It does not implement blog routing. The article matcher can accept the word search. BL-03-D02 approves /blog/?q={query}. Reserve search during slug validation. Never treat search results as an article. No route has been activated.

Submit a native GET form to /blog/ with field q. Encode terms in the URL, for example /blog/?q=seo and /blog/?q=growth+strategy. Safely retain the submitted value in the labelled field. Render matches and true counts from eligible public releases on the server without JavaScript. Preserve the query across applicable pagination and approved sorts. All active search responses, including zero matches, require noindex and XML exclusion. With no active search preserve the ordinary listing and its existing canonical eligibility. Do not cache results as the base listing.

| State and path | HTTP | Production indexing and XML |
|---|---|---|
| Eligible /blog/ | 200 | Requires production approval and separate inclusion |
| /blog/category/{category-slug}/ | 200 | Default noindex, opt in after quality approval |
| /blog/author/{author-slug}/ | 200 | Default noindex, require public consent and quality approval |
| /blog/page/{n}/ or eligible nested page | 200 | Route-specific eligibility, self-canonical when eligible, independent XML decision |
| Internal search with matches | 200 | Noindex, exclude |
| Search without results | 200 | Noindex, exclude |
| Valid empty category or author | 200 | Noindex, exclude |
| Empty /blog/ | 200 | Proposed noindex until useful, exclude pending approval |
| Nonexistent archive | 404 | Not indexable, exclude |
| Invalid or out-of-range page | 404 | Not indexable, exclude |
| Temporary service failure | 503 | Temporary response, no error URL in XML. Do not withdraw otherwise valid records on transient failure |

Article links use /blog/{article-slug}/. BL-04 owns detail visuals. Existing archive pattern supports /blog/category/{slug}/page/{n}/ and /blog/author/{slug}/page/{n}/ from page two. Confirm those shapes and search pagination before implementation. Base URL is page one. Do not generate /page/1/. Decide redirect versus rejection for redundant page one. Validate positive integer bounds, lowercase slug, trailing slash, reserved operations, collisions and encoded paths. Keep context in valid links, omit tracking, avoid unapproved filter permutations in XML.

Use shared trusted origin, authorised live paths and distinct titles and descriptions per collection and number. Mirror visible breadcrumbs in BreadcrumbList and approved collection content in CollectionPage with existing WebSite and Organization IDs. No invented authors, dates, ratings or content. Do not canonicalise later pages to page one. Keep search and unapproved variants out of public indexing. Include only opted-in public canonical indexable HTTPS 200 URLs in XML. BL-07 needs the separate blog eligibility extension because the current production function rejects noindex publications. Preserve all existing review noindex,nofollow safeguards, private denials and Portfolio block. No changes to generators, robots, sitemaps or deployment.

## 14. Privacy

Separate public availability, indexing and sitemap eligibility. A published noindex release can be publicly readable if permitted. Enforce access before data selection. Never rely on noindex for secrecy. Exclude working revisions, drafts, future releases, trash, private assets, restricted previews, notes, login data, administrative contacts, privileges and internal keys from HTML, links, search suggestions, totals, structured data, client payloads and caches. Escape reflected text by context, encode URLs, validate parameter values and lengths, bind queries, restrict sort keys and avoid raw search terms in logs. No accounts for readers, public submissions, ratings, comments, discussions or new tracking systems.

## 15. Client traceability

IDs refer to individual rows in the [43-section register](DEVELOPMENT_CHECKLIST.md). Ranges include existing IDs only. Component names refer to section 7. T and D references appear below. All implementation and verification rows remain open.

| Client IDs | Units and components | Future gates | Test and open decision |
|---|---|---|---|
| R00, R01, R02 | All, shell and isolation | BL-06A, 07A, 08 | T1, T9, D8 |
| R03 | S02-S05, S07 links, routes, pager | BL-06F, 07A/H | T4, T5, T7, D3 |
| R04-R07, R22 | S02-S04, S07 editorial selection and release data only | BL-05, 06F/J/K, 07B | T3, T8, D2 |
| R08, R09, R15-R17 | S04 links and S06 existing CTA boundary. Article body, FAQ, contents, related blocks and editor remain separate | BL-04/05, 06G, 07C/D/H | T1, T9, D6 |
| R10-R12 | S01-S05, S07 public metadata, breadcrumbs and eligibility | BL-06I, 07E/F/G | T7, D3, D7 |
| R13 | S02, S04, S07 media and fallbacks | BL-06H, 07B/I | T2, T6, T8, D5 |
| R14 | S03, S04, S07 category, author identity and archives | BL-06E, 07B/E | T3, T5, T8, D1, D7 |
| R18 | S02-S05, S07 historical article destinations | BL-07H | T4, T7, D3 |
| R19.1061-1069, R19.1081 | S01, S07 branded heading and shared shell | BL-07A/B | T1, T9, D5 |
| R19.1070 | S02 Spotlight | BL-06J, 07B | T3, D2 |
| R19.1071-1072 | S01, S03, S07 category links and search | BL-07B | T4, T5, D1, D3 |
| R19.1073-1079 | S04 lead and standard cards, S02 shared article fields | BL-07B | T2, T3, D2, D5 |
| R19.1080 | S05, S07 numbered pager | BL-07B | T4, D1, D3 |
| R19.1083-1105 | Article destination and shared shell only | BL-04, 07C/D | T9, detail approvals in BL-04 section 3 |
| R19.1106-1116, R21 | All, prohibited features and public privacy | BL-06C/D/H, 07A, 08 | T8, T9, D8 |
| R20 | All, rendering, responsive behaviour, caching, SEO | BL-07A-I, 08 | T2, T6-T9, D4 |
| R23, R24 | S01-S05, S07 settings and release validation | BL-05, 06E/I/K, 07B | T3-T5, T7, D1-D3 |
| R25, R26 | All, nine journeys, evidence and handover | BL-07J, 08, 09 | T1-T9, D8 |

S06 is an owner-approved listing addition. No article CTA configuration or new conversion system is implied.

## 16. Future acceptance gates

All unchecked. Capture actual URL, build, fixture, viewport, expected and observed behaviour, screenshot or test evidence, failures and owner review. BL-08 must also exercise the nine client journeys.

- [ ] T1 Visual. Compare all seven frozen selections and order, bilingual shell, navy bookends, white Spotlight and S04 2+1 first row. Reject substitutions.
- [ ] T2 Responsive. Capture all fourteen widths plus threshold neighbours, long copy, varied portraits and landscapes, missing images, incomplete rows, local scroll, CTA wrapping and unobstructed controls.
- [ ] T3 Eligibility. Seed selected, absent, withdrawn, noindex, draft, future and changed revisions. Check Spotlight, lead identity, counts, one/two items, stable order and no fabricated data.
- [ ] T4 Navigation. Exercise links without JS and enhanced back/forward, refresh, filters, approved sorts, contextual pager, range, page one, last page, changed slugs and duplicate-free consecutive pages.
- [ ] T5 Continuum. Check author and category identity, blank, escaped, matching and unmatched queries, empty collections, invalid pages, loading, retry and real 503.
- [ ] T6 Accessibility. Verify section 11 manually and with automation, including pause, reduced motion, focus after navigation, zoom and announcements.
- [ ] T7 SEO. Inspect initial source, status and headers for each matrix row, canonical, robots, graph IDs, breadcrumbs, pagination and XML exclusions including search.
- [ ] T8 Privacy and speed. Inspect payloads, counts, logs and warmed caches before and after withdrawal. Record network, image, font, layout and lab results separately from field data.
- [ ] T9 Regression. Recheck approved fingerprints, homepage, About, 15 services, shared menu, anchor and conversion links, mocked forms, WhatsApp, SEO-02 and private Portfolio including withheld assets. No real submissions.

## 17. Owner decisions and remaining implementation parameters

| Final decision | Approved and resolved |
|---|---|
| BL-03-D01 | Blog-local neutral #F4F5F7. Preserve shared --paper #F5F5F5 |
| BL-03-D02 | Native GET search at /blog/?q={query} under section 13 |
| BL-03-D03 | Explore our services links to /#services. Book a Free Growth Call retains https://calendly.com/connect-uaegrowthagency/30min |

The shorter D1-D8 references below identify implementation checks in section 15. They are separate from the three final decision IDs. D6 requires destination verification only.

| ID | Decision and owner gate |
|---|---|
| D1 | BL-05/06E. Final CMS categories, default positive page size and approved sort options |
| D2 | BL-05/07B. First eligible lead policy, Spotlight placement and exclusion across pages, count semantics and handling across independent collections |
| D3 | Before BL-06 slug allocation and BL-07A/B. Blank-query handling, matching, relevance ordering, search pagination parameters, nested archive pagination, filter persistence and page-one handling |
| D4 | Before BL-07B. Exact breakpoints, spacing, component sizes, hero height, image ratios and optional sticky navigation |
| D5 | Editorial approval before public integration. Final copy, real bylines and consent, imagery, focal crops, fallback art and rights |
| D6 | At integration verify the approved homepage anchor and existing Calendly action. No dedicated services overview route |
| D7 | BL-07E/G and separate production review. Category and author eligibility, empty-blog noindex and paginated inclusion |
| D8 | Before stack commitment and release. Hostinger plan, runtime, routing, dependencies, storage and restoration, verified origin and explicit deployment authority |

## 18. Change control

The register freezes the owner's visual decisions only. Record proposed deviations by unit, rationale, affected states and evidence. Obtain explicit owner approval before changing a selection or shared behaviour. Record subsequent implementation, tests, owner acceptance and release authority independently. BL-04 visual and editorial approvals are recorded separately in the [BL-04 article specification](BLOG_ARTICLE_DESIGN_SPECIFICATION.md). No implementation is authorised. BL-05 through BL-09 remain pending. SEO-03 through SEO-07 and WI-03 remain paused.
