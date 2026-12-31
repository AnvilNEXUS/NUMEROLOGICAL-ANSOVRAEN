/* ==========================================================================
   src/data/reportSchema.ts — Strict TypeScript Schema for Numerological Dossier
   Reusable template contract separating subject data from UI chrome & renderers.
   Includes formatting conventions and length guidelines to prevent visual overflow.
   ========================================================================== */

export type LangCode = 'en' | 'vi';

export type AccentTone = 'gold' | 'jade' | 'indigo' | 'terracotta';

export type PageId =
  | 'overview'
  | 'blueprint'
  | 'name-shift'
  | 'grid'
  | 'karmic-masters'
  | 'timeline'
  | 'calendar'
  | 'chaldean'
  | 'playbook';

export type LetterType = 'Vowel' | 'Consonant';
export type PlaneName = 'Mental' | 'Emotional' | 'Physical' | 'Intuitive';
export type ModeName = 'Creative' | 'Vacillating' | 'Grounded';

/** Localized pair of strings (English & Vietnamese). */
export interface LocalizedText {
  /** English string. */
  en: string;
  /** Cultured Vietnamese string. */
  vi: string;
}

/**
 * HTML document title, OpenGraph metadata, and header brand lockup strings.
 * - `brandTitle`: max ~20 chars to prevent sticky top-bar wrap on mobile.
 * - `shortTitleSuffix`: max ~35 chars for `<title>` per-page suffixes.
 */
export interface DocumentMeta {
  /** Full `<title>` & `og:title` (recommended <= 85 chars). */
  pageTitle: string;
  /** `<meta name="description">` & `og:description` (recommended <= 180 chars). */
  metaDescription: string;
  /** Short brand lockup shown in top-left header (recommended <= 20 chars). */
  brandTitle: string;
  /** Accessible aria-label for top-left brand link. */
  brandAriaLabel: string;
  /** Suffix appended to dynamic page titles (e.g., "SUBJECT — Numerological Dossier"). */
  shortTitleSuffix: string;
}

/** Report-level metadata, persistence identifiers, and heirloom disclaimers. */
export interface ReportMeta {
  schemaVersion: string;
  /** Reference date in ISO YYYY-MM-DD format. */
  referenceDate: string;
  /** Forecast span label (e.g., "2025-2029"). */
  forecastWindow: string;
  primarySystem: string;
  secondarySystem: string;
  gridOrientation: string;
  normalizationRule: string;
  /** Unique localStorage key per subject so multiple dossiers never collide. */
  storageKey: string;
  /** Application label written into exported JSON journal backups. */
  exportAppName: string;
  /** Default filename for exported JSON reflections (must end in `.json`). */
  backupFilename: string;
  /** Heirloom footer disclaimer (recommended <= 260 chars per language). */
  disclaimer: LocalizedText;
}

/**
 * Core subject identity and fixed natal/naming anchors.
 * Drives dynamic calculations, control ribbon labels, and chart headers.
 */
export interface SubjectProfile {
  /** Full unaccented birth certificate name (UPPERCASE, e.g., "SURNAME MIDDLE GIVEN"). */
  birthName: string;
  /** Daily operating name (UPPERCASE, e.g., "PREFERRED SURNAME"). */
  dailyName: string;
  /** Compact tag shown inside 3x3 grid overlay cells (max 6 chars, e.g., "GIVEN"). */
  dailyShortTag: string;
  /** Birth date in ISO YYYY-MM-DD format. */
  birthDate: string;
  /** Display birth date in Vietnamese DD/MM/YYYY format. */
  birthDateVi: string;
  /** Calendar birth month (1–12). */
  birthMonth: number;
  /** Calendar birth day (1–31). */
  birthDay: number;
  /** Four-digit birth year (e.g., 1980). */
  birthYear: number;
  /** Reduced birth year compound (e.g., "18/9"). */
  birthYearReduced: string;
  /** Short birthday label for UI legends (e.g., en: "May 14", vi: "14/05"). */
  birthdayShort: LocalizedText;
  gender: string;
  /** Current chronological age at `meta.referenceDate`. */
  currentAge: number;
  /** Primary Life Path horizontal compound shown in control ribbon (e.g., "29/11/2"). */
  lifePathHorizontal: string;
  /** Primary Life Path component compound shown in control ribbon (e.g., "20/2"). */
  lifePathComponent: string;
  /** Short label used inside floating glossary popovers (max 22 chars, e.g., "Subject's Chart:"). */
  chartLabelShort: LocalizedText;
  /** Full label used inside Glossary Drawer entries (max 34 chars, e.g., "In Subject's Chart:"). */
  chartLabelLong: LocalizedText;
  /** Life-stage integration heading shown on Big Six cards (max 28 chars). */
  lifeStageIntegrationLabel: LocalizedText;
}

/** Initial interactive state defaults calibrated to the subject's chart. */
export interface ReportDefaults {
  /** Initial cell digit (1–9) selected in the 3x3 Pythagorean Grid. */
  selectedGridDigit: number;
  /** Initial Master Number key (must match a key in `mastersAndKarmic.masters`). */
  selectedMaster: string;
  /** Initial age on the Lifespan Timeline scrubber (0 to `temporal.maxAge`). */
  selectedAge: number;
  /** Initial year selected on the multi-year trajectory chart. */
  selectedTrajYear: number;
}

/** Per-page metadata for the 9-chapter hash router, top nav, and Folio Directory. */
export interface ReportPageMeta {
  id: PageId;
  /** Two-digit chapter index ("01"–"09"). */
  num: string;
  /** Top navigation short label (max 14 chars to fit single-row desktop nav). */
  navEn: string;
  navVi: string;
  /** Full page/chapter title for directory cards and chapter pager (max 34 chars). */
  en: string;
  vi: string;
  /** Brief one-line directory description (max 90 chars to keep 2-line card parity). */
  descEn: string;
  descVi: string;
}

/** Single letter row in the Pythagorean + Chaldean letter breakdown tables. */
export interface LetterTableEntry {
  position: number;
  wordIndex: number;
  word: string;
  /** Single uppercase A–Z letter. */
  letter: string;
  type: LetterType;
  /** Pythagorean value (1–9). */
  pythagorean: number;
  /** Chaldean phonetic value (1–8). */
  chaldean: number;
  plane: PlaneName;
  mode: ModeName;
}

export interface LetterTables {
  birthName: LetterTableEntry[];
  dailyName: LetterTableEntry[];
}

/** Executive Hero portrait copy (supports inline `.term-link` HTML buttons & `<strong>`). */
export interface HeroCopy {
  /** Eyebrow kicker (max 65 chars). */
  kicker: string;
  /** Display headline (max 56 chars for crisp 1–2 line Playfair Display wrapping). */
  title: string;
  /** Subtitle line (max 105 chars). */
  subtitle: string;
  /** Opening paragraph (HTML allowed for inline `.term-link` glossary triggers). */
  p1: string;
  /** Second paragraph (HTML allowed). */
  p2: string;
  /** Closing synthesis paragraph (HTML allowed). */
  p3: string;
}

export interface MatrixCellBadge {
  /** Compact numeric compound badge (max 24 chars to avoid table column overflow). */
  label: string;
  /** Key referencing `auditEntries`. */
  auditId: string;
  tone: AccentTone;
}

export interface SignatureMatrixRow {
  id: string;
  /** Row label (max 28 chars). */
  metricEn: string;
  metricVi: string;
  natal: MatrixCellBadge | null;
  birth: MatrixCellBadge | null;
  daily: MatrixCellBadge | null;
  /** Highlights the row with subtle gilded resonance styling. */
  resonance?: boolean;
  /** Concise synthesis note (max 110 chars). */
  synthesisEn: string;
  synthesisVi: string;
}

/** Data powering the Signature Resonance Connector SVG in Section 01. */
export interface ResonanceConnectorConfig {
  ariaLabel: string;
  bannerTitle: LocalizedText;
  bannerBody: LocalizedText;
  /** Left box micro-label (max 26 chars to fit 196px SVG box). */
  leftLabel: LocalizedText;
  /** Left box headline value (max 14 chars). */
  leftValue: string;
  /** Center medallion number (max 4 chars). */
  centerBadge: string;
  /** Right box micro-label (max 26 chars to fit 196px SVG box). */
  rightLabel: LocalizedText;
  /** Right box headline value (max 14 chars). */
  rightValue: string;
}

export interface OverviewConfig {
  resonanceConnector: ResonanceConnectorConfig;
}

export type BigSixInteractiveType =
  | 'lifepath-toggle'
  | 'talent-slider'
  | 'vowel-highlight'
  | 'resonance-link'
  | 'pair-pill'
  | 'activated-meter';

export interface TalentSliderConfig {
  /** Left spectrum label (max 24 chars). */
  leftLabel: string;
  /** Right spectrum label (max 24 chars). */
  rightLabel: string;
  ariaLabel: string;
  lowReadout: LocalizedText;
  midReadout: LocalizedText;
  highReadout: LocalizedText;
}

export interface BigSixCopy {
  /** Card kicker (max 48 chars). */
  kicker: string;
  /** Card title (max 34 chars). */
  title: string;
  /** Main prose summary (HTML allowed for `.term-link` & `<strong>`). */
  summary: string;
  /** Light expression paragraph (recommended <= 180 chars). */
  light: string;
  /** Shadow watch-out paragraph (recommended <= 180 chars). */
  shadow: string;
  /** Mature integration guidance (recommended <= 180 chars). */
  integration: string;
}

export interface BigSixCardItem {
  id: string;
  auditId: string;
  auditIdAlt?: string;
  tone: AccentTone;
  interactiveType: BigSixInteractiveType;
  /** Life Path only: horizontal compound (e.g., "29/11/2"). */
  displayHoriz?: string;
  /** Life Path only: component compound (e.g., "20/2"). */
  displayComp?: string;
  /** Life Path only: vertical compound (e.g., "20/2"). */
  displayVert?: string;
  /** Non-Life Path cards: birth or left-hand badge value (max 16 chars). */
  birthVal?: string;
  /** Non-Life Path cards: daily or right-hand badge value (max 16 chars). */
  dailyVal?: string;
  /** Optional interactive strip data per `interactiveType`. */
  sliderConfig?: TalentSliderConfig;
  vowelStripLabel?: LocalizedText;
  resonanceStripText?: LocalizedText;
  activationStripLeft?: LocalizedText;
  activationStripRight?: LocalizedText;
  /** Percentage width (0–100) for `activated-meter`. */
  activationPct?: number;
  en: BigSixCopy;
  vi: BigSixCopy;
}

export type DigitMap = Record<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9, number>;

export interface KarmicLessonItem {
  digit: number;
  en: { title: string; desc: string; comp: string };
  vi: { title: string; desc: string; comp: string };
}

export interface PlaneOrModeRow {
  key: string;
  /** Row label (max 24 chars to fit SVG left gutter). */
  labelEn: string;
  labelVi: string;
  birthPct: number;
  birthSum: string;
  birthCount: number;
  dailyPct: number;
  dailySum: string;
  dailyCount: number;
  color: AccentTone;
}

export interface CulturalLensEntry {
  /** Short button label (max 34 chars). */
  labelEn: string;
  labelVi: string;
  /** Compact button label for workbench segmented control (max 30 chars). */
  btnEn: string;
  btnVi: string;
  /** Which letter row (`'birth'` or `'daily'`) gets highlighted for `special` filter. */
  targetName: 'birth' | 'daily';
  /** 1-based letter positions highlighted as Cornerstone / Capstone / 1st Vowel. */
  specialPositions: number[];
  cornerstone: string;
  firstVowel: string;
  capstone: string;
  /** Narrative commentary (HTML allowed). */
  en: string;
  vi: string;
}

export interface DeepNameSubCard {
  id: string;
  auditId: string;
  en: { kicker: string; title: string; body: string };
  vi: { kicker: string; title: string; body: string };
}

export interface EtymologyItem {
  word: string;
  hanViet: string;
  letters: string;
  rawRoot: string;
  en: string;
  vi: string;
}

export interface NameVariantRow {
  signature: string;
  roleEn: string;
  roleVi: string;
  pythExpr: string;
  pythSu: string;
  pythPers: string;
  chaldean: string;
  effectEn: string;
  effectVi: string;
  highlight?: boolean;
}

export interface DeepNameSectionData {
  subtitle: LocalizedText;
  /** Label for Chaldean divergence filter button (e.g., "Chaldean Divergences (R·S·T)"). */
  divergentFilterLabel: LocalizedText;
  /** Birth row summary stats (e.g., "12 letters (5V · 7C)"). */
  birthRowSummary: LocalizedText;
  birthRowBadge: string;
  /** Daily row summary stats (e.g., "8 letters (4V · 4C · 50/50 Symmetry)"). */
  dailyRowSummary: LocalizedText;
  dailyRowBadge: string;
  /** Inclusion chart meta line & SVG legend labels. */
  inclusionMetaLine: LocalizedText;
  inclusionLegendBirth: LocalizedText;
  inclusionLegendDaily: LocalizedText;
  /** Planes & Modes takeaway paragraph below SVG. */
  planesTakeaway: LocalizedText;
  /** Karmic lessons card heading (e.g., "Karmic Lessons (2, 8) — Structural Compensation Audit"). */
  karmicLessonsHeading: LocalizedText;
  baseline: DigitMap;
  birthInclusion: DigitMap;
  dailyInclusion: DigitMap;
  birthHiddenPassion: number[];
  dailyHiddenPassion: number[];
  birthElevated: number[];
  dailyElevated: number[];
  karmicLessons: KarmicLessonItem[];
  planes: PlaneOrModeRow[];
  modes: PlaneOrModeRow[];
  culturalLenses: {
    cultural: CulturalLensEntry;
    literal: CulturalLensEntry;
    daily: CulturalLensEntry;
  };
  etymologyHeading?: LocalizedText;
  etymologySubtitle?: LocalizedText;
  etymology?: EtymologyItem[];
  variantsHeading?: LocalizedText;
  variantsSubtitle?: LocalizedText;
  variantsWarning?: LocalizedText;
  nameVariants?: NameVariantRow[];
  subCards: DeepNameSubCard[];
}

export interface GridCellData {
  natal: number;
  birthAdded: number;
  dailyAdded: number;
  plane: 'Mental' | 'Emotional' | 'Practical';
  en: { title: string; natalDesc: string; overlayDesc: string };
  vi: { title: string; natalDesc: string; overlayDesc: string };
}

export interface GridArrowData {
  /** Arrow code (e.g., "2-5-8", "1-5-9", "1-2-3"). */
  id: string;
  /** Exact 3 digits along the line from start cell to end cell. */
  cells: [number, number, number];
  /** True if present in natal birthdate alone; false if unlocked by name overlay. */
  alwaysActive: boolean;
  /** Accent color for the SVG vector stroke. */
  tone: AccentTone;
  en: { name: string; desc: string };
  vi: { name: string; desc: string };
}

export interface GridLoadReliefMetric {
  /** Bar row heading (max 38 chars to fit 440px SVG). */
  label: LocalizedText;
  /** Starting count (under birth name overlay). */
  fromCount: number;
  /** Relieved count (under daily name overlay). */
  toCount: number;
  /** Scale ceiling for bar width normalization (e.g., 4). */
  maxCount: number;
  /** Right-side status label (e.g., "4× → 2× (Balanced)"). */
  readout: LocalizedText;
  fromTone: AccentTone;
  toTone: AccentTone;
}

export interface LoShuCellItem {
  cell: number;
  display: string;
  noteEn?: string;
  noteVi?: string;
}

export interface KuaDirectionItem {
  code: 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW';
  dirEn: string;
  dirVi: string;
  star: string;
  starSubEn: string;
  starSubVi: string;
  useEn: string;
  useVi: string;
  auspicious: boolean;
  rank?: number;
}

export interface LoShuSectionData {
  heading: LocalizedText;
  subtitle: LocalizedText;
  mulankLabel: LocalizedText;
  bhagyankLabel: LocalizedText;
  kuaBadge: LocalizedText;
  kuaFormula: string;
  birthPillarLabel: LocalizedText;
  synergySummary: LocalizedText;
  completePlaneLabel: LocalizedText;
  emptyPlaneLabel: LocalizedText;
  cells: Record<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9, LoShuCellItem>;
  directions: KuaDirectionItem[];
  spatialNote: LocalizedText;
}

export interface GridSectionData {
  subtitle: LocalizedText;
  svgFooter: LocalizedText;
  arrowsCardHeading: LocalizedText;
  arrowsAbsenceBadge: LocalizedText;
  loadGaugeHeading: LocalizedText;
  loadGaugeSummary: LocalizedText;
  loadReliefMetrics: GridLoadReliefMetric[];
  cells: Record<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9, GridCellData>;
  arrows: GridArrowData[];
  loShu?: LoShuSectionData;
}

export interface MasterNumberGuidance {
  /** Compound notation (e.g., "11/2", "22/4"). */
  compound: string;
  /** Grounded single-digit root (e.g., 6). */
  root: number;
  auditId: string;
  tone: AccentTone;
  /** Short archetype label for selector button (max 16 chars). */
  shortLabel: LocalizedText;
  en: {
    name: string;
    locations: string;
    lowTitle: string;
    lowGuidance: string;
    midTitle: string;
    midGuidance: string;
    highTitle: string;
    highGuidance: string;
  };
  vi: {
    name: string;
    locations: string;
    lowTitle: string;
    lowGuidance: string;
    midTitle: string;
    midGuidance: string;
    highTitle: string;
    highGuidance: string;
  };
}

export interface KarmicDebtCard {
  compound: string;
  tierEn: string;
  tierVi: string;
  auditId: string;
  en: { archetype: string; locations: string; body: string };
  vi: { archetype: string; locations: string; body: string };
}

export interface MastersAndKarmicData {
  subtitle: LocalizedText;
  /** Ordered list of Master keys shown in the voltage dial segmented selector. */
  masterOrder: string[];
  masters: Record<string, MasterNumberGuidance>;
  natalAuditHeading: LocalizedText;
  natalAuditBody: LocalizedText;
  karmicDebts: KarmicDebtCard[];
}

export interface TransitLetterUnit {
  letter: string;
  /** Duration in years (Pythagorean value 1–9). */
  value: number;
}

export interface TransitConfig {
  /** Physical, Mental, Spiritual sequences under cultural naming order. */
  cultural: {
    label: LocalizedText;
    physical: TransitLetterUnit[];
    mental: TransitLetterUnit[];
    spiritual: TransitLetterUnit[];
  };
  /** Physical, Mental, Spiritual sequences under literal document order. */
  literal: {
    label: LocalizedText;
    physical: TransitLetterUnit[];
    mental: TransitLetterUnit[];
    spiritual: TransitLetterUnit[];
  };
}

export interface TimelineSpanItem {
  id: number;
  start: number;
  end: number;
  /** Compact numeric label inside SVG bar (max 10 chars). */
  num: string;
  years?: string;
  formula?: string;
  isKarmic?: boolean;
  /** Highlights this bar in the SVG lane (e.g., currently active chapter or repeating challenge). */
  isHighlight?: boolean;
  nameEn?: string;
  nameVi?: string;
  descEn: string;
  descVi: string;
}

export interface EssenceWindowRow {
  age: number;
  span: string;
  essence: string;
  isMaster?: boolean;
  isKarmic?: boolean;
  titleEn: string;
  titleVi: string;
  descEn: string;
  descVi: string;
}

export interface TimelinePreset {
  age: number;
  en: string;
  vi: string;
}

export interface TemporalSectionData {
  kicker: LocalizedText;
  subtitle: LocalizedText;
  /** Upper bound of the age scrubber and timeline SVG (e.g., 74). */
  maxAge: number;
  /** Tick marks along the top axis of the lifespan timeline SVG. */
  ageTicks: number[];
  /** Highlighted Essence window start age on Lane 4 of timeline SVG. */
  essenceBandStartAge: number;
  /** Highlighted Essence window end age on Lane 4 of timeline SVG. */
  essenceBandEndAge: number;
  /** Short monospace label inside Lane 4 Essence highlight bar (max 12 chars). */
  essenceBandLabel: string;
  /** Label inside the pre-window bar of Lane 4. */
  preEssenceBarLabel: LocalizedText;
  /** Heading & note for the progressive Essence table below the spotlight card. */
  essenceTableHeading: LocalizedText;
  essenceTableNote: LocalizedText;
  presets: TimelinePreset[];
  transitConfig: TransitConfig;
  periods: TimelineSpanItem[];
  pinnacles: TimelineSpanItem[];
  challenges: TimelineSpanItem[];
  essenceWindow: EssenceWindowRow[];
}

export interface RollingYearRow {
  year: number;
  ageTurning: number;
  uy: string;
  uyRoot: number;
  pyComp: string;
  pyHoriz: string;
  pyRoot: number;
  ageDigit?: string;
  ageDigitFormula?: string;
  essence: string;
  en: { theme: string; focus: string; watchOut: string };
  vi: { theme: string; focus: string; watchOut: string };
}

export interface FocusMonthItem {
  /** Calendar month 1–12. */
  m: number;
  nameEn: string;
  nameVi: string;
  formula: string;
  pm: string;
  pmRoot: number;
  isMaster?: boolean;
  isKarmic?: boolean;
  isBirthday?: boolean;
  um11: string;
  um2: string;
  tags: string[];
  themeEn: string;
  themeVi: string;
  actionEn: string;
  actionVi: string;
  watchEn: string;
  watchVi: string;
}

export interface CalendarJumpPreset {
  /** `'today'` or ISO `'YYYY-MM-DD'`. */
  value: string;
  label: LocalizedText;
}

export interface MonthFilterOption {
  id: string;
  label: LocalizedText;
}

export interface DailyGuidanceEntry {
  en: { title: string; aff: string; prompt: string };
  vi: { title: string; aff: string; prompt: string };
}

export interface IcsMilestoneEvent {
  uid: string;
  /** Start date in YYYYMMDD format. */
  dtStart: string;
  /** End date (next day) in YYYYMMDD format. */
  dtEnd: string;
  summary: LocalizedText;
  description: LocalizedText;
}

export interface ForecastSectionData {
  kicker: LocalizedText;
  title: LocalizedText;
  /** First selectable year in the real-time calendar (e.g., 2025). */
  windowStartYear: number;
  /** Last selectable year in the real-time calendar (e.g., 2030). */
  windowEndYear: number;
  /** Primary focus year for the 12-month navigator & .ics export (e.g., 2026). */
  focusYear: number;
  trajectoryHeading: LocalizedText;
  trajectoryLegendPY: LocalizedText;
  trajectoryLegendUY: LocalizedText;
  focusMonthsHeading: LocalizedText;
  focusMonthFilters: MonthFilterOption[];
  calendarPresets: CalendarJumpPreset[];
  icsButtonLabel: LocalizedText;
  icsFilename: string;
  icsProdId: string;
  icsCalendarName: LocalizedText;
  icsUidPrefix: string;
  icsMilestones: IcsMilestoneEvent[];
  rollingTrajectory: RollingYearRow[];
  monthlyFocus: FocusMonthItem[];
  /** Personalized daily guidance keyed by root (1–9) and Master codes (11, 22). */
  dailyGuidance: Record<number, DailyGuidanceEntry>;
}

export interface ChaldeanCompoundItem {
  num: string;
  nameEn: string;
  nameVi: string;
  whereEn: string;
  whereVi: string;
  cheiroEn: string;
  cheiroVi: string;
  goodmanEn: string;
  goodmanVi: string;
}

export interface ChaldeanSectionData {
  subtitle: LocalizedText;
  comparisonBanner: {
    birthBannerSuffix: LocalizedText;
    dailyBannerSuffix: LocalizedText;
    summaryHeader: LocalizedText;
    /** Compact summary readout (max 18 chars to fit 214px SVG box). */
    summaryValue: string;
    summarySubtext: LocalizedText;
    /** Optional word break index in daily name for subtle visual gap in SVG. */
    dailyWordBreakIndex?: number;
  };
  compounds: ChaldeanCompoundItem[];
}

export interface ParadoxItem {
  id: string;
  numbers: string;
  en: { title: string; friction: string; strategy: string };
  vi: { title: string; friction: string; strategy: string };
}

export interface PlaybookDomainItem {
  id: string;
  en: { title: string; summary: string; checks: string[] };
  vi: { title: string; summary: string; checks: string[] };
}

export interface PlaybookSectionData {
  paradoxMasteryLabel: LocalizedText;
  journalPlaceholder: LocalizedText;
  paradoxes: ParadoxItem[];
  domains: PlaybookDomainItem[];
}

export interface AuditEntry {
  titleEn: string;
  titleVi: string;
  showLetters?: 'birth' | 'daily' | 'both';
  steps: string[];
  noteEn: string;
  noteVi: string;
}

/** Subject-specific glossary cross-reference attached to a universal glossary term ID. */
export interface GlossarySubjectNote {
  /** Optional subject-specific formula line overriding the generic glossary formula. */
  formula?: string;
  en: string;
  vi: string;
}

/** Complete single-source-of-truth report dataset for any subject. */
export interface ReportData {
  documentMeta: DocumentMeta;
  meta: ReportMeta;
  subject: SubjectProfile;
  defaults: ReportDefaults;
  pages: ReportPageMeta[];
  letterTables: LetterTables;
  hero: { en: HeroCopy; vi: HeroCopy };
  overview: OverviewConfig;
  signatureMatrix: SignatureMatrixRow[];
  bigSix: BigSixCardItem[];
  deepName: DeepNameSectionData;
  grid: GridSectionData;
  mastersAndKarmic: MastersAndKarmicData;
  temporal: TemporalSectionData;
  forecast: ForecastSectionData;
  chaldean: ChaldeanSectionData;
  playbook: PlaybookSectionData;
  auditEntries: Record<string, AuditEntry>;
  glossarySubjectNotes: Record<string, GlossarySubjectNote>;
}

/** Generic, reusable UI chrome labels shared across all subjects (zero subject data). */
export interface UiStrings {
  topBar: {
    mathAudit: LocalizedText;
    glossary: LocalizedText;
    themeToggleTitle: LocalizedText;
  };
  controlRibbon: {
    perspectiveLabel: LocalizedText;
    allLayers: LocalizedText;
    birthPrefix: LocalizedText;
    dailyPrefix: LocalizedText;
    lifePathMethodLabel: LocalizedText;
    horizontalPrefix: LocalizedText;
    componentPrefix: LocalizedText;
  };
  common: {
    inspectCalculationTitle: LocalizedText;
    inspectCalculationBtn: LocalizedText;
    auditMathBtn: LocalizedText;
    bilingualCardAria: string;
    pageWord: LocalizedText;
    previousPage: LocalizedText;
    nextPage: LocalizedText;
    returnToCover: LocalizedText;
    pageOf: { enPrefix: string; enSep: string; viPrefix: string; viSep: string };
    ageWord: LocalizedText;
    yearWord: LocalizedText;
    turningAge: LocalizedText;
    exactMatch: LocalizedText;
  };
  overview: {
    todayAlignment: LocalizedText;
    personalDay: LocalizedText;
    personalMonth: LocalizedText;
    personalYear: LocalizedText;
    activeEssence: LocalizedText;
    openDailyCompass: LocalizedText;
    matrixTitle: LocalizedText;
    natalPrefix: LocalizedText;
    matrixHint: LocalizedText;
    colMetric: LocalizedText;
    colNatal: LocalizedText;
    colSynthesis: LocalizedText;
    folioKicker: LocalizedText;
    folioTitle: LocalizedText;
  };
  blueprint: {
    kicker: LocalizedText;
    title: LocalizedText;
    subtitle: LocalizedText;
    activeMethod: LocalizedText;
    verticalPrefix: LocalizedText;
    lightExpression: LocalizedText;
    shadowWatchOuts: LocalizedText;
  };
  nameShift: {
    kicker: LocalizedText;
    title: LocalizedText;
    filterAll: LocalizedText;
    filterVowels: LocalizedText;
    filterConsonants: LocalizedText;
    filterSpecial: LocalizedText;
    selectedTile: LocalizedText;
    cornerstone: LocalizedText;
    firstVowel: LocalizedText;
    capstone: LocalizedText;
    inclusionTitle: LocalizedText;
    inclusionAuditBtn: string;
    shortNameBaseline: LocalizedText;
    lessonMicroTag: LocalizedText;
    planesModesTitle: LocalizedText;
    planesModesSub: LocalizedText;
    tabPlanes: LocalizedText;
    tabModes: LocalizedText;
  };
  grid: {
    kicker: LocalizedText;
    title: LocalizedText;
    natalOnlyPrefix: LocalizedText;
    cellKickerPrefix: LocalizedText;
    planeWord: LocalizedText;
    natalCountLabel: LocalizedText;
    plusBirthLabel: LocalizedText;
    overlayEffectLabel: LocalizedText;
    activeBadge: LocalizedText;
    unlockViaNameBadge: LocalizedText;
    planeAxisLabels: { en: [string, string, string]; vi: [string, string, string] };
    birthAddedTag: string;
  };
  karmicMasters: {
    kicker: LocalizedText;
    title: LocalizedText;
    voltageWord: LocalizedText;
    activeChartLocations: LocalizedText;
    balancedMark: LocalizedText;
    rootAnchorPrefix: LocalizedText;
    highOctavePrefix: LocalizedText;
    balancedSynthesis: LocalizedText;
    psychologicalMastery: LocalizedText;
  };
  timeline: {
    title: LocalizedText;
    activeChapterKicker: LocalizedText;
    periodLabel: LocalizedText;
    pinnacleLabel: LocalizedText;
    challengeLabel: LocalizedText;
    essenceLabel: LocalizedText;
    activeLetterTransits: LocalizedText;
    physShort: LocalizedText;
    mentShort: LocalizedText;
    spirShort: LocalizedText;
    yrShort: LocalizedText;
    colAge: LocalizedText;
    colSpan: LocalizedText;
    colPhysical: LocalizedText;
    colMental: LocalizedText;
    colSpiritual: LocalizedText;
    colEssence: LocalizedText;
    colTheme: LocalizedText;
    lanePeriods: LocalizedText;
    lanePinnacles: LocalizedText;
    laneChallenges: LocalizedText;
    laneEssence: LocalizedText;
  };
  calendar: {
    clickYearHint: LocalizedText;
    strategicFocus: LocalizedText;
    primaryWatchOut: LocalizedText;
    universalYear: LocalizedText;
    universalMonthShort: LocalizedText;
    birthdayPortalSuffix: LocalizedText;
    birthdayLegendSuffix: LocalizedText;
    masterDayLegend: LocalizedText;
    dailyReflectionPrompt: LocalizedText;
    watchOutLabel: LocalizedText;
    weekdays: { en: string[]; vi: string[] };
    monthsEn: string[];
    monthPrefixVi: string;
    pyShort: LocalizedText;
    pmShort: LocalizedText;
    pdShort: LocalizedText;
    udShort: LocalizedText;
    horizontalShort: LocalizedText;
    icsToast: LocalizedText;
  };
  chaldean: {
    kicker: LocalizedText;
    title: LocalizedText;
    lensGoodman: LocalizedText;
    lensCheiro: LocalizedText;
    matrixTitle: LocalizedText;
    inspectAuditBtn: LocalizedText;
  };
  playbook: {
    kicker: LocalizedText;
    title: LocalizedText;
    subtitle: LocalizedText;
    creativeTension: LocalizedText;
    reflectionSummary: LocalizedText;
  };
  footer: {
    exportJson: LocalizedText;
    importJson: LocalizedText;
    printDossier: LocalizedText;
    exportToast: LocalizedText;
    importSuccessToast: LocalizedText;
    importErrorToast: LocalizedText;
  };
  drawers: {
    methodTransparency: LocalizedText;
    glossarySearchPlaceholder: LocalizedText;
    glossaryEmpty: LocalizedText;
    deepDiveBtn: LocalizedText;
    mobileOpenAudit: LocalizedText;
    mobileOpenGlossary: LocalizedText;
  };
}

declare global {
  interface Window {
    REPORT_DATA?: ReportData;
    UI_STRINGS?: UiStrings;
    DOSSIER_GLOSSARY?: unknown;
    DOSSIER_ENGINE?: unknown;
    DOSSIER_VISUALS?: unknown;
  }
}
