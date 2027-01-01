# UGA Blog Management System development checklist

## BL-05-FINAL | Traceability supplement

All 16 Option A selections and 48 defaults approved. BL-05 is complete and frozen by the owner. Use the [source interval crosswalk](BLOG_ADMIN_TRACEABILITY.md) alongside the 918 unchanged rows, [shared rules](BLOG_ADMIN_INTEGRATION_SPECIFICATION.md) for effective permissions and transitions, and the [report](BLOG_ADMIN_DESIGN_CONSOLIDATION_REPORT.md) for integrity evidence. T01–T20 pending. AT01–AT20 planned only. Preserve R25 and both preview reliability investigations. BL-06A has not started.

**BL-04-PREVIEW** | [Visual reference frozen](tests/blog-preview/README.md). The owner approved 11/11 original checks and 2/2 corrections. Retain [R01 and R02](PLACEHOLDERS.md) through article implementation and BL-08. The corrected preview covers all 14 widths across 16 public units and 15 editorial decisions. Prototype evidence closes none of the 918 functional references or nine R25 acceptance scenarios. Production implementation and verification remain pending.

Planning register only. [Architecture and verification gates](BLOG_ARCHITECTURE.md). All product rows remain open. R00 covers the preamble. Each row is a source reference, including examples and constraints, rather than an estimate of independent features. Line numbers refer to the local owner source.

## 01. Project authority and approved baseline

BL-01 approved and complete. Hybrid direction approved. BL-02 architecture planning is approved. All seven selections in the [BL-03 public design specification](BLOG_PUBLIC_DESIGN_SPECIFICATION.md) are owner-approved and frozen, including S04 Option B. The owner approved the BL-03 report and consolidated documentation. BL-03-D01 through BL-03-D03 are resolved. The [BL-04 article specification](BLOG_ARTICLE_DESIGN_SPECIFICATION.md) is final. The owner approved the BL-04-FINAL report, consolidated specification, all 9/9 visual directions, all 15/15 editorial defaults and revised hybrid BL04-D09. Documentation finalised and design frozen. Zero editorial approvals outstanding. Public blog and CMS implementation have not started. BL-05 is owner-approved, complete and frozen. BL-06 through BL-09 are pending. Blog frontend and backend implementation have not started. Implementation and deployment remain unauthorised.

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R00.0005 | 02/08 | Build a complete, production-ready, lightweight, secure custom Blog Management System for my EXISTING website. | Open / . / D / pending / . |
| R00.0008 | 02/08 | The purpose of this admin panel is exclusively to create, edit, optimize, publish and manage blog articles. | Open / . / D / pending / . |
| R00.0011 | 02/08 | The admin panel must provide all essential blog publishing, on-page SEO and technical SEO features without unnecessary modules or additional website management functionality. | Open / . / D / pending / . |
| R00.0015 | 02/08 | Build a fully functional application connected to a real database and integrated with my existing website. | Open / . / D / pending / . |
| R00.0018 | 02/08 | Do not build a static prototype or mock dashboard. | Open / . / D / pending / . |
| R01.0024 | 02/08 | My existing website is already developed and functional. | Open / . / D / pending / . |
| R01.0028 | 02/08 | Preserve / Existing website design. | Open / . / D / pending / . |
| R01.0029 | 02/08 | Preserve / Existing header and footer. | Open / . / D / pending / . |
| R01.0030 | 02/08 | Preserve / Existing pages. | Open / . / D / pending / . |
| R01.0031 | 02/08 | Preserve / Existing URLs. | Open / . / D / pending / . |
| R01.0032 | 02/08 | Preserve / Existing functionality. | Open / . / D / pending / . |
| R01.0033 | 02/08 | Preserve / Existing database records. | Open / . / D / pending / . |
| R01.0034 | 02/08 | Preserve / Existing SEO configurations. | Open / . / D / pending / . |
| R01.0035 | 02/08 | Preserve / Existing analytics integrations. | Open / . / D / pending / . |
| R01.0036 | 02/08 | Preserve / Existing tracking scripts. | Open / . / D / pending / . |
| R01.0037 | 02/08 | Preserve / Existing webmaster integrations. | Open / . / D / pending / . |
| R01.0038 | 02/08 | Preserve / Existing sitemap entries. | Open / . / D / pending / . |
| R01.0039 | 02/08 | Preserve / Existing robots.txt configurations. | Open / . / D / pending / . |
| R01.0040 | 02/08 | Preserve / Existing hosting architecture. | Open / . / D / pending / . |
| R01.0044 | 02/08 | DO NOT BUILD OR ADD / Google Analytics integration. | Open / . / D / pending / . |
| R01.0045 | 02/08 | DO NOT BUILD OR ADD / Google Search Console integration. | Open / . / D / pending / . |
| R01.0046 | 02/08 | DO NOT BUILD OR ADD / Google Tag Manager integration. | Open / . / D / pending / . |
| R01.0047 | 02/08 | DO NOT BUILD OR ADD / Bing Webmaster Tools integration. | Open / . / D / pending / . |
| R01.0048 | 02/08 | DO NOT BUILD OR ADD / PageSpeed Insights integration. | Open / . / D / pending / . |
| R01.0049 | 02/08 | DO NOT BUILD OR ADD / Microsoft Clarity integration. | Open / . / D / pending / . |
| R01.0050 | 02/08 | DO NOT BUILD OR ADD / IndexNow integration. | Open / . / D / pending / . |
| R01.0051 | 02/08 | DO NOT BUILD OR ADD / Traffic analytics dashboards. | Open / . / D / pending / . |
| R01.0052 | 02/08 | DO NOT BUILD OR ADD / Keyword ranking dashboards. | Open / . / D / pending / . |
| R01.0053 | 02/08 | DO NOT BUILD OR ADD / AI content generation. | Open / . / D / pending / . |
| R01.0054 | 02/08 | DO NOT BUILD OR ADD / Automated content writing. | Open / . / D / pending / . |
| R01.0055 | 02/08 | DO NOT BUILD OR ADD / Newsletter management. | Open / . / D / pending / . |
| R01.0056 | 02/08 | DO NOT BUILD OR ADD / CRM functionality. | Open / . / D / pending / . |
| R01.0057 | 02/08 | DO NOT BUILD OR ADD / Lead management. | Open / . / D / pending / . |
| R01.0058 | 02/08 | DO NOT BUILD OR ADD / Public user registration. | Open / . / D / pending / . |
| R01.0059 | 02/08 | DO NOT BUILD OR ADD / Customer accounts. | Open / . / D / pending / . |
| R01.0060 | 02/08 | DO NOT BUILD OR ADD / Public commenting functionality. | Open / . / D / pending / . |
| R01.0061 | 02/08 | DO NOT BUILD OR ADD / Comment forms. | Open / . / D / pending / . |
| R01.0062 | 02/08 | DO NOT BUILD OR ADD / Comment APIs. | Open / . / D / pending / . |
| R01.0063 | 02/08 | DO NOT BUILD OR ADD / Comment database tables. | Open / . / D / pending / . |
| R01.0064 | 02/08 | DO NOT BUILD OR ADD / Comment moderation. | Open / . / D / pending / . |
| R01.0065 | 02/08 | DO NOT BUILD OR ADD / Discussion functionality. | Open / . / D / pending / . |
| R01.0066 | 02/08 | DO NOT BUILD OR ADD / Unnecessary third-party plugins. | Open / . / D / pending / . |
| R01.0067 | 02/08 | DO NOT BUILD OR ADD / Management options for existing non-blog pages. | Open / . / D / pending / . |
| R01.0069 | 02/08 | There must be absolutely no commenting functionality anywhere in the blog system. | Open / . / D / pending / . |
| R01.0072 | 02/08 | Keep the application lightweight, focused and maintainable. | Open / . / D / pending / . |

## 02. Client specification references

Local CLIENT_BLOG_SPECIFICATION.md, 26 sections. LF SHA-256 3d15fda663a32414e6f2c58313bfb302a7c218731db088020012d5fad8808952. Keep source private and untracked. Examples are fixtures only. Client delivery instructions are subject to owner phase gates.

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R02.0078 | 02 | Before development, inspect my existing project. | Open / . / D / pending / . |
| R02.0082 | 02 | Identify / Technology stack. | Open / . / D / pending / . |
| R02.0083 | 02 | Identify / Frontend framework. | Open / . / D / pending / . |
| R02.0084 | 02 | Identify / Backend framework. | Open / . / D / pending / . |
| R02.0085 | 02 | Identify / Database. | Open / . / D / pending / . |
| R02.0086 | 02 | Identify / Routing structure. | Open / . / D / pending / . |
| R02.0087 | 02 | Identify / Existing design system. | Open / . / D / pending / . |
| R02.0088 | 02 | Identify / Existing sitemap architecture. | Open / . / D / pending / . |
| R02.0089 | 02 | Identify / Existing SEO functionality. | Open / . / D / pending / . |
| R02.0090 | 02 | Identify / Server configuration. | Open / . / D / pending / . |
| R02.0091 | 02 | Identify / Existing authentication. | Open / . / D / pending / . |
| R02.0092 | 02 | Identify / Hosting environment. | Open / . / D / pending / . |
| R02.0093 | 02 | Identify / Existing blog posts, if available. | Open / . / D / pending / . |
| R02.0095 | 02 | Use the most compatible technology with my existing website. | Open / . / D / pending / . |
| R02.0098 | 02 | Do not unnecessarily change the technology stack. | Open / . / D / pending / . |
| R02.0100 | 02 | Reuse existing components, styles, layouts, authentication and infrastructure wherever appropriate. | Open / . / D / pending / . |
| R02.0103 | 02 | Keep all new functionality modular so the blog system does not interfere with existing website pages. | Open / . / D / pending / . |
| R02.0106 | 02 | Create a safe checkpoint before modifying existing code. | Open / . / D / pending / . |

## 03. Protected website inventory

P applies to every row and subdivision. Protect all tracked files outside the approved change list, including homepage, shared assets and conversions, 15 services, About, Portfolio and eight studies, private records, generators, seo.mjs, deployment configuration, credentials and IDE settings. No routing activation. Recheck scoped diff and fingerprints.

## 04. Architecture decisions

BL-02 planning approved. See architecture B-F. Confirm hybrid path delegation or static fallback. No framework selected.

## 05. Hosting capability register

Hosting proof pending. Record plan evidence against every gate in D and O including actual restore and rollback before release.

## 06. Dependency and licensing register

Dependency approval pending. Review exact pins, advisories, notices, native support, authentication adapter and paid alternatives in B, G, H, J and N.

## 07. Requirement traceability matrix

Each source row has a stable section and original line ID. BL numbers identify implementation or verification gates. Preserve IDs when updating. The acceptance column identifies the required field, restriction, operation or observable outcome in its source context. Test each field for persistence, validation and appropriate display, each action for its expected state and failure, each exclusion for absence. Verify examples using fixtures only. Existing-system assertions require discovery evidence.

Every row inherits P, the decision record in 39, its milestone dependencies below, and security/SEO requirements H-M. Admin writes require role, object and CSRF checks and no public leakage. Public output must match the released revision and independently pass visibility, indexing and XML rules. Private data never enters public metadata. BL-03/04/05 depend on approved architecture and alternatives. BL-06 depends on approved designs and host decisions. BL-07 requires tested persistence and authorisation. BL-08 depends on integrated fixtures. BL-09 requires recorded verification.

Status tuple in each row is verification / evidence / decision / owner approval / Git checkpoint. Open means unverified. A dot means no evidence or checkpoint yet. D inherits section 39. Replace with specific references as work progresses. No checklist entry grants permission.

## 08. Database entities and migrations

BL-06B. Architecture G. Verify each FK, index, uniqueness, retention, migration and concurrent transaction against disposable MariaDB.

## 09. Authentication and MFA

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R21.1182 | 06C | AUTHENTICATION / Secure admin login. | Open / . / D / pending / . |
| R21.1183 | 06C | AUTHENTICATION / No public registration. | Open / . / D / pending / . |
| R21.1184 | 06C | AUTHENTICATION / Administrator-created accounts only. | Open / . / D / pending / . |
| R21.1185 | 06C | AUTHENTICATION / Two-factor authentication. | Open / . / D / pending / . |
| R21.1186 | 06C | AUTHENTICATION / Secure password hashing. | Open / . / D / pending / . |
| R21.1187 | 06C | AUTHENTICATION / Strong password requirements. | Open / . / D / pending / . |
| R21.1188 | 06C | AUTHENTICATION / Login rate limiting. | Open / . / D / pending / . |
| R21.1189 | 06C | AUTHENTICATION / Failed login protection. | Open / . / D / pending / . |
| R21.1190 | 06C | AUTHENTICATION / Secure password reset. | Open / . / D / pending / . |
| R21.1191 | 06C | AUTHENTICATION / Automatic session expiration. | Open / . / D / pending / . |
| R21.1192 | 06C | AUTHENTICATION / Secure logout. | Open / . / D / pending / . |
| R21.1193 | 06C | AUTHENTICATION / Logout from all devices. | Open / . / D / pending / . |
| R21.1194 | 06C | AUTHENTICATION / Secure session cookies. | Open / . / D / pending / . |
| R21.1195 | 06C | AUTHENTICATION / Session ID rotation. | Open / . / D / pending / . |

## 10. Roles and permissions

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R21.1199 | 06D | USER ROLES / Keep roles simple. | Open / . / D / pending / . |
| R21.1203 | 06D | ADMIN / Full blog management. | Open / . / D / pending / . |
| R21.1204 | 06D | ADMIN / Publishing. | Open / . / D / pending / . |
| R21.1205 | 06D | ADMIN / SEO settings. | Open / . / D / pending / . |
| R21.1206 | 06D | ADMIN / Redirects. | Open / . / D / pending / . |
| R21.1207 | 06D | ADMIN / Security settings. | Open / . / D / pending / . |
| R21.1208 | 06D | ADMIN / User management. | Open / . / D / pending / . |
| R21.1212 | 06D | EDITOR / Create and edit articles. | Open / . / D / pending / . |
| R21.1213 | 06D | EDITOR / Manage media. | Open / . / D / pending / . |
| R21.1214 | 06D | EDITOR / Manage SEO fields. | Open / . / D / pending / . |
| R21.1215 | 06D | EDITOR / Publish articles if authorized. | Open / . / D / pending / . |
| R21.1219 | 06D | AUTHOR / Create drafts. | Open / . / D / pending / . |
| R21.1220 | 06D | AUTHOR / Edit own drafts. | Open / . / D / pending / . |
| R21.1221 | 06D | AUTHOR / Submit for approval. | Open / . / D / pending / . |
| R21.1222 | 06D | AUTHOR / No access to sensitive settings. | Open / . / D / pending / . |

## 11. Administration design

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R04.0175 | 05/06J | Create a clean, modern, professional and minimal admin panel that is extremely easy for an SEO manager or content writer to operate. | Open / . / D / pending / . |
| R04.0181 | 05/06J | Use a lightweight SaaS-style dashboard design with / Clean typography. | Open / . / D / pending / . |
| R04.0182 | 05/06J | Use a lightweight SaaS-style dashboard design with / Consistent spacing. | Open / . / D / pending / . |
| R04.0183 | 05/06J | Use a lightweight SaaS-style dashboard design with / Simple navigation. | Open / . / D / pending / . |
| R04.0184 | 05/06J | Use a lightweight SaaS-style dashboard design with / Collapsible sidebar. | Open / . / D / pending / . |
| R04.0185 | 05/06J | Use a lightweight SaaS-style dashboard design with / Responsive layout. | Open / . / D / pending / . |
| R04.0186 | 05/06J | Use a lightweight SaaS-style dashboard design with / Clear action buttons. | Open / . / D / pending / . |
| R04.0187 | 05/06J | Use a lightweight SaaS-style dashboard design with / Search and filters. | Open / . / D / pending / . |
| R04.0188 | 05/06J | Use a lightweight SaaS-style dashboard design with / Pagination. | Open / . / D / pending / . |
| R04.0189 | 05/06J | Use a lightweight SaaS-style dashboard design with / Confirmation dialogs. | Open / . / D / pending / . |
| R04.0190 | 05/06J | Use a lightweight SaaS-style dashboard design with / Success notifications. | Open / . / D / pending / . |
| R04.0191 | 05/06J | Use a lightweight SaaS-style dashboard design with / Error notifications. | Open / . / D / pending / . |
| R04.0192 | 05/06J | Use a lightweight SaaS-style dashboard design with / Unsaved changes warnings. | Open / . / D / pending / . |
| R04.0193 | 05/06J | Use a lightweight SaaS-style dashboard design with / Loading indicators. | Open / . / D / pending / . |
| R04.0194 | 05/06J | Use a lightweight SaaS-style dashboard design with / Accessible controls. | Open / . / D / pending / . |
| R04.0196 | 05/06J | Use a lightweight SaaS-style dashboard design with / Keep navigation simple. | Open / . / D / pending / . |
| R04.0200 | 05/06J | ADMIN SIDEBAR / Dashboard | Open / . / D / pending / . |
| R04.0202 | 05/06J | ADMIN SIDEBAR / Blog Posts | Open / . / D / pending / . |
| R04.0203 | 05/06J | ADMIN SIDEBAR / All Posts | Open / . / D / pending / . |
| R04.0204 | 05/06J | ADMIN SIDEBAR / Add New Post | Open / . / D / pending / . |
| R04.0205 | 05/06J | ADMIN SIDEBAR / Drafts | Open / . / D / pending / . |
| R04.0206 | 05/06J | ADMIN SIDEBAR / Published | Open / . / D / pending / . |
| R04.0207 | 05/06J | ADMIN SIDEBAR / Scheduled | Open / . / D / pending / . |
| R04.0208 | 05/06J | ADMIN SIDEBAR / Trash | Open / . / D / pending / . |
| R04.0210 | 05/06J | ADMIN SIDEBAR / Categories | Open / . / D / pending / . |
| R04.0212 | 05/06J | ADMIN SIDEBAR / Authors | Open / . / D / pending / . |
| R04.0214 | 05/06J | ADMIN SIDEBAR / Media Library | Open / . / D / pending / . |
| R04.0216 | 05/06J | ADMIN SIDEBAR / Redirects | Open / . / D / pending / . |
| R04.0218 | 05/06J | ADMIN SIDEBAR / Sitemap | Open / . / D / pending / . |
| R04.0220 | 05/06J | ADMIN SIDEBAR / Settings | Open / . / D / pending / . |
| R04.0221 | 05/06J | ADMIN SIDEBAR / Blog Settings | Open / . / D / pending / . |
| R04.0222 | 05/06J | ADMIN SIDEBAR / SEO Settings | Open / . / D / pending / . |
| R04.0223 | 05/06J | ADMIN SIDEBAR / Security Settings | Open / . / D / pending / . |
| R04.0224 | 05/06J | ADMIN SIDEBAR / My Account | Open / . / D / pending / . |
| R04.0226 | 05/06J | Do not unnecessarily increase the number of modules. | Open / . / D / pending / . |
| R07.0328 | 05/06J | Create a professional blog publishing interface. | Open / . / D / pending / . |
| R07.0330 | 05/06J | Use a two-column desktop layout. | Open / . / D / pending / . |
| R07.0334 | 05/06J | LEFT SIDE, MAIN CONTENT AREA / Blog title. | Open / . / D / pending / . |
| R07.0335 | 05/06J | LEFT SIDE, MAIN CONTENT AREA / Editable URL slug. | Open / . / D / pending / . |
| R07.0336 | 05/06J | LEFT SIDE, MAIN CONTENT AREA / Full blog URL preview. | Open / . / D / pending / . |
| R07.0337 | 05/06J | LEFT SIDE, MAIN CONTENT AREA / Short description. | Open / . / D / pending / . |
| R07.0338 | 05/06J | LEFT SIDE, MAIN CONTENT AREA / Main content editor. | Open / . / D / pending / . |
| R07.0339 | 05/06J | LEFT SIDE, MAIN CONTENT AREA / FAQ section. | Open / . / D / pending / . |
| R07.0340 | 05/06J | LEFT SIDE, MAIN CONTENT AREA / Sources and references. | Open / . / D / pending / . |
| R07.0341 | 05/06J | LEFT SIDE, MAIN CONTENT AREA / Related articles. | Open / . / D / pending / . |
| R07.0342 | 05/06J | LEFT SIDE, MAIN CONTENT AREA / Custom CTA section. | Open / . / D / pending / . |
| R07.0343 | 05/06J | LEFT SIDE, MAIN CONTENT AREA / SEO settings panel. | Open / . / D / pending / . |
| R07.0347 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Save draft. | Open / . / D / pending / . |
| R07.0348 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Preview. | Open / . / D / pending / . |
| R07.0349 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Publish. | Open / . / D / pending / . |
| R07.0350 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Update. | Open / . / D / pending / . |
| R07.0351 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Schedule publication. | Open / . / D / pending / . |
| R07.0352 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Publishing status. | Open / . / D / pending / . |
| R07.0353 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Publication date. | Open / . / D / pending / . |
| R07.0354 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Last modified date. | Open / . / D / pending / . |
| R07.0355 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Author selection. | Open / . / D / pending / . |
| R07.0356 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Category selection. | Open / . / D / pending / . |
| R07.0357 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Featured image. | Open / . / D / pending / . |
| R07.0358 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Featured image alt text. | Open / . / D / pending / . |
| R07.0359 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Reading time. | Open / . / D / pending / . |
| R07.0360 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Word count. | Open / . / D / pending / . |
| R07.0361 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Table of contents toggle. | Open / . / D / pending / . |
| R07.0362 | 05/06J | RIGHT SIDE, PUBLISHING SETTINGS / Indexing status. | Open / . / D / pending / . |
| R07.0364 | 05/06J | Make the publishing controls easily accessible while writing long articles. | Open / . / D / pending / . |

## 12. Administration implementation

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R05.0232 | 06J | Display only useful blog management information. | Open / . / D / pending / . |
| R05.0236 | 06J | SUMMARY CARDS / Total blog posts. | Open / . / D / pending / . |
| R05.0237 | 06J | SUMMARY CARDS / Published posts. | Open / . / D / pending / . |
| R05.0238 | 06J | SUMMARY CARDS / Draft posts. | Open / . / D / pending / . |
| R05.0239 | 06J | SUMMARY CARDS / Scheduled posts. | Open / . / D / pending / . |
| R05.0240 | 06J | SUMMARY CARDS / Total categories. | Open / . / D / pending / . |
| R05.0241 | 06J | SUMMARY CARDS / Total authors. | Open / . / D / pending / . |
| R05.0245 | 06J | QUICK ACTIONS / Create New Blog. | Open / . / D / pending / . |
| R05.0246 | 06J | QUICK ACTIONS / Upload Media. | Open / . / D / pending / . |
| R05.0247 | 06J | QUICK ACTIONS / Add Category. | Open / . / D / pending / . |
| R05.0248 | 06J | QUICK ACTIONS / View Blog Listing. | Open / . / D / pending / . |
| R05.0249 | 06J | QUICK ACTIONS / View Blog Sitemap. | Open / . / D / pending / . |
| R05.0253 | 06J | ADDITIONAL INFORMATION / Recently published blogs. | Open / . / D / pending / . |
| R05.0254 | 06J | ADDITIONAL INFORMATION / Recently edited blogs. | Open / . / D / pending / . |
| R05.0255 | 06J | ADDITIONAL INFORMATION / Upcoming scheduled blogs. | Open / . / D / pending / . |
| R05.0256 | 06J | ADDITIONAL INFORMATION / Blogs missing SEO titles. | Open / . / D / pending / . |
| R05.0257 | 06J | ADDITIONAL INFORMATION / Blogs missing meta descriptions. | Open / . / D / pending / . |
| R05.0258 | 06J | ADDITIONAL INFORMATION / Blogs missing featured images. | Open / . / D / pending / . |
| R05.0259 | 06J | ADDITIONAL INFORMATION / Blogs with noindex enabled. | Open / . / D / pending / . |
| R05.0260 | 06J | ADDITIONAL INFORMATION / Last successful sitemap update. | Open / . / D / pending / . |
| R05.0261 | 06J | ADDITIONAL INFORMATION / Sitemap errors, if any. | Open / . / D / pending / . |
| R05.0263 | 06J | Use actual database information. | Open / . / D / pending / . |
| R05.0265 | 06J | Do not display fake analytics or dummy statistics. | Open / . / D / pending / . |
| R06.0271 | 06J | Create a complete blog management table. | Open / . / D / pending / . |
| R06.0275 | 06J | TABLE COLUMNS / Featured image thumbnail. | Open / . / D / pending / . |
| R06.0276 | 06J | TABLE COLUMNS / Blog title. | Open / . / D / pending / . |
| R06.0277 | 06J | TABLE COLUMNS / URL slug. | Open / . / D / pending / . |
| R06.0278 | 06J | TABLE COLUMNS / Category. | Open / . / D / pending / . |
| R06.0279 | 06J | TABLE COLUMNS / Author. | Open / . / D / pending / . |
| R06.0280 | 06J | TABLE COLUMNS / Publishing status. | Open / . / D / pending / . |
| R06.0281 | 06J | TABLE COLUMNS / SEO status. | Open / . / D / pending / . |
| R06.0282 | 06J | TABLE COLUMNS / Indexing status. | Open / . / D / pending / . |
| R06.0283 | 06J | TABLE COLUMNS / Publication date. | Open / . / D / pending / . |
| R06.0284 | 06J | TABLE COLUMNS / Last modified date. | Open / . / D / pending / . |
| R06.0285 | 06J | TABLE COLUMNS / Actions. | Open / . / D / pending / . |
| R06.0289 | 06J | AVAILABLE ACTIONS / Create blog. | Open / . / D / pending / . |
| R06.0290 | 06J | AVAILABLE ACTIONS / Edit blog. | Open / . / D / pending / . |
| R06.0291 | 06J | AVAILABLE ACTIONS / Preview blog. | Open / . / D / pending / . |
| R06.0292 | 06J | AVAILABLE ACTIONS / View live blog. | Open / . / D / pending / . |
| R06.0293 | 06J | AVAILABLE ACTIONS / Duplicate as draft. | Open / . / D / pending / . |
| R06.0294 | 06J | AVAILABLE ACTIONS / Quick edit. | Open / . / D / pending / . |
| R06.0295 | 06J | AVAILABLE ACTIONS / Publish. | Open / . / D / pending / . |
| R06.0296 | 06J | AVAILABLE ACTIONS / Unpublish. | Open / . / D / pending / . |
| R06.0297 | 06J | AVAILABLE ACTIONS / Schedule. | Open / . / D / pending / . |
| R06.0298 | 06J | AVAILABLE ACTIONS / Move to trash. | Open / . / D / pending / . |
| R06.0299 | 06J | AVAILABLE ACTIONS / Restore. | Open / . / D / pending / . |
| R06.0300 | 06J | AVAILABLE ACTIONS / Permanently delete with confirmation. | Open / . / D / pending / . |
| R06.0304 | 06J | FILTERS / Search by title. | Open / . / D / pending / . |
| R06.0305 | 06J | FILTERS / Search by URL. | Open / . / D / pending / . |
| R06.0306 | 06J | FILTERS / Filter by author. | Open / . / D / pending / . |
| R06.0307 | 06J | FILTERS / Filter by category. | Open / . / D / pending / . |
| R06.0308 | 06J | FILTERS / Filter by publishing status. | Open / . / D / pending / . |
| R06.0309 | 06J | FILTERS / Filter by indexing status. | Open / . / D / pending / . |
| R06.0310 | 06J | FILTERS / Filter by publication date. | Open / . / D / pending / . |
| R06.0311 | 06J | FILTERS / Filter by SEO status. | Open / . / D / pending / . |
| R06.0315 | 06J | BULK ACTIONS / Change category. | Open / . / D / pending / . |
| R06.0316 | 06J | BULK ACTIONS / Change author. | Open / . / D / pending / . |
| R06.0317 | 06J | BULK ACTIONS / Publish. | Open / . / D / pending / . |
| R06.0318 | 06J | BULK ACTIONS / Unpublish. | Open / . / D / pending / . |
| R06.0319 | 06J | BULK ACTIONS / Move to trash. | Open / . / D / pending / . |
| R06.0320 | 06J | BULK ACTIONS / Restore. | Open / . / D / pending / . |
| R06.0322 | 06J | Include sorting and pagination. | Open / . / D / pending / . |
| R23.1306 | 06E | Provide a simple settings interface. | Open / . / D / pending / . |
| R23.1310 | 06E | BLOG SETTINGS / Blog listing title. | Open / . / D / pending / . |
| R23.1311 | 06E | BLOG SETTINGS / Blog listing description. | Open / . / D / pending / . |
| R23.1312 | 06E | BLOG SETTINGS / Default featured image. | Open / . / D / pending / . |
| R23.1313 | 06E | BLOG SETTINGS / Posts per page. | Open / . / D / pending / . |
| R23.1314 | 06E | BLOG SETTINGS / Default author. | Open / . / D / pending / . |
| R23.1315 | 06E | BLOG SETTINGS / Default category. | Open / . / D / pending / . |
| R23.1316 | 06E | BLOG SETTINGS / Date format. | Open / . / D / pending / . |
| R23.1317 | 06E | BLOG SETTINGS / Time zone. | Open / . / D / pending / . |
| R23.1318 | 06E | BLOG SETTINGS / Reading time settings. | Open / . / D / pending / . |
| R23.1319 | 06E | BLOG SETTINGS / Related articles count. | Open / . / D / pending / . |
| R23.1320 | 06E | BLOG SETTINGS / Table of contents preferences. | Open / . / D / pending / . |

## 13. Article lifecycle

BL-06F/K. Exercise every transition and forbidden edge in K with the permission matrix in I.

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R24.1348 | 06I/06K | CONTENT / Article title. | Open / . / D / pending / . |
| R24.1349 | 06I/06K | CONTENT / Article content. | Open / . / D / pending / . |
| R24.1350 | 06I/06K | CONTENT / Author. | Open / . / D / pending / . |
| R24.1351 | 06I/06K | CONTENT / Category. | Open / . / D / pending / . |
| R24.1352 | 06I/06K | CONTENT / Featured image. | Open / . / D / pending / . |
| R24.1353 | 06I/06K | CONTENT / Heading structure. | Open / . / D / pending / . |
| R24.1357 | 06I/06K | SEO / SEO title. | Open / . / D / pending / . |
| R24.1358 | 06I/06K | SEO / Meta description. | Open / . / D / pending / . |
| R24.1359 | 06I/06K | SEO / URL slug. | Open / . / D / pending / . |
| R24.1360 | 06I/06K | SEO / Canonical URL. | Open / . / D / pending / . |
| R24.1361 | 06I/06K | SEO / Indexing status. | Open / . / D / pending / . |
| R24.1362 | 06I/06K | SEO / Image alt attributes. | Open / . / D / pending / . |
| R24.1363 | 06I/06K | SEO / Internal links. | Open / . / D / pending / . |
| R24.1364 | 06I/06K | SEO / Structured data. | Open / . / D / pending / . |
| R24.1365 | 06I/06K | SEO / Social sharing metadata. | Open / . / D / pending / . |
| R24.1369 | 06I/06K | TECHNICAL / Duplicate URL. | Open / . / D / pending / . |
| R24.1370 | 06I/06K | TECHNICAL / Redirect conflict. | Open / . / D / pending / . |
| R24.1371 | 06I/06K | TECHNICAL / Sitemap eligibility. | Open / . / D / pending / . |
| R24.1372 | 06I/06K | TECHNICAL / Valid article rendering. | Open / . / D / pending / . |
| R24.1373 | 06I/06K | TECHNICAL / Valid image references. | Open / . / D / pending / . |
| R24.1374 | 06I/06K | TECHNICAL / Publishing permissions. | Open / . / D / pending / . |
| R24.1375 | 06I/06K | TECHNICAL / Sanitized content. | Open / . / D / pending / . |
| R24.1377 | 06I/06K | Display issues before publication. | Open / . / D / pending / . |
| R24.1379 | 06I/06K | Separate critical errors from optional SEO improvements. | Open / . / D / pending / . |
| R24.1381 | 06I/06K | Do not prevent publishing solely because an article does not meet an arbitrary SEO score. | Open / . / D / pending / . |

## 14. Revision history and autosave

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R07.0367 | 06F | Automatically save drafts at regular intervals. | Open / . / D / pending / . |
| R07.0369 | 06F | Warn users before leaving an article with unsaved changes. | Open / . / D / pending / . |
| R22.1286 | 06F | Implement / Automatic draft saving. | Open / . / D / pending / . |
| R22.1287 | 06F | Implement / Manual draft saving. | Open / . / D / pending / . |
| R22.1288 | 06F | Implement / Article revision history. | Open / . / D / pending / . |
| R22.1289 | 06F | Implement / Previous version comparison. | Open / . / D / pending / . |
| R22.1290 | 06F | Implement / Restore previous versions. | Open / . / D / pending / . |
| R22.1291 | 06F | Implement / Unsaved changes warnings. | Open / . / D / pending / . |
| R22.1292 | 06F | Implement / Editing conflict protection. | Open / . / D / pending / . |
| R22.1293 | 06F | Implement / Trash and restore functionality. | Open / . / D / pending / . |
| R22.1295 | 06F | Allow administrators to edit a published article and save changes as a draft without immediately modifying the live article. | Open / . / D / pending / . |
| R22.1299 | 06F | The live article should only change when the user selects Update or Publish. | Open / . / D / pending / . |

## 15. Rich text editor

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R08.0375 | 06G | Implement a lightweight, advanced rich text editor similar to modern WordPress or professional publishing platforms. | Open / . / D / pending / . |
| R08.0378 | 06G | Use a maintained editor compatible with the existing technology stack. | Open / . / D / pending / . |
| R08.0383 | 06G | TEXT FORMATTING / Paragraph. | Open / . / D / pending / . |
| R08.0384 | 06G | TEXT FORMATTING / H2 heading. | Open / . / D / pending / . |
| R08.0385 | 06G | TEXT FORMATTING / H3 heading. | Open / . / D / pending / . |
| R08.0386 | 06G | TEXT FORMATTING / H4 heading. | Open / . / D / pending / . |
| R08.0387 | 06G | TEXT FORMATTING / H5 heading. | Open / . / D / pending / . |
| R08.0388 | 06G | TEXT FORMATTING / H6 heading. | Open / . / D / pending / . |
| R08.0389 | 06G | TEXT FORMATTING / Bold. | Open / . / D / pending / . |
| R08.0390 | 06G | TEXT FORMATTING / Italic. | Open / . / D / pending / . |
| R08.0391 | 06G | TEXT FORMATTING / Underline. | Open / . / D / pending / . |
| R08.0392 | 06G | TEXT FORMATTING / Strikethrough. | Open / . / D / pending / . |
| R08.0393 | 06G | TEXT FORMATTING / Text highlight. | Open / . / D / pending / . |
| R08.0394 | 06G | TEXT FORMATTING / Superscript. | Open / . / D / pending / . |
| R08.0395 | 06G | TEXT FORMATTING / Subscript. | Open / . / D / pending / . |
| R08.0396 | 06G | TEXT FORMATTING / Text alignment. | Open / . / D / pending / . |
| R08.0397 | 06G | TEXT FORMATTING / Bullet lists. | Open / . / D / pending / . |
| R08.0398 | 06G | TEXT FORMATTING / Numbered lists. | Open / . / D / pending / . |
| R08.0399 | 06G | TEXT FORMATTING / Nested lists. | Open / . / D / pending / . |
| R08.0400 | 06G | TEXT FORMATTING / Blockquotes. | Open / . / D / pending / . |
| R08.0401 | 06G | TEXT FORMATTING / Horizontal dividers. | Open / . / D / pending / . |
| R08.0402 | 06G | TEXT FORMATTING / Code blocks. | Open / . / D / pending / . |
| R08.0403 | 06G | TEXT FORMATTING / Undo and redo. | Open / . / D / pending / . |
| R08.0404 | 06G | TEXT FORMATTING / Find and replace. | Open / . / D / pending / . |
| R08.0405 | 06G | TEXT FORMATTING / Remove formatting. | Open / . / D / pending / . |
| R08.0431 | 06G | Support clean copy and paste from / Google Docs. | Open / . / D / pending / . |
| R08.0432 | 06G | Support clean copy and paste from / Microsoft Word. | Open / . / D / pending / . |
| R08.0433 | 06G | Support clean copy and paste from / Plain text. | Open / . / D / pending / . |
| R08.0434 | 06G | Support clean copy and paste from / Existing formatted articles. | Open / . / D / pending / . |
| R08.0436 | 06G | Support clean copy and paste from / Automatically remove unnecessary inline styling and unwanted HTML while preserving headings, lists, links and tables. | Open / . / D / pending / . |
| R08.0442 | 06G | EDITOR FEATURES / Drag-and-drop blocks. | Open / . / D / pending / . |
| R08.0443 | 06G | EDITOR FEATURES / Reorder blocks. | Open / . / D / pending / . |
| R08.0444 | 06G | EDITOR FEATURES / Duplicate blocks. | Open / . / D / pending / . |
| R08.0445 | 06G | EDITOR FEATURES / Fullscreen editor. | Open / . / D / pending / . |
| R08.0446 | 06G | EDITOR FEATURES / Desktop preview. | Open / . / D / pending / . |
| R08.0447 | 06G | EDITOR FEATURES / Tablet preview. | Open / . / D / pending / . |
| R08.0448 | 06G | EDITOR FEATURES / Mobile preview. | Open / . / D / pending / . |
| R08.0449 | 06G | EDITOR FEATURES / HTML source view for authorized users. | Open / . / D / pending / . |
| R08.0450 | 06G | EDITOR FEATURES / Word count. | Open / . / D / pending / . |
| R08.0451 | 06G | EDITOR FEATURES / Reading time. | Open / . / D / pending / . |
| R08.0452 | 06G | EDITOR FEATURES / Autosave. | Open / . / D / pending / . |
| R08.0453 | 06G | EDITOR FEATURES / Revision history. | Open / . / D / pending / . |
| R08.0454 | 06G | EDITOR FEATURES / Restore previous versions. | Open / . / D / pending / . |
| R08.0456 | 06G | Do not allow unrestricted scripts, unsafe HTML, executable code or arbitrary iframes. | Open / . / D / pending / . |
| R08.0459 | 06G | Sanitize all editor content on the server. | Open / . / D / pending / . |

## 16. Custom content blocks

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R08.0409 | 06G/07D | CONTENT BLOCKS / Images. | Open / . / D / pending / . |
| R08.0410 | 06G/07D | CONTENT BLOCKS / Image captions. | Open / . / D / pending / . |
| R08.0411 | 06G/07D | CONTENT BLOCKS / Responsive tables. | Open / . / D / pending / . |
| R08.0412 | 06G/07D | CONTENT BLOCKS / Comparison tables. | Open / . / D / pending / . |
| R08.0413 | 06G/07D | CONTENT BLOCKS / YouTube video embeds. | Open / . / D / pending / . |
| R08.0414 | 06G/07D | CONTENT BLOCKS / FAQ accordions. | Open / . / D / pending / . |
| R08.0415 | 06G/07D | CONTENT BLOCKS / CTA buttons. | Open / . / D / pending / . |
| R08.0416 | 06G/07D | CONTENT BLOCKS / CTA banners. | Open / . / D / pending / . |
| R08.0417 | 06G/07D | CONTENT BLOCKS / Information boxes. | Open / . / D / pending / . |
| R08.0418 | 06G/07D | CONTENT BLOCKS / Key takeaway boxes. | Open / . / D / pending / . |
| R08.0419 | 06G/07D | CONTENT BLOCKS / Warning boxes. | Open / . / D / pending / . |
| R08.0420 | 06G/07D | CONTENT BLOCKS / Summary boxes. | Open / . / D / pending / . |
| R08.0421 | 06G/07D | CONTENT BLOCKS / Pros and cons. | Open / . / D / pending / . |
| R08.0422 | 06G/07D | CONTENT BLOCKS / Related article blocks. | Open / . / D / pending / . |
| R08.0423 | 06G/07D | CONTENT BLOCKS / Source references. | Open / . / D / pending / . |
| R08.0424 | 06G/07D | CONTENT BLOCKS / Downloadable PDF links. | Open / . / D / pending / . |
| R08.0425 | 06G/07D | CONTENT BLOCKS / Table of contents. | Open / . / D / pending / . |

## 17. Link management

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R09.0467 | 06G/07H | Whenever adding a link inside an article, provide / Destination URL. | Open / . / D / pending / . |
| R09.0468 | 06G/07H | Whenever adding a link inside an article, provide / Anchor text. | Open / . / D / pending / . |
| R09.0469 | 06G/07H | Whenever adding a link inside an article, provide / Link title. | Open / . / D / pending / . |
| R09.0470 | 06G/07H | Whenever adding a link inside an article, provide / Open in same tab. | Open / . / D / pending / . |
| R09.0471 | 06G/07H | Whenever adding a link inside an article, provide / Open in new tab. | Open / . / D / pending / . |
| R09.0472 | 06G/07H | Whenever adding a link inside an article, provide / Nofollow. | Open / . / D / pending / . |
| R09.0473 | 06G/07H | Whenever adding a link inside an article, provide / Sponsored. | Open / . / D / pending / . |
| R09.0474 | 06G/07H | Whenever adding a link inside an article, provide / UGC where appropriate. | Open / . / D / pending / . |
| R09.0475 | 06G/07H | Whenever adding a link inside an article, provide / Internal article search. | Open / . / D / pending / . |
| R09.0476 | 06G/07H | Whenever adding a link inside an article, provide / Existing website page search. | Open / . / D / pending / . |
| R09.0477 | 06G/07H | Whenever adding a link inside an article, provide / Edit link. | Open / . / D / pending / . |
| R09.0478 | 06G/07H | Whenever adding a link inside an article, provide / Remove link. | Open / . / D / pending / . |
| R09.0480 | 06G/07H | Allow users to search and insert previously published blog articles directly from the editor. | Open / . / D / pending / . |
| R09.0483 | 06G/07H | Automatically generate safe link attributes for links opening in new tabs. | Open / . / D / pending / . |
| R09.0486 | 06G/07H | Use standard crawlable HTML anchor links. | Open / . / D / pending / . |
| R09.0488 | 06G/07H | Identify broken internal links before publication. | Open / . / D / pending / . |
| R09.0490 | 06G/07H | Maintain internal links when article URLs change where safely possible. | Open / . / D / pending / . |

## 18. Media management

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R13.0850 | 06H | Create a secure centralized media library. | Open / . / D / pending / . |
| R13.0854 | 06H | Upload images. | Open / . / D / pending / . |
| R13.0855 | 06H | Drag-and-drop uploads. | Open / . / D / pending / . |
| R13.0856 | 06H | Multiple image uploads. | Open / . / D / pending / . |
| R13.0857 | 06H | Search images. | Open / . / D / pending / . |
| R13.0858 | 06H | Replace images. | Open / . / D / pending / . |
| R13.0859 | 06H | Reuse existing images. | Open / . / D / pending / . |
| R13.0860 | 06H | Crop images. | Open / . / D / pending / . |
| R13.0861 | 06H | Resize images. | Open / . / D / pending / . |
| R13.0862 | 06H | Compress images. | Open / . / D / pending / . |
| R13.0863 | 06H | Preview images. | Open / . / D / pending / . |
| R13.0864 | 06H | Delete unused images. | Open / . / D / pending / . |
| R13.0865 | 06H | Identify where images are used. | Open / . / D / pending / . |
| R13.0869 | 06H | IMAGE FIELDS / SEO-friendly filename. | Open / . / D / pending / . |
| R13.0870 | 06H | IMAGE FIELDS / Image title. | Open / . / D / pending / . |
| R13.0871 | 06H | IMAGE FIELDS / Alternative text. | Open / . / D / pending / . |
| R13.0872 | 06H | IMAGE FIELDS / Caption. | Open / . / D / pending / . |
| R13.0873 | 06H | IMAGE FIELDS / Description. | Open / . / D / pending / . |
| R13.0874 | 06H | IMAGE FIELDS / Image credit. | Open / . / D / pending / . |
| R13.0875 | 06H | IMAGE FIELDS / Image source. | Open / . / D / pending / . |
| R13.0879 | 06H | AUTOMATIC IMAGE OPTIMIZATION / WebP conversion. | Open / . / D / pending / . |
| R13.0880 | 06H | AUTOMATIC IMAGE OPTIMIZATION / AVIF generation where supported. | Open / . / D / pending / . |
| R13.0881 | 06H | AUTOMATIC IMAGE OPTIMIZATION / Responsive image sizes. | Open / . / D / pending / . |
| R13.0882 | 06H | AUTOMATIC IMAGE OPTIMIZATION / Automatic width and height attributes. | Open / . / D / pending / . |
| R13.0883 | 06H | AUTOMATIC IMAGE OPTIMIZATION / srcset generation. | Open / . / D / pending / . |
| R13.0884 | 06H | AUTOMATIC IMAGE OPTIMIZATION / Image compression. | Open / . / D / pending / . |
| R13.0885 | 06H | AUTOMATIC IMAGE OPTIMIZATION / Lazy loading below the fold. | Open / . / D / pending / . |
| R13.0886 | 06H | AUTOMATIC IMAGE OPTIMIZATION / Appropriate priority for featured images. | Open / . / D / pending / . |
| R13.0887 | 06H | AUTOMATIC IMAGE OPTIMIZATION / Preserve aspect ratio. | Open / . / D / pending / . |
| R13.0888 | 06H | AUTOMATIC IMAGE OPTIMIZATION / Remove unnecessary private metadata. | Open / . / D / pending / . |
| R13.0889 | 06H | AUTOMATIC IMAGE OPTIMIZATION / Prevent duplicate uploads where practical. | Open / . / D / pending / . |
| R13.0891 | 06H | Allow empty alternative text for decorative images. | Open / . / D / pending / . |
| R13.0893 | 06H | Support controlled PDF uploads for downloadable resources with appropriate security validation. | Open / . / D / pending / . |
| R21.1247 | 06H | MEDIA SECURITY / Restrict allowed file types. | Open / . / D / pending / . |
| R21.1248 | 06H | MEDIA SECURITY / Validate actual file contents. | Open / . / D / pending / . |
| R21.1249 | 06H | MEDIA SECURITY / Validate MIME types and signatures. | Open / . / D / pending / . |
| R21.1250 | 06H | MEDIA SECURITY / Enforce file size limits. | Open / . / D / pending / . |
| R21.1251 | 06H | MEDIA SECURITY / Enforce image dimension limits. | Open / . / D / pending / . |
| R21.1252 | 06H | MEDIA SECURITY / Re-encode uploaded images. | Open / . / D / pending / . |
| R21.1253 | 06H | MEDIA SECURITY / Prevent executable uploads. | Open / . / D / pending / . |
| R21.1254 | 06H | MEDIA SECURITY / Disable unsafe SVG uploads. | Open / . / D / pending / . |
| R21.1255 | 06H | MEDIA SECURITY / Prevent path traversal. | Open / . / D / pending / . |
| R21.1256 | 06H | MEDIA SECURITY / Store uploads in non-executable storage. | Open / . / D / pending / . |
| R21.1257 | 06H | MEDIA SECURITY / Protect private draft media. | Open / . / D / pending / . |
| R21.1258 | 06H | MEDIA SECURITY / Reject malicious or invalid files. | Open / . / D / pending / . |

## 19. Categories and authors

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R14.0902 | 06E/07B | CATEGORY MANAGEMENT / Category name. | Open / . / D / pending / . |
| R14.0903 | 06E/07B | CATEGORY MANAGEMENT / Category slug. | Open / . / D / pending / . |
| R14.0904 | 06E/07B | CATEGORY MANAGEMENT / Description. | Open / . / D / pending / . |
| R14.0905 | 06E/07B | CATEGORY MANAGEMENT / Parent category. | Open / . / D / pending / . |
| R14.0906 | 06E/07B | CATEGORY MANAGEMENT / SEO title. | Open / . / D / pending / . |
| R14.0907 | 06E/07B | CATEGORY MANAGEMENT / Meta description. | Open / . / D / pending / . |
| R14.0908 | 06E/07B | CATEGORY MANAGEMENT / Canonical URL. | Open / . / D / pending / . |
| R14.0909 | 06E/07B | CATEGORY MANAGEMENT / Indexing preference. | Open / . / D / pending / . |
| R14.0910 | 06E/07B | CATEGORY MANAGEMENT / Sitemap inclusion. | Open / . / D / pending / . |
| R14.0911 | 06E/07B | CATEGORY MANAGEMENT / Article count. | Open / . / D / pending / . |
| R14.0913 | 06E/07B | CATEGORY MANAGEMENT / Allow category archives to remain noindex until the administrator decides they provide sufficient value. | Open / . / D / pending / . |
| R14.0918 | 06E/07B | AUTHOR MANAGEMENT / Author name. | Open / . / D / pending / . |
| R14.0919 | 06E/07B | AUTHOR MANAGEMENT / Profile picture. | Open / . / D / pending / . |
| R14.0920 | 06E/07B | AUTHOR MANAGEMENT / Author slug. | Open / . / D / pending / . |
| R14.0921 | 06E/07B | AUTHOR MANAGEMENT / Short biography. | Open / . / D / pending / . |
| R14.0922 | 06E/07B | AUTHOR MANAGEMENT / Detailed biography. | Open / . / D / pending / . |
| R14.0923 | 06E/07B | AUTHOR MANAGEMENT / Professional designation. | Open / . / D / pending / . |
| R14.0924 | 06E/07B | AUTHOR MANAGEMENT / Expertise. | Open / . / D / pending / . |
| R14.0925 | 06E/07B | AUTHOR MANAGEMENT / Qualifications. | Open / . / D / pending / . |
| R14.0926 | 06E/07B | AUTHOR MANAGEMENT / LinkedIn profile. | Open / . / D / pending / . |
| R14.0927 | 06E/07B | AUTHOR MANAGEMENT / Website. | Open / . / D / pending / . |
| R14.0928 | 06E/07B | AUTHOR MANAGEMENT / Author SEO title. | Open / . / D / pending / . |
| R14.0929 | 06E/07B | AUTHOR MANAGEMENT / Author meta description. | Open / . / D / pending / . |
| R14.0930 | 06E/07B | AUTHOR MANAGEMENT / Author indexing preference. | Open / . / D / pending / . |
| R14.0932 | 06E/07B | AUTHOR MANAGEMENT / Keep public author profiles separate from private administrator login credentials. | Open / . / D / pending / . |

## 20. FAQ management

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R15.0939 | 06G/07D | Provide a dedicated FAQ builder within the article editor. | Open / . / D / pending / . |
| R15.0943 | 06G/07D | Add question. | Open / . / D / pending / . |
| R15.0944 | 06G/07D | Add answer. | Open / . / D / pending / . |
| R15.0945 | 06G/07D | Edit question. | Open / . / D / pending / . |
| R15.0946 | 06G/07D | Edit answer. | Open / . / D / pending / . |
| R15.0947 | 06G/07D | Reorder FAQs. | Open / . / D / pending / . |
| R15.0948 | 06G/07D | Delete FAQ. | Open / . / D / pending / . |
| R15.0949 | 06G/07D | Enable or disable FAQ section. | Open / . / D / pending / . |
| R15.0950 | 06G/07D | Accordion or expanded layout. | Open / . / D / pending / . |
| R15.0951 | 06G/07D | Optional applicable FAQ structured data. | Open / . / D / pending / . |
| R15.0953 | 06G/07D | Ensure FAQ content is readable in the rendered HTML. | Open / . / D / pending / . |
| R15.0955 | 06G/07D | Do not create a public question submission system. | Open / . / D / pending / . |
| R15.0957 | 06G/07D | Only authorized administrators and editors can create FAQs. | Open / . / D / pending / . |

## 21. Table of contents

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R16.0964 | 06G/07D | Automatically generate a table of contents based on article headings. | Open / . / D / pending / . |
| R16.0969 | 06G/07D | H2 headings. | Open / . / D / pending / . |
| R16.0970 | 06G/07D | H3 headings. | Open / . / D / pending / . |
| R16.0971 | 06G/07D | Optional H4 headings. | Open / . / D / pending / . |
| R16.0972 | 06G/07D | Automatic heading anchors. | Open / . / D / pending / . |
| R16.0973 | 06G/07D | Unique heading IDs. | Open / . / D / pending / . |
| R16.0974 | 06G/07D | Expand and collapse. | Open / . / D / pending / . |
| R16.0975 | 06G/07D | Active section highlighting. | Open / . / D / pending / . |
| R16.0976 | 06G/07D | Mobile-friendly layout. | Open / . / D / pending / . |
| R16.0977 | 06G/07D | Sticky desktop option. | Open / . / D / pending / . |
| R16.0978 | 06G/07D | Enable or disable per article. | Open / . / D / pending / . |
| R16.0979 | 06G/07D | Custom table of contents heading. | Open / . / D / pending / . |
| R16.0980 | 06G/07D | Exclude individual headings. | Open / . / D / pending / . |
| R16.0982 | 06G/07D | Preserve existing heading anchors when possible. | Open / . / D / pending / . |

## 22. CTA and related articles

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R17.0988 | 06G/07D | Allow the administrator to add custom CTAs inside blog articles. | Open / . / D / pending / . |
| R17.0993 | 06G/07D | CTA FEATURES / Heading. | Open / . / D / pending / . |
| R17.0994 | 06G/07D | CTA FEATURES / Short description. | Open / . / D / pending / . |
| R17.0995 | 06G/07D | CTA FEATURES / Button text. | Open / . / D / pending / . |
| R17.0996 | 06G/07D | CTA FEATURES / Button destination. | Open / . / D / pending / . |
| R17.0997 | 06G/07D | CTA FEATURES / Background color. | Open / . / D / pending / . |
| R17.0998 | 06G/07D | CTA FEATURES / Text color. | Open / . / D / pending / . |
| R17.0999 | 06G/07D | CTA FEATURES / Alignment. | Open / . / D / pending / . |
| R17.1000 | 06G/07D | CTA FEATURES / Position within the article. | Open / . / D / pending / . |
| R17.1001 | 06G/07D | CTA FEATURES / Reusable CTA templates. | Open / . / D / pending / . |
| R17.1005 | 06G/07D | RELATED BLOG FEATURES / Automatically recommend articles from similar categories. | Open / . / D / pending / . |
| R17.1007 | 06G/07D | RELATED BLOG FEATURES / Manually select related articles. | Open / . / D / pending / . |
| R17.1008 | 06G/07D | RELATED BLOG FEATURES / Reorder related articles. | Open / . / D / pending / . |
| R17.1009 | 06G/07D | RELATED BLOG FEATURES / Exclude specific articles. | Open / . / D / pending / . |
| R17.1010 | 06G/07D | RELATED BLOG FEATURES / Configure maximum number displayed. | Open / . / D / pending / . |
| R17.1011 | 06G/07D | RELATED BLOG FEATURES / Enable or disable related articles. | Open / . / D / pending / . |
| R17.1013 | 06G/07D | Only display publicly published articles. | Open / . / D / pending / . |
| R17.1015 | 06G/07D | Reuse existing website CTA styling. | Open / . / D / pending / . |

## 23. SEO configuration

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R10.0497 | 06I/07E | Create a dedicated SEO section inside every blog editor. | Open / . / D / pending / . |
| R10.0499 | 06I/07E | Organize the section into five tabs. | Open / . / D / pending / . |
| R10.0503 | 06I/07E | TAB 1, GENERAL SEO / Primary focus keyword. | Open / . / D / pending / . |
| R10.0504 | 06I/07E | TAB 1, GENERAL SEO / Secondary keywords. | Open / . / D / pending / . |
| R10.0505 | 06I/07E | TAB 1, GENERAL SEO / Blog H1. | Open / . / D / pending / . |
| R10.0506 | 06I/07E | TAB 1, GENERAL SEO / SEO meta title. | Open / . / D / pending / . |
| R10.0507 | 06I/07E | TAB 1, GENERAL SEO / Meta description. | Open / . / D / pending / . |
| R10.0508 | 06I/07E | TAB 1, GENERAL SEO / Editable URL slug. | Open / . / D / pending / . |
| R10.0509 | 06I/07E | TAB 1, GENERAL SEO / Full URL preview. | Open / . / D / pending / . |
| R10.0510 | 06I/07E | TAB 1, GENERAL SEO / Breadcrumb title. | Open / . / D / pending / . |
| R10.0511 | 06I/07E | TAB 1, GENERAL SEO / SEO title character counter. | Open / . / D / pending / . |
| R10.0512 | 06I/07E | TAB 1, GENERAL SEO / Meta description character counter. | Open / . / D / pending / . |
| R10.0513 | 06I/07E | TAB 1, GENERAL SEO / Approximate pixel-width indicator. | Open / . / D / pending / . |
| R10.0514 | 06I/07E | TAB 1, GENERAL SEO / Desktop Google search result preview. | Open / . / D / pending / . |
| R10.0515 | 06I/07E | TAB 1, GENERAL SEO / Mobile Google search result preview. | Open / . / D / pending / . |
| R10.0519 | 06I/07E | Provide editorial guidance around / 60 characters for SEO titles. | Open / . / D / pending / . |
| R10.0520 | 06I/07E | Provide editorial guidance around / 160 characters for meta descriptions. | Open / . / D / pending / . |
| R10.0522 | 06I/07E | Provide editorial guidance around / Allow users to exceed these recommendations. | Open / . / D / pending / . |
| R10.0524 | 06I/07E | Provide editorial guidance around / Keep the SEO title, visible article title and H1 independently editable with sensible fallback values. | Open / . / D / pending / . |
| R10.0527 | 06I/07E | Provide editorial guidance around / Do not generate obsolete meta keywords tags. | Open / . / D / pending / . |
| R10.0531 | 06I/07E | TAB 2, ADVANCED SEO / Canonical URL. | Open / . / D / pending / . |
| R10.0532 | 06I/07E | TAB 2, ADVANCED SEO / Automatic self-referencing canonical. | Open / . / D / pending / . |
| R10.0533 | 06I/07E | TAB 2, ADVANCED SEO / Custom canonical override. | Open / . / D / pending / . |
| R10.0534 | 06I/07E | TAB 2, ADVANCED SEO / Index. | Open / . / D / pending / . |
| R10.0535 | 06I/07E | TAB 2, ADVANCED SEO / Noindex. | Open / . / D / pending / . |
| R10.0536 | 06I/07E | TAB 2, ADVANCED SEO / Follow. | Open / . / D / pending / . |
| R10.0537 | 06I/07E | TAB 2, ADVANCED SEO / Nofollow. | Open / . / D / pending / . |
| R10.0538 | 06I/07E | TAB 2, ADVANCED SEO / Nosnippet. | Open / . / D / pending / . |
| R10.0539 | 06I/07E | TAB 2, ADVANCED SEO / Noimageindex. | Open / . / D / pending / . |
| R10.0540 | 06I/07E | TAB 2, ADVANCED SEO / Max-snippet. | Open / . / D / pending / . |
| R10.0541 | 06I/07E | TAB 2, ADVANCED SEO / Max-image-preview. | Open / . / D / pending / . |
| R10.0542 | 06I/07E | TAB 2, ADVANCED SEO / Max-video-preview. | Open / . / D / pending / . |
| R10.0543 | 06I/07E | TAB 2, ADVANCED SEO / Include in sitemap. | Open / . / D / pending / . |
| R10.0544 | 06I/07E | TAB 2, ADVANCED SEO / Include in blog listing. | Open / . / D / pending / . |
| R10.0545 | 06I/07E | TAB 2, ADVANCED SEO / Include in related articles. | Open / . / D / pending / . |
| R10.0546 | 06I/07E | TAB 2, ADVANCED SEO / Show breadcrumbs. | Open / . / D / pending / . |
| R10.0550 | 06I/07E | DEFAULT SETTINGS / Index enabled. | Open / . / D / pending / . |
| R10.0551 | 06I/07E | DEFAULT SETTINGS / Follow enabled. | Open / . / D / pending / . |
| R10.0552 | 06I/07E | DEFAULT SETTINGS / Self-referencing canonical enabled. | Open / . / D / pending / . |
| R10.0553 | 06I/07E | DEFAULT SETTINGS / Sitemap inclusion enabled. | Open / . / D / pending / . |
| R10.0554 | 06I/07E | DEFAULT SETTINGS / Max-image-preview large where appropriate. | Open / . / D / pending / . |
| R10.0556 | 06I/07E | DEFAULT SETTINGS / Automatically prevent conflicting SEO configurations. | Open / . / D / pending / . |
| R10.0560 | 06I/07E | TAB 3, SOCIAL MEDIA SEO / Open Graph title. | Open / . / D / pending / . |
| R10.0561 | 06I/07E | TAB 3, SOCIAL MEDIA SEO / Open Graph description. | Open / . / D / pending / . |
| R10.0562 | 06I/07E | TAB 3, SOCIAL MEDIA SEO / Open Graph image. | Open / . / D / pending / . |
| R10.0563 | 06I/07E | TAB 3, SOCIAL MEDIA SEO / Open Graph image alt text. | Open / . / D / pending / . |
| R10.0564 | 06I/07E | TAB 3, SOCIAL MEDIA SEO / Open Graph URL. | Open / . / D / pending / . |
| R10.0565 | 06I/07E | TAB 3, SOCIAL MEDIA SEO / Open Graph article type. | Open / . / D / pending / . |
| R10.0566 | 06I/07E | TAB 3, SOCIAL MEDIA SEO / Facebook sharing preview. | Open / . / D / pending / . |
| R10.0567 | 06I/07E | TAB 3, SOCIAL MEDIA SEO / LinkedIn sharing preview. | Open / . / D / pending / . |
| R10.0568 | 06I/07E | TAB 3, SOCIAL MEDIA SEO / X/Twitter card. | Open / . / D / pending / . |
| R10.0569 | 06I/07E | TAB 3, SOCIAL MEDIA SEO / X/Twitter title. | Open / . / D / pending / . |
| R10.0570 | 06I/07E | TAB 3, SOCIAL MEDIA SEO / X/Twitter description. | Open / . / D / pending / . |
| R10.0571 | 06I/07E | TAB 3, SOCIAL MEDIA SEO / X/Twitter image. | Open / . / D / pending / . |
| R10.0573 | 06I/07E | TAB 3, SOCIAL MEDIA SEO / Automatically use the SEO title, meta description and featured image when custom values are empty. | Open / . / D / pending / . |
| R10.0589 | 06I | TAB 5, SEO CHECKLIST / Focus keyword in title. | Open / . / D / pending / . |
| R10.0590 | 06I | TAB 5, SEO CHECKLIST / Focus keyword in URL. | Open / . / D / pending / . |
| R10.0591 | 06I | TAB 5, SEO CHECKLIST / Focus keyword in introduction. | Open / . / D / pending / . |
| R10.0592 | 06I | TAB 5, SEO CHECKLIST / Focus keyword in meta description. | Open / . / D / pending / . |
| R10.0593 | 06I | TAB 5, SEO CHECKLIST / Keyword usage in relevant headings. | Open / . / D / pending / . |
| R10.0594 | 06I | TAB 5, SEO CHECKLIST / SEO title length. | Open / . / D / pending / . |
| R10.0595 | 06I | TAB 5, SEO CHECKLIST / Meta description length. | Open / . / D / pending / . |
| R10.0596 | 06I | TAB 5, SEO CHECKLIST / Heading hierarchy. | Open / . / D / pending / . |
| R10.0597 | 06I | TAB 5, SEO CHECKLIST / Paragraph readability. | Open / . / D / pending / . |
| R10.0598 | 06I | TAB 5, SEO CHECKLIST / Image alt attributes. | Open / . / D / pending / . |
| R10.0599 | 06I | TAB 5, SEO CHECKLIST / Internal links. | Open / . / D / pending / . |
| R10.0600 | 06I | TAB 5, SEO CHECKLIST / External links. | Open / . / D / pending / . |
| R10.0601 | 06I | TAB 5, SEO CHECKLIST / Missing featured image. | Open / . / D / pending / . |
| R10.0602 | 06I | TAB 5, SEO CHECKLIST / Missing author. | Open / . / D / pending / . |
| R10.0603 | 06I | TAB 5, SEO CHECKLIST / Missing canonical. | Open / . / D / pending / . |
| R10.0604 | 06I | TAB 5, SEO CHECKLIST / Duplicate SEO titles. | Open / . / D / pending / . |
| R10.0605 | 06I | TAB 5, SEO CHECKLIST / Duplicate meta descriptions. | Open / . / D / pending / . |
| R10.0606 | 06I | TAB 5, SEO CHECKLIST / Broken internal links. | Open / . / D / pending / . |
| R10.0607 | 06I | TAB 5, SEO CHECKLIST / Indexing status. | Open / . / D / pending / . |
| R10.0608 | 06I | TAB 5, SEO CHECKLIST / Sitemap eligibility. | Open / . / D / pending / . |
| R10.0610 | 06I | TAB 5, SEO CHECKLIST / Display results using clear status indicators. | Open / . / D / pending / . |
| R10.0612 | 06I | TAB 5, SEO CHECKLIST / Green, Completed. | Open / . / D / pending / . |
| R10.0613 | 06I | TAB 5, SEO CHECKLIST / Orange, Needs review. | Open / . / D / pending / . |
| R10.0614 | 06I | TAB 5, SEO CHECKLIST / Red, Missing or critical issue. | Open / . / D / pending / . |
| R10.0616 | 06I | TAB 5, SEO CHECKLIST / Provide actionable recommendations without forcing keyword stuffing or arbitrary content lengths. | Open / . / D / pending / . |
| R23.1324 | 06E/07E | SEO SETTINGS / Default SEO title template. | Open / . / D / pending / . |
| R23.1325 | 06E/07E | SEO SETTINGS / Default meta description fallback. | Open / . / D / pending / . |
| R23.1326 | 06E/07E | SEO SETTINGS / Website name. | Open / . / D / pending / . |
| R23.1327 | 06E/07E | SEO SETTINGS / Title separator. | Open / . / D / pending / . |
| R23.1328 | 06E/07E | SEO SETTINGS / Default canonical behavior. | Open / . / D / pending / . |
| R23.1329 | 06E/07E | SEO SETTINGS / Default indexing preference. | Open / . / D / pending / . |
| R23.1330 | 06E/07E | SEO SETTINGS / Category indexing preference. | Open / . / D / pending / . |
| R23.1331 | 06E/07E | SEO SETTINGS / Author indexing preference. | Open / . / D / pending / . |
| R23.1332 | 06E/07E | SEO SETTINGS / Default schema type. | Open / . / D / pending / . |
| R23.1333 | 06E/07E | SEO SETTINGS / Publisher name. | Open / . / D / pending / . |
| R23.1334 | 06E/07E | SEO SETTINGS / Publisher logo. | Open / . / D / pending / . |
| R23.1335 | 06E/07E | SEO SETTINGS / Default social sharing image. | Open / . / D / pending / . |
| R23.1336 | 06E/07E | SEO SETTINGS / Sitemap configuration. | Open / . / D / pending / . |
| R23.1338 | 06E/07E | Keep settings limited to blog-related functionality. | Open / . / D / pending / . |

## 24. Schema generation

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R10.0578 | 06I/07F | TAB 4, SCHEMA MARKUP / Select schema type. | Open / . / D / pending / . |
| R10.0579 | 06I/07F | TAB 4, SCHEMA MARKUP / Automatically generated schema. | Open / . / D / pending / . |
| R10.0580 | 06I/07F | TAB 4, SCHEMA MARKUP / Editable supported fields. | Open / . / D / pending / . |
| R10.0581 | 06I/07F | TAB 4, SCHEMA MARKUP / JSON-LD preview. | Open / . / D / pending / . |
| R10.0582 | 06I/07F | TAB 4, SCHEMA MARKUP / Schema validation. | Open / . / D / pending / . |
| R10.0583 | 06I/07F | TAB 4, SCHEMA MARKUP / Enable or disable applicable schema. | Open / . / D / pending / . |
| R12.0801 | 07F | Automatically generate JSON-LD structured data based on the published article. | Open / . / D / pending / . |
| R12.0806 | 07F | BlogPosting. | Open / . / D / pending / . |
| R12.0807 | 07F | Article. | Open / . / D / pending / . |
| R12.0808 | 07F | BreadcrumbList. | Open / . / D / pending / . |
| R12.0809 | 07F | Person. | Open / . / D / pending / . |
| R12.0810 | 07F | ImageObject. | Open / . / D / pending / . |
| R12.0811 | 07F | FAQPage where appropriate. | Open / . / D / pending / . |
| R12.0812 | 07F | VideoObject where appropriate. | Open / . / D / pending / . |
| R12.0816 | 07F | The default article schema should dynamically include / Headline. | Open / . / D / pending / . |
| R12.0817 | 07F | The default article schema should dynamically include / Description. | Open / . / D / pending / . |
| R12.0818 | 07F | The default article schema should dynamically include / Article URL. | Open / . / D / pending / . |
| R12.0819 | 07F | The default article schema should dynamically include / Featured image. | Open / . / D / pending / . |
| R12.0820 | 07F | The default article schema should dynamically include / Author name. | Open / . / D / pending / . |
| R12.0821 | 07F | The default article schema should dynamically include / Author profile URL. | Open / . / D / pending / . |
| R12.0822 | 07F | The default article schema should dynamically include / Publisher. | Open / . / D / pending / . |
| R12.0823 | 07F | The default article schema should dynamically include / Publisher logo. | Open / . / D / pending / . |
| R12.0824 | 07F | The default article schema should dynamically include / Date published. | Open / . / D / pending / . |
| R12.0825 | 07F | The default article schema should dynamically include / Date modified. | Open / . / D / pending / . |
| R12.0826 | 07F | The default article schema should dynamically include / Main entity of page. | Open / . / D / pending / . |
| R12.0827 | 07F | The default article schema should dynamically include / Article section. | Open / . / D / pending / . |
| R12.0828 | 07F | The default article schema should dynamically include / Language. | Open / . / D / pending / . |
| R12.0829 | 07F | The default article schema should dynamically include / Word count where appropriate. | Open / . / D / pending / . |
| R12.0831 | 07F | Automatically generate breadcrumb schema using the visible website breadcrumb structure. | Open / . / D / pending / . |
| R12.0834 | 07F | Reuse the website's existing Organization entity. | Open / . / D / pending / . |
| R12.0836 | 07F | Avoid duplicate structured data. | Open / . / D / pending / . |
| R12.0838 | 07F | Ensure structured data matches actual visible content. | Open / . / D / pending / . |
| R12.0840 | 07F | Allow FAQ schema only when appropriate FAQ content exists. | Open / . / D / pending / . |
| R12.0842 | 07F | Provide schema preview and validation. | Open / . / D / pending / . |
| R12.0844 | 07F | Do not allow unrestricted JavaScript in schema fields. | Open / . / D / pending / . |

## 25. Public listing and archives

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R03.0112 | 07A | All blog articles must be published under the following URL structure. | Open / . / D / pending / . |
| R03.0117 | 07A | Blog listing / /blog/ | Open / . / D / pending / . |
| R03.0121 | 07A | Individual blog posts / /blog/{article-slug}/ | Open / . / D / pending / . |
| R03.0125 | 07A | Examples / /blog/what-is-technical-seo/ | Open / . / D / pending / . |
| R03.0126 | 07A | Examples / /blog/how-to-improve-website-speed/ | Open / . / D / pending / . |
| R03.0127 | 07A | Examples / /blog/benefits-of-digital-marketing/ | Open / . / D / pending / . |
| R03.0131 | 07A | Category pages / /blog/category/{category-slug}/ | Open / . / D / pending / . |
| R03.0135 | 07A | Author pages / /blog/author/{author-slug}/ | Open / . / D / pending / . |
| R03.0139 | 07A | Pagination / /blog/page/2/ | Open / . / D / pending / . |
| R03.0140 | 07A | Pagination / /blog/page/3/ | Open / . / D / pending / . |
| R03.0144 | 07A | Admin panel / /admin/blog/ | Open / . / D / pending / . |
| R03.0146 | 07A | Admin panel / Use the existing website's preferred trailing slash convention consistently. | Open / . / D / pending / . |
| R19.1061 | 03/07B | Create or integrate the blog frontend using my existing website's branding and design language. | Open / . / D / pending / . |
| R19.1064 | 03/07B | Do not redesign the existing website. | Open / . / D / pending / . |
| R19.1068 | 03/07B | BLOG LISTING PAGE / Existing website header. | Open / . / D / pending / . |
| R19.1069 | 03/07B | BLOG LISTING PAGE / Blog heading. | Open / . / D / pending / . |
| R19.1070 | 03/07B | BLOG LISTING PAGE / Featured blog. | Open / . / D / pending / . |
| R19.1071 | 03/07B | BLOG LISTING PAGE / Category filters. | Open / . / D / pending / . |
| R19.1072 | 03/07B | BLOG LISTING PAGE / Blog search if required. | Open / . / D / pending / . |
| R19.1073 | 03/07B | BLOG LISTING PAGE / Blog cards. | Open / . / D / pending / . |
| R19.1074 | 03/07B | BLOG LISTING PAGE / Featured images. | Open / . / D / pending / . |
| R19.1075 | 03/07B | BLOG LISTING PAGE / Article titles. | Open / . / D / pending / . |
| R19.1076 | 03/07B | BLOG LISTING PAGE / Short descriptions. | Open / . / D / pending / . |
| R19.1077 | 03/07B | BLOG LISTING PAGE / Author names. | Open / . / D / pending / . |
| R19.1078 | 03/07B | BLOG LISTING PAGE / Publication dates. | Open / . / D / pending / . |
| R19.1079 | 03/07B | BLOG LISTING PAGE / Reading times. | Open / . / D / pending / . |
| R19.1080 | 03/07B | BLOG LISTING PAGE / Crawlable pagination. | Open / . / D / pending / . |
| R19.1081 | 03/07B | BLOG LISTING PAGE / Existing website footer. | Open / . / D / pending / . |

## 26. Individual article rendering

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R19.1085 | 04/07C | SINGLE BLOG PAGE / Existing website header. | Open / . / D / pending / . |
| R19.1086 | 04/07C | SINGLE BLOG PAGE / Breadcrumbs. | Open / . / D / pending / . |
| R19.1087 | 04/07C | SINGLE BLOG PAGE / Blog category. | Open / . / D / pending / . |
| R19.1088 | 04/07C | SINGLE BLOG PAGE / H1 heading. | Open / . / D / pending / . |
| R19.1089 | 04/07C | SINGLE BLOG PAGE / Short introduction. | Open / . / D / pending / . |
| R19.1090 | 04/07C | SINGLE BLOG PAGE / Author information. | Open / . / D / pending / . |
| R19.1091 | 04/07C | SINGLE BLOG PAGE / Published date. | Open / . / D / pending / . |
| R19.1092 | 04/07C | SINGLE BLOG PAGE / Last updated date. | Open / . / D / pending / . |
| R19.1093 | 04/07C | SINGLE BLOG PAGE / Reading time. | Open / . / D / pending / . |
| R19.1094 | 04/07C | SINGLE BLOG PAGE / Featured image. | Open / . / D / pending / . |
| R19.1095 | 04/07C | SINGLE BLOG PAGE / Table of contents. | Open / . / D / pending / . |
| R19.1096 | 04/07C | SINGLE BLOG PAGE / Article content. | Open / . / D / pending / . |
| R19.1097 | 04/07C | SINGLE BLOG PAGE / Responsive tables. | Open / . / D / pending / . |
| R19.1098 | 04/07C | SINGLE BLOG PAGE / Optimized images. | Open / . / D / pending / . |
| R19.1099 | 04/07C | SINGLE BLOG PAGE / CTA blocks. | Open / . / D / pending / . |
| R19.1100 | 04/07C | SINGLE BLOG PAGE / FAQs. | Open / . / D / pending / . |
| R19.1101 | 04/07C | SINGLE BLOG PAGE / Sources and references. | Open / . / D / pending / . |
| R19.1102 | 04/07C | SINGLE BLOG PAGE / Author biography. | Open / . / D / pending / . |
| R19.1103 | 04/07C | SINGLE BLOG PAGE / Related articles. | Open / . / D / pending / . |
| R19.1104 | 04/07C | SINGLE BLOG PAGE / Existing website footer. | Open / . / D / pending / . |
| R19.1108 | 04/07C | Do not include / Comment section. | Open / . / D / pending / . |
| R19.1109 | 04/07C | Do not include / Login for readers. | Open / . / D / pending / . |
| R19.1110 | 04/07C | Do not include / Public sign-up forms. | Open / . / D / pending / . |
| R19.1111 | 04/07C | Do not include / Discussion widgets. | Open / . / D / pending / . |
| R19.1112 | 04/07C | Do not include / Article rating submissions. | Open / . / D / pending / . |
| R19.1113 | 04/07C | Do not include / User-generated content. | Open / . / D / pending / . |
| R19.1114 | 04/07C | Do not include / Unnecessary third-party widgets. | Open / . / D / pending / . |

## 27. Sitemap automation

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R11.0625 | 07G | THIS IS A CRITICAL REQUIREMENT. / My existing website already has a main sitemap. | Open / . / D / pending / . |
| R11.0627 | 07G | THIS IS A CRITICAL REQUIREMENT. / Inspect and understand its current implementation before making changes. | Open / . / D / pending / . |
| R11.0630 | 07G | THIS IS A CRITICAL REQUIREMENT. / Create a dedicated dynamic blog post sitemap. | Open / . / D / pending / . |
| R11.0634 | 07G | Preferred URL / /post-sitemap.xml | Open / . / D / pending / . |
| R11.0636 | 07G | Preferred URL / The blog post sitemap must automatically be referenced inside the existing main sitemap index. | Open / . / D / pending / . |
| R11.0641 | 07G | Expected sitemap architecture / [example]/sitemap.xml | Open / . / D / pending / . |
| R11.0643 | 07G | Expected sitemap architecture / Existing website sitemaps Existing page sitemaps Existing service sitemaps post-sitemap.xml | Open / . / D / pending / . |
| R11.0648 | 07G | Use the existing main sitemap location if it differs from the example above. | Open / . / D / pending / . |
| R11.0653 | 07G | IMPORTANT / If the existing main sitemap is a sitemap index, add the new post sitemap without modifying or removing existing sitemap entries. | Open / . / D / pending / . |
| R11.0657 | 07G | IMPORTANT / If the existing sitemap is a single XML urlset, implement a standards-compliant sitemap index while preserving every existing URL in the appropriate child sitemap and retaining the existing main sitemap URL. | Open / . / D / pending / . |
| R11.0662 | 07G | IMPORTANT / Never insert sitemap references directly into a urlset. | Open / . / D / pending / . |
| R11.0664 | 07G | IMPORTANT / Do not create nested sitemap indexes. | Open / . / D / pending / . |
| R11.0666 | 07G | IMPORTANT / Do not create duplicate sitemap entries. | Open / . / D / pending / . |
| R11.0668 | 07G | IMPORTANT / Do not remove or overwrite existing website URLs. | Open / . / D / pending / . |
| R11.0674 | 07G | WHEN A NEW BLOG IS PUBLISHED / Automatically add its canonical URL to post-sitemap.xml. | Open / . / D / pending / . |
| R11.0675 | 07G | WHEN A NEW BLOG IS PUBLISHED / Add accurate lastmod information. | Open / . / D / pending / . |
| R11.0676 | 07G | WHEN A NEW BLOG IS PUBLISHED / Refresh the sitemap immediately. | Open / . / D / pending / . |
| R11.0677 | 07G | WHEN A NEW BLOG IS PUBLISHED / Invalidate relevant sitemap caches. | Open / . / D / pending / . |
| R11.0681 | 07G | WHEN AN EXISTING BLOG IS UPDATED / Keep the existing URL. | Open / . / D / pending / . |
| R11.0682 | 07G | WHEN AN EXISTING BLOG IS UPDATED / Update lastmod for meaningful article changes. | Open / . / D / pending / . |
| R11.0683 | 07G | WHEN AN EXISTING BLOG IS UPDATED / Refresh the sitemap automatically. | Open / . / D / pending / . |
| R11.0687 | 07G | WHEN A BLOG URL IS CHANGED / Remove the old URL from the sitemap. | Open / . / D / pending / . |
| R11.0688 | 07G | WHEN A BLOG URL IS CHANGED / Add the new canonical URL. | Open / . / D / pending / . |
| R11.0689 | 07G | WHEN A BLOG URL IS CHANGED / Automatically create a 301 redirect. | Open / . / D / pending / . |
| R11.0690 | 07G | WHEN A BLOG URL IS CHANGED / Update the lastmod value. | Open / . / D / pending / . |
| R11.0691 | 07G | WHEN A BLOG URL IS CHANGED / Refresh sitemap caches. | Open / . / D / pending / . |
| R11.0695 | 07G | WHEN A BLOG IS DELETED / Remove the URL from the sitemap. | Open / . / D / pending / . |
| R11.0696 | 07G | WHEN A BLOG IS DELETED / Return an appropriate HTTP response. | Open / . / D / pending / . |
| R11.0697 | 07G | WHEN A BLOG IS DELETED / Allow an optional relevant replacement redirect. | Open / . / D / pending / . |
| R11.0701 | 07G | WHEN A BLOG IS UNPUBLISHED / Remove it automatically from the sitemap. | Open / . / D / pending / . |
| R11.0705 | 07G | WHEN A BLOG IS RESTORED AND PUBLISHED / Add it automatically to the sitemap. | Open / . / D / pending / . |
| R11.0709 | 07G | WHEN NOINDEX IS ENABLED / Automatically remove the blog from the sitemap. | Open / . / D / pending / . |
| R11.0713 | 07G | WHEN INDEXING IS RE-ENABLED / Automatically include it if otherwise eligible. | Open / . / D / pending / . |
| R11.0717 | 07G | WHEN A SCHEDULED BLOG IS PUBLISHED / Automatically include it at the actual publication time. | Open / . / D / pending / . |
| R11.0721 | 07G | WHEN A CANONICAL URL IS CHANGED / Recalculate sitemap eligibility. | Open / . / D / pending / . |
| R11.0722 | 07G | WHEN A CANONICAL URL IS CHANGED / Exclude noncanonical article URLs. | Open / . / D / pending / . |
| R11.0728 | 07G | Only include URLs that are / Published. | Open / . / D / pending / . |
| R11.0729 | 07G | Only include URLs that are / Publicly accessible. | Open / . / D / pending / . |
| R11.0730 | 07G | Only include URLs that are / Indexable. | Open / . / D / pending / . |
| R11.0731 | 07G | Only include URLs that are / Canonical. | Open / . / D / pending / . |
| R11.0732 | 07G | Only include URLs that are / Returning HTTP 200. | Open / . / D / pending / . |
| R11.0733 | 07G | Only include URLs that are / On the correct website domain. | Open / . / D / pending / . |
| R11.0734 | 07G | Only include URLs that are / Eligible for sitemap inclusion. | Open / . / D / pending / . |
| R11.0738 | 07G | Exclude / Drafts. | Open / . / D / pending / . |
| R11.0739 | 07G | Exclude / Preview URLs. | Open / . / D / pending / . |
| R11.0740 | 07G | Exclude / Scheduled unpublished posts. | Open / . / D / pending / . |
| R11.0741 | 07G | Exclude / Deleted articles. | Open / . / D / pending / . |
| R11.0742 | 07G | Exclude / Noindex articles. | Open / . / D / pending / . |
| R11.0743 | 07G | Exclude / Redirected URLs. | Open / . / D / pending / . |
| R11.0744 | 07G | Exclude / Duplicate URLs. | Open / . / D / pending / . |
| R11.0745 | 07G | Exclude / Noncanonical URLs. | Open / . / D / pending / . |
| R11.0746 | 07G | Exclude / URLs containing tracking parameters. | Open / . / D / pending / . |
| R11.0747 | 07G | Exclude / Error pages. | Open / . / D / pending / . |
| R11.0748 | 07G | Exclude / Admin URLs. | Open / . / D / pending / . |
| R11.0750 | 07G | Generate valid XML using the sitemap protocol. | Open / . / D / pending / . |
| R11.0752 | 07G | Use absolute HTTPS URLs. | Open / . / D / pending / . |
| R11.0754 | 07G | Use accurate W3C-compatible lastmod timestamps. | Open / . / D / pending / . |
| R11.0756 | 07G | Do not update lastmod on every sitemap request. | Open / . / D / pending / . |
| R11.0758 | 07G | Do not use artificial modification dates. | Open / . / D / pending / . |
| R11.0760 | 07G | Automatically handle sitemap size and URL limits. | Open / . / D / pending / . |
| R11.0762 | 07G | If splitting becomes necessary, register each generated post sitemap directly in the main sitemap index. | Open / . / D / pending / . |
| R11.0765 | 07G | Ensure sitemap generation continues working even when there are thousands of articles. | Open / . / D / pending / . |
| R11.0768 | 07G | Prefer dynamic database-driven sitemap generation with reliable caching and automatic invalidation. | Open / . / D / pending / . |
| R11.0771 | 07G | Ensure sitemap updates cannot be lost during failed jobs or simultaneous publishing operations. | Open / . / D / pending / . |
| R11.0774 | 07G | Implement retries and a reconciliation mechanism to recover from failed sitemap updates. | Open / . / D / pending / . |
| R11.0781 | 07G | SITEMAP ADMIN PAGE / Main sitemap URL. | Open / . / D / pending / . |
| R11.0782 | 07G | SITEMAP ADMIN PAGE / Blog post sitemap URL. | Open / . / D / pending / . |
| R11.0783 | 07G | SITEMAP ADMIN PAGE / Total included blog URLs. | Open / . / D / pending / . |
| R11.0784 | 07G | SITEMAP ADMIN PAGE / Excluded blog URLs. | Open / . / D / pending / . |
| R11.0785 | 07G | SITEMAP ADMIN PAGE / Last successful sitemap update. | Open / . / D / pending / . |
| R11.0786 | 07G | SITEMAP ADMIN PAGE / Sitemap health status. | Open / . / D / pending / . |
| R11.0787 | 07G | SITEMAP ADMIN PAGE / Sitemap generation errors. | Open / . / D / pending / . |
| R11.0788 | 07G | SITEMAP ADMIN PAGE / View XML button. | Open / . / D / pending / . |
| R11.0789 | 07G | SITEMAP ADMIN PAGE / Regenerate sitemap button. | Open / . / D / pending / . |
| R11.0790 | 07G | SITEMAP ADMIN PAGE / Validate sitemap button. | Open / . / D / pending / . |
| R11.0792 | 07G | All routine sitemap activities must happen automatically. | Open / . / D / pending / . |
| R11.0794 | 07G | The administrator should never need to manually add a new article URL to any sitemap. | Open / . / D / pending / . |

## 28. Redirect management

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R03.0151 | 07H | IMPORTANT URL REQUIREMENTS / Every individual article must appear directly after the /blog/ slug. | Open / . / D / pending / . |
| R03.0153 | 07H | IMPORTANT URL REQUIREMENTS / Never include dates in blog URLs. | Open / . / D / pending / . |
| R03.0154 | 07H | IMPORTANT URL REQUIREMENTS / Never include category names in individual blog URLs. | Open / . / D / pending / . |
| R03.0155 | 07H | IMPORTANT URL REQUIREMENTS / Never include database IDs. | Open / . / D / pending / . |
| R03.0156 | 07H | IMPORTANT URL REQUIREMENTS / Automatically generate SEO-friendly slugs. | Open / . / D / pending / . |
| R03.0157 | 07H | IMPORTANT URL REQUIREMENTS / Allow manual slug editing. | Open / . / D / pending / . |
| R03.0158 | 07H | IMPORTANT URL REQUIREMENTS / Prevent duplicate URLs. | Open / . / D / pending / . |
| R03.0159 | 07H | IMPORTANT URL REQUIREMENTS / Generate lowercase URLs. | Open / . / D / pending / . |
| R03.0160 | 07H | IMPORTANT URL REQUIREMENTS / Replace spaces with hyphens. | Open / . / D / pending / . |
| R03.0161 | 07H | IMPORTANT URL REQUIREMENTS / Remove unnecessary special characters. | Open / . / D / pending / . |
| R03.0162 | 07H | IMPORTANT URL REQUIREMENTS / Prevent reserved route conflicts. | Open / . / D / pending / . |
| R03.0163 | 07H | IMPORTANT URL REQUIREMENTS / Never automatically change a published slug when editing the article title. | Open / . / D / pending / . |
| R03.0165 | 07H | IMPORTANT URL REQUIREMENTS / Automatically create a 301 redirect whenever a published article URL is changed. | Open / . / D / pending / . |
| R03.0167 | 07H | IMPORTANT URL REQUIREMENTS / Automatically update the sitemap when URLs change. | Open / . / D / pending / . |
| R03.0168 | 07H | IMPORTANT URL REQUIREMENTS / Automatically update internal links referencing the previous article URL where safely possible. | Open / . / D / pending / . |
| R18.1021 | 07H | Create a lightweight redirect manager specifically for blog URLs. | Open / . / D / pending / . |
| R18.1026 | 07H | 301 permanent redirects. | Open / . / D / pending / . |
| R18.1027 | 07H | 302 temporary redirects. | Open / . / D / pending / . |
| R18.1028 | 07H | 410 removed content responses. | Open / . / D / pending / . |
| R18.1032 | 07H | Provide / Old URL. | Open / . / D / pending / . |
| R18.1033 | 07H | Provide / New URL. | Open / . / D / pending / . |
| R18.1034 | 07H | Provide / Redirect type. | Open / . / D / pending / . |
| R18.1035 | 07H | Provide / Date created. | Open / . / D / pending / . |
| R18.1036 | 07H | Provide / Status. | Open / . / D / pending / . |
| R18.1037 | 07H | Provide / Edit redirect. | Open / . / D / pending / . |
| R18.1038 | 07H | Provide / Delete redirect. | Open / . / D / pending / . |
| R18.1039 | 07H | Provide / Test redirect. | Open / . / D / pending / . |
| R18.1041 | 07H | Automatically create redirects when published article slugs change. | Open / . / D / pending / . |
| R18.1046 | 07H | Prevent / Redirect loops. | Open / . / D / pending / . |
| R18.1047 | 07H | Prevent / Redirect chains. | Open / . / D / pending / . |
| R18.1048 | 07H | Prevent / Duplicate redirects. | Open / . / D / pending / . |
| R18.1049 | 07H | Prevent / Redirects conflicting with live articles. | Open / . / D / pending / . |
| R18.1050 | 07H | Prevent / Unsafe external redirects. | Open / . / D / pending / . |
| R18.1051 | 07H | Prevent / Unauthorized changes to non-blog URLs. | Open / . / D / pending / . |
| R18.1053 | 07H | If an article URL changes multiple times, ensure all previous article URLs redirect directly to the latest canonical URL. | Open / . / D / pending / . |

## 29. Scheduled publication

BL-06K/07I. Verify pinned revision, Dubai display, UTC claim, missed deadline, concurrent workers, retry and recovery without login.

## 30. Cache invalidation

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R20.1165 | 07I | Ensure changes to articles automatically refresh / Article pages. | Open / . / D / pending / . |
| R20.1166 | 07I | Ensure changes to articles automatically refresh / Blog listing pages. | Open / . / D / pending / . |
| R20.1167 | 07I | Ensure changes to articles automatically refresh / Relevant category pages. | Open / . / D / pending / . |
| R20.1168 | 07I | Ensure changes to articles automatically refresh / Related article sections. | Open / . / D / pending / . |
| R20.1169 | 07I | Ensure changes to articles automatically refresh / Sitemap files. | Open / . / D / pending / . |
| R20.1170 | 07I | Ensure changes to articles automatically refresh / Affected cached content. | Open / . / D / pending / . |

## 31. Application security

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R21.1176 | 06C/08 | Security is a top priority. | Open / . / D / pending / . |
| R21.1178 | 06C/08 | Keep the application attack surface as small as possible. | Open / . / D / pending / . |
| R21.1226 | 06D/08 | APPLICATION SECURITY / Server-side validation. | Open / . / D / pending / . |
| R21.1227 | 06D/08 | APPLICATION SECURITY / Parameterized database queries. | Open / . / D / pending / . |
| R21.1228 | 06D/08 | APPLICATION SECURITY / SQL injection prevention. | Open / . / D / pending / . |
| R21.1229 | 06D/08 | APPLICATION SECURITY / Cross-site scripting prevention. | Open / . / D / pending / . |
| R21.1230 | 06D/08 | APPLICATION SECURITY / CSRF protection where applicable. | Open / . / D / pending / . |
| R21.1231 | 06D/08 | APPLICATION SECURITY / HTML sanitization. | Open / . / D / pending / . |
| R21.1232 | 06D/08 | APPLICATION SECURITY / Secure API endpoints. | Open / . / D / pending / . |
| R21.1233 | 06D/08 | APPLICATION SECURITY / Server-side permission checks. | Open / . / D / pending / . |
| R21.1234 | 06D/08 | APPLICATION SECURITY / Rate limiting. | Open / . / D / pending / . |
| R21.1235 | 06D/08 | APPLICATION SECURITY / Content Security Policy. | Open / . / D / pending / . |
| R21.1236 | 06D/08 | APPLICATION SECURITY / Clickjacking protection. | Open / . / D / pending / . |
| R21.1237 | 06D/08 | APPLICATION SECURITY / Secure HTTP headers. | Open / . / D / pending / . |
| R21.1238 | 06D/08 | APPLICATION SECURITY / HTTPS enforcement. | Open / . / D / pending / . |
| R21.1239 | 06D/08 | APPLICATION SECURITY / Secure cookie configuration. | Open / . / D / pending / . |
| R21.1240 | 06D/08 | APPLICATION SECURITY / Restricted CORS. | Open / . / D / pending / . |
| R21.1241 | 06D/08 | APPLICATION SECURITY / Secure error handling. | Open / . / D / pending / . |
| R21.1242 | 06D/08 | APPLICATION SECURITY / Dependency security updates. | Open / . / D / pending / . |
| R21.1243 | 06D/08 | APPLICATION SECURITY / Environment-based secret management. | Open / . / D / pending / . |
| R21.1262 | 06D/08 | ADMIN PROTECTION / No public access to admin functionality. | Open / . / D / pending / . |
| R21.1263 | 06D/08 | ADMIN PROTECTION / No publicly accessible drafts. | Open / . / D / pending / . |
| R21.1264 | 06D/08 | ADMIN PROTECTION / No exposed database credentials. | Open / . / D / pending / . |
| R21.1265 | 06D/08 | ADMIN PROTECTION / No unrestricted HTML or script execution. | Open / . / D / pending / . |
| R21.1266 | 06D/08 | ADMIN PROTECTION / No arbitrary server file editing. | Open / . / D / pending / . |
| R21.1267 | 06D/08 | ADMIN PROTECTION / No arbitrary robots.txt editing. | Open / . / D / pending / . |
| R21.1268 | 06D/08 | ADMIN PROTECTION / No unrestricted .htaccess editing. | Open / . / D / pending / . |
| R21.1269 | 06D/08 | ADMIN PROTECTION / No production debug information. | Open / . / D / pending / . |
| R21.1270 | 06D/08 | ADMIN PROTECTION / No public comment endpoints. | Open / . / D / pending / . |
| R21.1271 | 06D/08 | ADMIN PROTECTION / No public account creation endpoints. | Open / . / D / pending / . |
| R21.1273 | 06D/08 | ADMIN PROTECTION / Keep secure activity records for important changes. | Open / . / D / pending / . |
| R21.1278 | 08 | ADMIN PROTECTION / Follow current applicable OWASP security practices. | Open / . / D / pending / . |

## 32. Backup and recovery

BL-08. Restore matching database and media into isolation. Record elapsed time, data loss and rollback proof against O.

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R21.1275 | 06B/08 | ADMIN PROTECTION / Ensure database and media backups are supported using existing infrastructure where practical. | Open / . / D / pending / . |

## 33. Functional verification

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R25.1388 | 08 | Before marking the project complete, perform the following tests in an authorized test environment. | Open / . / D / pending / . |
| R25.1393 | 08 | TEST 1, NEW BLOG / Create and publish a blog article. | Open / . / D / pending / . |
| R25.1397 | 08 | TEST 1, NEW BLOG / Article appears under /blog/article-slug/. | Open / . / D / pending / . |
| R25.1398 | 08 | TEST 1, NEW BLOG / Article appears on the blog listing. | Open / . / D / pending / . |
| R25.1399 | 08 | TEST 1, NEW BLOG / Article appears in post-sitemap.xml. | Open / . / D / pending / . |
| R25.1400 | 08 | TEST 1, NEW BLOG / Main sitemap references the post sitemap. | Open / . / D / pending / . |
| R25.1401 | 08 | TEST 1, NEW BLOG / SEO metadata renders correctly. | Open / . / D / pending / . |
| R25.1402 | 08 | TEST 1, NEW BLOG / Canonical URL is correct. | Open / . / D / pending / . |
| R25.1403 | 08 | TEST 1, NEW BLOG / Schema renders correctly. | Open / . / D / pending / . |
| R25.1407 | 08 | TEST 2, ARTICLE UPDATE / Edit an existing article. | Open / . / D / pending / . |
| R25.1411 | 08 | TEST 2, ARTICLE UPDATE / Updated content appears publicly. | Open / . / D / pending / . |
| R25.1412 | 08 | TEST 2, ARTICLE UPDATE / URL remains unchanged. | Open / . / D / pending / . |
| R25.1413 | 08 | TEST 2, ARTICLE UPDATE / Sitemap lastmod updates appropriately. | Open / . / D / pending / . |
| R25.1414 | 08 | TEST 2, ARTICLE UPDATE / Cached content refreshes. | Open / . / D / pending / . |
| R25.1418 | 08 | TEST 3, URL CHANGE / Change a published blog slug. | Open / . / D / pending / . |
| R25.1422 | 08 | TEST 3, URL CHANGE / Old URL returns a 301 redirect. | Open / . / D / pending / . |
| R25.1423 | 08 | TEST 3, URL CHANGE / New URL returns HTTP 200. | Open / . / D / pending / . |
| R25.1424 | 08 | TEST 3, URL CHANGE / Old URL disappears from sitemap. | Open / . / D / pending / . |
| R25.1425 | 08 | TEST 3, URL CHANGE / New URL appears in sitemap. | Open / . / D / pending / . |
| R25.1426 | 08 | TEST 3, URL CHANGE / Canonical updates automatically. | Open / . / D / pending / . |
| R25.1427 | 08 | TEST 3, URL CHANGE / Previous internal links remain functional. | Open / . / D / pending / . |
| R25.1431 | 08 | TEST 4, NOINDEX / Enable noindex. | Open / . / D / pending / . |
| R25.1435 | 08 | TEST 4, NOINDEX / Noindex directive renders. | Open / . / D / pending / . |
| R25.1436 | 08 | TEST 4, NOINDEX / Article disappears from sitemap. | Open / . / D / pending / . |
| R25.1437 | 08 | TEST 4, NOINDEX / Article remains accessible to authorized publishing workflows. | Open / . / D / pending / . |
| R25.1442 | 08 | TEST 5, UNPUBLISH / Unpublish a blog. | Open / . / D / pending / . |
| R25.1446 | 08 | TEST 5, UNPUBLISH / Article is removed from public listings. | Open / . / D / pending / . |
| R25.1447 | 08 | TEST 5, UNPUBLISH / Article is removed from sitemap. | Open / . / D / pending / . |
| R25.1448 | 08 | TEST 5, UNPUBLISH / Public article content is no longer accessible. | Open / . / D / pending / . |
| R25.1452 | 08 | TEST 6, SCHEDULED BLOG / Schedule a blog for future publication. | Open / . / D / pending / . |
| R25.1456 | 08 | TEST 6, SCHEDULED BLOG / Article remains private before scheduled time. | Open / . / D / pending / . |
| R25.1457 | 08 | TEST 6, SCHEDULED BLOG / Article publishes automatically. | Open / . / D / pending / . |
| R25.1458 | 08 | TEST 6, SCHEDULED BLOG / Sitemap updates automatically. | Open / . / D / pending / . |
| R25.1459 | 08 | TEST 6, SCHEDULED BLOG / Blog listing refreshes. | Open / . / D / pending / . |
| R25.1463 | 08 | TEST 7, DELETE AND RESTORE / Verify deleted and restored articles behave correctly across public pages, redirects and sitemaps. | Open / . / D / pending / . |
| R25.1470 | 08 | TEST 8, SECURITY / Unauthorized users cannot access admin features. | Open / . / D / pending / . |
| R25.1471 | 08 | TEST 8, SECURITY / Draft articles are private. | Open / . / D / pending / . |
| R25.1472 | 08 | TEST 8, SECURITY / Invalid uploads are rejected. | Open / . / D / pending / . |
| R25.1473 | 08 | TEST 8, SECURITY / Permissions are enforced. | Open / . / D / pending / . |
| R25.1474 | 08 | TEST 8, SECURITY / Unsafe editor content is sanitized. | Open / . / D / pending / . |
| R25.1475 | 08 | TEST 8, SECURITY / Comment functionality does not exist. | Open / . / D / pending / . |
| R25.1476 | 08 | TEST 8, SECURITY / Public registration does not exist. | Open / . / D / pending / . |
| R25.1482 | 08 | TEST 9, EXISTING WEBSITE / Existing website design remains unchanged. | Open / . / D / pending / . |
| R25.1483 | 08 | TEST 9, EXISTING WEBSITE / Existing pages remain functional. | Open / . / D / pending / . |
| R25.1484 | 08 | TEST 9, EXISTING WEBSITE / Existing forms continue working. | Open / . / D / pending / . |
| R25.1485 | 08 | TEST 9, EXISTING WEBSITE / Existing tracking integrations remain untouched. | Open / . / D / pending / . |
| R25.1486 | 08 | TEST 9, EXISTING WEBSITE / Existing SEO metadata remains unchanged. | Open / . / D / pending / . |
| R25.1487 | 08 | TEST 9, EXISTING WEBSITE / Existing sitemap URLs remain available. | Open / . / D / pending / . |
| R25.1488 | 08 | TEST 9, EXISTING WEBSITE / No existing website routes are broken. | Open / . / D / pending / . |
| R25.1490 | 08 | Document actual test results. | Open / . / D / pending / . |
| R25.1492 | 08 | Do not claim successful verification for tests that have not been executed. | Open / . / D / pending / . |
| R26.1543 | 07J/08 | FINAL OBJECTIVE / I should be able to log in to my admin panel, create a blog, add images, format the article, configure its SEO settings and click Publish. | Open / . / D / pending / . |
| R26.1547 | 07J/08 | FINAL OBJECTIVE / Everything else should happen automatically. | Open / . / D / pending / . |
| R26.1551 | 07J/08 | The article should appear on / [example]/blog/article-slug/ | Open / . / D / pending / . |
| R26.1555 | 07J/08 | The article should automatically be added to / [example]/post-sitemap.xml | Open / . / D / pending / . |
| R26.1557 | 07J/08 | The article should automatically be added to / The post sitemap should already be referenced within my existing main sitemap. | Open / . / D / pending / . |
| R26.1560 | 07J/08 | The article should automatically be added to / Whenever I update, rename, publish, unpublish, delete or restore any blog, all relevant SEO information, redirects, canonical URLs, caches and sitemap entries should update automatically. | Open / . / D / pending / . |
| R26.1565 | 07J/08 | The article should automatically be added to / I should never need to manually edit XML files, write code or contact a developer for routine blog publishing. | Open / . / D / pending / . |
| R26.1568 | 07J/08 | The article should automatically be added to / Keep everything secure, lightweight, professional and easy to manage. | Open / . / D / pending / . |
| R26.1571 | 07J/08 | The article should automatically be added to / Start by inspecting my existing website codebase and then proceed with the complete implementation. | Open / . / D / pending / . |

## 34. Responsive verification

BL-08. Capture all fourteen established actual inner widths for each approved layout including keyboard and touch states.

## 35. Accessibility verification

BL-08. WCAG 2.2 AA manual assistive technology, zoom, keyboard, focus, errors, contrast and automated evidence.

## 36. Performance verification

BL-08. Record served baseline lab comparisons separately from field p75. No dashboard integrations.

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R20.1120 | 07I/08 | Automatically implement the following technical optimizations. | Open / . / D / pending / . |
| R20.1123 | 07I/08 | Server-rendered or statically generated blog content. | Open / . / D / pending / . |
| R20.1124 | 07I/08 | Complete article available in initial HTML. | Open / . / D / pending / . |
| R20.1125 | 07I/08 | SEO metadata available in initial HTML. | Open / . / D / pending / . |
| R20.1126 | 07I/08 | Semantic HTML5. | Open / . / D / pending / . |
| R20.1127 | 07I/08 | Single primary H1. | Open / . / D / pending / . |
| R20.1128 | 07I/08 | Correct heading hierarchy. | Open / . / D / pending / . |
| R20.1129 | 07I/08 | Self-referencing canonical URLs. | Open / . / D / pending / . |
| R20.1130 | 07I/08 | Crawlable internal links. | Open / . / D / pending / . |
| R20.1131 | 07I/08 | Breadcrumbs. | Open / . / D / pending / . |
| R20.1132 | 07I/08 | Open Graph metadata. | Open / . / D / pending / . |
| R20.1133 | 07I/08 | Twitter card metadata. | Open / . / D / pending / . |
| R20.1134 | 07I/08 | Structured data. | Open / . / D / pending / . |
| R20.1135 | 07I/08 | Mobile responsiveness. | Open / . / D / pending / . |
| R20.1136 | 07I/08 | Accessible content. | Open / . / D / pending / . |
| R20.1137 | 07I/08 | Correct HTTP status codes. | Open / . / D / pending / . |
| R20.1138 | 07I/08 | Proper pagination. | Open / . / D / pending / . |
| R20.1139 | 07I/08 | Self-canonical paginated URLs. | Open / . / D / pending / . |
| R20.1140 | 07I/08 | Noindex internal search results. | Open / . / D / pending / . |
| R20.1141 | 07I/08 | Optimized images. | Open / . / D / pending / . |
| R20.1142 | 07I/08 | Lightweight CSS. | Open / . / D / pending / . |
| R20.1143 | 07I/08 | Minimal JavaScript. | Open / . / D / pending / . |
| R20.1144 | 07I/08 | Efficient database queries. | Open / . / D / pending / . |
| R20.1145 | 07I/08 | Database indexing. | Open / . / D / pending / . |
| R20.1146 | 07I/08 | Page caching. | Open / . / D / pending / . |
| R20.1147 | 07I/08 | Browser caching. | Open / . / D / pending / . |
| R20.1148 | 07I/08 | Automatic cache invalidation. | Open / . / D / pending / . |
| R20.1149 | 07I/08 | Compression where supported. | Open / . / D / pending / . |
| R20.1150 | 07I/08 | Lazy loading. | Open / . / D / pending / . |
| R20.1151 | 07I/08 | Optimized font loading. | Open / . / D / pending / . |
| R20.1152 | 07I/08 | Reduced layout shifts. | Open / . / D / pending / . |
| R20.1156 | 07I/08 | Target good Core Web Vitals / LCP at or below 2.5 seconds. | Open / . / D / pending / . |
| R20.1157 | 07I/08 | Target good Core Web Vitals / INP at or below 200 milliseconds. | Open / . / D / pending / . |
| R20.1158 | 07I/08 | Target good Core Web Vitals / CLS at or below 0.1. | Open / . / D / pending / . |
| R20.1160 | 07I/08 | Target good Core Web Vitals / Do not add PageSpeed or other external reporting integrations to the admin panel. | Open / . / D / pending / . |

## 37. Protected-file fingerprints

SEO-02 baseline verified in BL-02. See architecture A and tests/README.md. Repeat before and after each permitted change.

## 38. Production isolation

BL-08. Assert no draft, credentials, admin data, withheld work or private build output in public responses, caches or releases.

## 39. Outstanding decisions and blockers

D includes architecture S. Record host, storage, email, provider, editor licensing, role exceptions, validation, retention, timing, canonical, inventory and publication decisions per affected row.

## 40. Documentation and delivery inventory

Record source changes, migrations, restore and deployment instructions, test evidence and gaps. Checklist created at BL-02, continuing maintenance pending.

| Source ID | BL | Requirement and acceptance target | Verification / evidence / decision / approval / Git |
|---|---|---|---|
| R26.1501 | 09 | Deliver / Fully functional custom blog admin panel. | Open / . / D / pending / . |
| R26.1502 | 09 | Deliver / Complete database integration. | Open / . / D / pending / . |
| R26.1503 | 09 | Deliver / Blog listing page. | Open / . / D / pending / . |
| R26.1504 | 09 | Deliver / Individual blog article template. | Open / . / D / pending / . |
| R26.1505 | 09 | Deliver / Category and author management. | Open / . / D / pending / . |
| R26.1506 | 09 | Deliver / Advanced content editor. | Open / . / D / pending / . |
| R26.1507 | 09 | Deliver / Complete SEO management. | Open / . / D / pending / . |
| R26.1508 | 09 | Deliver / Automatic schema generation. | Open / . / D / pending / . |
| R26.1509 | 09 | Deliver / Automatic blog sitemap management. | Open / . / D / pending / . |
| R26.1510 | 09 | Deliver / Integration with the existing main sitemap. | Open / . / D / pending / . |
| R26.1511 | 09 | Deliver / Secure media management. | Open / . / D / pending / . |
| R26.1512 | 09 | Deliver / Automatic redirects. | Open / . / D / pending / . |
| R26.1513 | 09 | Deliver / Secure authentication. | Open / . / D / pending / . |
| R26.1514 | 09 | Deliver / Revision history. | Open / . / D / pending / . |
| R26.1515 | 09 | Deliver / Scheduled publishing. | Open / . / D / pending / . |
| R26.1516 | 09 | Deliver / Responsive frontend and admin panel. | Open / . / D / pending / . |
| R26.1517 | 09 | Deliver / Database migrations. | Open / . / D / pending / . |
| R26.1518 | 09 | Deliver / Deployment instructions. | Open / . / D / pending / . |
| R26.1519 | 09 | Deliver / Testing report. | Open / . / D / pending / . |
| R26.1520 | 09 | Deliver / List of created and modified files. | Open / . / D / pending / . |
| R26.1522 | 02/09 | Create a DEVELOPMENT_CHECKLIST.md file to track the implementation of every requirement. | Created / section 07 / D / review / . |
| R26.1525 | 02/09 | Update it throughout development. | Open / . / D / pending / . |
| R26.1527 | 09 | Do not stop after designing the interface. | Open / . / D / pending / . |
| R26.1529 | 09 | Do not stop after creating the database. | Open / . / D / pending / . |
| R26.1531 | 09 | Do not leave non-functional buttons or placeholder features. | Open / . / D / pending / . |
| R26.1534 | 09 | Implement the complete working system. | Open / . / D / pending / . |
| R26.1536 | 09 | Do not modify production infrastructure or deploy live without authorization. | Open / . / D / pending / . |

## 41. Owner approvals

BL-03 design approvals are recorded in the [BL-03 public design specification](BLOG_PUBLIC_DESIGN_SPECIFICATION.md) sections 2, 15 and 17. BL-03-D01 fixes the blog neutral, BL-03-D02 fixes the GET search URL and BL-03-D03 fixes the secondary CTA. Keep all implementation and verification fields open. See the [BL-04 article specification](BLOG_ARTICLE_DESIGN_SPECIFICATION.md) sections 3 and 25 for approved units and the R19.1085-1104 article crosswalk, with related R07-R18 and shared requirements. Section 24 records fifteen approved policies. For R14, R12, R19 and R22 apply section 18 hybrid BL04-D09. Verify published profiles across byline, biography, archive, cards and graph, immutable historical attribution and dates, draft isolation, role checks and cache refresh under T07/T11/T12/T13. Section 23 lists T01-T15 as pending. Retain all R25 client scenarios. BL-05 selections are approved. Freeze and coding require separate authority. For each subdivision below, P applies, only named blog/ paths plus scoped blog/tests/ and checklist evidence are candidates. Require exact file approval first. Document contracts, actual results, manual evidence, defects and rollback for every row. BL-07E/F shared SEO edits require a separate explicit exception. No automatic approvals.

| Gate | Permitted scope under blog/ | Automated acceptance | Manual check | Approval / Git |
|---|---|---|---|---|
| BL-06A | app.mjs server.mjs config/ logging/ | Boot isolated app, reject incomplete configuration | Start locally and check safe errors | Pending / . |
| BL-06B | db/ | Fresh and upgrade schemas, rollback compatibility, constraints | Restore a previous snapshot | Pending / . |
| BL-06C | auth/ | MFA, login, reset, expiry and revocation | Complete enrolment and recovery | Pending / . |
| BL-06D | auth/ admin/users/ logging/ | Role, ownership and audit matrix | Review suspension and access denials | Pending / . |
| BL-06E | taxonomy/ settings/ admin/settings/ | CRUD, hierarchy, defaults and private identity separation | Edit public profile without login changes | Pending / . |
| BL-06F | articles/ | Live isolation, revisions, 409 conflicts and restore | Compare two editing sessions | Pending / . |
| BL-06G | editor/ assets/editor/ | All marks, blocks, sanitisation and paste fixtures | Keyboard reorder, source and previews | Pending / . |
| BL-06H | media/ admin/media/ | Validate uploads, derivatives, privacy and usage | Check draft access, crop and safe replacement | Pending / . |
| BL-06I | seo/ admin/seo/ | Five tabs, twenty checks and publication severity | Inspect previews and advisory overrides | Pending / . |
| BL-06J | admin/ views/admin/ assets/admin/ | Real counts, filters, bulk permission checks | Walk all responsive workspaces | Pending / . |
| BL-06K | publishing/ jobs/ | UTC claims, leases, retries and idempotency | Restart worker during scheduled update | Pending / . |
| BL-06L | tests/ | Full administration integration with real test DB | Complete role-based editorial journeys | Pending / . |
| BL-07A | public-routes/ | Path boundaries and static regression | Compare frozen paths and misses | Pending / . |
| BL-07B | public-routes/ views/public/ assets/listing/ | Listing, search, pagination and archive eligibility | Review featured and empty states | Pending / . |
| BL-07C | views/public/ public-routes/ assets/article/ | Initial HTML, single H1 and live snapshot | Read without JS | Pending / . |
| BL-07D | views/public/ assets/blocks/ | FAQ, CTA, contents, related and block fixtures | Keyboard, mobile tables and anchors | Pending / . |
| BL-07E | seo/ | Policy truth table, legacy parity, private denials | Inspect source, noindex and canonical | Pending / . |
| BL-07F | seo/ | JSON-LD validation, stable ids and escaping | Compare visible attribution and schema | Pending / . |
| BL-07G | sitemap/ admin/sitemap/ | Eligibility, XML limits, concurrency and reconciliation | Inspect isolated index and recovery | Pending / . |
| BL-07H | redirects/ admin/redirects/ | 301, 302, 404, 410 and loop prevention | Follow successive renames | Pending / . |
| BL-07I | cache/ publishing/ jobs/ | Generation invalidation, schedule and replay | Withdraw cached article and media | Pending / . |
| BL-07J | tests/ | All nine client journeys in isolation | Publish and verify without manual XML edits | Pending / . |

## 42. Git checkpoints

Record exact permitted files, before and after hashes, reviewed diff and authorised commit per gate. No Git checkpoint authorised during BL-02.

## 43. Final freeze and publication restrictions

BL-09 requires explicit owner acceptance and freeze. Deployment is separate. SEO-03 through SEO-07 and WI-03 remain paused. All prior placeholders remain open unless explicitly resolved.
