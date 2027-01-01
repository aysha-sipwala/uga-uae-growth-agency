# BL-02 | Approved architecture plan and conditional technology proposals

## BL-05-FINAL | Approved policy amendments

The [integration specification](BLOG_ADMIN_INTEGRATION_SPECIFICATION.md) and [defaults](BLOG_ADMIN_OPERATIONAL_DEFAULTS.md) govern administrative behaviour. Earlier candidate thresholds and storage strategies remain provisional through T01–T20. H05 and H06 set targets only. The owner formally froze BL-05. Implementation remains unauthorised.

**BL-04-PREVIEW** | The [accepted prototype](tests/blog-preview/README.md) is a frozen visual and interaction reference. Its local server, fixture modules and simulated behaviours are excluded from production dependencies. Review reuse of visual techniques against the approved architecture. Retain versioned public profiles and immutable historical attribution under BL04-D09.

BL-01 is complete and owner-approved. The approved direction is a modular hybrid with the existing static site preserved. All technology choices, resource limits and policies below are proposals. No blog infrastructure exists in the repository. Local verification comes first. No release authority follows from design approval.

## A. Decision and baseline

Use one modular application for publishing, with one relational database and a short-lived command for scheduled work. Isolate the static site at the routing layer when possible. Start from SEO-02 commit 74c42c0395b7de40740cecf9c56aa3171573e9b6. The [verification recipe](tests/README.md) matched d736ee609fa47e02cf7324e2b88c5afc741075bdba7653d71fca9c395dec7479 across 12 normalised files. All 26 planned pages, 15 frozen services, existing conversions and Portfolio restrictions including 20 visible and five withheld projects remain protected. Render remains static review only. Hostinger is intended, exact plan unknown.

## B. Backend choice

| Concern | Fastify 5 | Express 5 | NestJS |
|---|---|---|---|
| Security, input, output | Scoped hooks, JSON Schema validation and response schemas. Use developer-owned schemas only | Explicit middleware for validation, output and error boundaries | Guards, pipes and interceptors. Requires deliberate global registration |
| Identity and sessions | Auth handler adapter, cookie and session plugins available | Broad middleware, Passport and session ecosystem | Passport guards and underlying HTTP adapter sessions |
| SSR and static | HTML replies or view plugin, scoped static plugin | View engines and express.static | View and static support depends on adapter |
| MariaDB, scheduled jobs | Inject pool in plugin, run independent command | Inject pool via service module, same command | Providers and scheduler facilities, still require durable jobs |
| Testing | In-process inject plus real HTTP | Supertest or real HTTP | Testing module, adapter integration tests |
| Cost and maintenance | Small scoped plugin set, explicit version compatibility | Small base, more local policy wiring | Modules and dependency injection add build and upgrade work |
| Hosting and throughput | Single Node process, low overhead expected | Same hosting class, lightweight | Same runtime with adapter and bootstrap overhead |

Recommend Fastify for scoped admin protection, request and response contracts and in-process tests. Express is the simpler fallback for an incompatible plugin. Nest's abstraction cost is difficult to justify for one publishing application. No performance ranking measured. All require maintained runtime and dependency patches. Check current supported majors, plugin compatibility, advisories and licence notices at selection, lock versions and test upgrades monthly and on urgent security releases. No fourth framework solves a demonstrated gap.

References: [Fastify support](https://fastify.dev/docs/latest/Reference/LTS/), [validation](https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/), [testing](https://fastify.dev/docs/latest/Guides/Testing/), [Express support](https://expressjs.com/en/support/), [Nest adapters](https://docs.nestjs.com/techniques/performance).

## C. Candidate stack

Node 24 LTS with ESM, Fastify 5, escaped server templates (evaluate Nunjucks with autoescape and strict undefined), MariaDB/InnoDB, Better Auth subject to adapter proof, Tiptap open-source modules, sharp, server-side allowlist sanitisation, native Node tests and existing browser tooling. Vanilla public enhancements only. No new frontend framework, distributed services, Redis or production container dependency. Check [runtime support](https://nodejs.org/en/about/previous-releases) before pinning.

## D. Hosting gates

| Gate | Managed Node candidate | Hostinger VPS | PHP fallback |
|---|---|---|---|
| Runtime and data | Confirm Node 24, ESM, port binding, TLS database connection, MariaDB version, utf8mb4, locks, pool limits | Maintain runtime, MariaDB and proxy ourselves | Only if Node unavailable and VPS operations declined. Verify supported Laravel/PHP pair, Composer, extensions and MariaDB |
| Files and images | Prove private path survives two deploys and rollback. Test sharp native binaries, memory and codecs | Persistent volume outside releases with quotas | Verify private filesystem, Imagick or equivalent and codecs |
| Scheduling | Confirm one-minute cron, separate secret loading, overlapping job protection | Supervised system timer with least privilege | Artisan scheduler with same database guarantees |
| Environment and mail | Confirm secret injection for app and command, outbound TLS SMTP or approved HTTPS mail API, verified sender and reset delivery | Configure and maintain same controls | Private environment outside web root and same mail test |
| Edge | Verify certificate, trusted proxy, path delegation, CSP and cookies, 301/302/404/410, compression, private cache bypass | Configure routing and headers explicitly | Confirm document root and rewrites preserve frozen paths |
| Recovery | Test DB and files export, retention, restore, previous artifact redeploy | Own patching, snapshots, export and restore | Verify equivalent release and migration rollback |

Managed Node is conditional. [Hostinger limits](https://www.hostinger.com/support/hostinger-node-js-limits-for-web-and-cloud-plans/) preclude relying on permanent workers. [Cron](https://www.hostinger.com/support/how-to-run-cron-jobs-for-node-js-websites-at-hostinger/) uses UTC, has a 30-minute cap and needs independent environment configuration. [Runtime options](https://www.hostinger.com/support/how-to-select-the-node-js-version-for-your-application/), [MariaDB](https://www.hostinger.com/support/1583226-which-database-management-system-is-used-at-hostinger/), [backups](https://www.hostinger.com/support/5981435-how-to-download-backups-at-hostinger/) and [Laravel deployment](https://www.hostinger.com/support/6152127-how-to-deploy-laravel-at-hostinger/) describe products, not account entitlements. PHP needs a versioned SEO projection generated by the shared JS authority on every release with parity fixtures. Reject this fallback if equivalent dynamic metadata cannot be maintained. No separate Render backend needed locally.

## E. Same-domain delivery

Prefer separate static and application origins behind an approved path router. Delegate only /blog/, /admin/blog/, explicitly approved blog assets and /post-sitemap.xml with registered shards. Keep existing routes and main sitemap at their existing authority. Deny private upstream access, preserve original status and headers, trust only configured proxies. This keeps a blog outage from taking down frozen pages. Test direct and nested paths, trailing slash, encoded variants, cache keys, outages and rollback. Never route misses to the homepage.

If path routing is unavailable, one Fastify app may serve an immutable allowlisted static release plus exact blog routes. Never serve the repository, previews or all source files. Compare bytes, MIME, redirects, headers, form behaviour and error responses before cutover. This shares failure and deployment risk. Retain static-only rollback. Choose VPS if neither managed topology passes. No routing changes at BL-02.

## F. Proposed file and service boundaries

All paths below are prospective beneath blog/ except the existing shared SEO module.

    server.mjs                 bind validated port, shutdown and drain
    app.mjs                    build injectable app and scoped plugins
    config/                    environment schema and trusted origin policy
    db/                        pool, transactions, repositories, migrations/
    auth/                      identity adapter, sessions, MFA, grants
    admin/                     protected HTML routes and api/ handlers
    public-routes/             listing, article, search, taxonomy
    views/                     escaped public/ and admin/ templates
    assets/                    scoped styles and vanilla enhancements
    articles/ editor/          revisions, block schema, links and validation
    taxonomy/ settings/        profiles, categories and defaults
    media/                     storage adapters, validation and delivery
    publishing/ jobs/          releases, outbox, reconciliation, run-due.mjs
    seo/ sitemap/ redirects/   shared adapter, XML and blog route resolution
    cache/ logging/            versions, redaction, request IDs and errors
    tests/                     unit, db, http, browser, fixtures, recovery

Only public GET/HEAD handlers read published projections. BL-03-D02 fixes native GET search at /blog/?q={query}. Encode and safely retain the query, server-render eligible public matches and counts without JavaScript, carry applicable sort and pagination context, and enforce noindex and XML exclusion. Without active search preserve the canonical listing. Reserve search before slug allocation. Matching, blank input, relevance and pagination parameters remain open. Admin HTML and same-origin /admin/blog/api/v1/ commands share session, CSRF and object checks. Only narrowly scoped login, challenge, invite and recovery actions precede a full session. No public write interface. Controllers validate input, services enforce policy, repositories bind SQL. Return 400/422 validation, 401/403 access, 404 hidden or missing, 409 stale version, 429 throttling, 503 temporary failure. Return request IDs and safe messages. Log structured outcomes without secrets or article bodies. Validate environment at startup and deny release when origin or permissions are absent. Separate server secrets from build-config.mjs and browser assets.

## G. Relational design

Proposed dictionary and relationship diagram in adjacency form. Each arrow is a foreign key from many rows to one target id unless a unique key limits it. I = BIGINT UNSIGNED, S = VARCHAR(191), T = TEXT, J = validated JSON, D = DATETIME(6) UTC, B = boolean, N = unsigned INT, H = BINARY(32). Each table has id I primary key unless PK specified. ? permits null. U unique, K secondary index. Use case-normalised unique identifiers and binary normalised paths. Auth rows are logical contracts to map onto the selected provider's own schema, never a second credentials store.

    users(email S U, display S, role S, can_publish B, status S, auth_epoch N, created D)
    credentials(user I U -> users, provider S, password_hash T, changed D)
    factors(user I -> users, type S, protected_secret T, recovery_data T, verified D?, U(user,type))
    sessions(user I -> users, token_digest H U, expires D, last_seen D, verified D?, revoked D?, K(user,expires))
    challenges(user I -> users, kind S, digest H U, expires D, used D?, K(expires))
    authors(slug S U, name S, photo I? -> media, bio_short T, bio_long T, designation S, expertise J, qualifications J, linkedin T?, website T?, seo J, consent B, indexable B)
    categories(parent I? -> categories, slug S U, name S, description T, seo J, indexable B, in_map B, K(parent))
    articles(owner I -> users, state S, working I? -> revisions, live I? -> releases, version N, trashed D?, updated D, K(owner,state), K(state,updated))
    revisions(article I -> articles, seq N, editor I -> users, author I? -> authors, title T, slug S?, intro T, body J, seo J, options J, created D, U(article,seq), K(author))
    revision_categories(revision I -> revisions, category I -> categories, is_primary B, PK(revision,category), K(category,revision))
    releases(article I -> articles, revision I -> revisions, publisher I -> users, snapshot J, digest H, first_published D, modified D, released D, operation S U, K(article,released))
    media(owner I -> users, storage_key S U, checksum H, mime S, bytes I, width N?, height N?, metadata J, status S, created D, K(checksum), K(status,created))
    variants(media I -> media, storage_key S U, format S, width N, height N, bytes I, crop S, U(media,crop,width,format))
    media_use(media I -> media, revision I? -> revisions, author I? -> authors, setting S? -> settings.key_name, slot S, alt T, decorative B, K(media), K(revision))
    links(revision I -> revisions, node S, target I? -> articles, href T, kind S, position N, U(revision,node), K(target))
    templates(name S U, config J, version N, active B)
    settings(key_name S PK, value J, version N, changed_by I -> users, updated D)
    routes(path VARCHAR(512) U, kind S, article I? -> articles, author I? -> authors, category I? -> categories, target I? -> routes, code N?, enabled B, created D, K(target), K(article))
    jobs(article I -> articles, revision I -> revisions, actor I -> users, due D, state S, expected_version N, key_name S U, lease D?, attempts N, last_error T?, K(state,due))
    outbox(operation S U, article I? -> articles, generation I, payload J, state S, next_try D, lease D?, attempts N, error T?, K(state,next_try))
    inventory(route I PK -> routes, family S, eligible B, reason S?, lastmod D?, generation I, K(family,eligible,route))
    sitemap_state(family S PK, generation I, applied I, succeeded D?, error T?)
    audit(actor I? -> users, article I? -> articles, kind S, outcome S, request_id S, detail J, created D, K(kind,created), K(actor,created))

Use fixed role policies with one explicit editor publishing grant. No free-form permissions tables needed. Enforce one primary category at release via unique nullable generated primary key per revision plus count validation. Reject category cycles. Require matching article across working/live/job references using composite keys and transactional checks. One pending job per article via unique active key. Require exactly one media usage owner. Separate login accounts from attribution. Embed ordered FAQs, sources, CTA snapshots and contents preferences in revision JSON. Use links.kind for references, manual related items and exclusions. Freeze historical byline and author relationship, media ids, resolved CTA configuration, defaults and SEO in each release. See BL04-D09 for the current public identity. The logical author record does not prescribe profile version storage. Version any published shared data changes deliberately. Derive counts from live records. Index published dates, lookup FKs and approved full-text search fields after target-engine query tests.

Prefer [MariaDB Connector/Node.js](https://mariadb.com/docs/connectors/mariadb-connector-nodejs/connector-nodejs-promise-api) with pooled bound queries for direct SQL. [mysql2](https://github.com/sidorares/node-mysql2) offers prepared statements and may avoid a second driver if required by the auth adapter. Kysely is optional for typed query construction, Prisma adds schema and client generation. Prefer a single proven pool strategy after clean-install, JSON, collation, timezone, transaction and provider migration tests on actual MariaDB. MySQL support alone is insufficient evidence.

Create base tables before circular nullable pointers. Add constraints after backfill. Version migrations with checksums, exclusive runner and expand/backfill/verify/contract releases. Test fresh and previous installs and interruption. MariaDB DDL may implicitly commit. Keep old columns through rollback window. Restrict deletion of referenced media, taxonomy and authors. Revoke accounts and retain pseudonymous audit attribution. Expire sessions and tokens. Purge unused draft revisions only under approved retention. Thirty days in trash is provisional and never authorises automatic permanent deletion. Admin purge removes dependent content in FK order, preserves minimal URL tombstones, anonymises audit pointers and respects legal holds and backup expiry.

## H. Authentication and security

Evaluate [Better Auth Fastify integration](https://better-auth.com/docs/integrations/fastify), [MFA](https://better-auth.com/docs/plugins/2fa) and [admin controls](https://better-auth.com/docs/plugins/admin) first. Verify MariaDB adapter, migrations, endpoint suppression and full session revocation. Disable registration, impersonation, factor bypass and unneeded endpoints. Passport with maintained session store and MFA/recovery libraries offers narrower components with more integration responsibility. An external identity provider adds cost, availability and residency decisions. No custom cryptography.

Provision first admin through controlled one-time operator action. Admin invites subsequent accounts with expiring single-use tokens. Verify email, set strong password using maintained provider hashing, enrol TOTP and securely issue one-use recovery codes before granting access. Every role must complete MFA. Throttle login, challenge and reset by account and IP with shared persistent limits. Provisional thresholds of five failed login/challenge attempts per 15 minutes and three resets per hour with backoff and support review. Generic responses, no permanent attacker-triggered lockout. Recovery links expire after 15 minutes, invalidate on use and revoke sessions. Password reset cannot bypass MFA. Lost-factor recovery requires independently verified identity, audit and re-enrolment. Never email credentials.

Rotate session on authentication, privilege or security changes. Propose 30-minute idle and 12-hour absolute limits, server-side revocation and Secure HttpOnly SameSite cookies without Domain. Require fresh MFA within five minutes for purge, privilege, credential, factor and redirect changes. Logout revokes current session. All-device logout, suspension and recovery revoke all sessions and outstanding access, invalidate queued grants and recheck jobs. Protect last active admin.

Follow [OWASP guidance](https://cheatsheetseries.owasp.org/). Deny by default at every handler and object. Require CSRF token and trusted Origin for writes, no mutating GETs, no cross-origin credentials. Apply blog-scoped CSP with default self, nonce or hashes for necessary scripts, object/base/frame ancestors disabled and only approved video frames. Use nosniff, DENY framing, strict-origin-when-cross-origin, limited Permissions-Policy and private no-store. HTTPS only, HSTS after domain review. No automatic remote URL fetching. Bind SQL, allowlist sort fields, validate schemas, escape output and sanitise imported and rendered HTML. Keep credentials in restricted server configuration, rotate independently of public build keys. Audit auth, denials, access changes, exports, publishing and recovery with restricted retention and no tokens, drafts or passwords. Require permission negatives, security header review, dependency and secret scans, restore drill and independent security review before release.

## I. Permission matrix

A = administrator, E = editor, E+ = editor with explicit publish grant, W = author. All require active MFA sessions. Anonymous visitors may only read public data and use limited authentication starts. Unlisted operations denied.

| Operation | A | E | E+ | W |
|---|---|---|---|---|
| Own account, MFA, devices | yes | yes | yes | yes |
| Dashboard, lists, search | all | editorial | editorial | own only |
| Create, draft, autosave, duplicate, preview, compare, restore revision, submit | all | editorial | editorial | own authorised drafts only |
| Review, return for changes, edit working revision of live post | yes | yes | yes | no |
| SEO fields, FAQ, CTA placement, related links | yes | yes | yes | no restricted blocks |
| Select existing author, category and media | yes | yes | yes | approved choices in own draft |
| Upload, crop, replace, remove unused media | yes | scoped | scoped | authorised own-draft upload only |
| Manage categories and public profile drafts | yes | scoped | scoped | no |
| Publish public profiles | explicit grant required | explicit grant required | explicit grant required | no |
| Approve, publish, update, schedule, cancel, unpublish | yes | no | yes | no |
| Trash and restore | yes | drafts | drafts, withdraw live first | no |
| Bulk operations | same per item | same per item | same per item | no |
| Permanent deletion, HTML source, templates, featured selection | yes | no | no | no |
| Redirects, XML regeneration, global settings, users, audit | yes | no | no | no |
| Non-blog site, server files, tracking, production authority | no | no | no | no |

Authors may format ordinary draft text and links. Validate changes to restricted nodes server-side, including import and duplication. Service jobs may execute only a pinned authorised operation with current permission.

A publishing grant for articles never grants profile publication automatically. Deny by default. Require separate explicit profile publication authority for eligible administrators or editors.

## J. Editor and licence register

[MIT core](https://tiptap.dev/open-source-to-platform) permits commercial use with required notices. Verify every pinned package, transitive licence and redistribution term. No paid extension, cloud document transfer or licence expenditure approved. Check the [extension catalogue](https://tiptap.dev/docs/editor/extensions/overview) at selection.

| Layer | Features |
|---|---|
| Open-source StarterKit and documented extensions | Paragraph, H2-H6 only, bold, italic, strike, underline, bullet/numbered/nested lists, quotes, rules, code blocks, undo/redo, clear marks and nodes. Add Highlight, Superscript, Subscript, TextAlign, Link, CharacterCount and TableKit as needed |
| Extension plus UGA controls | Image with media id and caption, responsive and comparison tables with headers, approved YouTube id, link title/anchor/target/nofollow/sponsored/UGC, safe new-tab rel, internal search, edit/remove and broken-link validation |
| Custom typed blocks | FAQ accordion/expanded, CTA button/banner, information, takeaway, warning, summary, pros/cons, related article, reference, PDF and contents. One source per block shared with sidebar builders |
| Commands | Drag handle, keyboard reorder, duplicate with new ids, fullscreen, find/replace via verified open extension or custom command, accessible toolbar and focus return |
| Application | Desktop/tablet/mobile private previews, text-derived word count and reading time, manual and automatic saves, immutable history, comparison, restoration, unsaved warnings, per-heading contents exclusions and stable ids |
| Import and possible costs | Sanitised plain text, HTML, Word and Google Docs clipboard handling. Test headings, lists, links and tables. Advanced document conversion, premium paste or hosted snapshots need licence review or local implementation. No collaboration, AI or comments |

Store schemaVersion plus Tiptap doc/content JSON, stable node IDs, typed attrs and marks. Validate nesting, length, URLs, image permissions, colours and heading order. H1 comes from article metadata. Admin source view round-trips the supported HTML subset only. Parse without fetching resources, strip scripts, events, arbitrary frames and inline styles, show loss warnings, reject malformed or unsupported sensitive changes. Never store executable HTML as authority. Validate again server-side and render via [static renderer](https://tiptap.dev/docs/editor/api/utilities/static-renderer) with explicit HTML mappings, escaping, final allowlist and CSP. Verify no editor bundle on public pages.

## K. Publishing state machine

| From | Action and authority | Result |
|---|---|---|
| New, restored, returned | Author on own draft or editorial team saves | Draft with new immutable revision |
| Draft | Submit | In review, submitted version locked |
| In review | Reviewer returns or publisher approves | Changes requested or Approved, no public change |
| Approved or validated publisher-owned revision | Publisher confirms release | Scheduled or published |
| Published | Editorial save | Published with unpublished edits, unchanged live pointer |
| Published with edits | Publisher updates or schedules | Published or published with scheduled update |
| Scheduled initial or replacement | Publisher cancels, or due command succeeds | Draft or prior live plus edits on cancel, published on success |
| Live in any state | Publisher withdraws | Withdrawn after explicit queue resolution, invalidate public dependencies |
| Non-live | Permitted trash action | Trashed after resolving pending releases |
| Trashed | Authorised restore | Restored then private draft, republish explicitly |
| Trashed | Admin confirms purge after checks | Permanently deleted, tombstone or approved replacement |

Only explicit transitions allowed. Autosave compares expected version, appends revision and moves working pointer only. Return 409 with compare, reload and preserve-copy options on conflict. A scheduled revision stays pinned. Require confirmed, revalidated replacement to substitute changes. Store UTC and show Asia/Dubai. Target within 60 seconds subject to measured scheduler latency. A minute tick alone cannot guarantee this.

Before release verify every section 24 check, separate hard failures from optional guidance, pre-render and prepare private variants. In one transaction lock article, job and routes in stable order, recheck grants and revision, validate collisions, create immutable release, update live pointer, aliases, media visibility, inventory, audit and generation counters, enqueue outbox and commit. Rollback leaves previous release intact. No external calls inside locks. Use operation uniqueness, short leases and conditional claims. Repeated delivery returns prior outcome. Retry transient failures with jitter after 1, 5, 15, 30 and 60 minutes, alert on first missed deadline and quarantine exhausted or invalid jobs. Reclaim expired leases and reconcile due jobs and live inventory periodically and after restarts. Cache by committed generation, bypass stale data, purge dependencies including old and new categories, authors, related sections, searches, pagination, images and XML. No shared caching of admin, private or preview responses.

### BL04-D09 | Approved hybrid author identity

Keep the original author relationship, attribution snapshot, historical revisions, timestamps and publication audit evidence immutable. Historical revision views use that release's snapshot. A profile correction cannot reassign authorship or automatically change article dates. Apply the meaningful article modification policy separately.

Maintain independently versioned public profiles with distinct working and explicitly published versions, history and audit evidence. Separate these from private CMS accounts. Only authorised editorial roles may publish a profile. Never expose working edits, private emails, account or authentication identifiers, telephone numbers or recovery details.

For the same author, an explicitly published correction may propagate to associated public articles. Where applicable resolve the latest authorised public version consistently for hero byline, biography, author archive, relevant article cards and author structured data. Invalidate dependent public caches on publication and prevent mixed versions or stale identity across HTML and metadata. Recheck warmed caches and ensure historical views remain stable.

BL-05 defines permissions and review. Exact version and storage mechanics await BL-06. Transactional publication, dependency tracking, invalidation and recovery must be designed and verified with BL-07. No schema or code is established here.

Keep public visibility, indexing, sitemap eligibility and related visibility separate. A public noindex release can qualify for recommendations if independently permitted. No private content qualifies. Preserve the future SEO-02 compatibility gate.

## L. SEO-02 compatibility proposal

Leave publication(), staticHead(), current metadata() callers and Portfolio denials unchanged. In separately approved BL-07E add a blog-only decision function and head adapter in seo.mjs. Reuse existing path, origin, escaping, entity and graph helpers. Only trusted records resolved by live pointer and explicit approved paths qualify. Do not trust headers, query flags or editor origin. Deny unknown kinds and any non-blog paths before output. Review remains noindex,nofollow without production metadata. Authorised private previews use separate protected rendering and no-store. Search is a listing mode, never an article slug.

| State | Serve | Index | XML |
|---|---|---|---|
| Admin, draft, withdrawn, scheduled only, private media | authenticated only or unavailable | no | no |
| Review | existing review gate | no | no |
| Released noindex article, search, unapproved archive indexing | public 200 if released | no | no |
| Released non-self canonical | public | policy, consolidate to approved target | no |
| Eligible self-canonical with map off | public | yes | no |
| Eligible self-canonical with map on | public | yes | yes |
| Redirect, missing or gone | status only | no | no |

Separate visibility from listing and related flags. Validate same-origin canonicals by default, block arbitrary external overrides pending approval. Generate one H1 and title with independent fallbacks, robots directives with conflict checks, OG and X fallbacks, approved media URL resolver, visible breadcrumb trail including pagination, stable /#organization and /#website and per-page ids. BlogPosting or Article, Person, ImageObject, BreadcrumbList, visible FAQPage and VideoObject only where supported. Validate escaped JSON-LD and exact published dates. Test all rows, malformed paths, spoofed origins, no-JS output, exclusions, existing fixture parity and private denials. No production switch added.

## M. Sitemap and redirect contract

BL-07 implements isolated blog XML and tests against synthetic index and urlset inventories. Preserve main URL and every cleared entry, convert urlset to a child before adding direct children. Proposed main /sitemap.xml includes page, service, separately cleared Portfolio, /post-sitemap.xml, category and author children as eligible. No nested index. SEO-03 owns actual sitewide discovery rollout. SEO-04 stays paused for broader site policies. No global crawler, canonical, redirect, DNS or production activation here. Verify real inventory and resolve conflicting legacy URLs first.

Only unique HTTPS canonical approved 200 indexable opted-in URLs without tracking. Derive W3C lastmod from significant committed public changes, never reads or draft saves. At publication including scheduled release, update, rename, withdrawal, deletion, republish, canonical or index change recalculate eligibility transactionally. Restore alone remains private. XML-escape, stream stable ordered rows and split at or before [50,000 URLs or 50 MB uncompressed](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap). Register every shard directly. Read committed generation on requests and rebuild stale results from inventory. Compare generation before swapping caches. Nightly and on-demand reconciliation detects drift. Display included/excluded counts, health, last success and errors, view, validate and regenerate.

Reserve category, author, page, search, admin, preview, drafts, internal and operational paths. Enforce lowercase hyphen slugs with no date/id segments, reject ambiguous encoding, traversal and duplicate paths. Keep published slug independent of title. Resolve internal links by stable id, flag unsafe literal changes. All prior aliases point directly to current live target via 301. Temporary 302 requires explicit approval. Reject cycles, chains, external destinations, live collisions and non-blog writes. Return real 404 on missing or unavailable and 410 on approved removal. Disable stale aliases on withdrawal. Validate pagination bounds, base for page one and self-canonical later pages.

## N. Media

Prefer durable private filesystem outside releases if confinement, quotas and restore pass. Otherwise evaluate private object storage with scoped credentials, versioning and controlled delivery, accounting for egress and residency. Authorise each draft read, use opaque storage keys, no public originals. Propose 10 MiB per JPEG/PNG/WebP, 24 megapixels, 8192 px maximum edge, ten files and 40 MiB per request, single processing worker until profiled. Reject animated, executable, unsupported and SVG inputs. Check signature, decoded type, dimensions and resource limits. Quarantine, scan, normalise orientation, strip private metadata, re-encode and retain authorised credit. Deduplicate privately without cross-user disclosure.

Prefer [sharp/libvips](https://sharp.pixelplumbing.com/install/) after target binary and [format checks](https://sharp.pixelplumbing.com/api-output/). ImageMagick with locked policy is a fallback only on controlled hosts. Generate WebP and supported AVIF, compatible fallback and widths 320/480/768/1024/1440/1920 bounded by native size. Store dimensions, crop and checksum. Emit srcset, sizes, intentional decorative alt, priority for LCP and lazy loading below fold. PDFs up to 15 MiB, verify format and scan, reject encrypted or active content, quarantine on scanner failure, authorised attachment delivery with nosniff. Publish only approved derivatives through live usage checks. Replacement creates a new asset. Prevent purge while referenced by releases, retained revisions, authors or settings. Revoke obsolete delivery and invalidate caches on withdrawal.

## O. Recovery

Proposed RPO 24 hours maximum and RTO four hours subject to approval. Daily consistent DB export and matching versioned media manifest with checksums, independent encrypted copy, pre-migration backup, restricted recovery credentials, monitored failures and provisional 30-day rotation. Restore in isolation before launch and quarterly. Disable jobs, mail and public routing, restore matching schema and media, check references and hashes, revoke sessions, reconcile events and XML, test private access and timing before enabling work. Roll back application artifact against compatible schema first. Restore data only under approved incident plan accounting for intervening writes.

## P. Test architecture

Use deterministic clocks, disposable MariaDB matching host, synthetic identities, fixtures, fake mail, private media and no external submissions. Node unit tests for rules and renderer, Fastify inject for endpoints, real HTTP behind target proxy for cookies, status and cache. Test migrations and race conditions with separate connections. Exercise each role, absent grants, MFA, reset, suspension, revocation, CSRF, sanitisation, media isolation and dependency review. Editor round-trip every mark/block, paste fixture, source loss, keyboard order and autosave conflict. Test clock boundaries, duplicate jobs, terminated worker, partial failure, replay and restore. Validate XML limits, URL transitions and header parity.

Retain client tests 1 new post, 2 update, 3 URL change, 4 noindex, 5 unpublish, 6 scheduled, 7 delete/restore, 8 security, 9 existing website. Each assertion is indexed in the checklist. Run established fourteen measured widths, touch, keyboard, reduced motion, zoom, manual assistive technology and automated WCAG 2.2 AA checks. Compare browser and Lighthouse lab results against served baseline. Real-user p75 targets LCP <=2.5s, INP <=200ms, CLS <=0.1 require separate field evidence. No blog analytics. Repeat protected suites, route inventories, mocked conversions, Portfolio isolation and SEO denials. Keep previous intermittent and accessibility findings open. Record actual outputs, failed runs and unchanged reruns.

## Q. Implementation gates

See [checklist](DEVELOPMENT_CHECKLIST.md) sections 3, 7 and 41. BL-03 listing and archives are frozen. BL-03-D01 keeps #F4F5F7 local and shared --paper at #F5F5F5. BL-03-D03 fixes Explore our services at /#services. BL-04 visual selections are frozen. Apply approved hybrid BL04-D09 in article section 18 and the fifteen approved defaults in section 24. Store recommendation configuration with revisions and resolve eligibility against current releases. BL-05 workspace selections are approved. Preserve navy #14213D, amber #FCA311, white #FFFFFF, grey #F4F5F7, Urbanist and Open Sans. BL-06 backend precedes BL-07 public integration. BL-08 verification and BL-09 owner freeze are separate.

## R. Planning estimates

BL-01 estimate 8-16 hours, BL-02 16-32, BL-03 20-36, BL-04 24-44, BL-05 36-64, BL-06 180-300, BL-07 100-180, BL-08 70-120, BL-09 12-24. Total 466-816 hours, remaining after BL-02 442-768 hours times agreed rate. At an illustrative USD 50/hour remaining labour is USD 22,100-38,400. BL-01 monthly scenario allowances in USD remain 0-30 incremental on compatible hosting, 15-60 new managed, 40-120 higher-resource managed or 30-150+ VPS with services. No commercial editor licence assumed. Confirm [hosting renewals](https://www.hostinger.com/pricing), storage, mail, staging, backup, support and licences before purchase. No quotes or spending authority.

## S. Decisions

No direct incompatibility identified in provisional defaults. Multiple categories require one primary for the singular category field. Keep author login separate, restrict writers to own drafts, editor publication explicit and source admin only. Enable public search with noindex, eligible category and author archives indexable by default under F02 with explicit noindex available. Use manually selected featured articles and approved contrasting CTA pairs. Apply C03-C05 retention and H05 audit targets. Verify privacy, capacity, scheduler tolerance and media limits. Keep external canonical exceptions, slug language, final contrasting CTA pairs and author consent subject to explicit review. Never substitute automatic purge for admin confirmation. Pending host evidence, mail, restore, native runtime, actual main sitemap and robots ownership, stack licences, origin and owner approval. BL-02 architecture planning is approved. All seven selections in the [BL-03 public design specification](BLOG_PUBLIC_DESIGN_SPECIFICATION.md) are owner-approved and frozen, including S04 Option B. The owner approved the BL-03 report and consolidated documentation. BL-03-D01 through BL-03-D03 are resolved. The [BL-04 article specification](BLOG_ARTICLE_DESIGN_SPECIFICATION.md) is final. The owner approved the BL-04-FINAL report, consolidated specification, all 9/9 visual directions, all 15/15 editorial defaults and revised hybrid BL04-D09. Documentation finalised and design frozen. Zero editorial approvals outstanding. Public blog and CMS implementation have not started. BL-05 is owner-approved, complete and frozen. BL-06 through BL-09 are pending. Blog frontend and backend implementation have not started. Implementation and deployment remain unauthorised.
