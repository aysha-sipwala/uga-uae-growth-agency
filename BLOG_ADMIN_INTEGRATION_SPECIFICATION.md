# BL-05 | Shared administrative contracts

Apply [approved policies](BLOG_ADMIN_OPERATIONAL_DEFAULTS.md) across [all workspaces](BLOG_ADMIN_DESIGN_SPECIFICATION.md). This document describes behaviour, without prescribing storage or technologies.

## Authority and permissions

S01 and S16 own authentication and sessions. S16 owns grants, audit and globals. S02 navigation, S03 projections and S04 commands consume scoped results. S05/S06 own content, S07 media, S08 structure, S09 engagement, S10 search metadata, S11 social and entities, S12 transitions, S13 history, S14 identities and categories, S15 routes and sitemap. Inspectors never fork policy.

Deny by default. A = Administrator, E = Editor, E+ = Editor with explicit publication grant, W = Author. E+ is a capability, not a fourth role. All require active accounts, MFA, session protection and current server-side checks at every endpoint and execution, even if hidden. Check object ownership, field grants, nested blocks, referenced assets, previous version and bulk items individually. No authority over other website areas. Denials leave no mutation. Revoke sessions on suspension and recheck queued work.

| Capability | A | E | E+ | W |
|---|---|---|---|---|
| Personal account and devices | Own | Own | Own | Own |
| View, save, compare, privately preview, submit and restore working versions | All authorised | Editorial scope | Editorial scope | Own authorised drafts only |
| Review submissions and request changes | Yes | Scoped | Scoped | No |
| Approve for release, publish, schedule, cancel, update or withdraw | Yes | No | Scoped | No |
| Edit SEO, FAQs, restricted blocks and placements | Yes | Scoped | Scoped | No |
| Media | Manage | Scoped management | Scoped management | Authorised upload and selection for own draft only |
| Author and category management | Yes | Scoped | Scoped | Select permitted records only |
| Publish public author profile | Separate grant | Separate grant | Separate grant | No |
| Trash or recover | Yes | Drafts only | Scoped, withdraw first | No |
| Bulk | Per item | Per item | Per item | No |
| Permanent deletion, safe source mode, template administration, Spotlight selection | Conditional | No | No | No |
| Accounts, security, globals, route changes, sitemap regeneration, recovery and audit | Yes | No | No | No |

Use BL-02 H safeguards, including CSRF and origin checks for writes, parameterised queries, secure cookie rotation and revocation, CSP, restricted CORS, escaping, server sanitisation and private no-store. Sensitive actions require fresh authentication, impact review, confirmation and a second authoritative check. Never log secrets or article bodies.

## Lifecycle and transition matrix

Track seven independent dimensions. Review is Draft, In review, Approved or Changes requested. Public availability is private, live or withdrawn. Working state is clean, changed, saving, saved, failed or conflicting. Schedule is absent, pending, executing, failed, cancelled or completed. Search is independently eligible or excluded. Record is retained, trashed or purged. Reconciliation is idle, pending, complete or failed. A live article can have both working changes and one pending update. Count records once per matching dimension. Draft counts do not imply all working changes are unpublished first releases.

Writers below means authorised A/E/E+ or W in scope. Publisher means A/E+. Require current permissions, version checks and an audit of actor, operation, affected versions, reason, time and outcome on every row, including failure. Unmentioned dimensions stay unchanged. “Private” means no public, search or public-media change. “Activate” applies the public contract below. On failed preconditions preserve pointers and dependencies, show the owning finding and refresh before retry. Commands must be safe to repeat. Resolve pending releases explicitly before manual live changes. A failed replacement keeps its predecessor.

| Transition | Authority and guards | Version, public, queue and dependency effects | Recovery or exception |
|---|---|---|---|
| Create draft | Writer, new identity | Private Draft, private asset references, no queue | Correct identity and retry |
| Save | Writer, current editable base | Private new working version, invalidate stale approval, coalesce autosaves | Compare conflicts, preserve unsaved input |
| Submit for review | Writer, saved version | Pin In review, private, lock submission | Return to editor if invalid |
| Approve review | Publisher, current submission | Approved version only, private | Re-review changed work |
| Request changes | A/E, current submission | Changes requested with reason, unlock private edits | Resubmit after changes |
| Publish | Publisher, validated approved first release or eligible self-publication | Activate selected snapshot, resolve queue | Keep private on failure |
| Update | Publisher, same gates and live base | Activate replacement, retain prior history | Serve prior version if activation fails |
| Schedule | Publisher, eligible revision and future instant | Private immutable queue entry, reserve dependencies | Correct time or conflict |
| Reschedule | Publisher, pending unclaimed job | Same snapshot, new instant | Refresh if already claimed |
| Replace scheduled revision | Publisher, confirmed eligible version | Swap pending target atomically, retain old history | Reinspect pending version |
| Cancel schedule | Publisher, pending unclaimed job | Cancel, keep protected snapshot and live state | If executed, use explicit new action |
| Execute release | Delegated job, due, unique claim and current grant | Activate exact queued snapshot once, preserve newer edits | Revalidate and reconcile by release identity |
| Fail release | Worker, failure before activation | Failed job, no new public exposure, retain pin | Bounded transient retry or authorised correction |
| Recover reconciliation | A or scoped worker, activated release | Replay outstanding cache, route verification and XML work only | Recheck current generation and alert on persistent failure |
| Restore revision | Writer, retained accessible version and dirty-work decision | New private Draft with copied references, preserve schedule | Resolve missing dependencies without rewriting history |
| Unpublish | Publisher, live, confirmed queue resolution | Withdraw, remove discovery and sitemap eligibility, revoke unshared public assets | Check route and retry dependent work |
| Trash | Permitted A/E, no live or pending release | Retain protected dependencies privately for recovery | Withdraw or cancel first |
| Restore from trash | Permitted A/E, retained trash record | New private working copy, no revived route, schedule or grants | Resolve collisions before release |
| Permanently delete | A only, after 30 days, confirmed dependency clearance | Purge eligible record, preserve required audit and route policy, release only unreferenced assets | Deny if protected, inspect residual references, no routine undo |

Authors always need review. Own validated Administrator or E+ content may proceed through the publication gate without a separate reviewer. Review alone never activates. Display Asia/Dubai times and store UTC. Recheck current grants, missing dependencies and conflicting claims on delayed execution.

## Activation and effective visibility

1. Authorise the request and load the exact revision and dependency versions.
2. Validate with current shared rules. Check the base, pending release and conflicts.
3. Show public, route, SEO, asset and timing impact. Confirm explicitly and revalidate. Scheduled execution uses prior approval of the exact pinned payload.
4. Atomically activate snapshot and required route changes with durable reconciliation intent. Only authorised public derivatives or eligible documents become accessible.
5. Reconcile public article, listing, affected archives, related content, internal references, sitemap and caches. Verify responses and record the outcome.

Distinguish failure before activation, success, activated with work pending, fully reconciled and reconciliation failure. Preserve the previous public version only on pre-activation failure. Never reactivate to repair a projection. Deduplicate retries and suppress stale jobs.

Public access requires a live eligible record. Private previews require current authorisation. Noindex is never access control. F01 defaults apply only on eligible production pages. Search results stay noindex. Archive eligibility includes published identity, value review and effective per-archive policy. Listing and related visibility each have separate controls and require current public access. Public noindex can qualify for related results. Resolve exclusions, manual order and duplicates before deterministic category fill. Keep empty journal navigation.

Sitemap membership requires active public publication, effective index permission, self canonical, clean absolute HTTPS URL on verified production origin, HTTP 200, requested inclusion and permitted environment. Exclude private, pending-only, preview, admin, deleted, redirected, tracking, duplicate, error and noncanonical URLs. Update accurate W3C lastmod for meaningful public changes only. Recompute on every transition including slug, canonical and policy changes. Preserve the main URL and every website entry. Extend an existing index or migrate a urlset to a preserved child under an index after approval. Never nest indexes or insert sitemap references in a urlset. Register each size-limited post child directly. Validate XML and actual URL responses. No indexing guarantee.

Handle confirmed slug changes with validated 301s directly to the latest URL. Repair safe ID-based links, flag ambiguous literals for review and never rewrite immutable history. Check 302 temporary routes and 410 without a target. Preserve non-blog ownership. No route activates in review.

## Dependency and inheritance matrix

| Authority | Resolution and activation |
|---|---|
| Immutable article | Pin body, title, slug, SEO and social overrides, effective inherited article defaults, structure, CTA copy, related configuration, historical attribution and placement metadata at release. Schedules remain immutable. |
| Protected references | Keep asset versions, citations, historical and manual checkpoints while retained. Coalesce ordinary autosaves only under C03. Historical preview identifies missing resources, current dependencies and renderer differences. |
| Public identity | BL04-D09 uses the same author's explicitly published profile across byline, signature, archive, cards and graph. Never reassign historical authorship or reset article dates on profile refresh. |
| Current security | Re-evaluate permissions and media grants on every request. Restoration cannot revive sessions, credentials or privileges. |
| Explicit global activation | Apply defaults prospectively. Opt in inheriting working copies only. Compare affected records before activating new published versions. Skip explicit overrides, scheduled and historical versions. Listing settings activate separately. Restore as a reviewed new configuration. |
| Dynamic eligibility | Re-evaluate related targets, archive membership, current disclosures and discovery at read time. Never expose withdrawn content from cache. |

Resolve explicit field value, intentional omission where allowed, eligible article value then approved configured fallback. Show provenance or unresolved state. Keep H1, visible title and search title independently editable. Social fields use platform override, shared social value, eligible article metadata/image, then journal fallback. Empty is not a deliberate suppression. Apply safe output encoding and visible-content checks after resolution.

## Common findings

Use a stable rule identifier plus record, field or block, severity, operation, reason, suggested resolution and link to authoritative editor. Reuse the same findings in S03, S04, S10, S11 and S12. Each missing mandatory check fails closed. Never use numerical scores. Reject unsafe data on save even when incomplete drafts are permitted.

| Severity | Conditions and destination |
|---|---|
| Publication blocker | Missing title/content or unsafe markup to S05/S06, unauthorised asset or absent required alt to S07, unresolved citation or invalid enabled FAQ to S08, missing enabled CTA anchor to S09, unsafe required URL or slug conflict to S10/S15, invalid required public dependency to its owner, permission failure to S16, revision conflict to S13, unavailable mandatory validation to S12. |
| Advisory | Optional missing description or metadata, unusual length, heading hierarchy concerns, optional image omissions or repetitive CTA. Link the field. Explain safely omitted optional semantic entities. |
| Informational | Intentional noindex, inherited field, disabled optional section or deliberate XML exclusion. Show effective result and source. |

## Reconciliation decisions

The client functional and security scope controls, followed by explicit owner amendments, BL-02, frozen BL-03/04, accepted preview, approved BL-05 units and defaults, then provisional technical choices. Resolve later explicit amendments within their scope. Escalate unresolved conflicts before implementation.

- BL-02 I denied writer uploads and editor taxonomy work. A03 and S14 now allow scoped Author uploads and Editor management of profiles and categories. No general media management for Authors. Separate profile publication grants remain required under BL04-D09. R15 still limits FAQ creation to A/E.
- BL-02 K combined review and release. A04–A05 and B01–B06 separate them. Prior pending approval maps to In review. Approval protects one version. Saving, scheduling and restoration cannot publish.
- R10 five tabs and R04 navigation remain accessible through S02/S04/S10/S11. Status colours supplement severity text. No extra global module or scoring. R17 styling uses approved accessible choices.
- R14 permits noindex categories. F02 defaults apply only to eligible archives. Preserve explicit noindex until enabled. Review restrictions override all production defaults. R11 assumes a root sitemap, but its deployed ownership and shape require T02/T16 evidence before integration.
- Public editorial decisions BL04-D01 through BL04-D15 remain in force. Administrative D01–D06 refine TOC thresholds, FAQ state, recommendation limits, CTA copies and citations without altering public designs. G02 replaces the fixture page size for production. BL-03 search ordering, eligible lead treatment, final taxonomy, public content rights and exact host policies remain separate integration inputs.
