# PROJECT_CONTEXT: UAE Growth Agency site

Updated 2026-12-25. See [PROJECT_PERSONA.md](PROJECT_PERSONA.md) for working rules, [HANDOFF.md](HANDOFF.md) for history and evidence, [project_spec.md](project_spec.md) for approved requirements and [PLACEHOLDERS.md](PLACEHOLDERS.md) for client inputs.

## Service page build

**Service 08, Website Design.** Website Design — Officially frozen. The owner approved all ten implemented sections in the local browser. No refinement round was required. Technical verification is complete. Production publication is not authorised. The manual Git checkpoint is pending. Grow 6/6, Design 2/4 and Build 0/5 are frozen, for 8/15 overall. Use http://localhost:8007/services/website-design/ only. See HANDOFF.md for the isolated build and evidence, project_spec.md for interaction and contact requirements and PLACEHOLDERS.md for release checks. No production activation or implementation freeze.

**Service 07, Brand Strategy.** The first Design service is officially frozen at http://localhost:8006/services/brand-strategy/. The owner approved all nine designs and the complete rendered page without a refinement round. Final technical verification is complete. Committed at f5249cc. At the Brand Strategy checkpoint, Grow 6/6, Design 1/4 and Build 0/5 were frozen, for 7/15 overall. No new production route or menu entry is authorised. The page offers direct consultation, WhatsApp and the homepage enquiry alternative without a local form. See HANDOFF.md for verification and PLACEHOLDERS.md for release dependencies.

**Service 06, CRM & Automation.** The owner visually approved all 14 units across 11 main sections. Implementation officially frozen following 16/16 passing suites and 14/14 CRM widths. All six Grow pages are frozen, with 6/15 services complete at the CRM milestone (40%). Local implementation checkpoint b3b5628 is complete. The CRM verification records were included in f5249cc. No publication approval. Use --preview-crm-automation and http://localhost:8005/services/crm-automation/. See HANDOFF.md for evidence, project_spec.md for the exact design inventory and PLACEHOLDERS.md for external checks. The two CRM assessment CTAs use direct Calendly links. The closing panel offers optional preparation, service-specific WhatsApp and the unchanged homepage form. Automatic CRM preselection, originating service-path attribution and CRM-specific optional guidance remain deferred.

**Service 04 in Grow.** The owner gave final visual approval to all ten Lead Generation sections, including the restored Section 05 Before/After interaction and the corrected Section 06 wording, "Agreed advertisements or pages". Technical verification is complete. The implementation is officially frozen. The owner committed the freeze locally at 2fe41ccb0311972dd3362b5181a307cdc826470c. Production publication remains unauthorised. The latest verification passed 10/10 regression suites and 14/14 responsive widths. See HANDOFF.md for the two intermittent findings.

**Service 05, Conversion Rate Optimisation, approved and frozen.** The owner visually approved all ten sections including CRO-01 decision card alignment, CRO-02 Experiment Decision Framework and CRO-03 full-width Section 08 introduction and restructured workflow. CRO was the fifth frozen service on service-pages-foundation. The 12-suite run through CRO-02 passed. Both CRO suites passed 14/14 widths after CRO-03, including an unchanged page rerun following the intermittent 960px Hero reduced-motion failure. Cause unconfirmed. Protected fingerprints matched. See HANDOFF.md for measurements and evidence. Production publication remains unauthorised. The isolated --preview-conversion-rate-optimisation mode copies only the shared preview assets and scoped CRO CSS and JavaScript. See HANDOFF.md for commands. Use the actual Growth Strategy FAQ and Growth Blueprint as the final-section UI standard across all 15 services going forward. See project_spec.md for details. Existing approvals remain protected.

The isolated --preview-lead-generation mode builds pages/lead-generation.html with public/css/lead-generation.css and the shared shell. The preview also copies public/js/lead-generation.js for record selection and the calculator. Shared main.js handles the Blueprint. It writes to tests/.out/lead-generation-preview with an empty provider configuration and noindex, nofollow on the service. Conflicting modes, an active service directory link or stale public/services/lead-generation/ block the build. Keep navigation disabled.

Performance Marketing is the third Grow service. The owner visually approved and froze the complete implementation of all eleven sections, including interactive states, responsive layouts, the Sections 02 to 06 spacing and alignment changes and Section 09 call-panel width. Publication remains separate. The owner committed the freeze locally at 608e96e. The approved Hero retains its free-review scope and hypothetical SVG description after removal of the separate caption. Both CTAs now reach Section 11. The --preview-performance-marketing build includes scoped CSS and JS, noindex, nofollow and empty Web3Forms configuration. Native selectors and disclosures work without scripting. Browser calculations and checklist choices remain local.

The shared service form maps data-service to form_name and service (Paid media), pathname to source_path, origin to page_url and investment to growth_priority. Name and business or website are required with a valid phone or work email. Validate both if supplied. No live receipt has been verified for this form. The homepage fallback requires manual selection. Keep production routes disabled pending separate approval.

The owner visually approved all 12 SEO and AI search sections, including the Section 05 spacing refinement. The design and implementation are frozen. Written insurance permission, fluent Arabic review, live SEO delivery verification and production activation remain open in PLACEHOLDERS.md. Merge service-pages-foundation into master only after all 25 service pages are complete and approved. `node build-pages.mjs --preview-seo` builds the preview at tests/.out/seo-preview/services/seo/ with a noindex directive, preview-only project fragment and empty browser configuration. Never deploy this directory. The normal build still discovers active directory links only. Keep SEO disabled. The new stylesheet and one-time animation observer are SEO-only. Native radio groups and disclosures work without JavaScript.

The SEO consultation reuses #service-form. Both service and form_name are SEO & AI search. source_path is /services/seo/, page_url is the origin alone, and growth_priority carries the optional URL, service, language and area question. Name and business or website are required along with at least one valid contact method. Validate both if provided. The local full-form fallback /#final-form requires manual selection. It does not transfer attribution. Provider acceptance is mocked and real delivery is unverified.

On 24 December 2026 the owner adopted all 15 Markdown briefs in `client-content/service-pages-revised/` as authoritative. Keep `client-content/service-pages/` for history only. Both directories stay private, read-only, ignored by Git and outside public/. Continue building from reviewed HTML fragments only. Adoption does not authorise unreviewed implementation. Growth Strategy is reconciled through Budget Meeting Deliverables and separately for Strategy Implementation, FAQs and the final Growth Blueprint. Hospitality and metadata remain pending. Do not publish.

Service pages foundation, local review on `service-pages-foundation` from `f1ac0de`. The approved homepage navigation remains the baseline. Services now opens a shared disclosure. Only Growth strategy is linked at `/services/growth-strategy/`. The other 14 entries display their supplied names without active URLs. Local only. The owner visually approved the entire current Growth Strategy page on 24 December 2026. Freeze its desktop and mobile design, including the existing Hospitality Example, FAQ accordion and final Blueprint. Require explicit owner approval before changing the design. Reusable template and publication approval remain separate.

The owner accepted the circular Option B direction, typography, palette, content and CTA. The owner visually approved the refined hero including illustration, typography, spacing and proportions. The owner also visually approved the Overview cards, layout and spacing. The owner approved and froze the revised hero copy, crew and partner illustration, typography, proportions, spacing and CTA presentation, and reconfirmed the unchanged Overview. The owner approved the revised Assessment Framework including the Panel 03 contract renewal example. Keep it frozen. The owner also approved and froze the Option B editorial assessment layout and proportions. The assessment hover treatment is approved and frozen. The owner selected Option A for Investment Decisions. The owner approved and froze both decision cards, their operational content and the full-width Commercial Insight Panel, including the calculation, recommendation and CTA. The numerical campaign example is historical. The owner approved and froze Market Entry Pathways including the heading and introduction, business node, connector, both route cards, validation panel and responsive layout. All earlier approvals remain frozen. The owner selected Option B for Budget Meeting Deliverables. The owner approved and froze the complete Leadership Decision Dashboard including copy, modules, labels, outcomes, insight, accessibility and responsive layout. The owner approved and froze Option C Implementation Partnership including Delivery estimates and all commercial qualifications. All previously approved sections remain frozen. The owner approved and froze Option B, Premium Accordion Panel. The owner selected Option A for the final Growth Blueprint. The owner approved and froze the implemented consultation offer and form. The local service form retains origin-only page_url and adds source_path from the pathname. Service delivery to the inbox remains unverified. The hero uses inline SVG in pages/growth-strategy.html and its styles in public/css/service.css. The Services category spacing is shared through public/css/styles.css. The shared service hero uses content-driven rows and fluid SVG sizing without slug-specific rules. The reusable template remains provisional.

The homepage is the source of the header, service directory, icon sprite, footer, floating controls and asset declarations. The existing `node --env-file=.env build-config.mjs` command validates and generates the browser configuration, then invokes `build-pages.mjs`. Render still uses `node build-config.mjs` and publishes only public/. No dashboard settings changed. Run `node build-pages.mjs` alone to refresh nested HTML after changing the shared shell or reviewed page fragments. Do not edit generated public/services/*/index.html files. A fresh checkout needs the full build before serving. A merge into an auto-deploy branch could publish this page.

To add an approved service, create pages/<slug>.html with the head metadata and main content separated by the CONTENT comment used in pages/growth-strategy.html. Replace its directory span with an anchor using the supplied data-path and label. Rebuild and verify cross-page destinations, current state, content, form mapping and publication conditions. The builder reads active directory anchors, never the private documents. Reuse public/css/service.css. The available pages and homepage use the same main.js. The short service form maps data-service to both service and form_name, the optional investment to growth_priority and the pathname to source_path. The approved event and WhatsApp number use the revised service query strings. The full form fallback requires manual Growth strategy selection. Homepage forms retain their original mappings.

All 15 private briefs agree on the 6/4/5 directory and canonical paths. Briefs 01 to 05 use the local Blueprint CTA and short form. Briefs 06 to 15 specify Calendly and the longer company enquiry. Preserve these distinctions and individual offers when authorised. Directory labels differ from form identifiers for SEO & AI search, Paid media, CRO, CRM & automation, Web development, Ecommerce, Custom web apps, Mobile apps and AI & automation. Conversion design uses landing-page-design. Do not derive service identifiers or URL paths from marketing labels. The revised briefs remove the former /#cases references. The disabled hospitality reference still needs reconciliation.

## 1. Approved production integration

The Section 14 refinement merged at `8c246e2` and Web3Forms configuration at `6ea6e53`. The owner approved the Web3Forms implementation after testing a live enquiry on the successfully deployed Render site. The client confirmed receipt at connect@uaegrowthagency.com. The submitted form was not identified, so neither Hero nor Section 14 has individual live verification. The old hardcoded key was removed. Both forms use WEB3FORMS_ACCESS_KEY through the established local .env and Render environment configuration.

## Navigation and Portfolio

The client cancelled the three internal case studies and approved external Portfolio navigation. The team implemented and locally tested the revision on `navigation-portfolio-refactor` from `99eefc0`. The owner approved it on 2026-12-23 after a visual and functional review of the local preview. Production deployment of this revision is unconfirmed. Section 11 was removed. The diagnostic now leads directly into Industries with the existing hairline divider. Keep subsequent section numbers stable.

Approach (#growth-model), Services (disclosure with #services overview), Expertise (#differentiation), Industries (#industries), Process (#process), then Portfolio with a decorative external arrow. Contact us remains a separate action. Both menu layouts share the same markup. Native fragment navigation preserves history, respects reduced motion and offsets the sticky header including its border. Targets accept focus without adding Tab stops. Portfolio stays muted, disabled and outside the Tab order until the client supplies the external URL. See PLACEHOLDERS.md for activation. Do not create internal portfolio or case study pages.

## 2. What it does

A static marketing site for UAE Growth Agency (strategy, marketing, design, technology for UAE businesses). One goal: a visitor submits the "UAE Growth Blueprint" form (hero `#hero-form` or final `#final-form`), taps WhatsApp, or phones. It is a light redesign of an old dark single file kept in [reference/uae-growth-agency-cro.html](reference/uae-growth-agency-cro.html) (never served). Visual design is approved and frozen by the owner ([HANDOFF.md](HANDOFF.md) top). Booking and email are additional contact paths.

## 3. Stack

Plain HTML, CSS, vanilla JS. No framework, one build command for configuration and nested pages, no runtime dependencies, no backend. Fonts are self-hosted: Urbanist 700, Open Sans 400 and 500 ([public/fonts/](public/fonts/)). Icons are Phosphor (MIT), inline sprite of 42 symbols. Leads go from the browser to Web3Forms. Deploy target is a Render static site ([render.yaml](render.yaml): publish `./public`, build command `node build-config.mjs`). Tests only: `puppeteer-core` 26.1.0, `lighthouse` 13.8.0 ([tests/package.json](tests/package.json)); `axe-core` is used by the hardening test but is not a direct dependency (guess: it arrives through lighthouse). Developed on Windows 10 with Node 26.13.1 and Python 3.12.10 only.

## 4. Folders

| Path | Purpose |
|---|---|
| `public/` | The deployed site, and the only thing served |
| `public/index.html` | Homepage and shared shell: sections 01 to 10 (including 04b) and 12 to 15 plus footer, WhatsApp link, mobile bar, and an inline copy of the icon sprite |
| `public/css/styles.css` | All styles in 27 numbered blocks; tokens in `:root` |
| `public/js/main.js` | All behaviour, one IIFE per feature, plus the form handler |
| `public/assets/brand/` | Logos and favicons (a 600px copy of each is the one used on the page) |
| `public/assets/icons/` | `sprite.svg` (must match the inline sprite) and the Phosphor licence |
| `public/assets/uga-logo.png` | Old footer logo, unused by the page, kept until the owner approves removal |
| `public/img/hero/`, `public/images/industries/` | Hero photo (AVIF, WebP, JPG, six widths) and seven industry WebPs (desktop and `-800`). Two similar folder names |
| `tests/` | Browser test harnesses, never served: `tools/*.mjs` (puppeteer), `dom/` (in-page suites on generated pages) |
| `reference/` | The original site, for reference only |
| `HANDOFF.md`, `project_spec.md`, `PLACEHOLDERS.md` | State and rules, source of truth for design, open stand-ins |

## 5. How it works

- **Forms** in `public/js/main.js`. All three POST forms require JS. The hero requires name, business and a phone or email. Validate each supplied contact. Section 14 requires full name, company name, corporate email (syntax only), service from the original 16 enabled options and project details. The earlier combined contact and priority controls are superseded. See spec section 8 for exact payloads, service order and the approved 27rem container layout.
- **Submission**. Trim values, focus the first invalid field and associate error text. Lock each form independently. Send FormData to Web3Forms with origin-only page URL and no referrer. Abort after 15 seconds without retry. Preserve failures and edits in flight. Reset an unchanged form only on HTTP success and JSON success true. Provider acceptance cannot establish inbox delivery.
- **Contacts**. The owner manually verified the telephone, WhatsApp and Calendly integrations. This confirmation covers only the owner's manual tests. Calendly slot availability, completed bookings and notifications were not separately confirmed. One shared navigation telephone link, footer email and two external Calendly links (footer and final card). WhatsApp stays visible across sections and open navigation. Keyboard focus can trigger clearance scrolling. Only the mobile Blueprint bar yields near form cards.

- **Enhancements** (each guarded, page readable without JS): nav disclosure menu below 70rem; section 06 expanding accordion; section 07 service tabs with hover intent; section 09 hub drawing; section 10 diagnostic (`#pbtns` buttons fill `#levers`, nothing is sent to the form); section 12 industry showcase (photos are loaded by JS from `data-photo`, so with no JS the seven articles show no photos); section 13 staircase; section 14 one-time reveal; trust-band count-up; footer year.
- **Data**: nothing stored. No cookies, localStorage, database, API routes or models.

## 6. Commands

```
cd tests && npm ci && cd ..                                        # once
node --env-file=.env build-config.mjs
python -m http.server 5703 --bind 127.0.0.1 --directory public   # serve (separate terminal)
python tests/dom/rebuild.py          # REQUIRED after any change to public/ or branch switch
node tests/tools/<suite>.mjs         # one suite; prints PASS/FAIL lines
bash tests/dom/t15_dump.sh           # dom suites
node tests/tools/rt_dump.mjs t6app.html 375    # real-time run of a built dom page
```
Build: generate browser configuration as described below. Deploy: Render deployment confirmed by the owner. See `render.yaml` for the static site settings. Do not run `tests/run17a.sh` or `run17b.sh` (they `rm -f` their own marker file; the owner's rule is to ask first).

## 7. Environment variables

Use Node 22 or newer for the commands above. Keep the root .env outside public/. For a fresh checkout use .env.example as a template only if .env is absent. Set WEB3FORMS_ACCESS_KEY privately. An exported variable takes precedence over the file. Regenerate after changes and refresh the page.

Render static site settings use the repository root, build command `node build-config.mjs`, publish directory `./public` and WEB3FORMS_ACCESS_KEY set in the dashboard. The Blueprint uses sync: false. Existing dashboard services need their settings checked manually. Rebuild after key changes.

The script writes only the UUID to ignored public/js/web3forms-config.js. It loads before main.js. Missing or malformed input clears the generated value and fails the build. Without valid configuration all forms use the existing failure message without posting. Browser users can read the key. Never publish .env or serve the repository root. A valid format does not establish provider acceptance or delivery.

Tests only: `SITE_DIR`, `PORT` (default 5703), `BASE_URL`, `CHROME_PATH`, `EDGE_PATH`, `FONTS=block`, `BLOCK=1` (for `rebuild.py`). On this machine headless Edge printed nothing on 2026-12-22, so set `EDGE_PATH` to Chrome.

## 8. Conventions

- Owner rules ([HANDOFF.md](HANDOFF.md) section 4): never delete files; owner does merges, pushes and branch deletes; one task, report, stop; no change to copy; sentence case (casing only); no emoji; straight apostrophes; no new colours or tokens without approval; never print the Web3Forms key or admin email; one branch per task from `master`; reports are plain text, one code block, no em dashes.
- Design: palette navy `#14213D`, amber `#FCA311`, paper, white, alabaster plus listed approved additions; amber text on light uses `--amber-text`; radius 0, or 6px for buttons and inputs, with documented exceptions; no gradients or glows; colours only in `:root` (the working tree now meets this: I found no hex or `rgba()` outside `:root`).
- Banned in the page body: the word "eyebrow", the arrow glyph, class names containing chips, grad, thin, center, measure, cta-band, process-card, bento, ind-card (checked by [tests/dom/t6test.js](tests/dom/t6test.js)). Small labels use `__kicker`.
- Files are LF in git; on this machine the working copies of site and root files are CRLF (`core.autocrlf`), `tests/` is forced LF. `sprite.svg` and the inline sprite must stay identical (I compared: both 42 symbols, same ids, none unused).

## 9. Verification and open work

Run `service_test`, `navigation_test`, `blueprint_forms_test`, `enquiry_test`, `blueprint_layout_test`, `contact_test`, `kb2` and `hardening_test` individually from tests/tools using the command above. The historical run17a runner omits newer suites. Rebuild the two-card fixtures and check jsapp at 390, t6app at 375 and 1440 and ioapp at 375 using rt_dump. See tests/README.md for other suites and timing caveats.

The final form alone forwards botcheck when checked. This deprecated signal offers no assurance of filtering. No CAPTCHA was added. Confirm domain rules, spam filtering and CAPTCHA policy. Track form-specific receipt separately. Confirm the homepage one-business-day promise. The service form makes no timing promise. The external Portfolio URL is pending. Domain and share metadata await client input.

Verify the deployed revision, HTTPS, headers, mobile keyboards and WhatsApp overlap, assistive technology, browser coverage and release performance separately. Historical measurements and older one-card test variants in HANDOFF.md do not establish current results.
