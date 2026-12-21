# Handoff: UAE Growth Agency website

Written 2026-12-21 for a coding agent that has not seen this project. "The owner" means the person who gives you tasks.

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

## 1. Project

**What it is** [spec]: a single-page marketing site for UAE Growth Agency, a growth partner for UAE businesses (strategy, marketing, design, technology). It is a visual redesign of an older dark, one-file site kept at `reference/uae-growth-agency-cro.html`.

**Goal of the page** [spec]: get a visitor to submit the "UAE Growth Blueprint" form (there are two: hero and final) or tap WhatsApp.

**Stack** [code]: static HTML, CSS and vanilla JavaScript. No framework, no build step, no runtime dependency. Forms post from the browser to Web3Forms.

**Deploy** [code]: `render.yaml` declares a Render static site named `uae-growth-agency` with `buildCommand: echo "static site, no build step"` and `staticPublishPath: ./public`. Only `public/` is served. If the service was made in the Render dashboard instead, its publish directory must be set to `public`. Whether a Render service exists, which branch it tracks and what is live: [unverified].

**File layout** [git, `git ls-files`]:

| Path | What it is |
|---|---|
| `public/index.html` | The whole page, including an inline copy of the icon sprite |
| `public/css/styles.css` | All styles, in numbered blocks. Tokens are in `:root` |
| `public/js/main.js` | All behaviour, including the form handler and its config |
| `public/assets/icons/sprite.svg` and `LICENSE` | Icon sprite source and Phosphor MIT licence |
| `public/assets/uga-logo.png` | Logo used in the footer |
| `public/fonts/` | Three woff2 files, two OFL licences, `README.txt` |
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
| 09 | Why UAE Growth Agency | `why-us` | Three reasons, then a second list of the five stats | `eff47f8` (heading) |
| 10 | Picker | `picker` | Ten buttons beside a result list | Ticket 5 and 7 |
| 11 | Selected work | `cases` | One large and two small cases | `eff47f8` (heading) |
| 12 | Industries | `industries` | Hairline table | Ticket 5 and 8 |
| 13 | Process | `process` | Six steps on a hairline | `eff47f8` (heading) |
| 14 | CTA with final form | see `index.html` | `#final-form` inside `#blueprint-form` | Ticket 6 |
| 15 | Final close | see `index.html` | The only centred section | Ticket 6 |
| | Footer, WhatsApp button, mobile bar | | Navy footer | Ticket 6 and 7 |

### Notes of the previous agent that are out of date

You cannot read these notes. They are listed so that the owner knows what was checked, and so that you do not act on an old summary if one is pasted to you. Trust the code and spec.

- "Sections 05, 07, 08, 11 and 13 still use heading-left, lead-right": wrong numbering (`#why-us` is 09, not 08) and no longer true since `eff47f8`. A report built on this note is why the owner later thought two sections were both numbered 08. There is no clash [code].
- "`hero-consolidate-form` is the only branch besides master": out of date.
- "Hero photo work is local, not merged, not pushed": it is in `master` [git].
- "Pain suite is 68 checks": it is 264 now [test].
- Notes about a "Trusted by" marquee, a sliding tab indicator, dropdown services and a hub diagram: all removed or replaced [code].
- The note that keeps the intro layouts of 08 and 09 unchanged until a polish pass: superseded by the heading stack.

## 3. Current state of the branches

[git, `git branch -a -vv`; server hashes checked with `git ls-remote --heads origin`]

| Branch | Head | On origin | Contains |
|---|---|---|---|
| `master` | `573da76` | yes, same hash | Everything up to 2026-12-18 |
| `services-explorer` | `ebed2a0` | yes, same hash | `master` plus 3 commits: section 07 |
| `market-intel` | `9097fde` | yes, same hash | `services-explorer` plus 2 commits: section 08 |
| `heading-stack` (checked out) | `8913890` plus the commit that adds this file | yes, pushed 2026-12-21 on the owner's instruction (check with `git branch -vv`) | `market-intel` plus `eff47f8`, `8913890` and this handoff |

How they relate:

- One straight line: `master` then `services-explorer` then `market-intel` then `heading-stack`. Each contains everything before it.
- **Nothing after `573da76` is merged into `master`.** Merging `heading-stack` into `master` would be a fast-forward, because `master` is its merge base. Do not merge without being told.
- `services-explorer` and `market-intel` appeared on origin without the previous agent pushing them. Who pushed them: [unverified].

Branches that no longer exist:

- `hero-consolidate-form` (`cd8289c`): hero form removed so the final form is the only one. Never merged. No branch contains the commit now, so git may eventually delete it. When the branch was removed: [unverified]. The `*.one-card.*` test variants exist for that layout.
- `color-theme-test`: deleted on purpose by the owner. **Never recreate it.**
- Older ticket, hero, section 03, 04 and 06 branches were merged and deleted, or scrapped and deleted, on the owner's instruction.

## 4. Standing rules

These are the owner's rules, written as instructions to you. [owner]

**Ask before acting**

- **Never delete anything without asking the owner first.** No `rm`, `rm -f`, `rm -rf`, `Remove-Item`, `del` or `git clean`, including on temporary and scratch folders you created yourself. Removing markup or code inside a file is fine. Deleting files or folders is not. Note: `tests/run17a.sh` and `run17b.sh` delete their own `DONE` marker file with `rm -f`; say so and ask before running them, or run the suites one by one.
- Never push, merge or delete a branch unless told to. Never recreate `color-theme-test`.
- Do not rewrite history or amend commits unless told to.
- If a request conflicts with `project_spec.md`, **stop and ask**.
- If a brief says to stop and report before building, do that.
- If something a brief depends on is missing (a photo, a mockup, a URL), say so. Do not substitute one. For a missing photo, stop and ask.
- In a read-only task, do not edit, stage, commit, push, merge, stop or delete anything. Ask before any command that changes state.
- Stop only processes that you started.

**Scope and git**

- Do one task, report, then **stop and wait**. Do not start the next piece of work.
- Work on the branch the owner names, created from the base they name. Run `git branch -vv` first and say which base you used.
- Small commits that can be reverted one at a time. Commit when the brief says to.
- Existing commits end with a `Co-Authored-By` line naming the agent. Ask the owner whether they want one for you.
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

- Never print or copy the Web3Forms access key or the admin email. They are in `public/js/main.js` (and the original in `reference/` may hold them too), so do not dump those files into a report or log.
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

- One sprite: `public/assets/icons/sprite.svg` and an identical copy inline at the top of `<body>` in `index.html`. Keep them in step by hand. 49 symbols.
- `i-*` (25): Phosphor 2.1.1 regular, MIT. Colour by `currentColor`: navy on light, white on navy. 24px for services and reasons, 20px for industries and phone links.
- `d-*` (18, section 07) and `u-*` (6, section 08): original two-colour drawings, 32-unit box, navy 1.8 stroke, amber accents. Decorative icons are `aria-hidden`.
- Never draw brand marks.

### Approved exceptions, by section [spec, owner]

| Section | Approved exception |
|---|---|
| Hero | Photo with a `--midnight` overlay (a third dark surface), translucent panel, amber pill button, white rounded form card over the photo |
| 03 card | Uppercase tracked kicker and panel label, 2 x 2 identical cards, hover lift (fine pointer only), `--amber-text`, soft card shadows |
| 03 ledger | Icons in amber circles, 01 to 06 numbers, navy hover block, 24px radius, `--on-navy-soft` |
| 04 and 04b | Uppercase kicker labels, identical node boxes, navy as a third dark surface with a 48px light strip before section 05, `--navy-raised` |
| 05 | Navy section (approved from the start, client confirmation pending), numbered cards, 24px radius (16px under 48rem) |
| 06 | Navy open card, 3px amber glow on the open drawing's points, six wireframe illustrations, six equal cards, uppercase kicker, 16px radius, hover layout shift accepted |
| 07 | Cards instead of rows, navy selected selector, identical card grid with amber hover border, two-colour icons in a grey box (including a spark on SEO & AI search), 10px radius |
| 08 | Uppercase for the kicker and the panel's first line (tracked 0.08em), navy panel, decorative numbers 01 to 06, tighter section padding, 15px descriptions, a second skyline, rounded panel and icon boxes, more than two or three amber things on screen |
| 05, 07, 09, 11, 13 | Lead directly under the heading, flush left, in place of the asymmetric split |
| 09, 12, phone links, WhatsApp | Icons allowed despite the original "no icons" rule |

The section 06 navy open card and the section 08 panel are further exceptions to the "navy in two places" rule [spec].

## 6. Approved decisions that must not be reopened

[owner, spec]

- Light redesign. No black or near-black backgrounds. Palette fixed, with only the additions in section 5.
- Fonts: Urbanist and Open Sans. The font trials are over.
- Copy stays as it is; casing changes only.
- Form handler: only a confirmed Web3Forms success shows the success message. EmailJS stays removed.
- Phone and WhatsApp stay as obvious placeholders until the client supplies real ones. Do not fail a task over open placeholders.
- Nav logo is a navy text wordmark until a navy logo file arrives; the gold PNG stays in the footer.
- Case study links keep their text, have no arrow and stay marked placeholders.
- No `og:url`, `og:image` or canonical tag until there is a domain and an image. The long meta description stays.
- Picker: single column of outlined 6px buttons beside the result.
- `tabindex="0"` stays on the services tab panels.
- "Trusted by" strip stays removed. Hero form stays.
- Section 03: the card copy is final; the photo versions are scrapped; the ledger may be 54px too tall at 1280 x 852.
- Section 06 approved as built, including the hover layout shift and the white arrow.
- Keyboard test: at most 3 upward jumps in desktop tab order, plus one narrow exemption for two "more capabilities" buttons. Not 4.
- Section 07: the three capabilities shown first (SEO & AI search: Technical SEO, Local SEO, AI search visibility; CRO: Website analysis, Forms optimization, Continuous A/B testing; AI & automation: AI assistants, Customer automation, Workflow automation; other cards: the first three in the list); "Show fewer" on open cards; icon on top at 720px high or less, with scrolling to the button accepted; the button cut off at 1024 x 768 accepted; the other items recorded as approved in spec row 07.
- Section 08: six factors (no "Rapid business growth"), no closing block, exact copy as in spec row 08.
- Heading stack on sections 05, 07, 09, 11 and 13.

## 7. Open items

### Waiting for the owner

1. **Section 08 numbers.** The light grey 01 to 06 (`--alabaster`, 1.25:1 on white) lower Lighthouse accessibility from 100 to 97 [test]. Options offered: keep; move the numbers to CSS counters so they are not text in the page (recommended by the previous agent); or darken them. Not answered.
2. **Section 08 picks not yet approved** [spec]: `--amber-text` kicker, 10px corners, `--alabaster` numbers, icon drawings and skyline layout, stacking below 64rem, the 704px compact rule, how fast spacing grows and the 14px left under the section.
3. **Lead size in 05, 09, 11, 13** is now 16px, smaller than before. The owner was offered the old size; not answered.
4. **Section 07 gap above the selectors** is 14px (12px under 1366 wide) in windows 721 to 760px high, against about 24px in the third brief. Reported, not explicitly approved.

### The section 07 button at 1536 x 737

The brief for this handoff asked for "the section 07 button cut by 7px at 1536x737" to be recorded as known and accepted for now. **That is no longer the state of the code.** It was cut by 7px until commit `8913890`, which the owner requested and which fixed it: there is now 27px of window under the button at 1536 x 737 [test]. Do not reintroduce the cut. If the owner meant for the fix to be dropped, ask before reverting that commit.

### Section numbering

The brief asked to include the numbering clash if it is not fixed. There is no clash: `#differentiation` is 08 and `#why-us` is 09 in the spec table, the HTML comments, the CSS headings and the reference file [code]. Nothing was renumbered. The mix-up came from a report that called `#why-us` section 08.

### Known issues

- Section 07 button, 1024px wide: cut off in windows 721 to 835px and 881 to 1054px high [test]. Only 1024 x 768 was accepted by the owner.
- Section 07 button, 1280px wide: cut by 1px at 780 and 781px high; 2px of room at 761 to 766px [test].
- Section 07 at 720px high or less: the button needs scrolling (39px below at 1280 x 720, 93px at 1366 x 650). Accepted.
- The floating WhatsApp button covers number 06 in section 08 at 1366 x 768 and 1536 x 864, and part of the last line at 1024 x 650 [notes].
- Section 06 hover: about 0.12 layout shift at 1440. Accepted.
- With `?dev`, the nav labels overflow at many widths [test].
- Section 09 repeats the five stats from section 02. The owner will ask the client.

### Out-of-date statements in `project_spec.md`

Checked against the code [code]. The code is right.

- Section 6 says content is at most 1200px wide: it is 1320px.
- Section 8 known issues: the handler no longer shows success on failure and does check `success`; the WhatsApp number is a placeholder, not a +91 number; the year no longer uses `document.write`; the logo is a file, not inline base64.
- Section 3 says `--amber-text` is only for the section 03 kicker and icons: sections 04, 06 and 08 use it too.
- Section 5 allows numbers only on process and growth model: sections 03, 04, 06 and 08 also have approved numbers.
- Row 04 says `--navy-raised` both awaits approval and was approved. It was approved.

### Not verified

- Real phones, touch hardware, Safari, Firefox and screen readers. Testing used headless Chrome and Edge on Windows with emulated sizes.
- A real form submission: tests mock the network. Whether the Web3Forms key is valid and whether the admin mailbox exists.
- The Render deployment and what is live.
- Linux and macOS.
- Section 08 against its mockup, which was never received.
- Section 05 stacking in mobile browsers whose window height changes as the toolbar moves.

### Waiting for the client

- Everything in section 10.
- Confirm navy on section 05 and the footer.
- Remove or keep the second stats list in section 09.
- Will there be an Arabic version? It needs a different font pairing.
- The Unsplash page URL of the hero photo (licence: Unsplash; the spec still says "to be added").
- Confirm the Web3Forms account and restrict the key to the live domain.

## 8. Running the site and the tests

**This has only ever been run on Windows 10** (Node 26.13.1, Python 3.12.10, Git Bash, installed Chrome and Edge) [test]. Linux and macOS notes below are read from the scripts and [unverified].

### Setup

```bash
# Git Bash on Windows; any shell on Linux or macOS
cd tests && npm ci && cd ..          # puppeteer-core 26.1.0, lighthouse 13.8.0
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
node tests/tools/heading_test.mjs    # lead under heading, sections 05, 07, 09, 11, 13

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
git archive market-intel public | tar -x -C /path/to/new/empty/folder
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

### Current results

**The full run on the final code (`8913890`) was still in progress when this file was committed.** The owner asked for the commit and push before it finished. Do not treat `heading-stack` as fully verified until the missing items below have been run.

Finished on `8913890` [test, 2026-12-21]:

| Suite | Pass / fail |
|---|---|
| stacktest, and with fonts blocked | 104 / 0, 104 / 0 |
| icontest | 40 / 0 |
| t10 | 313 / 0 |
| kb2 | 100 / 1 (known) |
| t16 | 61 / 0 |
| Overflow every 2px, loaded and blocked | 0 offending groups |
| t16_rm | 149 known `?dev` problems |
| hovertest | 251 / 0 |
| heading_test | 120 / 0 |

**Not finished at commit time:** hovertest with fonts blocked, pain, gap, journey, the `dom/` suites, diff_test, CLS and Lighthouse. None of these has a result for `8913890` or `eff47f8`.

Changed test expectations on `heading-stack`, old -> new [code]:

- `t10`: button must fit at 1366 x 650 and 1280 x 720 -> scrolling accepted there.
- `t10`: window sizes 19 -> 22 (added 1536 x 737, 1366 x 721, 1280 x 721).
- `t10`: gap above the selectors in windows 721 to 760px high, 20px -> 14px (12px under 1366 wide).
- `t10`: new checks: icon above the title; "Show fewer" on an open card and the label restored on close; at least 8px under the button from 721 to 760px high (1280 wide and up).
- `heading_test.mjs` is new.

### Baseline: `market-intel` (`9097fde`)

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

### Known flaky or standing failures

- `kb2`: one standing failure, "every tab stop shows a focus ring ... BODY". The tab walk passes through `<body>`. Not a defect.
- `t6h375`: 3 failures, because the real IntersectionObserver does not fire in virtual time. `ioh375` covers the same logic.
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

[code: line numbers checked against the files at `8913890`]. The same list is maintained in `PLACEHOLDERS.md`. Add `?dev` to the URL to see them outlined.

| File and line | What it is | Needed | Status |
|---|---|---|---|
| `public/index.html:105` | Nav phone `+971 00 000 0000`, `tel:+97100000000` | Real UAE number (text and link) | Open |
| `public/index.html:1430` | "Talk to a growth specialist" phone link, same number | Same number | Open |
| `public/index.html:1468` | WhatsApp button, `wa.me/971000000000` | Real number. The original site had an Indian +91 number; confirm that was a mistake | Open |
| `public/index.html:1193` | "Read the case study", insurtech, points at `#blueprint` | Case study page, or approval to remove | Open |
| `public/index.html:1232` | Same, fintech | Same | Open |
| `public/index.html:1267` | Same, hospitality tech | Same | Open |
| `public/index.html:93` | Nav logo: text wordmark | A navy or dark logo file | Open |
| `public/index.html:19` | Favicon: blank `data:,` | Favicon files | Open |
| `public/index.html:17` | Comment only: `og:url`, `og:image`, canonical | Live domain and a 1200 x 630 image | Open |
| `public/js/main.js:393` | Web3Forms access key (live, do not print) | Confirm ownership and restrict to the domain | To confirm |
| `public/js/main.js:397` | Admin email for lead alerts (do not print) | Confirm the mailbox exists and is monitored | To confirm |

9 open, 2 to confirm.
