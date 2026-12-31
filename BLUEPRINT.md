# BLUEPRINT — Illuminated Numerological Dossier & Life Compass

> **Purpose:** Technical and template specification for cloning this interactive bilingual (English / Vietnamese) numerological dossier for a new subject while preserving 100% of the visual design, layout ergonomics, SVG visualizations, and interactive behavior.

---

## 1. App Overview & Core Features

This application renders a museum-grade, editorial, **9-chapter hash-routed bilingual (EN / VI) Modern Pythagorean & Chaldean Numerological Dossier & Life Compass** for a single subject (comparing their **Birth Certificate Name** against their **Daily Operating Name** alongside their **Natal Birthdate**).

### 9 Individual Pages (Hash-Routed SPA)
1. `#overview` — **Executive Portrait & Signature Hero**: Bilingual hero narrative card, live "Today's Alignment" banner (real-time Personal Day / Month / Year + birthday-aware Active Essence), Signature Resonance Connector SVG, Signature Numbers Matrix (with clickable formula audit badges), and the 8-chapter Folio Directory.
2. `#blueprint` — **The Big Six Core Blueprint**: Six interactive 3D flip cards (Life Path, Expression, Soul Urge, Personality, Birthday & Sun, Maturity) with per-card controls (Horizontal vs. Component Life Path toggle, Talent spectrum slider, Vowel strip highlight, Resonance link, Pair pill, and Activation progress meter).
3. `#name-shift` — **Deep Name Architecture & Letter Workbench**: Interactive letter-by-letter Pythagorean & Chaldean tile inspector with filter chips (`All`, `Vowels`, `Consonants`, `Cornerstone / Capstone / 1st Vowel`, `Chaldean Divergences`), 3-way Cultural Naming Lens toggle, Inclusion Table & Karmic Lessons SVG, Planes of Expression / Modes of Expression switcher SVG, and Bridges / Balance / Rational Thought cards.
4. `#grid` — **3×3 Pythagorean Birth Grid & Arrows of Individuality**: Interactive 3×3 Lo Shu / Pythagorean Grid SVG with Natal + Birth Name + Daily Name overlay toggle (`All Layers` / `Birth Name` / `Daily Name`), vector Arrows of Individuality, clickable cell spotlight card (digits `1`–`9`), and Name Load-Relief Gauge SVG.
5. `#karmic-masters` — **Master Voltage Dial & Karmic Audit**: Interactive semicircular Master Voltage Dial SVG with segmented Master Number selector and live 0–100% intensity slider showing Low / Balanced / High-Octave guidance, paired with Natal Audit summary and Karmic Debt cards.
6. `#timeline` — **Lifespan Timeline & Interactive Age Scrubber**: Four-lane Lifespan Timeline SVG (Life Path Periods, Pinnacles, Challenges, and Letter Transit Essence Band), interactive age scrubber slider + milestone presets, Cultural vs. Literal letter transit mapping toggle, active chapter spotlight flip card, and progressive Essence Window table.
7. `#calendar` — **Real-Time Calendar, Monthly Navigator & Multi-Year Trajectory**: Interactive multi-year wave trajectory SVG (Personal Year vs. Universal Year), live monthly calendar grid with clickable days calculating real-time Personal Day / Month / Year + Universal Day + birthday-aware Essence + personalized daily affirmation/prompt, focus-year 12-month filterable navigator cards, and one-click `.ics` calendar milestone export.
8. `#chaldean` — **East-Meets-West Chaldean Lens**: Side-by-side Pythagorean vs. Chaldean 1–8 Comparison Matrix SVG, Cheiro vs. Linda Goodman interpretive lens toggle, and compound symbolism cards.
9. `#playbook` — **Integrative Playbook, Core Paradoxes & Private Journal**: Core Paradoxes flip cards, Domain Action Playbooks with persistent checkboxes, and private per-domain reflection journal stored in `localStorage` with one-click JSON Backup Export, JSON Import/Restore, and Heirloom Print (`window.print()`).

### Global Interactive Features
- **3D Bilingual Card Flip Wave (`EN | VI`)**: Every major insight card has English on the front and Vietnamese on the back. Individual cards flip on click/keyboard; the header `EN | VI` toggle triggers a staggered 3D wave flip across all visible cards and switches all UI chrome and SVG labels.
- **Global Perspective Toggle**: `All Layers` | `Birth Name` | `Daily Name` in the control ribbon dynamically highlights/filters relevant columns, overlays, and card emphasis.
- **Global Life Path Method Toggle**: `Horizontal` | `Component` transparently compares summation traditions without mutating audited math.
- **Theme Toggle**: `Sunlit Vellum` (Light default) ↔ `Candlelit Obsidian` (Dark) persisted in `localStorage`.
- **Hover-Aware Auto-Dismissing Term Popovers**: Clicking or hovering inline `.term-link` buttons opens a floating definition + subject cross-reference popover that automatically fades out after `3000ms` (`3500ms` on touch/tap) unless the pointer remains over the popover or its anchor term.
- **Slide-Over Drawers**: Calculation Audit Drawer (`∑ Math Audit`, opened from any numeric formula badge with step-by-step math + letter breakdown) and Searchable Bilingual Glossary Drawer (`Glossary`, with instant EN/VI search and category chips).
- **Chapter Pagination & Reading Progress**: Sticky hairline progress indicator across chapters 1–9 plus Previous / Page X of 9 / Next chapter pager at the bottom of every page.

---

## 2. Design System Contract (LOCKED)

All visual tokens live in `css/styles.css`. **Do not alter any color value, font family, spacing scale, border radius, shadow, or animation curve when swapping subjects.**

### Color Tokens

#### Light Mode — "Sunlit Vellum" (`html[data-theme="light"]`, Default)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F4E7CC` | Primary parchment canvas |
| `--bg-canvas-glow` | `#F6EBD4` | Top radial sunlit highlight |
| `--bg-canvas-edge` | `#E5CD9B` | Outer radial edge depth |
| `--bg-surface` | `#FBF5E8` | Card & panel surface |
| `--bg-surface-alt` | `#F2E3C2` | Secondary inset panels & table headers |
| `--bg-elevated` | `#FFFBF2` | Hover states, popovers, drawers |
| `--bg-bar` | `rgba(251, 245, 232, 0.92)` | Translucent sticky command bar |
| `--border-hairline` | `rgba(154, 114, 62, 0.24)` | Subtle borders & rules |
| `--border-strong` | `rgba(154, 114, 62, 0.45)` | Active/focused borders & popovers |
| `--ink-primary` | `#2B2118` | Headings & primary text |
| `--ink-secondary` | `#5E4B39` | Body copy & descriptions |
| `--ink-muted` | `#856F59` | Metadata, kickers, muted captions |
| `--accent-gold` / `-soft` | `#9B6B2F` / `rgba(155, 107, 47, 0.12)` | Primary editorial accent |
| `--accent-jade` / `-soft` | `#2B685C` / `rgba(43, 104, 92, 0.12)` | Growth, periods, light states |
| `--accent-indigo` / `-soft` | `#324B66` / `rgba(50, 75, 102, 0.12)` | Master numbers & intuition |
| `--accent-terracotta` / `-soft` | `#A64830` / `rgba(166, 72, 48, 0.12)` | Karmic debts, shadows, watch-outs |
| `--grain-opacity` | `0.04` | Inline SVG `feTurbulence` parchment texture |

#### Dark Mode — "Candlelit Obsidian" (`html[data-theme="dark"]`)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#17130F` | Primary obsidian canvas |
| `--bg-canvas-glow` | `#211A13` | Warm top radial candlelit glow |
| `--bg-canvas-edge` | `#110E0B` | Deep outer vignette |
| `--bg-surface` | `#231C16` | Card & panel surface |
| `--bg-surface-alt` | `#2C231B` | Inset panels & table headers |
| `--bg-elevated` | `#2F251D` | Popovers, drawers, hovered cards |
| `--bg-bar` | `rgba(29, 23, 18, 0.92)` | Sticky command bar |
| `--border-hairline` | `rgba(226, 198, 144, 0.18)` | Hairline borders |
| `--border-strong` | `rgba(226, 198, 144, 0.38)` | Emphasized borders |
| `--ink-primary` | `#F3E6CE` | Primary warm ivory text |
| `--ink-secondary` | `#C0AC8C` | Secondary body copy |
| `--ink-muted` | `#938065` | Muted labels |
| `--accent-gold` / `-soft` | `#E2B76A` / `rgba(226, 183, 106, 0.15)` | Illuminated gold accent |
| `--accent-jade` / `-soft` | `#5BB8A5` / `rgba(91, 184, 165, 0.15)` | Luminous jade accent |
| `--accent-indigo` / `-soft` | `#7FA8D4` / `rgba(127, 168, 212, 0.15)` | Master indigo accent |
| `--accent-terracotta` / `-soft` | `#E07A5F` / `rgba(224, 122, 95, 0.15)` | Warm terracotta accent |
| `--grain-opacity` | `0.032` | Subtle dark paper grain |

### Typography Contract (Pinned Google Fonts in `index.html`)
- `--font-display`: `'Playfair Display', Georgia, 'Times New Roman', serif` (headings, hero titles, card titles, SVG medallions)
- `--font-body`: `'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` (body prose, UI controls — full Vietnamese diacritic support)
- `--font-mono`: `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace` (numeric formulas, badges, tabular tables, timelines)
- Base body size: `0.96875rem` (`15.5px`), line-height `1.66`, `text-wrap: balance` on headings, `font-variant-numeric: tabular-nums` on `.tabular` numeric elements.

### Layout, Grid, Radii & Motion Rules
- **Container**: `.dossier-main` max-width `1320px`, centered, padding `1.65rem 1.25rem 3.5rem` (`1.25rem 0.9rem 3rem` on `<= 720px`).
- **Header Height**: `--header-height: 58px` (`54px` on `<= 720px`), sticky with backdrop blur.
- **Grids**: `.grid-2`, `.grid-3`, `.grid-4`, `.grid-asym`, `.grid-asym-rev`, `.folio-index-grid` (4 columns desktop → 2 columns `<= 720px` → 1 column `<= 480px`), `.chapter-pager` (3-column `1fr auto 1fr` desktop → 1 column `<= 720px`).
- **Responsive Breakpoints**: `1080px` (collapses desktop nav into mobile drawer; 3/4-col grids → 2-col; asymmetric grids → 1-col), `720px` (single-column cards, touch targets `>= 40–44px`), `480px` (single-column folio directory).
- **Radii**: `--radius-sm: 6px`, `--radius-md: 12px`, `--radius-lg: 16px`.
- **Shadows**: Light `--shadow-card: 0 8px 26px rgba(68, 47, 22, 0.07), 0 1px 2px rgba(68, 47, 22, 0.05)`; Dark `--shadow-card: 0 10px 30px rgba(0, 0, 0, 0.38), 0 1px 2px rgba(0, 0, 0, 0.3)`.
- **Motion Curves**: `--ease-flip: cubic-bezier(0.22, 1, 0.36, 1)`, `--ease-ui: cubic-bezier(0.16, 1, 0.3, 1)`. Full `@media (prefers-reduced-motion: reduce)` fallback disables 3D rotations and animations.
- **Heirloom Print (`@media print`)**: Automatically prints all 9 sections in clean white ink-on-paper layout with page breaks between chapters, showing whichever language face (`EN` or `VI`) is currently active.

---

## 3. Architecture & File Map

### Runtime Loading Order
`index.html` loads `./src/data/index.ts` as an ES module (compiled cleanly by Vite) alongside the four classic deferred scripts (`./js/glossary.js`, `./js/engine.js`, `./js/visuals.js`, `./js/app.js`). `src/data/index.ts` publishes `window.REPORT_DATA` and `window.UI_STRINGS`, syncs `<title>` and `<meta>` tags, and dispatches `dossier:data-ready`. `js/app.js` waits deterministically for both `DOMContentLoaded` and `dossier:data-ready` before booting, preventing any module/script race condition.

### LOCKED Files (Do Not Modify When Swapping Subjects)
| File | Responsibility |
| :--- | :--- |
| `css/styles.css` | Complete Sunlit Vellum & Candlelit Obsidian design system, 3D card flip physics, popovers, drawers, responsive rules, print styles |
| `js/app.js` | Hash-routed 9-page renderer, state management, flip-wave controller, hover-aware popover timers, drawers, `localStorage` journal & JSON backup/import |
| `js/engine.js` | Real-time Personal/Universal Day-Month-Year calculator, dynamic birthday-aware Essence Cycle engine, and `.ics` generator |
| `js/visuals.js` | All 9 custom inline SVG generators (Resonance Connector, Inclusion Bar Chart, Planes/Modes Chart, 3×3 Grid + Arrows, Load-Relief Gauge, Master Voltage Dial, Lifespan Timeline, Multi-Year Trajectory Wave, Chaldean Matrix) |
| `js/glossary.js` | Universal bilingual EN/VI Pythagorean & Chaldean scholarship dictionary (28 terms, zero subject data) |
| `src/data/reportSchema.ts` | Strict TypeScript schema (`ReportData`, `UiStrings`, and all nested interfaces) |
| `src/data/uiStrings.ts` | Reusable bilingual UI chrome labels, buttons, table headers, calendar/drawer strings |
| `src/data/index.ts` | Data bridge & dynamic `document.title` / `<meta>` synchronization |
| `index.html` | Generic semantic shell (title/meta are dynamically synced at runtime by `src/data/index.ts`; only edit static fallback `<title>`/`<meta>` if SEO crawlers require pre-JS subject metadata) |
| `vite.config.ts`, `tsconfig.json`, `package.json` | Build, TypeScript compiler, and static asset copy configuration |
| `src/App.tsx`, `src/main.tsx`, `src/index.css` | Unused template scaffold files (kept untouched to avoid altering project config) |
| `metadata.json` | AI Studio applet registration metadata (never rename) |

### SWAPPABLE Files (Update for Each New Subject)
| File | What to Replace |
| :--- | :--- |
| `src/data/reportData.ts` | **Primary (and typically only) file to swap.** Replace the `REPORT_DATA: ReportData` object with the new subject's audited numerological calculations, narratives, SVG configs, calendar/ICS data, audit entries, and `glossarySubjectNotes`. |
| `index.html` *(Optional)* | Only update lines 6–18 (`<title>`, `<meta name="description">`, `og:title`, `og:description`) if you need non-JS social preview scrapers to display the new subject's title before `src/data/index.ts` executes. Keep all script tags, IDs, and markup identical. |
| `public/` *(If adding subject assets)* | Only if a future subject explicitly includes custom assets (currently none are required—all graphics are native SVG). |

---

## 4. Data Schema Guide (`src/data/reportSchema.ts` → `src/data/reportData.ts`)

`REPORT_DATA` must strictly satisfy `export const REPORT_DATA: ReportData` with zero TypeScript errors (`tsc --noEmit`). Every bilingual text object uses `LocalizedText = { en: string; vi: string }`, and accent colors use `AccentTone = 'gold' | 'jade' | 'indigo' | 'terracotta'`.

| Top-Level Section | Required Fields & Data Types | Cardinality & Overflow Guardrails |
| :--- | :--- | :--- |
| **`documentMeta`** | `pageTitle`, `metaDescription`, `brandTitle`, `brandAriaLabel`, `shortTitleSuffix` (all `string`) | `brandTitle` **<= 24 chars** (fits sticky header lockup); `pageTitle` <= 90 chars |
| **`meta`** | `schemaVersion`, `referenceDate` (`YYYY-MM-DD`), `forecastWindow`, `primarySystem`, `secondarySystem`, `gridOrientation`, `normalizationRule`, `storageKey`, `exportAppName`, `backupFilename` (`.json`), `disclaimer: LocalizedText` | **CRITICAL:** Set a unique `storageKey` per subject (e.g., `'subject_slug_dossier_v1'`) so browser `localStorage` never collides across subjects. `disclaimer` <= 260 chars/lang |
| **`subject`** | `birthName`, `dailyName`, `dailyShortTag`, `birthDate` (`YYYY-MM-DD`), `birthDateVi` (`DD/MM/YYYY`), `birthMonth` (`1–12`), `birthDay` (`1–31`), `birthYear`, `birthYearReduced`, `birthdayShort: LocalizedText`, `gender`, `currentAge`, `lifePathHorizontal`, `lifePathComponent`, `chartLabelShort`, `chartLabelLong`, `lifeStageIntegrationLabel` | `birthName` & `dailyName` UPPERCASE unaccented Latin A–Z; `dailyShortTag` **<= 6 chars** (fits inside 3×3 grid cells); `chartLabelShort` <= 22 chars; `chartLabelLong` <= 34 chars |
| **`defaults`** | `selectedGridDigit` (`1–9`), `selectedMaster` (key in `mastersAndKarmic.masters`), `selectedAge` (`0..temporal.maxAge`), `selectedTrajYear` (year in `forecast.rollingTrajectory`) | Must reference valid existing keys/ranges so initial render never falls back to blank states |
| **`pages`** | Array of **exactly 9** `ReportPageMeta` objects matching fixed `PageId` values: `overview`, `blueprint`, `name-shift`, `grid`, `karmic-masters`, `timeline`, `calendar`, `chaldean`, `playbook` | `navEn` / `navVi` **<= 14 chars** (single-row desktop nav); `en` / `vi` <= 34 chars; `descEn` / `descVi` <= 90 chars (2-line folio cards) |
| **`letterTables`** | `{ birthName: LetterTableEntry[], dailyName: LetterTableEntry[] }` with `position` (1-based), `wordIndex`, `word`, `letter` (A–Z), `type` (`'vowel' \| 'consonant'`), `pythagorean` (`1–9`), `chaldean` (`1–8`), `plane` (`'Physical' \| 'Mental' \| 'Emotional' \| 'Intuitive'`), `mode` (`'Creative' \| 'Vacillating' \| 'Grounded'`) | Every letter of `subject.birthName` and `subject.dailyName` (excluding spaces) must appear in exact order; drives Letter Workbench, Audit Drawer letter strips, and Chaldean Matrix SVG |
| **`hero`** | `{ en: HeroCopy, vi: HeroCopy }` — each has `kicker`, `title`, `subtitle`, `p1`, `p2`, `p3` | `kicker` <= 65 chars; `title` <= 56 chars; `subtitle` <= 105 chars. Inline `<button type="button" class="term-link" data-term="...">` allowed in `p1`–`p3` |
| **`overview`** | `{ resonanceConnector: ResonanceConnectorConfig }` (`ariaLabel`, `bannerTitle`, `bannerBody`, `leftLabel`, `leftValue`, `centerBadge`, `rightLabel`, `rightValue`) | `leftLabel` / `rightLabel` **<= 26 chars** (196px SVG boxes); `leftValue` / `rightValue` <= 14 chars; `centerBadge` **<= 4 chars** |
| **`signatureMatrix`** | Array of `SignatureMatrixRow` (`id`, `metricEn/Vi`, `natal`, `birth`, `daily`, optional `resonance: boolean`, `synthesisEn/Vi`) | Recommended **7–10 rows**; cell badge `label` **<= 24 chars**; `auditId` must exist in `auditEntries`; `synthesisEn/Vi` <= 110 chars |
| **`bigSix`** | Array of **6** `BigSixCardItem` objects (`id`, `auditId`, optional `auditIdAlt`, `tone`, `interactiveType`, values/strip configs, `en` & `vi` `BigSixCopy`) | Keep all 6 `interactiveType` variants (`lifepath-toggle`, `talent-slider`, `vowel-highlight`, `resonance-link`, `pair-pill`, `activated-meter`); `title` <= 34 chars; `light`/`shadow`/`integration` <= 180 chars each |
| **`deepName`** | `subtitle`, `divergentFilterLabel`, `birthRowSummary`, `birthRowBadge`, `dailyRowSummary`, `dailyRowBadge`, `inclusionMetaLine`, `inclusionLegendBirth/Daily`, `planesTakeaway`, `karmicLessonsHeading`, `baseline`/`birthInclusion`/`dailyInclusion` (`DigitMap` keys `1..9`), hidden passion/elevated arrays, `karmicLessons[]`, `planes[]` (4 rows), `modes[]` (3 rows), `culturalLenses` (`cultural`, `literal`, `daily`), `subCards[]` (3 cards) | `planes[].labelEn/Vi` & `modes[].labelEn/Vi` **<= 24 chars** (SVG left gutter); `culturalLenses.*.btnEn/Vi` <= 30 chars; `specialPositions` are 1-based indices into `letterTables[targetName]` |
| **`grid`** | `subtitle`, `svgFooter`, `arrowsCardHeading`, `arrowsAbsenceBadge`, `loadGaugeHeading`, `loadGaugeSummary`, `loadReliefMetrics[]`, `cells` (keys `1..9`), `arrows[]` | `cells` must include **all 9 digits (`1..9`)**; each `arrows[]` item must specify exact 3 collinear cells (e.g., `[2, 5, 8]`) for SVG vector drawing; `loadReliefMetrics` recommended 2–4 rows, `label` <= 38 chars |
| **`mastersAndKarmic`** | `subtitle`, `masterOrder: string[]`, `masters: Record<string, MasterNumberGuidance>`, `natalAuditHeading`, `natalAuditBody`, `karmicDebts[]` | Every key in `masterOrder` must exist in `masters`; `defaults.selectedMaster` must be in `masterOrder`; `shortLabel` <= 16 chars; `karmicDebts` recommended 2–4 cards |
| **`temporal`** | `kicker`, `subtitle`, `maxAge`, `ageTicks[]`, `essenceBandStartAge`, `essenceBandEndAge`, `essenceBandLabel`, `preEssenceBarLabel`, `essenceTableHeading/Note`, `presets[]`, `transitConfig` (`cultural` + `literal` `{ label, physical[], mental[], spiritual[] }`), `periods[]` (3), `pinnacles[]` (4), `challenges[]` (4), `essenceWindow[]` | `periods`/`pinnacles`/`challenges` must cover `0` to `maxAge` continuously with `num` **<= 10 chars**; `essenceBandLabel` <= 12 chars; `transitConfig` arrays must have >= 1 letter unit each with `value` `1–9` |
| **`forecast`** | `kicker`, `title`, `windowStartYear`, `windowEndYear`, `focusYear`, trajectory headings/legends, `focusMonthsHeading`, `focusMonthFilters[]`, `calendarPresets[]`, ICS fields (`icsButtonLabel`, `icsFilename`, `icsProdId`, `icsCalendarName`, `icsUidPrefix`, `icsMilestones[]`), `rollingTrajectory[]`, `monthlyFocus[]` (12 months `m: 1..12`), `dailyGuidance` (keys `1..9`, `11`, `22`) | `rollingTrajectory` recommended **5–7 consecutive years** matching `windowStartYear..windowEndYear`; `monthlyFocus` must have **all 12 months** (`1..12`); `dailyGuidance` must provide keys `1–9`, `11`, and `22` |
| **`chaldean`** | `subtitle`, `comparisonBanner` (`birthBannerSuffix`, `dailyBannerSuffix`, `summaryHeader`, `summaryValue`, `summarySubtext`, optional `dailyWordBreakIndex`), `compounds[]` | `summaryValue` **<= 18 chars** (214px SVG summary card); `compounds` recommended 3–6 cards |
| **`playbook`** | `paradoxMasteryLabel`, `journalPlaceholder`, `paradoxes[]`, `domains[]` | Recommended **4 paradoxes** (2×2 grid) and **4 domains** (2×2 grid, 3 checklist items each) |
| **`auditEntries`** | `Record<string, AuditEntry>` (`titleEn/Vi`, optional `showLetters`, `steps[]`, `noteEn/Vi`) | **Required keys called by `js/app.js`:** `'temporal-cycles'`, `'essence-cycle'`, `'forecast-cycles'`, `'inclusion-audit'`, `'chaldean-audit'`, plus every `auditId` referenced in `signatureMatrix`, `bigSix`, `deepName.subCards`, and `mastersAndKarmic` |
| **`glossarySubjectNotes`** | `Record<string, GlossarySubjectNote>` (`optional formula`, `en`, `vi`) | Keys match any of the 28 term IDs in `js/glossary.js`: `horizontal-vs-component`, `birth-vs-daily`, `light-shadow`, `life-path`, `expression`, `soul-urge`, `personality`, `birthday`, `maturity`, `sun-attitude`, `cornerstone`, `bridges`, `balance`, `rational-thought`, `hidden-passion`, `karmic-lessons`, `subconscious-self`, `planes-of-expression`, `pythagorean-grid`, `arrows-of-individuality`, `master-numbers`, `karmic-debts`, `life-path-periods`, `pinnacles`, `essence-cycle`, `personal-year`, `chaldean-system`, `cross-system-invariance` |

---

## 5. Subject-Swap Guardrails

### DO
- **Do** validate every calculation against the new subject's audited source report before writing `src/data/reportData.ts` (never invent or alter compound numbers).
- **Do** supply complete, natural, idiomatic **English (`en`) AND Vietnamese (`vi`)** text for every single field—never leave English fallbacks in Vietnamese slots or vice versa.
- **Do** update `meta.storageKey`, `meta.backupFilename`, `meta.exportAppName`, and `forecast.icsFilename` / `icsProdId` / `icsUidPrefix` to match the new subject.
- **Do** ensure every `auditId` used anywhere in `reportData.ts`—plus the core runtime keys `'temporal-cycles'`, `'essence-cycle'`, `'forecast-cycles'`, `'inclusion-audit'`, `'chaldean-audit'`—has a matching entry in `auditEntries`.
- **Do** ensure every `data-term="..."` attribute inside HTML prose strings matches one of the 28 valid IDs in `js/glossary.js`.
- **Do** keep `letterTables.birthName` and `letterTables.dailyName` strictly synchronized with `deepName.birthInclusion` / `dailyInclusion`, `deepName.planes`, `deepName.modes`, and `chaldean.comparisonBanner`.
- **Do** respect the character-length limits in Section 4 so SVG labels, table badges, and single-row desktop nav items never clip or wrap awkwardly.

### DO NOT
- **Do not** edit `css/styles.css`, `js/app.js`, `js/engine.js`, `js/visuals.js`, `js/glossary.js`, `src/data/uiStrings.ts`, or `src/data/reportSchema.ts` during a standard subject swap.
- **Do not** change `vite.config.ts`, `package.json`, `tsconfig.json`, or `metadata.json`, and do not install new npm packages.
- **Do not** leave any names, birthdates, ages, or narratives from a previous subject anywhere in `src/data/reportData.ts` (especially inside `dailyGuidance`, `playbook.journalPlaceholder`, `icsMilestones`, `auditEntries`, or `glossarySubjectNotes`).
- **Do not** omit any of the 9 `pages` entries, 9 `grid.cells` keys (`1..9`), 12 `forecast.monthlyFocus` entries, or `dailyGuidance` keys (`1–9`, `11`, `22`).
- **Do not** introduce subjects with missing `birthName` / `dailyName` letter tables or empty `temporal.transitConfig` arrays (the Essence Cycle engine divides by total loop duration and requires non-empty arrays).

---

## 6. Post-Swap Verification Checklist

After replacing `src/data/reportData.ts` for a new subject, verify all items below:

1. **Zero Leftover References Audit**
   - Run a case-insensitive `grep` across `src/data/reportData.ts` (and `index.html` if edited) for the *previous* subject's name, surname, birthdate, and unique compounds—confirm **0 matches**.
2. **TypeScript & Production Build**
   - Run `npm run lint` (`tsc --noEmit`) — **0 errors**.
   - Run `npm run build` — **build succeeds cleanly** with no missing asset or syntax warnings.
3. **Header, Metadata & Navigation**
   - Browser tab `<title>` and sticky top-left brand lockup display the new subject's name.
   - Control ribbon displays the new subject's Birth Name, Daily Name, and Horizontal / Component Life Path values.
   - All 9 hash routes (`#overview` through `#playbook`) render cleanly and browser refresh never 404s.
4. **Global Controls & Bilingual Parity**
   - Toggle `EN | VI` wave flip on each page: every card flips cleanly and all headings, tables, SVGs, and drawers switch languages with zero untranslated fragments.
   - Toggle Light (`Sunlit Vellum`) ↔ Dark (`Candlelit Obsidian`) theme: contrast and SVG strokes remain crisp in both modes.
   - Toggle Perspective (`All Layers` / `Birth Name` / `Daily Name`) and Life Path Method (`Horizontal` / `Component`): matrix, Big Six cards, and 3×3 Grid respond accurately.
5. **Interactive Visuals & Engines**
   - **Name Shift:** Click letter tiles, filter chips (including Chaldean Divergences), Cultural Naming lenses, and Planes/Modes tabs.
   - **3×3 Grid:** Click digits `1`–`9` and confirm vector arrows align with active cells.
   - **Masters:** Switch Master Number buttons and drag the Voltage slider from `0%` to `100%`.
   - **Timeline:** Drag age scrubber from `0` to `maxAge`, click presets, toggle Cultural/Literal transit mapping, and verify Essence sums match the audited report.
   - **Calendar:** Click trajectory years, jump to birthday/preset dates, verify birthday-eve vs. birthday Essence transition, filter the 12 focus months, and test `.ics` download.
   - **Playbook:** Toggle checklist items, enter a reflection note, refresh the page to confirm `localStorage` persistence, and test JSON Export / Import.
6. **Drawers, Popovers & Print**
   - Click multiple numeric formula badges → Calculation Audit Drawer opens with accurate steps (zero "missing audit entry" gaps).
   - Hover/click inline `.term-link` buttons → floating popover shows both universal definition and the new subject's cross-reference, stays open while hovered, and auto-fades ~3s after leaving.
   - Open Glossary Drawer → search in both EN and VI; confirm subject notes reflect the new subject.
   - Preview `Print Dossier` → all 9 chapters lay out cleanly on white paper without broken SVGs or overlapping cards.
