# BL-04-PREVIEW | Growth Journal

## Owner acceptance and freeze

The owner confirmed “I have personally reviewed the complete BL-04-PREVIEW in my browser and approve all eleven visual acceptance checks. Prepare the final preview freeze and documentation prompt before proceeding to BL-05.”

1. Blog homepage: hero, orbital animation, search and typography. **Owner Approved**
2. Featured article: image proportions, spacing and editorial hierarchy. **Owner Approved**
3. Editorial mosaic: asymmetric layout, card styling and hover effects. **Owner Approved**
4. Article hero: headline, breadcrumbs and reading metadata. **Owner Approved**
5. Reading experience: reading width, typography, sticky TOC and progress. **Owner Approved**
6. Advanced content blocks: tables, callouts, images, resources and code. **Owner Approved**
7. Conversion sections: CTA placement, styling and visual consistency. **Owner Approved**
8. FAQ and references: accordion behaviour and citation navigation. **Owner Approved**
9. Author and related articles: biography, recommendations and closing experience. **Owner Approved**
10. Mobile experience: navigation, responsiveness and WhatsApp clearance. **Owner Approved**
11. Overall visual identity: premium, cohesive and consistent with the existing UGA website. **Owner Approved**

### Subsequent alignment acceptance

> "I have personally reviewed both alignment corrections and approve the corrected BL-04-PREVIEW. Prepare a targeted Codex prompt to reconcile the final freeze documentation with the revised nine-file implementation fingerprint ad0752717d116441427c43df0ee2da494572c6e31b0ce0940dd9103ae61f50e3, the 258/258 regression results, 112/112 alignment checks and new screenshot evidence. Preserve the two intermittent test observations as outstanding reliability items. Do not redesign, implement, stage, commit or deploy."

1. **Empty states | Owner Approved.** The inherited 33em measure left the centred text inside a left-anchored paragraph. `.discovery .empty > p { margin-inline: auto; }` centres that box in empty search, category, author and new journal states. At 1440px the reported width stayed 561px. Its centre moved from 344.5px to the target 720px, reducing error from 375.5px to zero.
2. **Sorting toolbar | Owner Approved.** Flex alignment used the combined label and dropdown height. Shared grid rows now align the count and Apply with the dropdown, with stacking below 640px. At 1440px the reported 185 × 48px dropdown stayed at y=456px. The 70 × 48px button moved from y=438px to 456px. Count and control centres now coincide at y=480px, eliminating the 18px error. Styling, dimensions, accessible Sort by label and native GET behaviour remain intact.

Original visual acceptance 11/11, alignment corrections 2/2, public designs 16/16 and editorial decisions 15/15 preserved. Zero outstanding visual approvals. Corrected implementation baseline frozen and documentation reconciled. These corrections retain the design and architecture. Production blog and CMS work have not started. Deployment is unauthorised. BL-05 awaits explicit owner authorisation.

Preserve these sources throughout BL-05 to BL-07. Material deviations and replacement require explicit owner approval. See [reference precedence](../../project_spec.md) and [transition](../../HANDOFF.md). Search, pagination, recommendations, revisions and profile versions are demonstrations. Do not depend on fixtures in production.

### Preservation and verification

The implementation inventory is the nine direct files in tests/blog-preview/ excluding README.md (seven .mjs modules, journal.css and journal.js). From the repository root, SHA-256 each file's raw bytes. Map repository-relative forward-slash paths to lowercase hex digests, sort by path, serialise as compact UTF-8 JSON without spaces, BOM or trailing newline and SHA-256 those bytes. Preserve LF endings. Superseded original implementation digest: `41b6a59b6f278bf9c0fe134f94b4aaa84b9784b0054fe6a4e9972f793feff3d8`.

**Current frozen implementation** `ad0752717d116441427c43df0ee2da494572c6e31b0ce0940dd9103ae61f50e3`. Verified before and after reconciliation. The correction report identifies journal.css and verify.mjs as the two changed files. The original aggregate alone cannot establish individual file changes.

Use the same procedure recursively for each directory below, retaining repository-relative paths. Generated output under tests/.out/blog-preview/ (94 files) changed from historical `be9a2d57fa0a6fd50e7299bd1d6fc052344c722c9d89dd2a2be32eba12869379` to current `1a64f1dfa5ae03393311bb8e69aef2d3253db298ac3f6702365abefaf0eefee6`. The generated stylesheet and script match source bytes. All 36 listing and article HTML files matched current rendering with the saved shell. No rebuild or fresh browser or Lighthouse run was performed during reconciliation.

### Corrected preview evidence

Saved regression/results.json shows 258/258 passed, including 112/112 alignment checks (eight states at each of 14/14 widths: 1920, 1440, 1280, 1024, 961, 960, 959, 768, 767, 441, 440, 390, 375 and 320px). Search, keyboard focus, native GET sorting and query preservation passed with JavaScript enabled and disabled. Three axe samples reported no violations and the final browser error list was empty.

- **R01 open.** initial-results.json recorded intermittent article progress completion failure (0.499933 instead of 1) and four toolbar failures at 767px. The breakpoint correction passed subsequent checks. Additional captures cover 767, 640 and 639px.
- **R02 open.** second-results.json recorded intermittent Escape dismissal failure for the enlarged image dialog. Both R01 and R02 passed the final unchanged rerun. Causes remain unconfirmed. Preserve both assertions and investigate reproducibility during public article implementation and BL-08 before production acceptance.

All 45 files under tests/.out/blog-alignment/ were present, including every expected pair. SHA-256 `d0d25dd26fb129b72c0dea912a883401abdfaae37d8d2059177458ae86fc09fa`.

<details>
<summary>Corrected evidence paths relative to tests/.out/blog-alignment/</summary>

```text
after/empty-1440.png
after/empty-320.png
after/empty-390.png
after/empty-639.png
after/empty-640.png
after/empty-767.png
after/toolbar-1440.png
after/toolbar-320.png
after/toolbar-390.png
after/toolbar-639.png
after/toolbar-640.png
after/toolbar-767.png
before/empty-1440.png
before/empty-320.png
before/empty-390.png
before/toolbar-1440.png
before/toolbar-320.png
before/toolbar-390.png
initial-results.json
regression/article-1440.jpg
regression/article-320.jpg
regression/article-390.jpg
regression/author-empty.jpg
regression/author.jpg
regression/category-1440.jpg
regression/category-320.jpg
regression/category-390.jpg
regression/category-empty.jpg
regression/empty.jpg
regression/faq-open.jpg
regression/home-1440.jpg
regression/home-320.jpg
regression/home-390.jpg
regression/long-title.jpg
regression/no-image.jpg
regression/related-0.jpg
regression/related-1.jpg
regression/related-2.jpg
regression/related-3.jpg
regression/results.json
regression/search-empty.jpg
regression/search.jpg
regression/toc-desktop.jpg
regression/toc-mobile.jpg
second-results.json
```
</details>

### Historical original evidence

Same procedure recursively over all 37 files under tests/.out/blog-preview-verification/ gives `1e026790bae5e1e102aa9df00199afa8abdbae246e131df5e67d2e2735aa7f24`. All 24 requested JPEGs are present in that directory. The other files are 11 inspection derivatives and two JSON reports.

- home-1440.jpg
- home-390.jpg
- home-320.jpg
- article-1440.jpg
- article-390.jpg
- article-320.jpg
- category-1440.jpg
- category-390.jpg
- category-320.jpg
- author.jpg
- search.jpg
- search-empty.jpg
- toc-desktop.jpg
- toc-mobile.jpg
- faq-open.jpg
- related-3.jpg
- related-2.jpg
- related-1.jpg
- related-0.jpg
- empty.jpg
- category-empty.jpg
- author-empty.jpg
- no-image.jpg
- long-title.jpg

Git excludes this evidence. Keep a separate local backup before rerunning tools that overwrite it. No backup was made during the freeze.

Historical original Chrome results inspected at freeze, without rerunning the suites, show 142/142 assertions, 173 local links and anchors, 56/56 combinations across 14 widths, zero reported axe violations on three 390px samples and no unexpected browser errors or external requests. Original preview only. Lighthouse 13.8 mobile lab results follow.

| Page | Score | FCP | LCP | TBT | CLS |
|---|---:|---:|---:|---:|---:|
| Journal | 99 | 1.66 s | 1.66 s | 47.5 ms | 0 |
| Article | 96 | 1.66 s | 2.63 s | 0 ms | 0 |

Article LCP is about 0.13 s over target. Retain [production verification tasks](../../PLACEHOLDERS.md). These samples establish neither real-user performance nor accessibility conformance.

References are BLOG_PUBLIC_DESIGN_SPECIFICATION.md (BL-03), BLOG_ARTICLE_DESIGN_SPECIFICATION.md (BL-04, D01–D15) and BLOG_ARCHITECTURE.md. This demonstrates layout and interaction only. No BL-05 work, BL-06/07 application, production SEO, CMS, persistence, tracking or publication.

## Run locally

From C:\Users\ADMIN\Desktop\pollov in PowerShell or Git Bash, with modern Node (tested on 26.13.1), run

```sh
node tests/blog-preview/build-preview.mjs
node tests/blog-preview/serve-preview.mjs
```

Open http://127.0.0.1:8018/blog/ (8017 occupied). Stop the foreground server with Ctrl+C. Rebuild and restart after edits. In a second terminal with the existing tests dependencies and Chrome configured in tests/tools/lib/env.mjs run

```sh
node tests/blog-preview/verify.mjs
node tests/blog-preview/performance.mjs
```

Server and both checks accept a matching optional port argument. Screenshots, results.json and mobile Lighthouse performance.json are under tests/.out/blog-preview-verification/. Local simulations cannot establish real-user performance or assistive technology compatibility.

## Walkthrough

- /blog/ shows the lead, search, category index, illustrated mosaic, sort order, pagination and closing CTA. Try /blog/page/2/, /blog/?q=seo and /blog/?q=no-matching-results with or without JS. /demo/no-feature/ and /demo/new/ show alternative starting states.
- /blog/category/seo/ and /blog/author/uga-editorial/ show archives. Try /blog/category/research/ and /blog/author/guest-editor/ for empty states. /blog/missing/ returns 404.
- /blog/the-next-chapter-of-digital-growth/ is the full sample. Follow the TOC and progress bar, open an image, inspect the table, copy code, open the simulated video disclosure, download the worksheet, follow citations, expand FAQs and inspect profile and related links.
- Compare /blog/local-search/, /blog/booking-journey/ and /blog/investment/ for two, one and zero recommendations. /blog/commerce/ omits FAQ and references. /blog/bilingual-seo/ demonstrates long text and H4. /blog/property/ has a short outline. /blog/first-question/ omits the photo and introduction.

## Boundaries

Node builds HTML from render.mjs, article.mjs and fixtures.mjs into ignored tests/.out/blog-preview/. Vanilla CSS and JS enhance the generated pages. The loopback server renders filtered GET requests against the same public fixtures and serves only inventoried output, with noindex headers and a restrictive CSP. Keep it local. Never publish either output directory.

Sixteen illustrative posts use a main article and shorter variants, invented profiles, synthetic dates and revision snapshots. Private status sentinels exercise exclusions in memory. Search is simple text matching. Related choices use manual ordering and relevant fill. Artwork is inline SVG. Photos, bilingual branding, icons, fonts, shell markup, styling and selected navigation handlers come from public/. The floating WhatsApp label compacts on narrower screens. The home and Growth Strategy snapshots are limited navigation aids with enquiry forms disabled. Calendly, WhatsApp, telephone, email and reference links are real external destinations on activation. No external call is needed to render the journal.
