# BL-05 | Growth Journal administrative design

All sixteen Option A directions and their specialist surfaces are owner-approved. BL-05 is complete and frozen by [explicit owner approval](BLOG_ADMIN_DESIGN_CONSOLIDATION_REPORT.md). No implementation. The BL-05-FINAL owner brief sections 6–21 and 24 supply the visual baseline. No original conversational mockups were found in the repository. Exact dimensions and breakpoints are illustrative until tested.

## Common contract for S01–S16

Use the [integration contracts](BLOG_ADMIN_INTEGRATION_SPECIFICATION.md) for every action, [approved defaults](BLOG_ADMIN_OPERATIONAL_DEFAULTS.md) for policy, [source crosswalk](BLOG_ADMIN_TRACEABILITY.md) for individual R rows, [feasibility register](BLOG_TECHNICAL_FEASIBILITY_REGISTER.md) for open T items and [planned tests](BLOG_ADMIN_ACCEPTANCE_TEST_PLAN.md) for AT cases. All unit lists are acceptance requirements. A unit passes only when its permitted workflow, rejected counterpart, recovery and all common states work with real authorised records. These are design requirements only.

- Use bilingual UGA identity, navy #14213D sidebar, amber #FCA311 active marker with text and current indicator, white #FFFFFF header and cards on #F4F5F7. Use dark amber for text only with verified contrast. Urbanist page title precedes section headings and Open Sans labels, body and supporting details. Use existing spacing rhythm, generous group separation and tighter label-to-field spacing.
- Desktop order is breadcrumb and scope, heading and primary action, status and blockers, main record or list, contextual inspector. Keep one dominant amber action with navy text, secondary outlined actions and distinct labelled destructive confirmation. Show persistent labels, help, required state and linked errors. Status includes text and icon independent of colour. Registry headers expose sorting, selection and scope. Cards link to underlying permitted records.
- Tablet collapses navigation and turns the inspector into a labelled drawer. Mobile uses a masthead, one task column, stacked actions and full-width contextual tools. Keep save, cancel and recovery reachable above the software keyboard. Use labelled stacked registry rows or a locally scrollable comparison with row identity. S01 omits authenticated chrome. Collapse preview beside editing into a switchable view without losing edits or position.
- Tab follows visual order. Use native controls, visible focus, keyboard alternatives for dragging, labelled diagram equivalents, skip navigation and announced status changes. Modal drawers and dialogs contain focus, name their impact and return focus on exit. Escape cancels safely with dirty-state protection. Reduce motion to static artwork and immediate state changes. No information depends on hover or animation.
- While loading reserve the region, announce busy and prevent duplicate writes. Distinguish first use from no matches and offer permitted creation or clear filters. Mark stale or partial records, never imply success. On failure keep safe inputs and offer scoped retry. On expiry protect work and reauthenticate. Restricted states disclose no private names or totals. Never retain credential fields as recoverable work.
- Enforce S16 grants, ownership and field checks server-side, including search, previews and bulk rows. Deny unknown permissions. S01 gates all private operations. S02–S04 consume records without independent release authority. S05–S11 change working data only. S12 alone activates articles. S13 restores working copies. S14–S16 use separate explicit identity, infrastructure and configuration actions. Reject unsafe input even in drafts and link findings to the owning field.

## BL-05-S01 | The Secure Gateway

**Option A approved.** Private entry /admin/blog/ and invitation or recovery link.

- **Primary and secondary actions.** Complete verified sign-in. Reveal password or request recovery.
- **Ownership, dependencies and acceptance.** S16 owns account eligibility. S01 owns challenges. Only verified users enter S02. Reuse or reset cannot open a draft.
- **Traceability.** R00 R03 R21 · H01 H02 H03 H04 · T04 T09 T11 T12 T13 · AT01 AT17. Apply the common contract and the module-specific release and access rules below.

**Visual requirements**

- Premium split-screen authentication layout.
- Navy UGA branding panel.
- Existing approved bilingual brand identity.
- Amber accent and restrained orbital visual treatment.
- Light neutral authentication workspace.
- Responsive mobile masthead.
- No public registration.

**Required authentication workflows**

- Email and password sign-in.
- Password visibility control.
- Required authenticator-based MFA.
- Secure first-time account enrollment.
- First-time MFA enrollment and verification.
- Recovery code generation and controlled use.
- Forgotten password request.
- Enumeration-resistant recovery confirmation.
- Expiring single-use password reset links.
- Invalid or expired link handling.
- Rate-limited authentication attempts.
- Session expiry and reauthentication.
- Secure account recovery.
- Return to sign-in following password reset.

Password reset must not bypass MFA.

Unauthenticated users must not access protected administrative records, private previews or draft media.

Noindex is supplementary search protection, not authentication.

Authentication library selection, hashing parameters, token expiry, rate limits and session thresholds remain subject to BL-06A verification.

## BL-05-S02 | The Editorial Command Centre

**Option A approved.** Every signed-in destination.

- **Primary and secondary actions.** Go to an allowed workspace. Search or collapse navigation.
- **Ownership, dependencies and acceptance.** S16 supplies scope. S05 guards dirty exits. A denied destination reveals no record even via direct URL.
- **Traceability.** R01 R03 R04 R21 · A01 H02 H03 · T02 T04 T19 · AT03 AT20. Apply the common contract and the module-specific release and access rules below.

**Required navigation**

**Workspace**

- Dashboard.

**Content**

- All posts.
- New article.
- Media library.
- Categories.
- Authors.

**Search and SEO**

- Redirects.
- Sitemap.

**Configuration**

- Blog settings.
- SEO settings.
- Security.
- My account.

**Persistent secondary destinations**

- View public journal.
- Sign out.

**Visual and interaction requirements**

- Navy sidebar.
- Amber active navigation indicator.
- White utility header.
- Light neutral workspace.
- Breadcrumbs.
- Collapsible desktop sidebar.
- Role-aware destination search.
- Account menu.
- Responsive mobile navigation drawer.
- Accessible focus management.
- Unsaved-change protection.

Specialist workspaces must open contextually from their authoritative modules rather than creating excessive permanent navigation destinations.

Navigation visibility does not replace server-side authorisation.

No unnecessary notification systems, workspace switching or analytics modules.

## BL-05-S03 | The Editorial Overview

**Option A approved.** Workspace / Dashboard.

- **Primary and secondary actions.** Inspect scoped attention cards. Create a post or open a filtered queue.
- **Ownership, dependencies and acceptance.** Read S04, S12, S14 and S15 only. Show totals for articles, authors and categories, recent edits and publications, missing titles, descriptions and images, noindex, last successful sitemap run and errors. Explain overlap. Link upload, add category, public journal and sitemap where permitted.
- **Traceability.** R05 R11 · A01 B01 B06 F06 · T05 T10 T15 T18 · AT05 AT07 AT19. Apply the common contract and the module-specific release and access rules below.

**Required modules**

- Published article count.
- Draft article count.
- Scheduled release count.
- Articles in review.
- Recent articles.
- Editorial attention and actionable findings.
- Upcoming publication schedule.
- Sitemap health.
- Permission-aware quick actions.

Dashboard counts must use authoritative lifecycle definitions.

**Clearly distinguish**

- Public articles.
- Articles with unpublished working changes.
- Scheduled first publications.
- Scheduled updates to existing public articles.
- Failed release jobs.
- Editorial review states.

Do not misleadingly treat overlapping counters as mutually exclusive totals.

Dashboard data must respect account permissions and record scope.

Unavailable data must never be displayed as zero, healthy or successfully verified.

Provide independent loading, empty, stale, partial-failure and complete-failure states.

No analytics, traffic dashboards or numerical SEO scores.

## BL-05-S04 | The Editorial Registry

**Option A approved.** Content / All posts, with Drafts, Published, Scheduled and Trash views.

- **Primary and secondary actions.** Open a row in S05. Filter title, URL, author, category, publication, index, date or SEO status and inspect selection impact before bulk action.
- **Ownership, dependencies and acceptance.** S04 owns query and selection only. Show SEO findings separately. S12 validates each transition. S13 opens versions. Duplicate into a new private draft with fresh IDs and no inherited release. Retry failed rows only.
- **Traceability.** R04 R06 R22 · A02 A03 B02 C05 E05 · T05 T10 T19 · AT02 AT03 AT06 AT12 AT18. Apply the common contract and the module-specific release and access rules below.

**Required information**

- Featured image thumbnail.
- Article title.
- Slug.
- Primary category.
- Author.
- Editorial workflow state.
- Public availability.
- Working revision state.
- Search eligibility.
- Scheduled release state.
- Publication date.
- Last modified date.
- Contextual actions.

**Required capabilities**

- Search.
- Filtering.
- Sorting.
- Pagination.
- Permission-aware bulk selection.
- Bulk category and author changes.
- Bulk publication operations where authorised.
- Unpublication.
- Trash and restoration.
- Duplicate as draft.
- Quick edit.
- Open editor.
- Open private preview.
- Open live article.
- Schedule inspection.
- Permanent deletion with dependency checks.

Quick edit and bulk editing must not silently mutate the active public revision.

Bulk publication must apply the same authoritative validation and permission rules as individual publication.

Report per-record outcomes for partially successful bulk operations.

## BL-05-S05 | The Editorial Studio

**Option A approved.** Content / New article or S04 row.

- **Primary and secondary actions.** Write and save. Inspect URL, preview or request the permitted next transition.
- **Ownership, dependencies and acceptance.** S05 owns working fields. Show dates, alt, word count, reading time and index status beside the inspector. Pin action bar in focus mode. On failure or expiry isolate local edits, reauthenticate, compare S13 version, then explicitly merge or save a new copy. Only S12 activates.
- **Traceability.** R07 R22 R24 · A03 A04 A06 B01 C01 G03 · T05 T06 T12 · AT02 AT06 AT18. Apply the common contract and the module-specific release and access rules below.

**Required composition**

- Persistent editorial action bar.
- Main writing canvas.
- Contextual right-side inspector.
- Article, SEO and outline navigation.
- Visible save state.
- Working and published revision distinction.
- Preview action.
- Save action.
- Contextual publish, update or submit-for-review action.

**Required article controls**

- Article title.
- Independent slug.
- Public URL inspection.
- Short description.
- Author.
- Primary category.
- Additional categories.
- Featured image.
- Image placement metadata.
- Table of contents.
- FAQs.
- Sources and citations.
- CTA configuration.
- Related content.
- Publication and scheduling information.

The dedicated distraction-free mode hides peripheral navigation while retaining the active article context.

Focus mode must preserve essential save, recovery and exit controls.

Debounce autosave and expose saving, saved and failed states. Explicit save confirms the stored version. On navigation offer stay, save or confirmed discard. Expiry suspends writes until renewed access. On conflict compare both versions and preserve recoverable work before retry.

## BL-05-S06 | The Editorial Toolkit

**Option A approved.** S05 writing canvas.

- **Primary and secondary actions.** Insert between blocks. Move by keys or drag, duplicate or inspect source.
- **Ownership, dependencies and acceptance.** S06 owns structured content within S05. Fresh IDs on copies, preserve citations and asset links, flag broken anchors in S08/S09. Clean Word and Docs paste. Provide link text, URL, title, target, safe new-tab attributes, nofollow, sponsored and UGC, internal page/post lookup, edit and remove. Check broken links. Map comparison tables, takeaway and warning variants, approved YouTube, FAQ, CTA and TOC to their typed controls.
- **Traceability.** R08 R09 · A03 A06 D05 D06 F04 · T06 T19 · AT06 AT10 AT18. Apply the common contract and the module-specific release and access rules below.

Workspace and tools

- Persistent grouped editorial toolbar.
- Searchable block library.
- Contextual formatting toolbar.
- Optional slash-command insertion.
- Structured block configuration.
- Accessible block movement and duplication.
- Safe source editing for explicitly authorised users.

**Required formatting**

- Paragraphs.
- H2 through H6 headings.
- Bold, italic, underline and strikethrough.
- Highlight.
- Subscript and superscript.
- Inline code.
- Ordered and unordered lists.
- Nested lists.
- Text alignment.
- Safe links.
- Controlled typography and colours.
- Undo and redo.
- Find and replace.
- Clear formatting.
- Clean paste.
- Plain-text paste.

The article title remains the single public H1.

**Required structured block types**

1. Paragraph.
2. Heading.
3. Quotation.
4. Divider.
5. Image.
6. Video.
7. PDF resource.
8. Table.
9. Callout.
10. Pros and cons.
11. Summary.
12. Code.

Keep stable block identifiers on moves. Provide keyboard move commands and insertion between blocks. On duplication allocate a new identifier and unique heading anchor without transferring inbound placement references.

Preserve applicable media references, citations and anchors.

Unsafe HTML, scripts, event handlers, arbitrary embeds and executable content must not be accepted.

Code blocks must render inert escaped content.

Public block styling must inherit the frozen BL-04 article design.

## BL-05-S07 | The Asset Command Centre

**Option A approved.** Content / Media library or S05 picker.

- **Primary and secondary actions.** Upload or select. Inspect usage, edit placement or initiate guarded replacement.
- **Ownership, dependencies and acceptance.** S07 owns versions. S05 owns placement overrides. Drag or browse, expose safe filename, title, description and source. Resize, compress, strip private metadata, detect duplicates, inspect WebP and optional AVIF, sizes, dimensions, priority and lazy loading. Decorative alt may be empty. Deny invalid files before reuse.
- **Traceability.** R13 R21 · A03 E01 E02 E03 · T07 T08 T17 · AT04 AT13. Apply the common contract and the module-specific release and access rules below.

Workspace and tools

- Gallery-first media library.
- Digital Asset Registry list view.
- Persistent asset inspector.
- Dedicated Visual Atelier.
- Contextual asset picker.
- Usage and dependency inspection.
- Protected replacement and deletion workflows.

**Required capabilities**

- Search and filtering.
- Sorting.
- Multi-file upload.
- Independent upload progress.
- Validation and processing states.
- Retry and failure handling.
- Asset metadata.
- Dimensions and file size.
- Default alternative text.
- Captions and credits.
- Non-destructive crop and focal-point configuration.
- Responsive derivative inspection.
- Working, public and historical usage references.

Private originals and unpublished assets must remain protected.

Only eligible public derivatives or authorised published documents may be publicly exposed.

Media replacement must create a new version rather than overwrite protected assets.

Published, scheduled and retained historical references must remain intact.

Deletion requires fresh authoritative dependency checks.

SVG uploads remain disabled by default.

Exact image formats, derivative dimensions, upload limits, storage quotas, PDF validation and processing infrastructure remain technical feasibility requirements.

## BL-05-S08 | The Editorial Structure Studio

**Option A approved.** S05 outline or inline citation.

- **Primary and secondary actions.** Inspect outline and edit permitted sections. Follow references back to occurrences.
- **Ownership, dependencies and acceptance.** S08 owns revision-local structures. Recompute after S06 changes. Allow TOC title, toggle, collapse and active highlighting. Only administrators and editors may author FAQs. S11 consumes visible entries only. Surface missing sources at affected block.
- **Traceability.** R08 R15 R16 · D01 D02 D06 · T06 T19 · AT05 AT06. Apply the common contract and the module-specific release and access rules below.

Workspace and tools

- Dedicated Contents workspace.
- Dedicated FAQ workspace.
- Dedicated Sources workspace.
- Persistent contextual public preview.
- Unified editorial structure overview.
- Citation and validation audit.
- Inline citation insertion from the article editor.

**Table of contents requirements**

- Automatically derive from actual eligible article headings.
- H2 and H3 by default.
- Optional H4 inclusion.
- Stable unique heading anchors.
- Per-heading exclusion.
- Preserve actual article order.
- Hide when fewer than two eligible headings exist.
- Inherit frozen public desktop and mobile behaviour.

**FAQ requirements**

- Structured question and answer records.
- Creation, editing, duplication, deletion and accessible reordering.
- Controlled rich-text answers.
- Custom section heading.
- Enable and disable without destroying configuration.
- Accessible accordion by default.
- First item initially expanded.
- Multiple items may be opened.
- Fully expanded alternative.
- FAQ structured data only when applicable to visible eligible content.

**Sources and citation requirements**

- Stable source identifiers.
- Reusable source records.
- Publisher and title where applicable.
- Valid online source URL or appropriate offline bibliographic information.
- Optional author and date metadata.
- Private editorial notes excluded from public output.
- Automatic citation numbering by first appearance.
- Repeated citations reuse the same source number.
- Uncited further reading follows cited sources.
- Citation occurrence anchors and return navigation.
- Prevent deletion of referenced sources until dependencies are resolved.

Never fabricate missing bibliographic information.

Unresolved citations and invalid enabled FAQ records must prevent publication.

## BL-05-S09 | The Editorial Engagement Studio

**Option A approved.** S05 engagement inspector.

- **Primary and secondary actions.** Insert approved copy or curate next reading. Preview placement or exclude a match.
- **Ownership, dependencies and acceptance.** S09 owns template catalogue and per-revision choices separately. Admin maintains catalogue. Offer approved alignment and contrasting background/text pairs. Preserve CTA destination and safe destinations. Disable recommendations independently. Recheck current eligibility at render. S12 blocks orphaned enabled CTA.
- **Traceability.** R17 · D03 D04 D05 G03 · T06 T15 · AT05 AT12 AT16. Apply the common contract and the module-specific release and access rules below.

Workspace and tools

- CTA configuration workspace.
- Related content workspace.
- Reader Journey Builder capabilities.
- Dedicated reusable Engagement Library.
- Contextual public preview.

**CTA requirements**

- Fifteen service-specific templates.
- One general consultation template.
- Existing approved consultation destination.
- Safe secondary service destinations.
- Configurable headline, description and action labels.
- Optional secondary action.
- Approved visual treatments.
- Stable block-relative placement.
- Enable and disable without losing configuration.

Insert templates as editable revision-specific copies.

Template updates or retirement must not silently modify protected article revisions.

Deleted placement anchors must produce actionable validation findings.

**Related article requirements**

- Hybrid manual-first selection.
- Category-based automatic completion.
- Manual ordering and exclusion.
- Three related articles by default.
- Configurable count from one to six.
- Deterministic ordering.
- Current public eligibility inspection.
- No unrelated filler.
- No duplicate or current-article references.
- No private, unpublished or trashed articles.
- Public noindex articles remain eligible when independent related visibility permits.
- Hide the empty related section while preserving journal navigation.

Use the approved BL-04 public CTA and related-content designs.

## BL-05-S10 | The Search Visibility Studio

**Option A approved.** S05 SEO inspector.

- **Primary and secondary actions.** Edit search fields. Inspect effective mobile and desktop output.
- **Ownership, dependencies and acceptance.** S10 owns search overrides. Keep visible title, H1 and SEO title independently editable with one rendered H1. Show breadcrumb toggle, nosnippet and noimageindex. Counters, pixel estimates and 60/160 guidance are advisory. S15 checks collisions and S12 controls release.
- **Traceability.** R03 R10 R24 · F01 F02 F05 G05 · T02 T15 T16 · AT05 AT10 AT11. Apply the common contract and the module-specific release and access rules below.

Workspace and tools

- General SEO workspace.
- Advanced SEO workspace.
- Search Readiness workspace.
- Dedicated Search Appearance Laboratory.
- Effective visibility and search directive inspector.
- Metadata inheritance and override inspector.
- Published versus working SEO revision comparison.

**Required controls**

- Independent article H1 and SEO title.
- Meta description.
- Stable slug.
- Breadcrumb label.
- Optional internal focus and secondary keywords.
- Self or custom canonical.
- Index and follow directives.
- Supported snippet, image and video preview directives.
- Sitemap inclusion request.
- Independent listing visibility.
- Independent related-content visibility.

Provide desktop and mobile search appearance simulations.

Search previews are approximations, not guarantees of actual search-engine presentation.

No meta keywords output, arbitrary keyword density targets or numerical SEO scores.

Expose the effective value and provenance of inherited, overridden, intentionally omitted and unresolved metadata.

Public accessibility, indexing, canonicalisation, sitemap inclusion and editorial discovery must remain independent concepts.

Published slug changes require explicit confirmation and validated redirect consequences.

## BL-05-S11 | The Social & Semantic Studio

**Option A approved.** S05 SEO inspector / Social or Schema.

- **Primary and secondary actions.** Inspect platform card or graph. Override supported fields or disable optional entities.
- **Ownership, dependencies and acceptance.** S11 owns overrides. Read effective URL, article type, image, headline, description, published and modified dates, section, language, author URL, publisher logo, main page and word count from S05/S07/S10/S14/S16. Accessible property list accompanies graph. No duplicate entities.
- **Traceability.** R10 R12 · F03 F04 G05 · T06 T15 T16 · AT05 AT14 AT16. Apply the common contract and the module-specific release and access rules below.

Workspace and tools

- Social metadata workspace.
- Structured data workspace.
- Validation workspace.
- Dedicated Social Appearance Atelier.
- Interactive semantic entity graph.
- Read-only JSON-LD inspection.
- Published and working metadata comparison.

**Social appearance requirements**

- LinkedIn preview.
- Facebook preview.
- X preview.
- WhatsApp preview.
- Shared Open Graph metadata.
- Independent platform overrides where supported.
- Image fallback inspection.
- Meaningful image alternative text.
- Non-destructive placement-specific cropping.

Recommended social image dimensions are 1200 by 630 pixels, not a universal mandatory upload requirement.

**Structured data requirements**

- BlogPosting by default.
- Article alternative where appropriate.
- Person or Organization author.
- Existing UGA Organization publisher identity reuse.
- ImageObject where applicable.
- BreadcrumbList.
- Conditional FAQPage.
- Conditional VideoObject.

Structured data must be generated from validated eligible content.

No unrestricted JSON-LD injection.

Expose property provenance and links to authoritative editing destinations.

Distinguish syntax validity, vocabulary validity, visible-content consistency and rich-result eligibility.

Do not promise rich results or immediate external social cache refresh.

## BL-05-S12 | The Publication Command Centre

**Option A approved.** S04 action, S05 release bar or S03 calendar.

- **Primary and secondary actions.** Review blockers and confirm selected revision. Inspect queue or recovery.
- **Ownership, dependencies and acceptance.** S12 alone owns releases. S13 supplies immutable versions and S15 external work status. Show old and new route, date, permissions and exact revision in confirmation. Denials leave live and queue intact.
- **Traceability.** R06 R07 R11 R24 · A02 A04 A05 B01 B02 B03 B04 B05 B06 G01 · T05 T10 T15 T18 · AT03 AT05 AT07 AT08 AT12 AT19. Apply the common contract and the module-specific release and access rules below.

Workspace and tools

- Guided final publication confirmation workflow.
- Dedicated Editorial Release Planner.
- Calendar and release queue.
- Unified Publication Readiness Inspector.
- Publication Impact Inspector.
- Release Execution Monitor.
- Failure recovery and reconciliation inspection.

**Required publication operations**

- Publish immediately.
- Update existing public article.
- Submit for review.
- Schedule first publication.
- Schedule public update.
- Reschedule.
- Replace scheduled revision.
- Cancel pending release.
- Unpublish.
- Trash.
- Restore.
- Authorised permanent deletion.

Scheduling must target an immutable selected revision.

Later working edits must not silently replace a scheduled revision.

Use Asia/Dubai for editorial display and UTC for stored authoritative timestamps.

**Before publication**

- Verify permissions.
- Verify the selected revision.
- Detect conflicts.
- Revalidate content and dependencies.
- Inspect route and redirect consequences.
- Inspect SEO and sitemap consequences.
- Require explicit confirmation where applicable.

Distinguish failed activation from successful publication with pending infrastructure reconciliation.

Use durable, idempotent recovery requirements.

Never blindly repeat a completed publication to recover failed sitemap or cache work.

## BL-05-S13 | The Editorial Time Machine

**Option A approved.** S05 history or private preview.

- **Primary and secondary actions.** Compare two versions and confirm restore. Change viewport or save checkpoint.
- **Ownership, dependencies and acceptance.** S13 owns history. S07 and S14 supply protected dependencies. Require current session and record access for every request. Report missing versions explicitly. Restore only into S05 after resolving unsaved work.
- **Traceability.** R08 R22 · A06 C01 C02 C03 C04 C06 · T05 T08 T12 · AT06 AT09 AT18. Apply the common contract and the module-specific release and access rules below.

Workspace and tools

- Dedicated Revision Comparison Laboratory.
- Block-level differences.
- Metadata differences.
- Dedicated Responsive Preview Atelier.
- Device presets.
- Custom viewport.
- Fullscreen preview.
- Preview Fidelity Inspector.
- Guided restoration workflow.
- Manual editorial checkpoints.
- Controlled autosave history.

**Revision history must distinguish**

- Working revision.
- Manual checkpoint.
- Automatic checkpoint.
- Published revision.
- Scheduled revision.
- Retained historical revision.

Restoration creates a new working revision.

**It must not silently**

- Change public content.
- Replace scheduled content.
- Remove protected history.
- Restore revoked permissions.
- Overwrite unsaved work.

Preview must use the approved public rendering architecture rather than an unrelated approximation wherever technically feasible.

**Preview Fidelity Inspector must distinguish**

- Historical snapshot content.
- Historical placement metadata.
- Current dependencies.
- Unavailable dependencies.
- Current renderer differences.
- Any limitations preventing exact historical reproduction.

Private preview access must be authenticated and authorised.

Preview must not trigger publication, public discovery, sitemap inclusion or other public side effects.

## BL-05-S14 | The Editorial Identity Studio

**Option A approved.** Content / Authors or Categories.

- **Primary and secondary actions.** Edit selected profile or tree. Inspect dependencies before publishing or retiring.
- **Ownership, dependencies and acceptance.** S14 owns public identities and taxonomy. Check professional website and LinkedIn fields. S15 validates routes. Compare S11 entities before profile release. Retirement cannot reassign protected snapshots.
- **Traceability.** R14 · E04 E05 E06 F02 F05 · T05 T15 T16 · AT14 AT15. Apply the common contract and the module-specific release and access rules below.

Workspace and tools

- Dedicated Author Profile Atelier.
- Article signature preview.
- Author archive preview.
- Semantic entity preview.
- Dedicated Category Taxonomy Builder.
- Hierarchy validation.
- Detailed author registry.
- Detailed category registry.
- Author Profile Publication Inspector.
- Archive Appearance and Search Inspector.
- Dependency and Reassignment Centre.
- Archive URL Change Inspector.

**Author records must support the applicable client requirements**

- Public name.
- Slug.
- Profile image.
- Designation.
- Short biography.
- Detailed biography.
- Expertise.
- Qualifications.
- Verified or appropriate professional links.
- Archive SEO metadata.
- Indexing controls.
- Public profile publication state.

Public author identities remain separate from administrative login accounts.

Preserve immutable historical attribution snapshots.

Only explicitly published public profile changes may propagate to current public author displays and corresponding structured data.

**Category records must support**

- Name.
- Slug.
- Description.
- Parent category.
- Hierarchy.
- SEO metadata.
- Canonical configuration.
- Indexing controls.
- Sitemap controls.
- Authoritative article counts.
- Dependency inspection.

Prevent circular category relationships.

Retirement, reassignment and deletion must preserve protected article dependencies.

Published archive URL changes require explicit redirect and sitemap impact inspection.

## BL-05-S15 | The Search Infrastructure Command Centre

**Option A approved.** Search and SEO / Redirects or Sitemap.

- **Primary and secondary actions.** Validate route or inspect exclusion. Test, regenerate or retry authorised work.
- **Ownership, dependencies and acceptance.** S15 owns blog route rules and sitemap projections. Show source, target, type, creation date, status, edit, test and remove. Show root and child URLs, included/excluded totals, last success and errors. Offer textual route path alongside graph. S12 owns activation.
- **Traceability.** R03 R11 R18 · F01 F02 F05 F06 H03 · T02 T15 T16 T18 · AT10 AT11 AT12 AT19 AT20. Apply the common contract and the module-specific release and access rules below.

Workspace and tools

- Dedicated Redirect Creation and Validation Studio.
- Interactive URL Relationship Explorer.
- Redirect chain and loop inspection.
- Dedicated Sitemap Administration Studio.
- Sitemap Eligibility Inspector.
- Read-only Sitemap Document Inspector.
- XML validation.
- URL-level validation.
- Publication-to-Sitemap Impact Inspector.
- Infrastructure Reconciliation and Recovery Monitor.
- Unified actionable Search Infrastructure Audit.
- Existing Website Protection Inspector.

**Redirect requirements**

- Blog-scoped redirect management.
- Supported 301, 302 and 410 responses.
- Correct distinction between redirects and Gone responses.
- Prevent duplicate sources.
- Prevent loops.
- Prevent unsafe destinations.
- Prevent conflicts with active public routes.
- Prevent unauthorised changes to existing non-blog routes.
- Resolve historical slug chains safely.

**Sitemap requirements**

- Automatic publication-driven eligibility.
- Dynamic post-sitemap.xml integration.
- Correct root sitemap integration.
- Preserve existing website sitemap entries and behaviour.
- Prevent duplicate URLs.
- Exclude private, draft, preview, admin, noindex, noncanonical, redirecting and invalid URLs.
- Correct last-modified semantics.
- Inspect eligibility reasons.
- Read-only XML document inspection.
- Controlled regeneration and validation.
- Durable reconciliation and recovery.

Do not provide arbitrary manual XML editing.

Do not claim sitemap submission, crawling or indexing guarantees.

No numerical infrastructure or SEO scores.

Exact production origin, sitemap integration architecture and hosting behaviour remain subject to verification.

## BL-05-S16 | The Editorial Governance Studio

**Option A approved.** Configuration / Blog settings, SEO settings, Security or My account.

- **Primary and secondary actions.** Review impact before activating a specific version. Inspect account, sessions or audit history.
- **Ownership, dependencies and acceptance.** S16 owns policy, grants and settings. S01 enforces session decisions. Compare affected and exempt records before restoration. Show denied actions without disclosing private data. Never replay a former access grant.
- **Traceability.** R21 R23 · A01 A02 G01 G02 G03 G04 G05 G06 H01 H02 H03 H04 H05 H06 · T04 T09 T11 T12 T13 T14 T18 · AT01 AT16 AT17. Apply the common contract and the module-specific release and access rules below.

Workspace and tools

- Dedicated Journal Configuration Atelier.
- Contextual public previews.
- Metadata Defaults and Inheritance Studio.
- Configuration Impact Inspector.
- Editorial Access Centre.
- Role and Permission Inspector.
- Authentication and Account Protection Centre.
- Secure first-time MFA enrollment.
- My Account Studio.
- Session inspection and revocation.
- Security Audit and Activity Centre.
- Guided sensitive change confirmation.
- Configuration History and Restoration Studio.
- System Protection and Recovery Inspector.

**Preserve four independent configuration destinations**

1. Blog settings.
2. SEO settings.
3. Security.
4. My account.

**Blog settings must cover applicable client requirements for**

- Journal title and description.
- Default imagery.
- Default author and category.
- Articles per page.
- Date formatting.
- Editorial timezone.
- Reading time.
- Related article count.
- Table of contents defaults.
- Other approved journal-specific presentation defaults.

**SEO settings must cover**

- Metadata title templates.
- Title separators.
- Description fallbacks.
- Canonical defaults.
- Indexing defaults.
- Archive policies.
- Social metadata fallbacks.
- Publisher and semantic entity configuration.
- Sitemap policy.

**Security must cover**

- Administrator-created editorial accounts.
- Account invitation and enrollment.
- Roles and publication capabilities.
- Account suspension.
- MFA status.
- Controlled account recovery.
- Session revocation.
- Security audit.
- Sensitive operation confirmation.
- Last-administrator protection.

**My Account must cover**

- Personal administrative profile.
- Password management.
- MFA management.
- Recovery code management.
- Current session inspection.
- Other authorised session revocation.

Configuration history restoration must create a new reviewed configuration version.

It must never restore revoked credentials, old sessions or unauthorised permissions.

The CMS must not expose arbitrary server configuration, environment secrets, filesystem management or unrestricted production infrastructure controls.

## Client surface reconciliation

The five client SEO tabs share one article context. General and Advanced open S10, Social and Schema open S11, and Checklist opens Search Readiness. The laboratory, atelier and release inspector consume the same findings. Cover each R10 checklist item, including optional keyword placement, duplicate metadata, link health and readability. Show completed, needs review and critical states with text as well as colour. The registry exposes Drafts, Published, Scheduled and Trash as filtered views under All posts. S05 preserves the client two-column desktop hierarchy and contextual access to S06–S13. No reader accounts, comments, analytics, unrelated website editing or public submission tools.
