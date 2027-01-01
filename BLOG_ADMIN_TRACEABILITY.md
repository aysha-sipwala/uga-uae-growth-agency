# BL-05 | Client requirement crosswalk

Join each inclusive interval below to the [development checklist](DEVELOPMENT_CHECKLIST.md) sorted by source line, using the existing ID. Only existing rows participate. Each row retains its own requirement summary, acceptance target and private source locator (R section and four-digit starting line). The interval supplies common design, policy, dependency, implementation and verification references to every member. No new R IDs. Apply each original criterion as a separate assertion within the indicated scenario family. The BL column gives the principal implementation or proof phase in addition to the checklist phase. All delivery evidence remains pending.

- S references identify the corresponding BL-05-S section in the [design specification](BLOG_ADMIN_DESIGN_SPECIFICATION.md) and its common contract. Policy codes use [operational defaults](BLOG_ADMIN_OPERATIONAL_DEFAULTS.md). A dash means no dedicated administrative surface or no more specific approved default. Always apply [integration rules](BLOG_ADMIN_INTEGRATION_SPECIFICATION.md).
- Basis A = [BL-02 architecture](BLOG_ARCHITECTURE.md), P = [BL-03 listing](BLOG_PUBLIC_DESIGN_SPECIFICATION.md), Q = [BL-04 article](BLOG_ARTICLE_DESIGN_SPECIFICATION.md). T refers to [feasibility](BLOG_TECHNICAL_FEASIBILITY_REGISTER.md) and AT to [planned acceptance](BLOG_ADMIN_ACCEPTANCE_TEST_PLAN.md).
- Primary disposition D = approved design, O = approved operational policy, P = frozen public design, A = existing architecture, T = feasibility dependent, I = pending implementation or test evidence, X = excluded product capability, enforce absence. Dependencies overlap. Primary counts are exclusive.

| Existing IDs, inclusive | Rows | Scope | S sections | Defaults | Basis | Gates | BL | Tests | Status |
|---|---:|---|---|---|---|---|---|---|---|
| R00.0005 … R00.0018 | 5 | System scope and database | - | - | A | T01,T03,T05 | 06A | AT20 | T |
| R01.0024 … R01.0040 | 14 | Protected website | - | - | A | T02,T20 | 06A | AT20 | A |
| R01.0044 … R01.0069 | 25 | Excluded modules | - | - | A | T19 | 08 | AT20 | X |
| R01.0072 | 1 | Lightweight scope | - | - | A | T19 | 08 | AT20 | A |
| R02.0078 … R02.0106 | 18 | Existing platform and checkpoint | - | - | A | T01,T02,T03,T20 | 06A | AT20 | T |
| R03.0112 … R03.0140 | 10 | Journal and archives | S15 | F05 | P | T02,T16 | 07 | AT10 | P |
| R03.0144 … R03.0146 | 2 | Private entry | S01,S02 | H02 | A | T02,T04 | 06C | AT01 | D |
| R03.0151 … R03.0168 | 15 | Slug and link lifecycle | S05,S10,S15 | F05,F06 | A | T02,T16 | 06I | AT10 | O |
| R04.0175 … R04.0226 | 35 | Navigation and controls | S02 | A01,A06 | A | T19 | 06L | AT03,AT20 | D |
| R05.0232 … R05.0265 | 23 | Real scoped dashboard | S03 | A01,B01,F06 | A | T05,T18 | 06J | AT05,AT19 | D |
| R06.0271 … R06.0285 | 12 | Registry fields | S04 | B01,F01 | A | T05 | 06J | AT06 | D |
| R06.0289 … R06.0300 | 12 | Registry commands | S04,S12,S13 | A02,B02,C05,C06 | A | T05,T10 | 06J | AT03,AT09,AT12 | O |
| R06.0304 … R06.0310 | 7 | Scoped filters | S04 | A01 | A | T05 | 06J | AT03 | D |
| R06.0311 … R06.0322 | 8 | Bulk decisions and sorting | S04,S12 | A02,B02,E05,C05 | A | T05 | 06J | AT03,AT12 | O |
| R07.0328 … R07.0343 | 12 | Authoring canvas | S05,S06,S08,S09,S10 | D01,D02,D03,D04,D06 | Q | T06 | 06G | AT05,AT06 | D |
| R07.0347 … R07.0369 | 19 | Inspector and saves | S05,S12,S13 | B01,C01,A06,G03 | Q | T05,T12 | 06F | AT06,AT18 | O |
| R08.0375 … R08.0378 | 2 | Maintained editor selection | S06 | - | A | T06 | 06A | AT06 | T |
| R08.0383 … R08.0405 | 23 | Formatting | S06 | A03 | Q | T06 | 06G | AT06 | D |
| R08.0409 … R08.0425 | 17 | Structured blocks | S06,S07,S08,S09 | D01,D02,D04,D06,E01 | Q | T06,T07 | 06G | AT05,AT13 | D |
| R08.0431 … R08.0449 | 13 | Paste and authoring tools | S06,S13 | A03 | Q | T06,T19 | 06G | AT06,AT09 | D |
| R08.0450 … R08.0454 | 5 | History controls | S05,S13 | C01,C02,C06,G03 | A | T05 | 06F | AT09,AT18 | O |
| R08.0456 … R08.0459 | 2 | Sanitisation | S06 | F04 | A | T06 | 06G | AT06 | D |
| R09.0467 … R09.0490 | 17 | Link management | S06,S15 | F05 | Q | T06,T02 | 06G | AT10 | D |
| R10.0497 … R10.0524 | 19 | General search fields | S10 | F01 | Q | T16 | 06I | AT05 | D |
| R10.0527 … R10.0556 | 23 | Directives and visibility | S10,S15 | F01,F02,F05 | A | T16 | 06I | AT10,AT11 | O |
| R10.0560 … R10.0573 | 13 | Social cards | S11 | F03 | Q | T07 | 06I | AT05 | D |
| R10.0578 … R10.0583 | 6 | Semantic controls | S11 | F04 | Q | T06 | 06I | AT05 | D |
| R10.0589 … R10.0616 | 25 | Readiness checklist | S10,S11,S12 | F01,F04 | A | T06,T16 | 06I | AT05 | D |
| R11.0625 … R11.0668 | 14 | Root ownership and preservation | S15 | F06 | A | T02,T16 | 06A | AT19,AT20 | T |
| R11.0674 … R11.0722 | 22 | Publication events | S12,S15 | B06,F01,F05,F06 | A | T10,T15 | 06K | AT05,AT07,AT10,AT11,AT12 | O |
| R11.0728 … R11.0760 | 24 | Inclusion and lastmod | S10,S15 | F01,F06 | A | T15,T16 | 06K | AT05,AT11 | O |
| R11.0762 … R11.0774 | 5 | Splitting and recovery | S15 | B06,F06 | A | T05,T15 | 06K | AT19 | T |
| R11.0781 … R11.0794 | 12 | Sitemap inspection | S15 | F06 | A | T15,T18 | 06K | AT19 | D |
| R12.0801 … R12.0844 | 29 | Entity generation | S11,S14 | F04,E06 | Q | T06,T15 | 06I | AT05,AT14 | D |
| R13.0850 … R13.0875 | 20 | Asset operations | S07 | E01,E02,E03 | Q | T07,T08 | 06H | AT04,AT13 | D |
| R13.0879 … R13.0893 | 13 | Asset processing | S07 | E01 | Q | T07,T08,T17 | 06H | AT04,AT13 | T |
| R14.0902 … R14.0913 | 11 | Categories | S14 | E04,E05,F02 | P | T05,T16 | 06E | AT15 | O |
| R14.0918 … R14.0932 | 14 | Public authors | S14 | E06,F02 | Q | T05,T15 | 06E | AT14 | D |
| R15.0939 … R15.0957 | 13 | FAQs | S08,S11 | D02,F04 | Q | T06 | 06G | AT05 | D |
| R16.0964 … R16.0982 | 14 | Contents | S08 | D01 | Q | T06,T19 | 06G | AT05 | D |
| R17.0988 … R17.1001 | 10 | Calls to action | S09 | D04,D05 | Q | T06 | 06G | AT05 | D |
| R17.1005 … R17.1015 | 8 | Related posts | S09 | D03 | Q | T15 | 06G | AT11,AT12 | O |
| R18.1021 … R18.1053 | 20 | Redirects | S15 | F05,F06 | A | T02,T16 | 06K | AT10 | D |
| R19.1061 … R19.1081 | 16 | Listing | - | G02,G03 | P | T19 | 07 | AT20 | P |
| R19.1085 … R19.1104 | 20 | Article | - | D01,D02,D03,D04 | Q | T19 | 07 | AT05,AT20 | P |
| R19.1108 … R19.1114 | 7 | Public exclusions | - | - | A | T19 | 08 | AT20 | X |
| R20.1120 … R20.1142 | 21 | Rendering and semantics | - | F01,F04 | A | T02,T16 | 07 | AT05,AT20 | A |
| R20.1143 … R20.1160 | 14 | Performance and exclusions | - | - | A | T19 | 08 | AT20 | T |
| R20.1165 … R20.1170 | 6 | Cache propagation | S12,S15 | B06 | A | T15 | 06K | AT19 | T |
| R21.1176 … R21.1199 | 17 | Authentication | S01,S16 | H01,H02,H03 | A | T04,T11,T12,T13 | 06C | AT01,AT17 | T |
| R21.1203 … R21.1222 | 14 | Role boundaries | S16 | A01,A02,A03,H04 | A | T04 | 06D | AT02,AT03,AT17 | O |
| R21.1226 … R21.1243 | 18 | Server security | S01,S02,S16 | H03 | A | T03,T05,T12,T13 | 06D | AT03,AT20 | T |
| R21.1247 … R21.1258 | 12 | Upload protection | S07 | E01 | A | T07,T08,T17 | 06H | AT04,AT13 | T |
| R21.1262 … R21.1273 | 11 | Administrative isolation | S01,S16 | H01,H02,H05 | A | T04,T18 | 06D | AT01,AT03,AT17 | O |
| R21.1275 … R21.1278 | 2 | Recovery controls | S16 | H05,H06 | A | T14,T18 | 08 | AT20 | T |
| R22.1286 … R22.1299 | 10 | Revision history | S05,S13 | A06,B01,C01,C02,C06 | A | T05 | 06F | AT06,AT09,AT18 | O |
| R23.1306 … R23.1320 | 12 | Blog settings | S16 | G01,G02,G03,G04,G05 | P | T05 | 06E | AT16 | D |
| R23.1324 … R23.1338 | 14 | SEO defaults | S16,S10,S11 | F01,F02,F03,F04,G05 | A | T15,T16 | 06I | AT16 | D |
| R24.1348 … R24.1381 | 25 | Publication gate | S12,S10,S11 | A05,B02,F01,F04 | A | T05,T06 | 06K | AT03,AT05,AT08 | O |
| R25.1388 … R25.1403 | 9 | New article | S12,S15 | B02,F06 | Q | T15 | 08 | AT05 | I |
| R25.1407 … R25.1414 | 5 | Update | S12,S15 | B01,B02 | A | T15 | 08 | AT06 | I |
| R25.1418 … R25.1427 | 7 | Rename | S15 | F05,F06 | A | T02,T16 | 08 | AT10 | I |
| R25.1431 … R25.1437 | 4 | Noindex | S10,S15 | F01,F06 | A | T15 | 08 | AT11 | I |
| R25.1442 … R25.1448 | 4 | Withdraw | S12,S15 | B02,F06 | A | T15 | 08 | AT12 | I |
| R25.1452 … R25.1459 | 5 | Schedule | S12 | B03,B04,B06 | A | T10 | 08 | AT07 | I |
| R25.1463 | 1 | Delete and recover | S12,S13 | C05,C06 | A | T05 | 08 | AT12,AT09 | I |
| R25.1470 … R25.1476 | 7 | Security | S01,S06,S07,S16 | H01,H02,E01 | A | T04,T06,T08 | 08 | AT01,AT03,AT04,AT13 | I |
| R25.1482 … R25.1492 | 9 | Existing website and evidence | - | - | A | T20 | 08 | AT20 | I |
| R26.1501 | 1 | Administration | S02 | A01 | A | T19 | 06L | AT03 | I |
| R26.1502 | 1 | Database | - | - | A | T05 | 06B | AT18 | T |
| R26.1503 | 1 | Listing | - | G02 | P | T19 | 07 | AT20 | P |
| R26.1504 | 1 | Article | - | D01 | Q | T19 | 07 | AT05 | P |
| R26.1505 | 1 | Identities | S14 | E04,E06 | P | T05 | 06E | AT14,AT15 | D |
| R26.1506 | 1 | Editor | S06 | D06 | Q | T06 | 06G | AT06 | D |
| R26.1507 … R26.1508 | 2 | Metadata | S10,S11 | F01,F04 | A | T16 | 06I | AT05 | D |
| R26.1509 … R26.1510 | 2 | Sitemap | S15 | F06 | A | T02,T15 | 06K | AT19 | T |
| R26.1511 | 1 | Media | S07 | E01 | A | T08 | 06H | AT04 | T |
| R26.1512 | 1 | Redirects | S15 | F05 | A | T02 | 06K | AT10 | O |
| R26.1513 | 1 | Authentication | S01 | H02 | A | T04 | 06C | AT01 | T |
| R26.1514 | 1 | History | S13 | C06 | A | T05 | 06F | AT09 | O |
| R26.1515 | 1 | Scheduling | S12 | B03 | A | T10 | 06K | AT07 | O |
| R26.1516 | 1 | Responsive delivery | S02 | - | P | T19 | 06L | AT20 | I |
| R26.1517 | 1 | Migrations | - | - | A | T05 | 06B | AT18 | T |
| R26.1518 … R26.1536 | 10 | Delivery and approvals | - | - | A | T20 | 09 | AT20 | I |
| R26.1543 … R26.1571 | 9 | End-to-end objective | S01,S05,S12,S15 | H02,B02,F06 | A | T10,T15 | 06L | AT01,AT05,AT10,AT19 | I |
