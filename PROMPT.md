# PROMPT — Project Specification & Architectural Decision Record

> **Purpose:** Clean historical record of the original brief, iterative refinements, hosting/technical constraints, and a copy-paste prompt for generating a new subject's dossier from this template.

---

## 1. Original Prompt & Core Intent

- **Goal:** Build a complete, production-grade, interactive bilingual (**English / Vietnamese**) web application titled *"The Illuminated Numerological Dossier & Life Compass"* backed strictly by an audited Modern Pythagorean (Hans Decoz, Matthew Oliver Goodwin, David A. Phillips) and Chaldean (Cheiro, Linda Goodman) numerological report and a curated scholarship glossary.
- **Mathematical Integrity:** Treat the attached audited report and its embedded JSON payload as the single mathematical source of truth—never hallucinate, round away, or silently alter compound numbers, Master Numbers, Karmic Debts, or methodological differences (e.g., Horizontal vs. Component Life Path reduction; Cultural vs. Literal letter transit mapping).
- **Target Audience & Tone:** Designed as a deeply personal, dignified heirloom keepsake—warm, serene, contemplative, and analytical ("Illuminated Manuscript meets Modern Analytical Studio"). High readability for mature readers with crisp hierarchy, generous spacing, and zero generic "dashboard" or "mystical neon" clichés.
- **Visual Direction:**
  - **Sunlit Vellum (Light Default):** Warm antique parchment (`#F4E7CC` / `#F6EBD4` / `#FBF5E8`) with subtle inline-SVG `feTurbulence` paper grain and editorial ink accents (Antique Gold, Deep Jade, Indigo, Terracotta).
  - **Candlelit Obsidian (Dark Mode):** Warm charcoal obsidian (`#17130F` / `#231C16`) with illuminated gold and ivory typography.
  - **Typography:** Pinned Google Fonts (`Playfair Display` for display headings, `Be Vietnam Pro` for body text with full Vietnamese diacritics, `JetBrains Mono` for formulas and tabular numbers).
- **Deliverable Format:** Pure client-side static web application with custom inline SVG charts/diagrams (zero external chart CDNs), 3D bilingual flip cards, interactive calculators, `.ics` calendar export, searchable glossary, calculation audit drawer, and `localStorage` journal persistence with JSON backup/restore.

---

## 2. Iterative Refinements Log

1. **Initial Full Dossier Build:**
   - Implemented the complete bilingual Sunlit Vellum & Candlelit Obsidian design system (`css/styles.css`), real-time date/Essence/ICS engine (`js/engine.js`), 9 custom inline SVG visualizations (`js/visuals.js`), 28-term bilingual scholarship glossary (`js/glossary.js`), and interactive controller (`js/app.js`).
   - Added 3D EN/VI card flip physics with global staggered wave flip, Calculation Audit slide-over drawer, Searchable Glossary drawer, Master Voltage Dial, 3×3 Pythagorean Grid with vector arrows, Lifespan Multi-Lane Timeline with age scrubber, Real-Time Cosmic Calendar, Chaldean Comparison Matrix, and Playbook Journal with JSON Export/Import and `@media print` heirloom styles.
2. **Conversion to Individual Hash-Routed Pages:**
   - Replaced the single-page vertical scroll layout with **9 dedicated individual pages** (`#overview`, `#blueprint`, `#name-shift`, `#grid`, `#karmic-masters`, `#timeline`, `#calendar`, `#chaldean`, `#playbook`) to create a focused book/folio reading experience.
   - Added an **8-chapter Folio Directory** on the Overview cover page and a **Previous / Page X of 9 / Next** chapter pagination bar at the bottom of every page, updating reading progress by chapter index (`1/9` to `9/9`) while keeping `@media print` printing all 9 chapters cleanly.
3. **Hover-Aware Auto-Dismissing Popovers:**
   - Enhanced floating glossary term popovers (`#term-popover`) to fade out and dismiss automatically after `3000ms` (`3500ms` on touch/tap) via a smooth `.is-fading` opacity/transform transition, pausing dismissal whenever the user's pointer hovers over either the popover or its triggering `.term-link` anchor.
4. **Template Architecture Refactor (Strict Data / UI Separation):**
   - Created a strictly typed data layer under `src/data/`:
     - `src/data/reportSchema.ts` — Full TypeScript schema (`ReportData`, `UiStrings`, and all nested interfaces) with JSDoc formatting and character-length guardrails.
     - `src/data/reportData.ts` — Consolidated 100% of subject-specific metadata, narratives, audited math, chart datasets, timeline/calendar/ICS records, audit entries, and `glossarySubjectNotes`.
     - `src/data/uiStrings.ts` — Isolated all reusable bilingual EN/VI UI chrome labels.
     - `src/data/index.ts` — Module bridge syncing `document.title` / `<meta>` tags and signaling deterministic boot (`dossier:data-ready`) to the static runtime scripts.
   - Removed legacy `js/data.js` and generalized `index.html`, `css/styles.css`, `js/app.js`, `js/engine.js`, `js/visuals.js`, and `js/glossary.js` (`DOSSIER_*` globals, subject-neutral CSS classes `.glossary-subject-manifest` / `.popover-subject`, subject-neutral audit keys `'essence-cycle'` / `'forecast-cycles'`).
   - Audited the entire codebase to confirm zero subject-specific strings remain outside `src/data/reportData.ts`, verified zero TypeScript errors (`tsc --noEmit`) and clean production build.
5. **Template Documentation:**
   - Authored `BLUEPRINT.md` (technical & template specification) and `PROMPT.md` (prompt & decision record) in the project root without modifying application code.

---

## 3. Technical & Hosting Constraints

- **Static Client-Side Deployment:** Pure static output (`base: './'` with relative asset paths `./css/...`, `./js/...`) compatible with GitHub Pages subdirectories (`https://username.github.io/repo-name/`) and standard static hosts.
- **Hash-Based Routing:** Uses `#overview` through `#playbook` so direct links, back/forward navigation, and page refreshes never return HTTP 404 on static hosts.
- **Zero Backend & Zero Secrets:** No Node.js runtime backend, no `/api/*` endpoints, no API keys, and no external database dependencies.
- **Offline-Resilient Native Visuals:** All 9 charts/diagrams, parchment grain, and icons are native inline SVG/CSS; the only external network asset is Google Fonts (`Playfair Display`, `Be Vietnam Pro`, `JetBrains Mono`) with graceful system font fallbacks.
- **Client-Side Persistence Only:** Theme, language, calculation method, playbook checklists, and private journal reflections persist exclusively in browser `localStorage` under a subject-specific `meta.storageKey`, paired with manual JSON Export and Import.
- **Bilingual Parity (EN / VI):** Every narrative, label, SVG annotation, glossary entry, and `.ics` event supports full English and Vietnamese (with complete diacritic rendering via `Be Vietnam Pro`).
- **Build & Type Safety:** Strict TypeScript (`tsc --noEmit`) validates `src/data/reportData.ts` against `src/data/reportSchema.ts`; `vite.config.ts` compiles the typed data module and copies `css/` and `js/` into `dist/` without requiring extra dependencies.

---

## 4. Ready-to-Use Subject-Swap Prompt

Copy and paste the prompt below into a fresh AI Studio session (alongside your new subject's audited numerological report attachment) to generate a complete dossier using this template:

```text
Read `BLUEPRINT.md` and `src/data/reportSchema.ts` first, then generate a complete bilingual (English / Vietnamese) Illuminated Numerological Dossier for the new subject in the attached report file by replacing ONLY `src/data/reportData.ts` (and optionally the static fallback `<title>` / `<meta>` tags in `index.html`).

NEW SUBJECT BRIEF:
- Full Birth Name (unaccented UPPERCASE): [e.g., NGUYEN MINH AN]
- Daily Operating Name (unaccented UPPERCASE): [e.g., MINA NGUYEN]
- Birth Date (YYYY-MM-DD): [e.g., 1984-05-14]
- Forecast Window & Focus Year: [e.g., 2026–2031, Focus Year 2027]
- Attached Source of Truth: [Attach the audited numerological report markdown/JSON file]

STRICT RULES (FROM BLUEPRINT.md):
1. Treat the attached report as the strict mathematical single source of truth. Do not invent or alter any calculation, compound number, Master Number, Karmic Debt, Letter Transit, or Chaldean value.
2. DO NOT modify any LOCKED files (`css/styles.css`, `js/app.js`, `js/engine.js`, `js/visuals.js`, `js/glossary.js`, `src/data/reportSchema.ts`, `src/data/uiStrings.ts`, `src/data/index.ts`, `vite.config.ts`, `package.json`, `tsconfig.json`, `metadata.json`). Do not install any packages.
3. Preserve 100% of the visual design, layout, animations, and interactive behavior. Follow every field requirement, cardinality rule, and character-length limit documented in `BLUEPRINT.md` and `src/data/reportSchema.ts`.
4. Provide complete, natural, idiomatic English (`en`) and Vietnamese (`vi`) prose for every single field—zero untranslated placeholders.
5. Set a unique `meta.storageKey`, `meta.backupFilename`, `meta.exportAppName`, and `forecast.icsFilename` / `icsProdId` / `icsUidPrefix` for this subject.
6. Ensure every `auditId` referenced in `reportData.ts` (plus `'temporal-cycles'`, `'essence-cycle'`, `'forecast-cycles'`, `'inclusion-audit'`, `'chaldean-audit'`) exists in `auditEntries`, and every inline `data-term` matches a valid term ID in `js/glossary.js`.
7. After updating `src/data/reportData.ts`, run the Post-Swap Verification Checklist from `BLUEPRINT.md`:
   - Confirm zero references to the previous subject remain anywhere in `src/data/reportData.ts` or `index.html`.
   - Verify `tsc --noEmit` and `npm run build` succeed with zero errors or warnings.
```
