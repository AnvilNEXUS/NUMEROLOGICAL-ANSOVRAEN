/* ==========================================================================
   src/data/reportData.ts — Single Source of Truth for Subject Report Data
   Subject: NGUYEN THI KIEU AN · Daily Name: AN (Born 1995-06-11, Female)
   100% audited calculations · Bilingual English (EN) & Cultured Vietnamese (VI)
   ========================================================================== */

import type { ReportData } from './reportSchema';

export const REPORT_DATA: ReportData = {
  documentMeta: {
    pageTitle: 'NGUYEN THI KIEU AN · AN — The Illuminated Numerological Dossier & Life Compass',
    metaDescription:
      'An interactive bilingual (English / Vietnamese) Modern Pythagorean and Chaldean numerological dossier, real-time cosmic calendar, and life compass for Nguyen Thi Kieu An (An).',
    brandTitle: 'Kieu An · AN',
    brandAriaLabel: 'Nguyen Thi Kieu An Numerological Dossier Home',
    shortTitleSuffix: 'KIEU AN — Numerological Dossier'
  },

  meta: {
    schemaVersion: '1.0.0',
    referenceDate: '2026-12-31',
    forecastWindow: '2025-2030',
    primarySystem: 'Modern Pythagorean (Hans Decoz / Matthew Oliver Goodwin)',
    secondarySystem: 'Chaldean (Cheiro / Linda Goodman) & Lo Shu / Kua 1 Feng Shui',
    gridOrientation: 'Pythagorean Birth Chart (David A. Phillips: Top 3-6-9, Mid 2-5-8, Bottom 1-4-7)',
    normalizationRule: 'Vietnamese diacritics stripped; Y in NGUYEN treated as Vowel (uyê diphthong) with Y=Consonant variant audited.',
    storageKey: 'nguyen_thi_kieu_an_illuminated_dossier_v1',
    exportAppName: 'Nguyen Thi Kieu An Illuminated Numerological Dossier',
    backupFilename: 'Nguyen_Thi_Kieu_An_Reflections_Backup.json',
    disclaimer: {
      en: 'This illuminated numerological dossier is crafted as a structured symbolic framework for self-reflection, creative strategy, and rhythmic pacing—never deterministic fortune-telling, medical, or financial advice.',
      vi: 'Hồ sơ Thần số học này được biên soạn như một hệ khung biểu tượng phục vụ sự tự chiêm nghiệm, chiến lược sự nghiệp và cân bằng nhịp sống cho Kiều An—không mang tính bói toán định mệnh, y khoa hay tư vấn tài chính.'
    }
  },

  subject: {
    birthName: 'NGUYEN THI KIEU AN',
    dailyName: 'AN',
    dailyShortTag: 'AN',
    birthDate: '1995-06-11',
    birthDateVi: '11/06/1995',
    birthMonth: 6,
    birthDay: 11,
    birthYear: 1995,
    birthYearReduced: '24/6',
    birthdayShort: { en: 'Jun 11', vi: '11/06' },
    gender: 'Female',
    currentAge: 31,
    lifePathHorizontal: '32/5',
    lifePathComponent: '23/5',
    chartLabelShort: { en: 'Kieu An’s Chart:', vi: 'Hồ sơ Kiều An:' },
    chartLabelLong: { en: 'In Nguyen Thi Kieu An’s Chart:', vi: 'Trong Hồ Sơ Kiều An:' },
    lifeStageIntegrationLabel: { en: '2027 Inflection (Age 31+):', vi: 'Bước Ngoặt 2027 (Tuổi 31+):' }
  },

  defaults: {
    selectedGridDigit: 4,
    selectedMaster: '11',
    selectedAge: 31,
    selectedTrajYear: 2027
  },

  pages: [
    {
      id: 'overview',
      num: '01',
      navEn: 'Overview',
      navVi: 'Tổng quan',
      en: 'Overview & Signature',
      vi: 'Tổng Quan & Chữ Ký',
      descEn: 'Executive portrait, live daily alignment & Signature Matrix.',
      descVi: 'Chân dung tổng quan, nhịp hôm nay & Ma trận Chữ ký.'
    },
    {
      id: 'blueprint',
      num: '02',
      navEn: 'Big Six',
      navVi: 'Lục Trụ',
      en: 'The Big Six Blueprint',
      vi: 'Lục Trụ Cốt Lõi',
      descEn: 'Life Path 23/5, Master 11/2 Birthday, Expression 13/4 & Maturity 9.',
      descVi: 'Đường Đời 23/5, Ngày Sinh 11/2, Sứ Mệnh 13/4 & Trưởng Thành 9.'
    },
    {
      id: 'name-shift',
      num: '03',
      navEn: 'Name Shift',
      navVi: 'Cấu trúc Tên',
      en: 'Deep Name Architecture',
      vi: 'Cấu Trúc Tên Chuyên Sâu',
      descEn: '15-letter workbench, Inclusion 1–9, Planes, AN/KIEU AN/NGUYEN AN.',
      descVi: 'Bàn soi 15 chữ cái, Tần suất 1–9, Mặt phẳng & AN / KIEU AN / NGUYEN AN.'
    },
    {
      id: 'grid',
      num: '04',
      navEn: '3×3 Grid',
      navVi: 'Biểu đồ 3×3',
      en: 'Pythagorean 3×3 & Lo Shu',
      vi: 'Lưới 3×3 & Lo Shu Kua 1',
      descEn: 'Phillips 3×3 Determination Arrow, lone missing 4 & Kua 1 Feng Shui.',
      descVi: 'Mũi tên Quyết tâm 1–5–9, ô khuyết duy nhất số 4 & Phong thủy Kua 1.'
    },
    {
      id: 'karmic-masters',
      num: '05',
      navEn: 'Masters',
      navVi: 'Số Chủ đạo',
      en: 'Master Dial & Karmic Audit',
      vi: 'Bậc Thầy & Nợ Nghiệp',
      descEn: 'Master 11/2 & 22/4 Voltage Dial and 13/4 · 16/7 · 14/5 growth keys.',
      descVi: 'Đồng hồ điện áp 11/2 · 22/4 & chìa khóa chuyển hóa 13/4 · 16/7 · 14/5.'
    },
    {
      id: 'timeline',
      num: '06',
      navEn: 'Timeline',
      navVi: 'Vận trình',
      en: 'Lifespan Timeline',
      vi: 'Dòng Thời Gian Cuộc Đời',
      descEn: 'Age 0–72 scrubber, 2027 Productive 11/2 pivot & Letter Transits.',
      descVi: 'Thanh tuổi 0–72, bước ngoặt 2027 vào chu kỳ 11/2 & Chuyển vận chữ cái.'
    },
    {
      id: 'calendar',
      num: '07',
      navEn: 'Calendar',
      navVi: 'Lịch 2027',
      en: 'Calendar & 2027 Compass',
      vi: 'Lịch Vận Trình & 2027',
      descEn: 'Real-time 2025–2030 calendar, PY 9→1 launch & .ics milestone export.',
      descVi: 'Lịch thực tế 2025–2030, cú hích Năm Cá Nhân 9→1 & xuất lịch mốc .ics.'
    },
    {
      id: 'chaldean',
      num: '08',
      navEn: 'Chaldean',
      navVi: 'Chaldean',
      en: 'East-Meets-West Chaldean',
      vi: 'Lăng Kính Chaldean',
      descEn: '55→10/1 Wheel of Fortune, AN Venus 6 invariance & NGUYEN AN contrast.',
      descVi: 'Số hợp 55→10/1, tính bất biến AN (6) & đối chiếu NGUYEN AN 31/4.'
    },
    {
      id: 'playbook',
      num: '09',
      navEn: 'Playbook',
      navVi: 'Cẩm nang',
      en: 'Playbook & Private Journal',
      vi: 'Cẩm Nang & Nhật Ký',
      descEn: 'Four creative paradoxes, grounding the 4 & 2027 quarterly roadmap.',
      descVi: 'Bốn nghịch lý sáng tạo, neo vững số 4 & lộ trình 4 quý năm 2027.'
    }
  ],

  letterTables: {
    birthName: [
      { position: 1, wordIndex: 1, word: 'NGUYEN', letter: 'N', type: 'Consonant', pythagorean: 5, chaldean: 5, plane: 'Mental', mode: 'Vacillating' },
      { position: 2, wordIndex: 1, word: 'NGUYEN', letter: 'G', type: 'Consonant', pythagorean: 7, chaldean: 3, plane: 'Mental', mode: 'Grounded' },
      { position: 3, wordIndex: 1, word: 'NGUYEN', letter: 'U', type: 'Vowel', pythagorean: 3, chaldean: 6, plane: 'Intuitive', mode: 'Vacillating' },
      { position: 4, wordIndex: 1, word: 'NGUYEN', letter: 'Y', type: 'Vowel', pythagorean: 7, chaldean: 1, plane: 'Intuitive', mode: 'Vacillating' },
      { position: 5, wordIndex: 1, word: 'NGUYEN', letter: 'E', type: 'Vowel', pythagorean: 5, chaldean: 5, plane: 'Physical', mode: 'Creative' },
      { position: 6, wordIndex: 1, word: 'NGUYEN', letter: 'N', type: 'Consonant', pythagorean: 5, chaldean: 5, plane: 'Mental', mode: 'Vacillating' },
      { position: 7, wordIndex: 2, word: 'THI', letter: 'T', type: 'Consonant', pythagorean: 2, chaldean: 4, plane: 'Emotional', mode: 'Vacillating' },
      { position: 8, wordIndex: 2, word: 'THI', letter: 'H', type: 'Consonant', pythagorean: 8, chaldean: 5, plane: 'Mental', mode: 'Vacillating' },
      { position: 9, wordIndex: 2, word: 'THI', letter: 'I', type: 'Vowel', pythagorean: 9, chaldean: 1, plane: 'Emotional', mode: 'Creative' },
      { position: 10, wordIndex: 3, word: 'KIEU', letter: 'K', type: 'Consonant', pythagorean: 2, chaldean: 2, plane: 'Intuitive', mode: 'Creative' },
      { position: 11, wordIndex: 3, word: 'KIEU', letter: 'I', type: 'Vowel', pythagorean: 9, chaldean: 1, plane: 'Emotional', mode: 'Creative' },
      { position: 12, wordIndex: 3, word: 'KIEU', letter: 'E', type: 'Vowel', pythagorean: 5, chaldean: 5, plane: 'Physical', mode: 'Creative' },
      { position: 13, wordIndex: 3, word: 'KIEU', letter: 'U', type: 'Vowel', pythagorean: 3, chaldean: 6, plane: 'Intuitive', mode: 'Vacillating' },
      { position: 14, wordIndex: 4, word: 'AN', letter: 'A', type: 'Vowel', pythagorean: 1, chaldean: 1, plane: 'Mental', mode: 'Creative' },
      { position: 15, wordIndex: 4, word: 'AN', letter: 'N', type: 'Consonant', pythagorean: 5, chaldean: 5, plane: 'Mental', mode: 'Vacillating' }
    ],
    dailyName: [
      { position: 1, wordIndex: 1, word: 'AN', letter: 'A', type: 'Vowel', pythagorean: 1, chaldean: 1, plane: 'Mental', mode: 'Creative' },
      { position: 2, wordIndex: 1, word: 'AN', letter: 'N', type: 'Consonant', pythagorean: 5, chaldean: 5, plane: 'Mental', mode: 'Vacillating' }
    ]
  },

  hero: {
    en: {
      kicker: 'Illuminated Numerological Dossier · Born June 11, 1995 (Sunday)',
      title: 'The Unchained Visionary Building Stone Foundations',
      subtitle: 'Age 31 crossing the 2026–2027 multi-cycle threshold · Modern Pythagorean, Chaldean & Lo Shu Kua 1 Compass',
      p1: 'Born on Sunday, June 11, 1995, <strong>NGUYEN THI KIEU AN</strong> carries one of numerology’s most electric creative tensions: an intensely freedom-loving, quick-minded <button type="button" class="term-link" data-term="life-path">Life Path 23/5</button> (Royal Star of the Lion) amplified by a high-sensitivity <button type="button" class="term-link" data-term="birthday">Master 11/2 Birthday</button> and a five-fold <button type="button" class="term-link" data-term="hidden-passion">Hidden Passion 5</button>—paired directly with a lifelong mandate to build enduring mastery through <button type="button" class="term-link" data-term="expression">Expression 13/4</button> and doubled <strong>Challenge 4</strong>, despite having zero <strong>4</strong>s in either her birthdate or her 15-letter name.',
      p2: 'Answering daily to <strong>AN</strong> (`A = 1`, `N = 5`) is a remarkably intelligent energetic counterweight: it achieves 100% <button type="button" class="term-link" data-term="cross-system-invariance">cross-system invariance</button> across Pythagorean and Chaldean tables, directly supplies the nurturing <strong>6</strong> vibration absent from her full birth name (<button type="button" class="term-link" data-term="karmic-lessons">Karmic Lesson 6</button>), softens her composed <strong>16/7</strong> first impression with agile <strong>5</strong> charm, and activates a daily <strong>Master 11/2 Maturity resonance</strong> (`5 + 6 = 11`).',
      p3: 'Standing at age 31 on <strong>December 31, 2026</strong>, she is crossing a once-in-a-generation convergence: stepping from <strong>Personal Year 9</strong> into a bold <strong>Personal Year 1 (2027)</strong> inside a collective <strong>Master 11/2 Universal Year</strong>, launching her 27-year <strong>Master 11/2 Productive Cycle (2027–2053)</strong> and her second consecutive <strong>Pinnacle 8 (2027–2035)</strong>—anchored inside a warm 4-year <strong>Essence 15/6 plateau (Ages 31–34)</strong>.'
    },
    vi: {
      kicker: 'Hồ Sơ Thần Số Học Khai Sáng · Sinh ngày 11/06/1995 (Chủ Nhật)',
      title: 'Nhà Kiến Tạo Tự Do Mang Đôi Cánh Trực Giác',
      subtitle: 'Tuổi 31 tại bước ngoặt đa chu kỳ 2026–2027 · La bàn Pythagoras, Chaldean & Lo Shu Kua 1',
      p1: 'Sinh ngày Chủ Nhật 11/06/1995, <strong>Nguyễn Thị Kiều An</strong> sở hữu một trong những nhịp căng sáng tạo sắc nét nhất của Thần số học: tinh thần khao khát tự do, linh hoạt và sắc sảo của <button type="button" class="term-link" data-term="life-path">Số Đường Đời 23/5</button> kết hợp cùng <button type="button" class="term-link" data-term="birthday">Ngày Sinh Bậc Thầy 11/2</button> giàu trực giác và <button type="button" class="term-link" data-term="hidden-passion">Đam Mê Ẩn Giấu 5</button> xuất hiện tới 5 lần—nhưng lại mang <button type="button" class="term-link" data-term="expression">Số Sứ Mệnh 13/4</button> và hai lần <strong>Thử Thách 4</strong> đòi hỏi nền móng kỷ luật bền vững, dù cả ngày sinh lẫn 15 chữ cái tên khai sinh đều hoàn toàn khuyết số <strong>4</strong>.',
      p2: 'Tên gọi hằng ngày <strong>AN</strong> (`A = 1`, `N = 5`) là lớp cân bằng năng lượng cực kỳ tinh tế: đạt <button type="button" class="term-link" data-term="cross-system-invariance">tính bất biến 100%</button> ở cả hai hệ Pythagoras và Chaldean, bơm trực tiếp tần số <strong>6</strong> ấm áp đang khuyết trong tên khai sinh (<button type="button" class="term-link" data-term="karmic-lessons">Bài Học Nghiệp Quả 6</button>), làm mềm nét điềm đạm kín đáo của Nhân Cách <strong>16/7</strong> bằng sức hút linh hoạt số <strong>5</strong>, đồng thời kích hoạt tần số cộng hưởng <strong>Bậc Thầy 11/2</strong> (`5 + 6 = 11`).',
      p3: 'Ở tuổi 31 vào ngày <strong>31/12/2026</strong>, Kiều An đang đứng ngay ngưỡng giao thoa hiếm có: khép lại <strong>Năm Cá Nhân 9</strong> để mở ra <strong>Năm Cá Nhân 1 (2027)</strong> trong lòng <strong>Năm Thế Giới Bậc Thầy 11/2</strong>, chính thức bước vào <strong>Giai Đoạn Kiến Tạo 27 năm mang số 11/2 (2027–2053)</strong> và <strong>Đỉnh Cao 8 thứ hai liên tiếp (2027–2035)</strong>—được nâng đỡ êm ấm bởi 4 năm liền <button type="button" class="term-link" data-term="essence-cycle">Chu Kỳ Tinh Chất 15/6 (Tuổi 31–34)</button>.'
    }
  },

  overview: {
    resonanceConnector: {
      ariaLabel: 'AN Daily Name Resonances: Filling Karmic Lesson 6 and Activating Master 11/2',
      bannerTitle: {
        en: 'Dual Resonance of Daily Name AN:',
        vi: 'Cộng Hưởng Kép Của Tên Gọi AN:'
      },
      bannerBody: {
        en: 'AN (A=1, N=5 → 6) directly fills the missing 6 in NGUYEN THI KIEU AN across both Pythagorean & Chaldean systems, while Life Path 5 + AN (6) activates Master 11/2—mirroring her Birthday 11/2 and 2027 Productive Cycle 11/2!',
        vi: 'Tên AN (A=1, N=5 → 6) bù đắp trực tiếp con số 6 bị khuyết trong NGUYEN THI KIEU AN ở cả hai hệ Đông–Tây, đồng thời Đường Đời 5 + AN (6) kích hoạt Bậc Thầy 11/2—đồng điệu hoàn toàn với Ngày Sinh 11/2 và Giai Đoạn 11/2 bắt đầu từ 2027!'
      },
      leftLabel: { en: 'DAILY OVERLAY · AN', vi: 'TÊN THƯỜNG GỌI · AN' },
      leftValue: 'Venus 6 · 100%',
      centerBadge: '11',
      rightLabel: { en: 'BIRTHDAY & 2027 CYCLE', vi: 'NGÀY SINH & CHU KỲ 2027' },
      rightValue: 'Master 11/2'
    }
  },

  signatureMatrix: [
    {
      id: 'lifepath',
      metricEn: 'Life Path',
      metricVi: 'Số Đường Đời',
      natal: { label: '23/5 · 32/5 · 14/5', auditId: 'life-path', tone: 'indigo' },
      birth: null,
      daily: null,
      synthesisEn: 'Royal Star 23/5 catalyst (Master 11 kept); consensus Root 5 across all 4 methods',
      synthesisVi: 'Ngôi sao 23/5 lôi cuốn (giữ Bậc Thầy 11); cả 4 cách tính đều quy về gốc 5'
    },
    {
      id: 'birthday',
      metricEn: 'Birthday / Attitude',
      metricVi: 'Ngày Sinh / Thái Độ',
      natal: { label: '11/2 Master · Sun 17/8', auditId: 'birthday-sun', tone: 'indigo' },
      birth: null,
      daily: null,
      resonance: true,
      synthesisEn: 'High-voltage intuitive radar (11/2) paired with executive Sun Attitude (17/8)',
      synthesisVi: 'Trực giác nhạy bén Bậc Thầy 11/2 song hành cùng khí chất bản lĩnh 17/8'
    },
    {
      id: 'expression',
      metricEn: 'Expression (Destiny)',
      metricVi: 'Số Sứ Mệnh',
      natal: null,
      birth: { label: '76/13/4 (KD 13)', auditId: 'expression-birth', tone: 'terracotta' },
      daily: { label: '6 (Venus · Pure)', auditId: 'expression-daily', tone: 'jade' },
      resonance: true,
      synthesisEn: 'Builder’s no-shortcuts mandate (13/4); daily AN supplies missing Karmic Lesson 6',
      synthesisVi: 'Sứ mệnh kiến tạo bền bỉ không đi đường tắt (13/4); tên AN bù khuyết số 6'
    },
    {
      id: 'soulurge',
      metricEn: 'Soul Urge (Vowels)',
      metricVi: 'Số Linh Hồn',
      natal: null,
      birth: { label: '24/6 (Y=V) · 26/8', auditId: 'soul-birth', tone: 'gold' },
      daily: { label: '1 (A · Decisive)', auditId: 'soul-daily', tone: 'jade' },
      synthesisEn: 'Warm aesthetic sanctuary (24/6; Y=C yields 26/8); AN adds bold 1 initiative',
      synthesisVi: 'Nội tâm yêu cái đẹp và hòa hợp (24/6; Y=Phụ âm ra 26/8); AN thêm xung lực số 1'
    },
    {
      id: 'personality',
      metricEn: 'Personality (Consonants)',
      metricVi: 'Số Nhân Cách',
      natal: null,
      birth: { label: '16/7 (34/7) · 14/5', auditId: 'personality-birth', tone: 'terracotta' },
      daily: { label: '5 (N · Magnetic)', auditId: 'personality-daily', tone: 'jade' },
      synthesisEn: 'Poised, observant 16/7 first impression softened into breezy, approachable 5 via AN',
      synthesisVi: 'Vẻ ngoài điềm tĩnh kín đáo 16/7 được tên AN làm mềm thành nét duyên số 5 cởi mở'
    },
    {
      id: 'maturity',
      metricEn: 'Maturity Number',
      metricVi: 'Số Trưởng Thành',
      natal: null,
      birth: { label: '36/9 (Surfacing)', auditId: 'maturity-birth', tone: 'gold' },
      daily: { label: '11/2 Activation', auditId: 'maturity-daily', tone: 'indigo' },
      resonance: true,
      synthesisEn: 'Freedom (5) + Craft (4) ripens into humanitarian 9; LP 5 + AN 6 echoes Master 11/2',
      synthesisVi: 'Tự do (5) + Kỷ luật (4) chín thành tầm nhìn số 9; 5 + AN (6) cộng hưởng Bậc Thầy 11/2'
    },
    {
      id: 'balance',
      metricEn: 'Balance / Rational Thought',
      metricVi: 'Cân Bằng / Tư Duy Lý Trí',
      natal: null,
      birth: { label: 'Bal 10/1 · Habit 15/6', auditId: 'balance-rt', tone: 'gold' },
      daily: { label: 'RT 17/8 (AN) · 18/9', auditId: 'balance-rt', tone: 'jade' },
      synthesisEn: 'Independent crisis focus (10/1); strategic 17/8 reasoning (AN) & 18/9 (KIEU AN)',
      synthesisVi: 'Ứng biến tự chủ (10/1); tư duy chiến lược 17/8 (AN) & tầm nhìn rộng 18/9 (KIEU AN)'
    },
    {
      id: 'cycles',
      metricEn: '2026–2027 Inflection',
      metricVi: 'Bước Ngoặt 2026–2027',
      natal: { label: 'Prod 11/2 · Pin 8 · Ch 4', auditId: 'temporal-cycles', tone: 'indigo' },
      birth: { label: 'Essence 15/6 (31–34)', auditId: 'essence-cycle', tone: 'gold' },
      daily: { label: '2026 PY 9 → 2027 PY 1', auditId: 'forecast-cycles', tone: 'jade' },
      synthesisEn: 'Major multi-cycle pivot: PY 1 in Master UY 11/2 launching 27-yr 11/2 Productive era',
      synthesisVi: 'Bước ngoặt lớn: Năm CN 1 trong Năm TG 11/2, mở đầu 27 năm Giai đoạn Kiến tạo 11/2'
    },
    {
      id: 'chaldean',
      metricEn: 'Chaldean & Feng Shui',
      metricVi: 'Chaldean & Kua 1',
      natal: { label: 'Kua 1 (Water · East)', auditId: 'chaldean-audit', tone: 'indigo' },
      birth: { label: '55 → 10/1 (46/37)', auditId: 'chaldean-audit', tone: 'gold' },
      daily: { label: 'AN 6 (100% Match)', auditId: 'chaldean-audit', tone: 'jade' },
      synthesisEn: 'Birth 55→10/1 Wheel of Fortune; AN invariant Venus 6; KIEU AN 20/2; NGUYEN AN 31/4',
      synthesisVi: 'Tên khai sinh 55→10/1 Bánh Xe Vận Mệnh; AN bất biến số 6; NGUYEN AN 31/4 vs 11/2'
    }
  ],

  bigSix: [
    {
      id: 'life-path',
      auditId: 'life-path',
      tone: 'indigo',
      interactiveType: 'lifepath-toggle',
      displayHoriz: '32/5',
      displayComp: '23/5',
      displayVert: '2012/5',
      en: {
        kicker: '01 · Natal Axis · 1995-06-11',
        title: 'Life Path Number',
        summary: 'Preserving her Master 11 day in <button type="button" class="term-link" data-term="horizontal-vs-component">component reduction</button> (`6 + 11 + 6`) yields <strong>23/5</strong>—the charismatic Royal Star of the Lion—while straight horizontal summation yields <strong>32/5</strong> and vertical addition gives <strong>2012/5</strong> (note: reducing day 11→2 before summing yields a <strong>14/5</strong> methodological artifact). All four methods converge on Root <strong>5</strong>.',
        light: 'Electrifying curiosity, verbal poise, rapid learning through direct experience, cultural agility, and doors opening through authentic charm and networking.',
        shadow: 'Restlessness, allergy to micromanagement, shiny-object scattering across too many exciting starts, or slipping into impatience when routines drag.',
        integration: 'Entering 2027 (PY 1), treat structure not as a cage but as the launchpad that protects your 5 freedom and multiplies your reach.'
      },
      vi: {
        kicker: '01 · Trục Ngày Sinh · 11/06/1995',
        title: 'Số Đường Đời',
        summary: 'Khi giữ nguyên Ngày Sinh Bậc Thầy 11 theo <button type="button" class="term-link" data-term="horizontal-vs-component">rút gọn từng phần</button> (`6 + 11 + 6`), Kiều An nhận số <strong>23/5</strong>—Ngôi sao Hoàng gia đầy duyên giao tiếp—còn cộng ngang ra <strong>32/5</strong> và cộng dọc ra <strong>2012/5</strong> (lưu ý: nếu rút gọn 11→2 trước khi cộng sẽ hiện biến thể <strong>14/5</strong>). Cả bốn cách đều hội tụ về Số Gốc <strong>5</strong>.',
        light: 'Trí tò mò sống động, giao tiếp cuốn hút, học cực nhanh qua trải nghiệm thực chiến, thích nghi xuất sắc và dễ mở cánh cửa cơ hội nhờ mạng lưới quan hệ.',
        shadow: 'Dễ chán việc lặp lại, dị ứng với sự kiểm soát vi mô, dễ ôm quá nhiều khởi đầu thú vị nhưng thiếu kiên nhẫn ở chặng hoàn thiện.',
        integration: 'Bước vào 2027 (Năm Cá Nhân 1), hãy xem kỷ luật là bệ phóng bảo vệ tự do số 5 chứ không phải chiếc lồng gò bó.'
      }
    },
    {
      id: 'expression',
      auditId: 'expression-birth',
      auditIdAlt: 'expression-daily',
      tone: 'terracotta',
      interactiveType: 'talent-slider',
      birthVal: '76/13/4',
      dailyVal: '6 (AN)',
      sliderConfig: {
        leftLabel: '13/4 · NGUYEN THI KIEU AN',
        rightLabel: '6 · Daily Name AN',
        ariaLabel: 'Expression Spectrum 13/4 Craft to 6 Warmth',
        lowReadout: {
          en: 'Leaning 13/4 (Deep systems, craft & durable execution)',
          vi: 'Ưu tiên 13/4 (Hệ thống chắc chắn, thi công bền bỉ)'
        },
        midReadout: {
          en: 'Balanced 13/4 ↔ 6 (Structured craft delivered with warm human grace)',
          vi: 'Giao hòa 13/4 ↔ 6 (Nền móng vững vàng kết hợp sự ấm áp tinh tế)'
        },
        highReadout: {
          en: 'Leaning 6 (Relational trust, beauty & approachable magnetism)',
          vi: 'Ưu tiên số 6 (Gắn kết tin cậy, thẩm mỹ và sức hút gần gũi)'
        }
      },
      en: {
        kicker: '02 · Innate Toolkit · Full Name',
        title: 'Expression (Destiny) Number',
        summary: 'Both component (`5+1+1+6`) and straight addition (`76`) lock onto <button type="button" class="term-link" data-term="karmic-debts">Karmic Debt 13/4</button>: a strict rule against shortcuts that turns methodical daily craft into extraordinary, durable outcomes. Daily name <strong>AN</strong> (`6`) injects her missing <strong>6</strong> vibration—softening 4’s grit with Venusian warmth.',
        light: 'Systems architecture, practical problem-solving, dependable follow-through (13/4), paired with aesthetic warmth, client trust, and hospitality (AN 6).',
        shadow: 'Whenever 13/4 tries to wing it or cut corners, progress stalls and forces a redo; meanwhile AN’s 6 makes her magnetic but adds no 4 structure on its own.',
        integration: 'Use AN’s 6 grace to open doors and build loyal teams, then rely on deliberate checklists and weekly sprints to fulfill 13/4 craftsmanship.'
      },
      vi: {
        kicker: '02 · Bộ Công Cụ Bẩm Sinh · Họ Tên Đầy Đủ',
        title: 'Số Sứ Mệnh',
        summary: 'Cả cộng từng phần (`5+1+1+6`) lẫn cộng thẳng (`76`) đều chỉ đúng <button type="button" class="term-link" data-term="karmic-debts">Nợ Nghiệp 13/4</button>: quy luật nghiêm ngặt nói không với đường tắt, nhưng sẽ đền đáp bằng thành quả bền vững phi thường khi đi từng bước chắc chắn. Tên thường gọi <strong>AN</strong> (`6`) bơm trực tiếp năng lượng số <strong>6</strong> ấm áp đang thiếu trong tên khai sinh.',
        light: 'Tư duy hệ thống, năng lực biến ý tưởng thành sản phẩm thực tế bền vững (13/4), hòa quyện cùng gu thẩm mỹ tinh tế và sự tin cậy ấm áp (AN 6).',
        shadow: 'Mỗi khi 13/4 muốn làm nhanh hoặc đốt cháy giai đoạn, việc thường bị chững lại phải làm lại từ đầu; trong khi tên AN (6) tăng duyên nhưng không tự tạo kỷ luật số 4.',
        integration: 'Dùng sự ấm áp của AN (6) để kết nối khách hàng và cộng sự, còn lịch trình cố định và checklist ngắn là công cụ chinh phục 13/4.'
      }
    },
    {
      id: 'soul-urge',
      auditId: 'soul-birth',
      auditIdAlt: 'soul-daily',
      tone: 'gold',
      interactiveType: 'vowel-highlight',
      birthVal: '24/6 (42/6)',
      dailyVal: '1 (AN)',
      vowelStripLabel: {
        en: 'Birth Vowels (U·Y·E·I·I·E·U·A = 24/6 | Y=C: 26/8) → Daily Vowel (A = 1):',
        vi: 'Nguyên âm Khai sinh (U·Y·E·I·I·E·U·A = 24/6 | Y=PÂ: 26/8) → AN (A = 1):'
      },
      en: {
        kicker: '03 · Heart’s Desire · Vowels (Y = Vowel)',
        title: 'Soul Urge Number',
        summary: 'Under Vietnamese phonology (`Y` as vowel in `NGUYEN`’s `uyê` diphthong), her <button type="button" class="term-link" data-term="soul-urge">Soul Urge</button> is <strong>24/6</strong> (`42/6` raw)—a heart longing for beauty, loyalty, and a meaningful sanctuary on her own terms. (Decoz’s English `Y=Consonant` toggle reveals a secondary executive <strong>26/8</strong> hunger.) Daily vowel <strong>A (1)</strong> adds decisive spark.',
        light: 'Deep devotion to loved ones, refined aesthetic taste, emotional warmth, and building harmonious homes or brands where people truly feel cared for.',
        shadow: 'Because 6 is also a Karmic Lesson, she can swing between carrying too much emotional weight for others and pulling back abruptly when duty feels heavy.',
        integration: 'Let AN’s decisive 1 vowel protect clean relational boundaries—helping generously without self-sacrifice.'
      },
      vi: {
        kicker: '03 · Khát Vọng Nội Tâm · Nguyên Âm (Y = Nguyên Âm)',
        title: 'Số Linh Hồn',
        summary: 'Theo ngữ âm tiếng Việt (`Y` là nguyên âm trong vần đôi `uyê` của `NGUYEN`), <button type="button" class="term-link" data-term="soul-urge">Số Linh Hồn</button> là <strong>24/6</strong> (tổng thô `42/6`)—trái tim khao khát vẻ đẹp, sự gắn bó chân thành và một tổ ấm tự do theo cách riêng. (Biến thể Decoz `Y=Phụ âm` hé lộ thêm tham vọng tự chủ <strong>26/8</strong>.) Nguyên âm <strong>A (1)</strong> của tên AN tiếp thêm nét quyết đoán tiên phong.',
        light: 'Tấm lòng thủy chung, khiếu thẩm mỹ tinh tế, sự ấm áp và khát khao kiến tạo không gian sống hay thương hiệu nơi mọi người cảm thấy được trân trọng.',
        shadow: 'Vì 6 đồng thời là Bài học Nghiệp quả, đôi lúc dễ dao động giữa việc ôm quá nhiều lo toan cho người khác và rút lui đột ngột khi thấy nghĩa vụ nặng nề.',
        integration: 'Hãy mượn tia sáng quyết đoán của chữ A (1) trong tên AN để giữ ranh giới lành mạnh—yêu thương hết lòng mà không tự đánh mất mình.'
      }
    },
    {
      id: 'personality',
      auditId: 'personality-birth',
      auditIdAlt: 'personality-daily',
      tone: 'terracotta',
      interactiveType: 'resonance-link',
      birthVal: '16/7 (34/7)',
      dailyVal: '5 (AN)',
      resonanceStripText: {
        en: 'Outer Shift: Composed Birth Aura (16/7 | Y=C: 14/5) → Approachable Daily Charm AN (5)',
        vi: 'Chuyển Dịch Diện Mạo: Vẻ Điềm Tĩnh Kín Đáo (16/7 | Y=PÂ: 14/5) → Sức Hút Linh Hoạt AN (5)'
      },
      en: {
        kicker: '04 · Outer Persona · Consonants',
        title: 'Personality Number',
        summary: 'Before people know her well, her birth consonants project poised, observant, slightly private <strong>16/7</strong> (`34/7` straight; or <strong>14/5</strong> under `Y=Consonant`). Going daily by <strong>AN</strong> puts consonant <strong>N (5)</strong> right on the front porch—bringing her witty, adaptable Life Path 5 straight into first impressions.',
        light: 'Refined composure, sharp discernment, and understated intellectual elegance (7), effortlessly warmed by AN’s approachable wit and ease (5).',
        shadow: 'Component 16/7 warns against appearing overly guarded or hard to impress when feeling vulnerable; 14/5 cautions against restless over-promising.',
        integration: 'Use AN in social and client settings to invite instant rapport, then let your poised 7 discernment guide deep trust and strategic negotiations.'
      },
      vi: {
        kicker: '04 · Diện Mạo Bên Ngoài · Phụ Âm',
        title: 'Số Nhân Cách',
        summary: 'Trước khi thực sự thân thiết, các phụ âm khai sinh tạo nên ấn tượng <strong>16/7</strong> điềm đạm, sâu sắc và hơi kín kẽ (cộng thẳng `34/7`; hoặc <strong>14/5</strong> nếu `Y=Phụ âm`). Khi dùng tên <strong>AN</strong>, phụ âm <strong>N (5)</strong> đưa ngay nét duyên hoạt bát, tự nhiên của Đường Đời 5 ra mặt tiền giao tiếp.',
        light: 'Phong thái chững chạc, óc quan sát tinh tường và nét thanh lịch trí thức (7), được làm mềm duyên dáng bởi sự thân thiện, hóm hỉnh của số 5.',
        shadow: 'Nợ Nghiệp thành phần 16/7 nhắc tránh dựng lớp vỏ phòng thủ quá dày hay tỏ ra khó gần khi nhạy cảm; biến thể 14/5 nhắc tránh hứa hẹn theo cảm hứng.',
        integration: 'Dùng tên AN để mở kết nối tự nhiên và ấm áp ngay từ lần đầu, rồi giữ bản lĩnh quan sát sâu của số 7 trong đàm phán và chọn lọc cộng sự.'
      }
    },
    {
      id: 'birthday',
      auditId: 'birthday-sun',
      tone: 'indigo',
      interactiveType: 'pair-pill',
      birthVal: '11/2 Master',
      dailyVal: 'Sun 17/8',
      en: {
        kicker: '05 · Innate Sub-Talent · Born 11th (Sunday)',
        title: 'Master 11/2 Birthday & Sun 17/8',
        summary: 'Being born on the <strong>11th</strong> gifts her a true <button type="button" class="term-link" data-term="master-numbers">Master Number 11/2</button> right in her secondary talent position—a high-sensitivity intuitive antenna that reads a room in seconds—paired with an executive <button type="button" class="term-link" data-term="sun-attitude">Sun Attitude 17/8</button> (`6 + 11 = 17/8`).',
        light: 'Flashes of prescient insight, artistic taste, emotional diplomacy (11/2), backed by quiet authority, commercial instinct, and poise under pressure (17/8).',
        shadow: 'Nervous tension, overstimulation, and decision fatigue when Master 11 sensitivity collides with fast-moving Life Path 5 stimulation.',
        integration: 'Schedule non-negotiable quiet decompression daily—and trust your first calm intuitive read before overthinking it.'
      },
      vi: {
        kicker: '05 · Thiên Phú Bẩm Sinh · Sinh Ngày 11 (Chủ Nhật)',
        title: 'Ngày Sinh Bậc Thầy 11/2 & Thái Độ 17/8',
        summary: 'Sinh vào ngày <strong>11</strong> trao cho Kiều An <button type="button" class="term-link" data-term="master-numbers">Con Số Bậc Thầy 11/2</button> ngay ở vị trí tài năng cốt lõi—như chiếc ăng-ten trực giác đọc vị không gian chỉ trong vài giây—đi kèm <button type="button" class="term-link" data-term="sun-attitude">Số Thái Độ 17/8</button> (`6 + 11`) sắc sảo và bản lĩnh.',
        light: 'Những tia lóe sáng trực giác chuẩn xác, gu thẩm mỹ tinh nhạy, sự tinh tế trong đối nhân xử thế (11/2) cùng phong thái tự chủ, dám quyết đoán (17/8).',
        shadow: 'Căng thẳng thần kinh, quá tải kích thích và mệt mỏi khi ra quyết định nếu độ nhạy 11/2 bị cuốn theo tốc độ quá nhanh của Đường Đời 5.',
        integration: 'Hãy bảo vệ khoảng lặng tái tạo mỗi ngày và tin vào cảm nhận trực giác điềm tĩnh đầu tiên trước khi để lý trí suy diễn quá mức.'
      }
    },
    {
      id: 'maturity',
      auditId: 'maturity-birth',
      auditIdAlt: 'maturity-daily',
      tone: 'gold',
      interactiveType: 'activated-meter',
      birthVal: '36/9',
      dailyVal: '11/2 (AN)',
      activationPct: 55,
      activationStripLeft: {
        en: 'Age 31 · Emerging (30–35 Window)',
        vi: 'Tuổi 31 · Đang Khởi Mở (Ngưỡng 30–35)'
      },
      activationStripRight: {
        en: 'Peak 40s+ · 36/9 Vision',
        vi: 'Độ Chín 40+ · Tầm Nhìn 36/9'
      },
      en: {
        kicker: '06 · Emerging Horizon · LP 5 + Expr 4',
        title: 'Maturity Number (Surfacing Now)',
        summary: 'Combining Life Path (`5`) + Birth Expression (`4`) produces <button type="button" class="term-link" data-term="maturity">Maturity 36/9</button>—surfacing right now in her early thirties! Over the coming decade, the early tug-of-war between freedom (`5`) and discipline (`13/4`) matures into humanitarian mentorship and international creative impact. Meanwhile, LP `5` + Daily `AN` (`6`) activates a vivid <strong>11/2</strong> bridge.',
        light: 'Broad cultural compassion, wise mentorship, creative leadership that uplifts communities, and effortless integration of art with practical purpose.',
        shadow: 'Early-30s impatience to arrive instantly, or holding onto outdated 20s goals that have already outgrown their season.',
        integration: 'Use 2027 (PY 1 + Age Digit 9) to plant projects whose value reaches beyond personal milestones into lasting cultural or human impact.'
      },
      vi: {
        kicker: '06 · Chân Trời Trưởng Thành · ĐĐ 5 + SM 4',
        title: 'Số Trưởng Thành (Đang Khởi Mở)',
        summary: 'Cộng Đường Đời (`5`) + Sứ Mệnh (`4`) tạo nên <button type="button" class="term-link" data-term="maturity">Số Trưởng Thành 36/9</button>—bắt đầu trỗi dậy rõ nét ngay ở đầu tuổi 30! Trong thập kỷ tới, lực kéo giữa tự do (`5`) và kỷ luật (`13/4`) sẽ kết tinh thành tầm ảnh hưởng rộng mở, cố vấn và các dự án mang giá trị nhân văn. Đồng thời, ĐĐ `5` + tên `AN` (`6`) kích hoạt cầu nối <strong>11/2</strong> rạng rỡ.',
        light: 'Tầm nhìn rộng mở, sự bao dung chín chắn, khả năng dẫn dắt sáng tạo và tạo ra giá trị cộng hưởng vượt khỏi biên giới cá nhân.',
        shadow: 'Sự nóng vội muốn thấy kết quả toàn diện ngay ở đầu tuổi 30, hoặc còn lưu luyến những mục tiêu cũ của tuổi 20 đã hết duyên.',
        integration: 'Tận dụng 2027 (Năm Cá Nhân 1 · Chỉ số Tuổi 9) để gieo mầm những dự án vừa nuôi dưỡng tự do cá nhân vừa lan tỏa giá trị cộng đồng.'
      }
    }
  ],

  deepName: {
    subtitle: {
      en: 'Click any letter tile to inspect its Pythagorean, Chaldean, Plane & Mode signature—plus compare AN, KIEU AN, and NGUYEN AN.',
      vi: 'Nhấn vào từng ô chữ cái để xem giá trị Pythagoras, Chaldean, Mặt phẳng & Hành vi—đồng thời đối chiếu AN, KIEU AN và NGUYEN AN.'
    },
    divergentFilterLabel: {
      en: 'Chaldean Divergences (G·H·I·T·U·Y)',
      vi: 'Chữ Khác Chaldean (G·H·I·T·U·Y)'
    },
    birthRowSummary: {
      en: '15 letters (8V · 7C with Y=Vowel)',
      vi: '15 chữ cái (8 NÂ · 7 PÂ với Y=Nguyên âm)'
    },
    birthRowBadge: 'Expr 76/13/4 · SU 24/6 · Pers 16/7',
    dailyRowSummary: {
      en: '2 letters (1V · 1C · 50/50 Symmetry)',
      vi: '2 chữ cái (1 NÂ · 1 PÂ · Cân đối 50/50)'
    },
    dailyRowBadge: 'Expr 6 · SU 1 · Pers 5 · 100% Match',
    inclusionMetaLine: {
      en: 'Hidden Passion 5 (5× = 33.3%!) · Karmic Lessons: 4 & 6 · Subconscious Self: 7',
      vi: 'Đam mê Ẩn giấu 5 (5× = 33,3%!) · Bài học Nghiệp quả: 4 & 6 · Tiềm thức: 7'
    },
    inclusionLegendBirth: {
      en: 'NGUYEN THI KIEU AN (5× Peak!)',
      vi: 'NGUYEN THI KIEU AN (Đỉnh 5×!)'
    },
    inclusionLegendDaily: {
      en: 'AN (1 · 5 Crisp Overlay)',
      vi: 'AN (Lớp phủ 1 · 5 gọn sáng)'
    },
    planesTakeaway: {
      en: 'Birth name is Strong Mental (40.0%, 31/4) + Strong Intuitive (26.7%, 15/6) with high Vacillating flow (53.3%, Master 38/11) and just one Grounded letter (G, 6.7%). AN sharpens 100% Mental clarity (50% Creative / 50% Vacillating) while inviting deliberate external 4 routines.',
      vi: 'Tên khai sinh nổi trội Trí tuệ (40,0%, 31/4) + Trực giác (26,7%, 15/6), giàu nhịp Dao động (53,3%, Bậc Thầy 38/11) và chỉ có 1 chữ Vững chãi (G, 6,7%). Tên AN hội tụ 100% sự sáng rõ Trí tuệ (50% Sáng tạo / 50% Linh hoạt), nhắc nhở xây nề nếp số 4 chủ động.'
    },
    karmicLessonsHeading: {
      en: 'Karmic Lessons (4, 6) — Structural Compensation & Paradox Audit',
      vi: 'Bài Học Nghiệp Quả (4, 6) — Đối Chiếu Nghịch Lý & Bù Đắp'
    },
    baseline: { 1: 2, 2: 1, 3: 1, 4: 1, 5: 2, 6: 1, 7: 1, 8: 1, 9: 2 },
    birthInclusion: { 1: 1, 2: 2, 3: 2, 4: 0, 5: 5, 6: 0, 7: 2, 8: 1, 9: 2 },
    dailyInclusion: { 1: 1, 2: 0, 3: 0, 4: 0, 5: 1, 6: 0, 7: 0, 8: 0, 9: 0 },
    birthHiddenPassion: [5],
    dailyHiddenPassion: [1, 5],
    birthElevated: [2, 3, 5, 7],
    dailyElevated: [],
    karmicLessons: [
      {
        digit: 4,
        en: {
          title: 'Lesson 4 · The Master-Builder Paradox',
          desc: 'Zero 4s in BOTH her birthdate (1995-06-11) and 15-letter birth name—making budgets, rigid admin, and repetition feel draining early on, until she learns that reliable systems are what actually protect her 5 freedom.',
          comp: 'Directly trained by Expression 13/4, Doubled Challenge 4 (Ages 0–40), Mental Plane Sum 31/4 & 2030 PY 13/4 (22/4)'
        },
        vi: {
          title: 'Bài học 4 · Nghịch Lý Nhà Kiến Tạo',
          desc: 'Khuyết số 4 ở CẢ ngày sinh (11/06/1995) lẫn 15 chữ cái tên khai sinh—khiến quy trình lặp lại ban đầu dễ gây ngột ngạt, cho tới khi nhận ra hệ thống gọn gàng chính là thứ bảo vệ tự do số 5.',
          comp: 'Được rèn trực tiếp qua Sứ Mệnh 13/4, Thử Thách kép 4 (Tuổi 0–40), Tổng Trí tuệ 31/4 & Năm 2030 (13/4 · 22/4)'
        }
      },
      {
        digit: 6,
        en: {
          title: 'Lesson 6 · Boundaries in Devotion',
          desc: 'Zero 6 letters in NGUYEN THI KIEU AN alongside a warm 24/6 Soul Urge—teaching clean boundaries between generous care and over-responsibility so love feels spacious rather than heavy.',
          comp: 'Directly supplied daily by AN (Expression 6), Birth Month 6, Birth Year 24/6, Habit Challenge 15/6 & Essence 15/6 (Ages 31–34)'
        },
        vi: {
          title: 'Bài học 6 · Ranh Giới Trong Yêu Thương',
          desc: 'Khuyết chữ số 6 trong tên khai sinh nhưng lại mang Linh Hồn 24/6 ấm áp—dạy kỹ năng đặt ranh giới sáng rõ giữa quan tâm chân thành và ôm đồm quá sức.',
          comp: 'Được bù đắp trực tiếp mỗi ngày bởi tên AN (Sứ Mệnh 6), Tháng sinh 6, Năm sinh 24/6 & Tinh Chất 15/6 (Tuổi 31–34)'
        }
      }
    ],
    planes: [
      { key: 'mental', labelEn: 'Mental Plane (Strong)', labelVi: 'Mặt phẳng Trí tuệ (Mạnh)', birthPct: 40.0, birthSum: '31/4', birthCount: 6, dailyPct: 100.0, dailySum: '6', dailyCount: 2, color: 'indigo' },
      { key: 'intuitive', labelEn: 'Intuitive Plane (Strong)', labelVi: 'Mặt phẳng Trực giác (Mạnh)', birthPct: 26.7, birthSum: '15/6', birthCount: 4, dailyPct: 0.0, dailySum: '0', dailyCount: 0, color: 'gold' },
      { key: 'emotional', labelEn: 'Emotional Plane (Avg)', labelVi: 'Mặt phẳng Cảm xúc (TB)', birthPct: 20.0, birthSum: '20/2', birthCount: 3, dailyPct: 0.0, dailySum: '0', dailyCount: 0, color: 'terracotta' },
      { key: 'physical', labelEn: 'Physical Plane (Avg)', labelVi: 'Mặt phẳng Thể chất (TB)', birthPct: 13.3, birthSum: '10/1', birthCount: 2, dailyPct: 0.0, dailySum: '0', dailyCount: 0, color: 'jade' }
    ],
    modes: [
      { key: 'vacillating', labelEn: 'Vacillating (Adaptable)', labelVi: 'Dao động (Linh hoạt)', birthPct: 53.3, birthSum: '38/11', birthCount: 8, dailyPct: 50.0, dailySum: '5', dailyCount: 1, color: 'indigo' },
      { key: 'creative', labelEn: 'Creative (Initiating)', labelVi: 'Sáng tạo (Khởi xướng)', birthPct: 40.0, birthSum: '31/4', birthCount: 6, dailyPct: 50.0, dailySum: '1', dailyCount: 1, color: 'jade' },
      { key: 'grounded', labelEn: 'Grounded (Steady)', labelVi: 'Vững chãi (Kiên định)', birthPct: 6.7, birthSum: '7', birthCount: 1, dailyPct: 0.0, dailySum: '0', dailyCount: 0, color: 'terracotta' }
    ],
    culturalLenses: {
      cultural: {
        labelEn: 'Functional Vietnamese: AN (Primary) / KIEU AN',
        labelVi: 'Tên Gọi Việt: AN (Chính) / KIEU AN',
        btnEn: 'Vietnamese: AN / KIEU AN',
        btnVi: 'Tên Việt: AN / KIEU AN',
        targetName: 'birth',
        specialPositions: [10, 11, 14, 15],
        cornerstone: 'A (1) / K (2)',
        firstVowel: 'A (1) / I (9)',
        capstone: 'N (5)',
        en: 'Respecting Vietnamese Surname–Middle–Given order, given name <strong>AN</strong> opens with bold, independent Cornerstone & First Vowel <strong>A (1)</strong> (Growth <strong>6</strong>, Rational Thought <strong>17/8</strong>), while compound <strong>KIEU AN</strong> opens with intuitive Master-flavored <strong>K (2)</strong> and humanitarian First Vowel <strong>I (9)</strong> (Growth <strong>25/7</strong>, RT <strong>18/9</strong>). Both close on adaptable Capstone <strong>N (5)</strong>—finishing projects cleanly when variety and clear deadlines stay visible.',
        vi: 'Theo đúng cấu trúc Họ–Đệm–Tên Việt Nam, tên chính <strong>AN</strong> mở đầu bằng chữ đầu & nguyên âm đầu <strong>A (1)</strong> độc lập, chủ động (Tăng trưởng <strong>6</strong>, Tư duy Lý trí <strong>17/8</strong>); còn tên ghép <strong>KIEU AN</strong> mở bằng <strong>K (2)</strong> giàu trực giác và nguyên âm đầu <strong>I (9)</strong> nhân văn (Tăng trưởng <strong>25/7</strong>, Tư duy <strong>18/9</strong>). Cả hai đều khép lại bằng chữ cuối <strong>N (5)</strong> linh hoạt—hoàn tất xuất sắc nhất khi có mốc hạn rõ ràng.'
      },
      literal: {
        labelEn: 'Western Literal Parser Caveat: NGUYEN…AN',
        labelVi: 'Lưu Ý Máy Tính Phương Tây: NGUYEN…AN',
        btnEn: 'Literal: NGUYEN…AN',
        btnVi: 'Văn bản: NGUYEN…AN',
        targetName: 'birth',
        specialPositions: [1, 3, 15],
        cornerstone: 'N (5)',
        firstVowel: 'U (3)',
        capstone: 'N (5)',
        en: 'Naive Western calculators misread surname <strong>NGUYEN</strong> as the first name—yielding Cornerstone <strong>N (5)</strong>, First Vowel <strong>U (3)</strong>, Growth <strong>32/5</strong>, and Rational Thought <strong>16/7</strong>. While useful as an ancestral lineage undertone (the resourceful, expressive Nguyen heritage), personal behavioral analysis belongs strictly to <strong>AN</strong> and <strong>KIEU AN</strong>.',
        vi: 'Các công cụ phương Tây thường đọc nhầm họ <strong>NGUYEN</strong> thành tên chính—cho ra Chữ đầu <strong>N (5)</strong>, Nguyên âm đầu <strong>U (3)</strong>, Tăng trưởng <strong>32/5</strong> và Tư duy <strong>16/7</strong>. Đây chỉ nên xem là âm hưởng dòng tộc; phân tích cá nhân chuẩn xác cần bám sát tên gọi <strong>AN</strong> và <strong>KIEU AN</strong>.'
      },
      daily: {
        labelEn: 'Daily Signature: AN (vs. KIEU AN & NGUYEN AN)',
        labelVi: 'Chữ Ký Hằng Ngày: AN (đối chiếu KIEU AN & NGUYEN AN)',
        btnEn: 'Daily Overlay: AN',
        btnVi: 'Thường gọi: AN',
        targetName: 'daily',
        specialPositions: [1, 2],
        cornerstone: 'A (1)',
        firstVowel: 'A (1)',
        capstone: 'N (5)',
        en: 'In <strong>AN</strong> (`A1 + N5 = 6`), every single letter does double duty: <strong>A</strong> is both Cornerstone and First Vowel (decisive creative spark), <strong>N</strong> is Capstone (breezy finish), and their sum <strong>6</strong> fills Karmic Lesson 6! For deeper authority, <strong>KIEU AN</strong> vibrates at contemplative <strong>25/7</strong> (SU 9, Pers 7), while professional short name <strong>NGUYEN AN</strong> unlocks Pythagorean <strong>Master 11/2</strong> (`38/11`)—contrasted with Chaldean <strong>31/4</strong>.',
        vi: 'Trong tên <strong>AN</strong> (`A1 + N5 = 6`), hai chữ cái vận hành vô cùng tinh gọn: <strong>A</strong> vừa là chữ đầu vừa là nguyên âm đầu (khởi xướng quyết đoán), <strong>N</strong> là chữ cuối (uyển chuyển), và tổng <strong>6</strong> lấp đầy Bài học Nghiệp quả 6! Khi cần chiều sâu học thuật, <strong>KIEU AN</strong> mang rung động <strong>25/7</strong> (LH 9, NC 7); còn chữ ký <strong>NGUYEN AN</strong> mở khóa <strong>Bậc Thầy 11/2</strong> (`38/11`) ở Pythagoras—đối lập thú vị với <strong>31/4</strong> ở Chaldean.'
      }
    },
    subCards: [
      {
        id: 'bridges',
        auditId: 'bridges-audit',
        en: {
          kicker: 'Inner Harmonizers · Decoz Bridges',
          title: 'Bridge Numbers: LP–Expr (1) · SU–Pers (1 | 3) · LP–Bday (3)',
          body: '<button type="button" class="term-link" data-term="bridges">LP–Expression Bridge 1</button> (`|5−4|`) is crystal clear: take independent ownership of your daily systems so freedom (`5`) and craft (`13/4`) unite. <strong>SU–Personality Bridge 1</strong> (`|6−7|` under Y=Vowel; or <strong>3</strong> under Y=Consonant `|8−5|`) invites initiating warmth first rather than waiting behind 7 reserve. <strong>LP–Birthday Bridge 3</strong> (`|5−2|`) channels 11/2 intuition into joyful creative expression.'
        },
        vi: {
          kicker: 'Nhịp Cầu Dung Hòa · Chỉ Số Cầu Nối',
          title: 'Số Cầu Nối: ĐĐ–SM (1) · LH–NC (1 | 3) · ĐĐ–NS (3)',
          body: '<button type="button" class="term-link" data-term="bridges">Cầu Nối Đường Đời–Sứ Mệnh 1</button> (`|5−4|`) gửi thông điệp rất rõ: hãy tự chủ kiến tạo kỷ luật của riêng mình để tự do (`5`) và nền móng (`13/4`) hợp nhất. <strong>Cầu Nối Linh Hồn–Nhân Cách 1</strong> (`|6−7|` với Y=Nguyên âm; hoặc <strong>3</strong> với Y=Phụ âm) khuyên chủ động mở lời ấm áp trước thay vì chờ sau lớp vỏ số 7. <strong>Cầu Nối ĐĐ–NS 3</strong> (`|5−2|`) dẫn trực giác 11/2 thành tiếng nói sáng tạo.'
        }
      },
      {
        id: 'balance',
        auditId: 'balance-rt',
        en: {
          kicker: 'Stress-Response & Habit Anchor · Initials N-T-K-A',
          title: 'Balance 10/1 & Habit Challenge 15/6',
          body: 'Under acute pressure, <button type="button" class="term-link" data-term="balance">Balance 10/1</button> (`N5+T2+K2+A1 = 10/1`) urges decisive self-leadership rather than withdrawing into solitary brooding or impulsive overreaction. Meanwhile, her 15-letter name yields <strong>Habit Challenge 15/6</strong> (`6+3+4+2 = 15/6`): her deepest emotional anchor comes from beauty, loyal family/friends, and a peaceful home base.'
        },
        vi: {
          kicker: 'La Bàn Ứng Biến & Neo Thói Quen · N-T-K-A',
          title: 'Số Cân Bằng 10/1 & Điểm Neo Thói Quen 15/6',
          body: 'Khi đối mặt áp lực đột ngột, <button type="button" class="term-link" data-term="balance">Số Cân Bằng 10/1</button> (`N5+T2+K2+A1`) khuyên Kiều An giữ thế chủ động rõ ràng thay vì thu mình cô độc hay phản ứng bốc đồng. Trong khi đó, tổng 15 chữ cái tạo nên <strong>Điểm Neo Thói Quen 15/6</strong>: sự an tâm bền vững nhất luôn đến từ cái đẹp, những mối quan hệ trung thành và một không gian sống hài hòa.'
        }
      },
      {
        id: 'rational-thought',
        auditId: 'balance-rt',
        en: {
          kicker: 'Cognitive Architecture · Given Name + Day 11',
          title: 'Rational Thought: 17/8 (AN) · 18/9 (KIEU AN) · 16/7 (NGUYEN)',
          body: 'Using Vietnamese given name <strong>AN</strong> (`6 + 11 = 17/8`), her <button type="button" class="term-link" data-term="rational-thought">Rational Thought 17/8</button> thinks like a strategist—evaluating ROI, leverage, and structural outcomes rapidly. Under compound <strong>KIEU AN</strong> (`7 + 11 = 18/9`), cognition widens into visionary, empathetic <strong>9</strong> synthesis. Pair 8’s commercial clarity with 9’s big-hearted perspective.'
        },
        vi: {
          kicker: 'Cấu Trúc Tư Duy · Tên Gọi + Ngày Sinh 11',
          title: 'Tư Duy Lý Trí: 17/8 (AN) · 18/9 (KIEU AN) · 16/7 (NGUYEN)',
          body: 'Tính theo tên gọi chính <strong>AN</strong> (`6 + 11 = 17/8`), <button type="button" class="term-link" data-term="rational-thought">Tư Duy Lý Trí 17/8</button> vận hành cực kỳ chiến lược—đánh giá nhanh đòn bẩy, hiệu quả thực tế và cấu trúc vấn đề. Dưới tên ghép <strong>KIEU AN</strong> (`7 + 11 = 18/9`), tư duy mở rộng sang tầm nhìn nhân văn bao quát của số <strong>9</strong>. Kết hợp sự sắc bén số 8 với lòng thấu cảm số 9 tạo nên bản lĩnh lãnh đạo rất đẹp.'
        }
      },
      {
        id: 'subconscious-self',
        auditId: 'inclusion-audit',
        en: {
          kicker: 'Crisis Readiness · 9 − 2 Karmic Lessons (4, 6)',
          title: 'Subconscious Self: 7 (Calm Analytical Poise)',
          body: 'With 7 of 9 digits active in <strong>NGUYEN THI KIEU AN</strong>, her <button type="button" class="term-link" data-term="subconscious-self">Subconscious Self 7</button> brings rare poise in emergencies: instead of panicking, she steps back half a pace, reads the pattern calmly, and relies on her own keen mind. Remember to let trusted allies share the load once the initial storm settles.'
        },
        vi: {
          kicker: 'Bản Năng Ứng Biến · 9 − 2 Bài Học Nghiệp Quả (4, 6)',
          title: 'Số Tiềm Thức: 7 (Điềm Tĩnh Phân Tích)',
          body: 'Sở hữu 7 trên 9 chữ số trong tên khai sinh, <button type="button" class="term-link" data-term="subconscious-self">Số Tiềm Thức 7</button> mang lại sự bình tĩnh đáng nể khi gặp khủng hoảng: thay vì hoảng loạn, Kiều An lùi lại nửa bước, nhìn thấu bản chất vấn đề và tin vào trí tuệ sắc bén của mình. Chỉ cần nhớ chia sẻ bớt gánh nặng với người tin cậy sau khi cơn sóng qua đi.'
        }
      }
    ]
  },

  grid: {
    subtitle: {
      en: 'Phillips 3×3 (1995-06-11) · Natal 1–5–9 Determination Arrow · Full Name fills 2, 3, 7, 8 leaving ONLY 4 empty · Plus Lo Shu & Female Kua 1 (Water / East Group).',
      vi: 'Lưới Phillips 3×3 (11/06/1995) · Mũi tên Quyết tâm 1–5–9 · Tên khai sinh lấp đầy 2, 3, 7, 8 chỉ để trống duy nhất số 4 · Đối chiếu Lo Shu & Nữ Kua 1 (Thủy · Đông Tứ Mệnh).'
    },
    svgFooter: {
      en: 'Tap any cell for bilingual insight · One natal zero (06) sits outside grid · Lo Shu: 9–5–1 Complete, 4–3–8 Empty',
      vi: 'Nhấn từng ô để xem luận giải · Một số 0 (06) nằm ngoài lưới · Lo Shu: Đủ 9–5–1 (Ý chí), Trống 4–3–8 (Kế hoạch)'
    },
    arrowsCardHeading: {
      en: 'Arrows of Individuality & Lo Shu / Kua 1 Alignment',
      vi: 'Các Mũi Tên Cá Tính & Phong Thủy Lo Shu / Kua 1'
    },
    arrowsAbsenceBadge: {
      en: '0 Phillips Absence Arrows · Kua 1 (East)',
      vi: '0 Mũi Tên Trống (Phillips) · Kua 1 (Đông)'
    },
    loadGaugeHeading: {
      en: 'Grid Load Relief Gauge (NGUYEN THI KIEU AN → AN)',
      vi: 'Thước Giảm Tải Năng Lượng (Tên Khai Sinh → AN)'
    },
    loadGaugeSummary: {
      en: 'Overlaying her full 15-letter birth name populates 8 of 9 cells (only 4 empty) but pushes digit 5 to an intense 6× and digit 9 to 4×. Daily name AN keeps 1–5–9 Determination glowing while relieving 5 back to agile 2× and 9 back to balanced 2×.',
      vi: 'Chồng đủ 15 chữ cái tên khai sinh lấp đầy 8/9 ô (chỉ khuyết số 4) nhưng đẩy số 5 lên tới 6× quá tải và số 9 lên 4×. Tên thường gọi AN giữ sáng Mũi tên Quyết tâm 1–5–9 đồng thời hạ nhiệt số 5 về mức 2× linh hoạt và số 9 về 2× cân bằng.'
    },
    loadReliefMetrics: [
      {
        label: { en: 'Digit 5 Load (Restless Motion)', vi: 'Cường độ số 5 (Tự do / Biến động)' },
        fromCount: 6,
        toCount: 2,
        maxCount: 6,
        readout: { en: '6× → 2× (Agile & Centered)', vi: '6× → 2× (Linh hoạt, vững tâm)' },
        fromTone: 'terracotta',
        toTone: 'jade'
      },
      {
        label: { en: 'Digit 9 Load (Idealist Pressure)', vi: 'Cường độ số 9 (Áp lực Lý tưởng)' },
        fromCount: 4,
        toCount: 2,
        maxCount: 6,
        readout: { en: '4× → 2× (Grounded Vision)', vi: '4× → 2× (Lý tưởng thực tế)' },
        fromTone: 'gold',
        toTone: 'jade'
      }
    ],
    cells: {
      1: {
        natal: 3, birthAdded: 1, dailyAdded: 1, plane: 'Practical',
        en: { title: 'Digit 1 · Triple-1 Expressive Spark', natalDesc: 'Triple 1 (111 — 3×): Vivid verbal agility, quick wit, and abundant inner drive; can swing between charismatic storytelling and sudden quiet introspection.', overlayDesc: 'Both NGUYEN THI KIEU AN and AN add A (+1 → 4×), strengthening decisive voice—remember to pair quick speech with calm pauses.' },
        vi: { title: 'Số 1 · Bộ Ba 111 Hoạt Ngôn & Sắc Bén', natalDesc: 'Ba số 1 (111 — 3×): Khả năng diễn đạt sinh động, ứng biến nhanh và nội lực mạnh; đôi lúc chuyển nhịp giữa trò chuyện cuốn hút và lặng im suy ngẫm.', overlayDesc: 'Cả tên khai sinh và tên AN đều thêm chữ A (+1 → 4×), tăng sự quyết đoán—chỉ cần nhớ giữ nhịp thở điềm tĩnh khi tranh luận.' }
      },
      2: {
        natal: 0, birthAdded: 2, dailyAdded: 0, plane: 'Emotional',
        en: { title: 'Digit 2 · Unlocked Intuitive Sensitivity', natalDesc: 'Absent in raw birthdate digits (0×), yet powerfully carried by her Master 11/2 Birthday & Mulank 2 (Moon) in Lo Shu!', overlayDesc: 'NGUYEN THI KIEU AN adds T, K (+2 → 2×), activating balanced intuition and unlocking both the 1–2–3 Planner and 2–5–8 Emotional Balance Arrows.' },
        vi: { title: 'Số 2 · Trực Giác Được Đánh Thức', natalDesc: 'Không hiện trực tiếp trên chữ số rời ngày sinh (0×), nhưng được mang cực mạnh qua Ngày Sinh 11/2 và Mulank 2 (Mặt Trăng) trong Lo Shu!', overlayDesc: 'Tên khai sinh thêm T, K (+2 → 2×), cân bằng cảm xúc tinh tế và mở khóa cả Mũi tên Kế hoạch 1–2–3 lẫn Cân bằng Cảm xúc 2–5–8.' }
      },
      3: {
        natal: 0, birthAdded: 2, dailyAdded: 0, plane: 'Mental',
        en: { title: 'Digit 3 · Creative Ideation via Birth Name', natalDesc: 'Absent in birthdate (0×) and empty inside the Lo Shu 4–3–8 Thought/Planning Plane—inviting intentional creative synthesis.', overlayDesc: 'NGUYEN THI KIEU AN supplies U, U (+2 → 2×), unlocking the 3–6–9 Intellect, 1–2–3 Planner, and 3–5–7 Spirituality Arrows.' },
        vi: { title: 'Số 3 · Tia Sáng Ý Tưởng Từ Tên Khai Sinh', natalDesc: 'Khuyết ở ngày sinh (0×) và thuộc trục trống 4–3–8 (Kế hoạch) của Lo Shu—mời gọi sự rèn luyện chủ động khả năng hệ thống hóa ý tưởng.', overlayDesc: 'Tên khai sinh bổ sung hai chữ U (+2 → 2×), mở khóa liền ba mũi tên Trí tuệ (3–6–9), Kế hoạch (1–2–3) và Tâm linh (3–5–7).' }
      },
      4: {
        natal: 0, birthAdded: 0, dailyAdded: 0, plane: 'Practical',
        en: { title: 'Digit 4 · The Sole Remaining Empty Cell', natalDesc: 'Zero 4s in birthdate, birth name, AND daily name (0×)—her signature growth edge! Mirrors Lo Shu’s empty 4–3–8 Planning Plane and Karmic Lesson 4.', overlayDesc: 'Mastered deliberately through Expression 13/4, Doubled Challenge 4, Mental Plane sum 31/4, and her potent 2030 PY 13/4 (22/4) milestone.' },
        vi: { title: 'Số 4 · Ô Khuyết Duy Nhất Toàn Biểu Đồ', natalDesc: 'Trống số 4 ở cả ngày sinh, tên khai sinh lẫn tên gọi AN (0×)—chính là trục rèn luyện đắt giá nhất! Tương ứng trục trống 4–3–8 trong Lo Shu.', overlayDesc: 'Được bồi đắp chủ động qua Sứ Mệnh 13/4, Thử Thách kép 4, Tổng Trí tuệ 31/4 và cột mốc 2030 mang Năm Cá Nhân 13/4 (22/4).' }
      },
      5: {
        natal: 1, birthAdded: 5, dailyAdded: 1, plane: 'Emotional',
        en: { title: 'Digit 5 · Centered Axis of Freedom', natalDesc: 'Single 5 (1×) at the exact geometric center—anchoring emotional equilibrium, adaptability, and preventing any Phillips Arrow of Absence.', overlayDesc: 'NGUYEN THI KIEU AN floods cell 5 to 6× (extreme restlessness!). Daily AN adds just one N → 2×, restoring poised, focused agility.' },
        vi: { title: 'Số 5 · Trục Tâm Tự Do & Linh Hoạt', natalDesc: 'Một số 5 (1×) tọa ngay chính tâm lưới—giữ cân bằng cảm xúc, khả năng thích nghi và hóa giải hoàn toàn mọi Mũi tên Trống theo Phillips.', overlayDesc: 'Tên khai sinh đẩy ô 5 lên tận 6× (quá tải năng lượng di chuyển!). Tên AN chỉ thêm một chữ N → 2×, trả lại sự linh hoạt điềm tĩnh.' }
      },
      6: {
        natal: 1, birthAdded: 0, dailyAdded: 0, plane: 'Mental',
        en: { title: 'Digit 6 · Creative Heart Anchor', natalDesc: 'Single 6 (1×) from June (06): natural appreciation for beauty, loyal home life, and creative care without suffocating worry.', overlayDesc: 'Zero 6 letters appear in either name, yet AN totals 6 (Venus)—feeding this cell’s warmth indirectly every time her name is spoken.' },
        vi: { title: 'Số 6 · Điểm Neo Sáng Tạo & Tổ Ấm', natalDesc: 'Một số 6 (1×) từ tháng 06: khiếu thẩm mỹ tự nhiên, sự gắn kết gia đình và tình cảm ấm áp mà không bị lo âu vụn vặt.', overlayDesc: 'Cả hai tên không có chữ cái giá trị 6, nhưng tổng tên AN đúng bằng 6 (Sao Kim)—truyền hơi ấm nuôi dưỡng ô số 6 mỗi ngày.' }
      },
      7: {
        natal: 0, birthAdded: 2, dailyAdded: 0, plane: 'Practical',
        en: { title: 'Digit 7 · Discernment Unlocked by Name', natalDesc: 'Absent in natal birthdate (0×): wisdom is cultivated through conscious curiosity and direct experience rather than passive caution.', overlayDesc: 'NGUYEN THI KIEU AN adds G, Y (+2 → 2×), activating sharp analytical poise and unlocking the 3–5–7 Spirituality and 7–8–9 Activity Arrows.' },
        vi: { title: 'Số 7 · Minh Triết Khai Mở Từ Tên Khai Sinh', natalDesc: 'Khuyết ở ngày sinh (0×): trí tuệ trưởng thành từ trải nghiệm sống trực tiếp và tinh thần tự vấn tỉnh thức.', overlayDesc: 'Tên khai sinh thêm G, Y (+2 → 2×), đánh thức trực quan phân tích sắc sảo và mở Mũi tên Tâm linh (3–5–7) cùng Hoạt động (7–8–9).' }
      },
      8: {
        natal: 0, birthAdded: 1, dailyAdded: 0, plane: 'Emotional',
        en: { title: 'Digit 8 · Commercial Precision via H', natalDesc: 'Absent in raw birthdate digits (0×), yet vividly activated by her Attitude 17/8 and Doubled Pinnacle 8 (Ages 0–40)!', overlayDesc: 'Birth name letter H (+1 → 1×) anchors executive focus and completes the 2–5–8 Emotional Balance and 7–8–9 Activity Arrows.' },
        vi: { title: 'Số 8 · Bản Lĩnh Thực Thi Từ Chữ H', natalDesc: 'Khuyết trên lưới thô ngày sinh (0×), nhưng lại bừng sáng qua Thái Độ 17/8 và hai Đỉnh Cao 8 liên tiếp (Tuổi 0–40)!', overlayDesc: 'Chữ H trong tên khai sinh (+1 → 1×) neo chặt tư duy điều hành, hoàn thiện Mũi tên Cân bằng Cảm xúc (2–5–8) và Hoạt động (7–8–9).' }
      },
      9: {
        natal: 2, birthAdded: 2, dailyAdded: 0, plane: 'Mental',
        en: { title: 'Digit 9 · Double-9 Idealism & Ambition', natalDesc: 'Double 9 (99 — 2×) from 1995: high-minded idealism, generous responsibility, and deep intellectual ambition.', overlayDesc: 'NGUYEN THI KIEU AN adds I, I (+2 → 4×, perfectionist pressure); daily AN keeps natal 2× crisp and grounded alongside Maturity 9.' },
        vi: { title: 'Số 9 · Cặp Đôi 99 Giàu Lý Tưởng & Khát Vọng', natalDesc: 'Hai số 9 (99 — 2×) từ năm 1995: lý tưởng cao đẹp, tinh thần trách nhiệm rộng mở và khát vọng chinh phục chiều sâu trí tuệ.', overlayDesc: 'Tên khai sinh thêm hai chữ I (+2 → 4×, dễ tạo áp lực cầu toàn); tên AN giữ nguyên mức 2× sáng rõ, song hành cùng Số Trưởng Thành 9.' }
      }
    },
    arrows: [
      {
        id: '1-5-9',
        cells: [1, 5, 9],
        alwaysActive: true,
        tone: 'indigo',
        en: { name: 'Arrow of Determination (Natal · Lo Shu 9–5–1 Willpower)', desc: 'Natal Strength (111, 5, 99): Persistent, enterprising willpower linking self-expression (1), freedom (5), and ambitious vision (9). Reinforced across BOTH Phillips and Lo Shu!' },
        vi: { name: 'Mũi Tên Quyết Tâm (Bẩm Sinh · Lo Shu 9–5–1 Ý Chí)', desc: 'Sức mạnh bẩm sinh (111, 5, 99): Ý chí bền bỉ và tinh thần khởi xướng nối liền bản sắc (1), tự do (5) và lý tưởng lớn (9). Đồng nhất trên cả Phillips lẫn Lo Shu!' }
      },
      {
        id: '3-6-9',
        cells: [3, 6, 9],
        alwaysActive: false,
        tone: 'gold',
        en: { name: 'Arrow of the Intellect (Unlocked by Birth Name)', desc: 'Unlocked via +U, U (3×2): Connects memory/creativity (3), aesthetic synthesis (6), and high idealism (9) into razor-sharp conceptual leadership.' },
        vi: { name: 'Mũi Tên Trí Tuệ (Mở Qua Tên Khai Sinh)', desc: 'Kích hoạt nhờ hai chữ U (số 3): Kết nối trí nhớ sáng tạo (3), thẩm mỹ (6) và lý tưởng (9) thành năng lực tư duy chiến lược sắc bén.' }
      },
      {
        id: '2-5-8',
        cells: [2, 5, 8],
        alwaysActive: false,
        tone: 'jade',
        en: { name: 'Arrow of Emotional Balance (Unlocked by Birth Name)', desc: 'Unlocked via T, K (2×2) & H (8): Stabilizes 11/2 emotional sensitivity with centered 5 freedom and grounded 8 self-respect.' },
        vi: { name: 'Mũi Tên Cân Bằng Cảm Xúc (Mở Qua Tên Khai Sinh)', desc: 'Kích hoạt nhờ T, K (số 2) & H (số 8): Điều hòa độ nhạy cảm 11/2 cùng trục tự do số 5 và bản lĩnh tự tôn số 8.' }
      },
      {
        id: '1-2-3',
        cells: [1, 2, 3],
        alwaysActive: false,
        tone: 'jade',
        en: { name: 'Arrow of the Planner (Unlocked by Birth Name)', desc: 'Unlocked via T, K (2) & U, U (3): Bridges Lo Shu’s empty 4–3–8 Planning gap by giving her conceptual order—pair with Kua 1 auspicious directions (SE, E, S, N).' },
        vi: { name: 'Mũi Tên Kế Hoạch (Mở Qua Tên Khai Sinh)', desc: 'Kích hoạt nhờ T, K (2) & U, U (3): Giúp bù đắp trục trống 4–3–8 trong Lo Shu bằng khả năng hoạch định—kết hợp tốt với hướng cát Kua 1 (ĐN, Đ, N, B).' }
      },
      {
        id: '7-8-9',
        cells: [7, 8, 9],
        alwaysActive: false,
        tone: 'gold',
        en: { name: 'Arrow of Activity (Unlocked by Birth Name)', desc: 'Unlocked via G, Y (7) & H (8): Translates analytical insight (7) and executive courage (8) into visible real-world momentum (9).' },
        vi: { name: 'Mũi Tên Hoạt Động (Mở Qua Tên Khai Sinh)', desc: 'Kích hoạt nhờ G, Y (7) & H (8): Biến chiều sâu phân tích (7) và bản lĩnh điều hành (8) thành hành động thực tế quyết liệt (9).' }
      }
    ]
  },

  mastersAndKarmic: {
    subtitle: {
      en: 'Master 11/2 is her signature lifetime frequency—supercharged in 2027 as she enters a 27-year Master 11/2 Productive Cycle—while Master 22/4 awakens in 2030 to bridge her missing 4.',
      vi: 'Bậc Thầy 11/2 là tần số chủ đạo suốt đời của Kiều An—bùng sáng từ 2027 khi bước vào 27 năm Giai đoạn Kiến tạo 11/2—còn Bậc Thầy 22/4 trỗi dậy năm 2030 để xây cầu cho số 4.'
    },
    masterOrder: ['11', '22'],
    masters: {
      '11': {
        compound: '11/2',
        root: 2,
        auditId: 'birthday-sun',
        tone: 'indigo',
        shortLabel: { en: 'Illuminator', vi: 'Khai Sáng' },
        en: {
          name: 'Master Illuminator (11/2)',
          locations: 'Birthday 11/2 · 2nd Productive Period (2027–2053) · Vacillating Mode (38/11) · Daily AN Maturity Activation (5+6=11) · NGUYEN AN Expr (11/2) · 2027 UY · 2028 PY · Oct 2027 PM',
          lowTitle: '0% · Grounded Daily Anchor (Root 2)',
          lowGuidance: 'Protect nervous-system calm: step away from constant notifications, choose unhurried 1-on-1 conversations, hydrate, and honor Root 2’s quiet diplomacy before reacting.',
          midTitle: '50% · Balanced Synthesis (2 ↔ 11)',
          midGuidance: 'Channel your rapid room-reading radar into creative direction, strategy, or brand intuition—letting calm 2 listening keep 11’s lightning clear and collaborative.',
          highTitle: '100% · High-Voltage Octave (Master 11)',
          highGuidance: 'Step onto the 2027 stage as an inspiring visionary and cultural bridge: your prescient sense of timing, beauty, and human truth illuminates rooms effortlessly when anchored by daily 4 habits.'
        },
        vi: {
          name: 'Người Khai Sáng Bậc Thầy (11/2)',
          locations: 'Ngày Sinh 11/2 · Giai Đoạn Kiến Tạo 27 năm (2027–2053) · Chế độ Dao động (38/11) · Kích hoạt AN (5+6=11) · Sứ mệnh NGUYEN AN (11/2) · Năm TG 2027 · Năm CN 2028',
          lowTitle: '0% · Điểm Neo Thường Nhật (Số Gốc 2)',
          lowGuidance: 'Bảo vệ sự êm dịu của hệ thần kinh: tách khỏi màn hình và tin nhắn dày đặc, ưu tiên trò chuyện sâu 1-1 và lắng nghe nhịp ngoại giao nhẹ nhàng của số 2.',
          midTitle: '50% · Nhịp Điều Hòa Cân Bằng (2 ↔ 11)',
          midGuidance: 'Đưa khả năng đọc vị xu hướng và tâm lý người đối diện vào chiến lược thương hiệu, thiết kế hoặc tư vấn—dùng sự tinh tế của số 2 để làm sáng rõ tia chớp trực giác số 11.',
          highTitle: '100% · Quãng Cao Áp Khai Sáng (Bậc Thầy 11)',
          highGuidance: 'Tỏa sáng từ năm 2027 trong vai trò người dẫn nhịp và truyền cảm hứng: cảm quan nhạy bén về thời điểm, cái đẹp và lòng người sẽ tạo sức hút tự nhiên khi được neo bằng thói quen số 4.'
        }
      },
      '22': {
        compound: '22/4',
        root: 4,
        auditId: 'forecast-cycles',
        tone: 'gold',
        shortLabel: { en: 'Builder', vi: 'Kiến Tạo' },
        en: {
          name: 'Master Builder (22/4)',
          locations: '2030 Personal Year (Age 35 · Master Day 11 kept: 6+11+5 = 22/4) · Nov 2027 Universal Month (11+11 = 22/4)',
          lowTitle: '0% · Grounded Daily Anchor (Root 4)',
          lowGuidance: 'Honor simple, repeatable foundations: one clear morning checklist, clean financial tracking, and finishing one priority block before opening the next exciting idea.',
          midTitle: '50% · Balanced Synthesis (4 ↔ 22)',
          midGuidance: 'Treat 2027–2029 as the architectural studio preparing for 2030: document playbooks, standardize workflows, and build repeatable craft around your best 5/11 gifts.',
          highTitle: '100% · High-Voltage Octave (Master 22)',
          highGuidance: 'At age 35 (2030), Master 22/4 meets your 13/4 Expression and Essence 13/4—the golden window to scale a visionary concept into an enduring institution or flagship brand.'
        },
        vi: {
          name: 'Kiến Trúc Sư Bậc Thầy (22/4)',
          locations: 'Năm Cá Nhân 2030 (Tuổi 35 · giữ Ngày 11: 6+11+5 = 22/4) · Tháng Thế Giới 11/2027 (11+11 = 22/4)',
          lowTitle: '0% · Điểm Neo Thường Nhật (Số Gốc 4)',
          lowGuidance: 'Tôn trọng những nền nếp đơn giản mà bền: một danh sách 3 việc cốt lõi buổi sáng, sổ sách tài chính rõ ràng và hoàn tất trọn vẹn từng khối việc trước khi mở ý tưởng mới.',
          midTitle: '50% · Nhịp Điều Hòa Cân Bằng (4 ↔ 22)',
          midGuidance: 'Xem giai đoạn 2027–2029 là xưởng chuẩn bị bản vẽ cho năm 2030: quy chuẩn hóa quy trình, đóng gói tri thức và xây hệ thống vận hành quanh thế mạnh 5/11.',
          highTitle: '100% · Quãng Cao Áp Kiến Tạo (Bậc Thầy 22)',
          highGuidance: 'Ở tuổi 35 (năm 2030), Bậc Thầy 22/4 giao thoa cùng Sứ Mệnh 13/4 và Tinh Chất 13/4—thời khắc vàng để biến tầm nhìn sáng tạo thành thương hiệu hoặc sự nghiệp trường tồn.'
        }
      }
    },
    natalAuditHeading: {
      en: 'Birthdate vs. Name Karmic Audit — Clear Methodological Separation',
      vi: 'Kiểm Chứng Nợ Nghiệp Ngày Sinh & Tên — Tách Bạch Rõ Ràng'
    },
    natalAuditBody: {
      en: 'Her natal birthdate (1995-06-11) carries ZERO intrinsic Karmic Debts when Master 11 is preserved (23/5, 32/5, 2012/5, Day 11/2, Sun 17/8). Her primary growth arena enters through Birth Expression 13/4 and Birth Personality 16/7 (or 14/5 under Y=Consonant)—empowering invitations to trade shortcuts and armor for durable mastery and authenticity.',
      vi: 'Ngày sinh 11/06/1995 hoàn toàn KHÔNG có Nợ Nghiệp gốc khi giữ nguyên Bậc Thầy 11 (23/5, 32/5, 2012/5, Ngày 11/2, Thái độ 17/8). Các điểm rèn luyện chính nằm ở Sứ Mệnh 13/4 và Nhân Cách 16/7 (hoặc 14/5 nếu Y=Phụ âm)—những lời mời gọi tích cực để đổi sự vội vàng và lớp vỏ phòng thủ lấy bản lĩnh bền vững.'
    },
    karmicDebts: [
      {
        compound: '13/4',
        tierEn: 'Primary Core · Expression & 2030 Convergence',
        tierVi: 'Cốt Lõi Chính · Sứ Mệnh & Hội Tụ 2030',
        auditId: 'expression-birth',
        en: {
          archetype: 'The Builder’s Mandate (Zero Shortcuts)',
          locations: 'Full Birth Name Expression (76 → 13/4) · Age 35 Essence (2030–2031) · 2030 Standard Personal Year',
          body: 'Not bad luck—a high-standards rule of craft. Whenever she tries to wing it or rush an outcome, friction forces a redo. Conversely, breaking bold 5/11 ambitions into methodical daily steps transforms 13/4 into an unstoppable engine of lasting prestige.'
        },
        vi: {
          archetype: 'Mệnh Lệnh Kiến Tạo (Không Đi Đường Tắt)',
          locations: 'Số Sứ Mệnh Khai Sinh (76 → 13/4) · Tinh Chất Tuổi 35 (2030–2031) · Năm Cá Nhân 2030',
          body: 'Tuyệt đối không phải vận xui—mà là tiêu chuẩn khắt khe của người thợ bậc thầy. Hễ muốn làm tắt hay đốt cháy giai đoạn, tiến độ sẽ chững lại để đòi làm kỹ hơn. Ngược lại, khi chia mục tiêu lớn thành từng bước kỷ luật mỗi ngày, 13/4 tạo nên thành tựu cực kỳ bền vững.'
        }
      },
      {
        compound: '16/7',
        tierEn: 'Primary Core (Component) · Future 3rd Pinnacle',
        tierVi: 'Cốt Lõi (Từng Phần) · Đỉnh Cao 3 (Tuổi 41–49)',
        auditId: 'personality-birth',
        en: {
          archetype: 'The Phoenix of Authentic Truth',
          locations: 'Birth Personality Component (Y=Vowel: 8+1+2+5 = 16/7) · 3rd Pinnacle (Ages 41–49, 2036–2044)',
          body: 'Dissolves brittle appearances and guarded pride so genuine depth can shine. Daily name AN (`5`) immediately eases social armor, while embracing candid self-reflection prepares her smoothly for the deeply transformative 2036–2044 Pinnacle 3.'
        },
        vi: {
          archetype: 'Phượng Hoàng Của Sự Chân Thật',
          locations: 'Nhân Cách Từng Phần (Y=Nguyên âm: 16/7) · Đỉnh Cao 3 (Tuổi 41–49, 2036–2044)',
          body: 'Tháo gỡ những lớp vỏ phòng thủ hay kỳ vọng hình thức để trí tuệ chân thật tỏa sáng. Tên gọi AN (`5`) làm dịu ngay sự kín kẽ ban đầu, còn thói quen tự soi chiếu trung thực giúp Kiều An bước vào Đỉnh Cao 3 (2036–2044) đầy nhẹ nhõm và thăng hoa.'
        }
      },
      {
        compound: '14/5',
        tierEn: 'Methodological Variant · Future Transit',
        tierVi: 'Biến Thể Học Thuật · Chu Kỳ Tuổi 38–39',
        auditId: 'life-path',
        en: {
          archetype: 'Freedom Through Temperance',
          locations: 'Single-Digit LP Variant (6+2+6 = 14/5) · Y=Consonant Personality (14/5) · Ages 38–39 Essence (2033–2035)',
          body: 'Spotlights the classic 5 lesson: real liberty comes from conscious self-regulation, not restless overextension. Choosing fewer, higher-impact commitments keeps her energy vibrant, grounded, and magnetic.'
        },
        vi: {
          archetype: 'Tự Do Qua Sự Điều Độ',
          locations: 'Biến thể Đường Đời rút gọn (14/5) · Nhân Cách Y=Phụ âm (14/5) · Tinh Chất Tuổi 38–39 (2033–2035)',
          body: 'Nhấn mạnh bài học kinh điển của số 5: tự do đích thực đến từ sự tiết chế thông minh chứ không phải ôm đồm dàn trải. Chọn ít việc nhưng chất lượng cao giúp năng lượng luôn tươi mới và bứt phá.'
        }
      }
    ]
  },

  temporal: {
    kicker: {
      en: 'Section 06 · Macro & Micro Clocks (1995–2067)',
      vi: 'Phần 06 · Dòng Thời Gian & Chu Kỳ Chữ Cái (1995–2067)'
    },
    subtitle: {
      en: 'Scrub from birth through age 72 to see her 2026–2027 multi-cycle pivot: entering her 27-year Master 11/2 Productive Period & Doubled Pinnacle 8 inside a 4-year Essence 15/6 plateau.',
      vi: 'Kéo thanh tuổi từ 0 đến 72 để quan sát bước ngoặt đa chu kỳ 2026–2027: mở đầu 27 năm Giai đoạn Kiến tạo 11/2 và Đỉnh Cao 8 thứ hai trên nền 4 năm Tinh Chất 15/6.'
    },
    maxAge: 72,
    ageTicks: [0, 10, 20, 31, 40, 49, 58, 72],
    essenceBandStartAge: 31,
    essenceBandEndAge: 35,
    essenceBandLabel: '15/6 → 13/4',
    preEssenceBarLabel: {
      en: 'Ages 0–30 · Formative 6 & Age-30 Master 11',
      vi: 'Tuổi 0–30 · Hình thành 6 & Tuổi 30 Bậc Thầy 11'
    },
    essenceTableHeading: {
      en: 'Progressive Letter Transits & Essence Cycles (Ages 29–37 · 2024–2033)',
      vi: 'Bảng Chuyển Vận Chữ Cái & Chu Kỳ Tinh Chất (Tuổi 29–37 · 2024–2033)'
    },
    essenceTableNote: {
      en: 'Switch Cultural (AN/THIKIEU/NGUYEN) ↔ Compound (KIEUAN/THI/NGUYEN) above to compare Essence 15/6 vs. 23/5',
      vi: 'Chuyển đổi giữa Tên Chính (AN/THIKIEU/NGUYEN) và Tên Ghép (KIEUAN/THI/NGUYEN) phía trên để đối chiếu'
    },
    presets: [
      { age: 30, en: 'Age 30 (Master 11)', vi: 'Tuổi 30 (Bậc Thầy 11)' },
      { age: 31, en: 'Age 31 (Now · Dec 2026)', vi: 'Tuổi 31 (Hiện tại · 12/2026)' },
      { age: 32, en: 'Age 32 (2027 Pivot)', vi: 'Tuổi 32 (Bước ngoặt 2027)' },
      { age: 35, en: 'Age 35 (2030 · 13/4 & 22/4)', vi: 'Tuổi 35 (2030 · 13/4 & 22/4)' },
      { age: 41, en: 'Age 41 (Pinnacle 3 · 16/7)', vi: 'Tuổi 41 (Đỉnh Cao 3 · 16/7)' }
    ],
    transitConfig: {
      cultural: {
        label: {
          en: 'Functional Vietnamese (AN / THIKIEU / NGUYEN)',
          vi: 'Chuẩn Tên Việt (AN / THIKIEU / NGUYEN)'
        },
        physical: [
          { letter: 'A', value: 1 },
          { letter: 'N', value: 5 }
        ],
        mental: [
          { letter: 'T', value: 2 },
          { letter: 'H', value: 8 },
          { letter: 'I', value: 9 },
          { letter: 'K', value: 2 },
          { letter: 'I', value: 9 },
          { letter: 'E', value: 5 },
          { letter: 'U', value: 3 }
        ],
        spiritual: [
          { letter: 'N', value: 5 },
          { letter: 'G', value: 7 },
          { letter: 'U', value: 3 },
          { letter: 'Y', value: 7 },
          { letter: 'E', value: 5 },
          { letter: 'N', value: 5 }
        ]
      },
      literal: {
        label: {
          en: 'Compound Given (KIEUAN / THI / NGUYEN)',
          vi: 'Tên Ghép (KIEUAN / THI / NGUYEN)'
        },
        physical: [
          { letter: 'K', value: 2 },
          { letter: 'I', value: 9 },
          { letter: 'E', value: 5 },
          { letter: 'U', value: 3 },
          { letter: 'A', value: 1 },
          { letter: 'N', value: 5 }
        ],
        mental: [
          { letter: 'T', value: 2 },
          { letter: 'H', value: 8 },
          { letter: 'I', value: 9 }
        ],
        spiritual: [
          { letter: 'N', value: 5 },
          { letter: 'G', value: 7 },
          { letter: 'U', value: 3 },
          { letter: 'Y', value: 7 },
          { letter: 'E', value: 5 },
          { letter: 'N', value: 5 }
        ]
      }
    },
    periods: [
      {
        id: 1,
        start: 0,
        end: 31,
        num: '6',
        years: '1995–2026',
        nameEn: 'Formative Period (Month 06)',
        nameVi: 'Giai Đoạn Hình Thành (Tháng 06)',
        descEn: 'Rooted in family expectations, aesthetic curiosity, and early lessons around balancing personal freedom (5) with loyal responsibility (6).',
        descVi: 'Gắn với nền tảng gia đình, gu thẩm mỹ và những bài học đầu đời về cân bằng tự do cá nhân (5) với trách nhiệm thân tình (6).'
      },
      {
        id: 2,
        start: 31,
        end: 58,
        num: '11/2',
        years: '2027–2053',
        isHighlight: true,
        nameEn: 'Productive Period (Day 11 — ENTERING NOW)',
        nameVi: 'Giai Đoạn Kiến Tạo (Ngày 11 — ĐANG MỞ RA)',
        descEn: 'A 27-year Master 11/2 ascent! Both the 36−LP rule (age 31) and Decoz’s PY-1 rule converge on 2027: intuition, strategic partnerships, creative leadership, and illuminating influence.',
        descVi: 'Hành trình 27 năm mang tần số Bậc Thầy 11/2! Cả quy tắc 36−ĐĐ (tuổi 31) lẫn quy tắc Năm CN 1 của Decoz đều hội tụ ngay năm 2027: trực giác sắc bén, hợp tác đỉnh cao và tầm ảnh hưởng truyền cảm hứng.'
      },
      {
        id: 3,
        start: 58,
        end: 72,
        num: '24/6',
        years: '2054+',
        nameEn: 'Harvest Period (Year 1995 → 24/6)',
        nameVi: 'Giai Đoạn Thu Hoạch (Năm 1995 → 24/6)',
        descEn: 'Warm, prosperous, family-and-community stewardship—enjoying the aesthetic beauty, harmony, and mentoring legacy built across her Master 11/2 prime.',
        descVi: 'Hậu vận ấm áp, thịnh vượng và thanh tao—tận hưởng tổ ấm mỹ mãn và di sản cố vấn được vun đắp suốt giai đoạn 11/2 rực rỡ.'
      }
    ],
    pinnacles: [
      {
        id: 1,
        start: 0,
        end: 31,
        num: '17/8',
        years: '1995–2026',
        formula: 'M(6) + D(11) = 17 → 8',
        descEn: 'Early immersion in ambition, financial competence, self-reliance, and proving practical capability under pressure.',
        descVi: 'Sớm rèn bản lĩnh thực tế, năng lực tài chính, tính tự lập và khẳng định giá trị bản thân qua thành tựu cụ thể.'
      },
      {
        id: 2,
        start: 32,
        end: 40,
        num: '17/8',
        years: '2027–2035',
        isHighlight: true,
        formula: 'D(11) + Y(6) = 17 → 8',
        descEn: 'Doubled Pinnacle 8! A powerhouse nine-year executive chapter for scaling commercial authority, brand equity, and material mastery—now backed by Master 11/2 wisdom.',
        descVi: 'Đỉnh Cao 8 thứ hai liên tiếp! Chín năm vàng son để bứt phá quyền lực nghề nghiệp, xây dựng tài sản và thương hiệu—lần này được dẫn đường bởi trí tuệ Bậc Thầy 11/2.'
      },
      {
        id: 3,
        start: 41,
        end: 49,
        num: '16/7',
        years: '2036–2044',
        isKarmic: true,
        formula: 'P1(8) + P2(8) = 16 → 7',
        descEn: 'Deep spiritual and intellectual distillation: shedding surface busyness to author original philosophy, specialist mastery, and authentic inner peace.',
        descVi: 'Giai đoạn chưng cất chiều sâu trí tuệ và tâm linh: gạn lọc sự bận rộn hình thức để đạt tới chuyên môn độc bản và bình an nội tại đích thực.'
      },
      {
        id: 4,
        start: 50,
        end: 72,
        num: '12/3',
        years: '2045+',
        formula: 'M(6) + Y(6) = 12 → 3',
        descEn: 'Joyful creative bloom: writing, speaking, cultural patronage, travel, and expressive vitality in her 50s and beyond.',
        descVi: 'Mùa nở rộ sáng tạo đầy niềm vui: viết lách, diễn thuyết, nghệ thuật, du lịch và sức sống rạng rỡ từ tuổi 50 trở đi.'
      }
    ],
    challenges: [
      {
        id: 1,
        start: 0,
        end: 31,
        num: '4',
        formula: '|M(6) − D(2)| = 4',
        descEn: 'Early friction with rigid rules, patience, and methodical follow-through—teaching that structure empowers freedom.',
        descVi: 'Cọ xát ban đầu với khuôn khổ, sự kiên nhẫn và tính quy củ—dạy bài học rằng nền nếp giúp bảo vệ tự do.'
      },
      {
        id: 2,
        start: 32,
        end: 40,
        num: '4',
        isHighlight: true,
        formula: '|D(2) − Y(6)| = 4',
        descEn: 'Doubled Challenge 4 (mirroring Pinnacle 2): Mastering repeatable operations, healthy work rhythms, and steady execution alongside bold 8 expansion.',
        descVi: 'Thử Thách 4 lặp đôi (song hành Đỉnh Cao 8): Làm chủ quy trình bền vững, nhịp làm việc điều độ và năng lực thi công vững vàng khi mở rộng quy mô.'
      },
      {
        id: 3,
        start: 41,
        end: 49,
        num: '0',
        formula: '|C1(4) − C2(4)| = 0',
        descEn: 'Main Challenge 0 (The Open Choice): Total freedom of self-authorship—either every lesson dissolves into ease, or conscious discernment chooses which mastery to refine.',
        descVi: 'Thử Thách Chính số 0 (Lựa Chọn Mở): Tự do định đoạt hướng trưởng thành—khi đã làm chủ nền móng số 4, mọi bài học đều mở lối thanh thoát.'
      },
      {
        id: 4,
        start: 50,
        end: 72,
        num: '0',
        formula: '|M(6) − Y(6)| = 0',
        descEn: 'Doubled Challenge 0: Spacious mature sovereignty across all lessons—navigating life by inner intuition rather than external resistance.',
        descVi: 'Thử Thách 0 thứ hai: Sự tự tại viên mãn ở hậu vận—dẫn lối bằng trực giác sáng suốt thay vì phải chống chọi với rào cản ngoại cảnh.'
      }
    ],
    essenceWindow: [
      {
        age: 29,
        span: 'Jun 2024 – Jun 2025',
        essence: '19/10/1',
        isKarmic: true,
        titleEn: 'Sovereign Reset (19/1)',
        titleVi: 'Khởi Động Tự Chủ (19/1)',
        descEn: 'N(5)+I(9)+N(5) = 19/10/1: Learning self-reliance without isolation; clearing old 20s scripts.',
        descVi: 'N(5)+I(9)+N(5) = 19/10/1: Rèn bản lĩnh độc lập mà không cô lập; khép lại kịch bản cũ của tuổi 20.'
      },
      {
        age: 30,
        span: 'Jun 2025 – Jun 2026',
        essence: '11/2',
        isMaster: true,
        titleEn: 'Master 11/2 Awakening',
        titleVi: 'Thức Tỉnh Bậc Thầy 11/2',
        descEn: 'A(1)+E(5)+N(5) = 11/2: High-voltage intuitive insights previewing her 2027 Productive Cycle.',
        descVi: 'A(1)+E(5)+N(5) = 11/2: Những tia sáng trực giác mạnh mẽ báo trước Giai đoạn Kiến tạo 11/2 năm 2027.'
      },
      {
        age: 31,
        span: 'Jun 2026 – Jun 2027',
        essence: '15/6',
        titleEn: '4-Yr Sanctuary Plateau (Yr 1/4)',
        titleVi: 'Cao Nguyên Ấm Áp 15/6 (Năm 1/4)',
        descEn: 'N(5)+E(5)+N(5) = 15/6: Magnetic charm, love, aesthetic home/brand building while crossing PY 9→1.',
        descVi: 'N(5)+E(5)+N(5) = 15/6: Sức hút hài hòa, tình cảm và thẩm mỹ nâng đỡ nhịp chuyển giao Năm CN 9→1.'
      },
      {
        age: 32,
        span: 'Jun 2027 – Jun 2028',
        essence: '15/6',
        titleEn: 'Harmonic Expansion (Yr 2/4)',
        titleVi: 'Mở Rộng Hài Hòa (Năm 2/4)',
        descEn: 'N(5)+E(5)+N(5) = 15/6: Inner 6 warmth stabilizes bold PY 1 launches and Pinnacle 8 leadership.',
        descVi: 'N(5)+E(5)+N(5) = 15/6: Hơi ấm nội tại số 6 giữ thăng bằng cho cú khởi động Năm CN 1 và Đỉnh Cao 8.'
      },
      {
        age: 33,
        span: 'Jun 2028 – Jun 2029',
        essence: '15/6',
        titleEn: 'Relational Craft (Yr 3/4)',
        titleVi: 'Gắn Kết & Chăm Chút (Năm 3/4)',
        descEn: 'N(5)+E(5)+N(5) = 15/6: Pairs seamlessly with Master PY 11/2 (2028) for deeply rewarding alliances.',
        descVi: 'N(5)+E(5)+N(5) = 15/6: Cộng hưởng tuyệt đẹp với Năm Cá Nhân 11/2 (2028) cho các hợp tác sâu sắc.'
      },
      {
        age: 34,
        span: 'Jun 2029 – Jun 2030',
        essence: '15/6',
        titleEn: 'Aesthetic Bloom (Yr 4/4)',
        titleVi: 'Thăng Hoa Thẩm Mỹ (Năm 4/4)',
        descEn: 'N(5)+E(5)+N(5) = 15/6: Meets joyful PY 3 (2029) — peak visibility, storytelling, and creative grace.',
        descVi: 'N(5)+E(5)+N(5) = 15/6: Gặp Năm Cá Nhân 3 (2029) — tỏa sáng truyền thông, sáng tạo và sức hút cá nhân.'
      },
      {
        age: 35,
        span: 'Jun 2030 – Jun 2031',
        essence: '13/4',
        isKarmic: true,
        titleEn: 'Master Builder Alignment (13/4)',
        titleVi: 'Hội Tụ Kiến Tạo Đỉnh Cao (13/4)',
        descEn: 'N(5)+U(3)+N(5) = 13/4: Directly locks into 2030 PY 13/4 (22/4) & Expression 13/4 — milestone foundation year!',
        descVi: 'N(5)+U(3)+N(5) = 13/4: Khớp tuyệt đối với Năm CN 2030 (13/4 · 22/4) & Sứ Mệnh 13/4 — năm dựng cột mốc để đời!'
      },
      {
        age: 36,
        span: 'Jun 2031 – Jun 2032',
        essence: '9',
        titleEn: 'Maturity 9 Graduation',
        titleVi: 'Chín Muồi Tầm Nhìn Số 9',
        descEn: 'A(1)+U(3)+N(5) = 9: Awakens Birth Maturity 9—expanding local triumphs into broader humanitarian impact.',
        descVi: 'A(1)+U(3)+N(5) = 9: Đánh thức trọn vẹn Số Trưởng Thành 9—đưa thành tựu cá nhân vươn tầm ảnh hưởng rộng lớn.'
      }
    ]
  },

  forecast: {
    kicker: {
      en: 'Section 07 · Live Cosmic Weather & 2026–2027 Inflection',
      vi: 'Phần 07 · Lịch Vận Trình Thực Tế & Bước Ngoặt 2027'
    },
    title: {
      en: 'Real-Time Calendar, 2027 Monthly Navigator & 2025–2030 Trajectory',
      vi: 'Lịch Vận Trình Hằng Ngày, 12 Tháng 2027 & Quỹ Đạo 2025–2030'
    },
    windowStartYear: 2025,
    windowEndYear: 2030,
    focusYear: 2027,
    trajectoryHeading: {
      en: '2025–2030 Strategic Trajectory (Personal Year vs. Universal Year)',
      vi: 'Quỹ Đạo Chiến Lược 2025–2030 (Năm Cá Nhân vs. Năm Thế Giới)'
    },
    trajectoryLegendPY: {
      en: 'Personal Year (Kieu An: 8→9→1→11/2→3→13/4)',
      vi: 'Năm Cá Nhân (Kiều An: 8→9→1→11/2→3→13/4)'
    },
    trajectoryLegendUY: {
      en: 'Universal Year (9→1→11/2→3→4→5)',
      vi: 'Năm Thế Giới (9→1→11/2→3→4→5)'
    },
    focusMonthsHeading: {
      en: '2027 Twelve-Month Navigator (Personal Year 1 · UY 11/2)',
      vi: 'Bản Đồ 12 Tháng Năm 2027 (Năm Cá Nhân 1 · Năm Thế Giới 11/2)'
    },
    focusMonthFilters: [
      { id: 'all', label: { en: 'All 12 Months', vi: 'Cả 12 Tháng' } },
      { id: 'handover', label: { en: 'Jan–Jun Handover', vi: 'Giao thoa T1–T6' } },
      { id: 'launch', label: { en: 'Launch & Authority', vi: 'Khởi sự & Bứt phá' } },
      { id: 'grounding', label: { en: 'Grounding (4)', vi: 'Xây nền (4)' } },
      { id: 'milestone', label: { en: 'Portals & Masters', vi: 'Cổng Bậc Thầy' } }
    ],
    calendarPresets: [
      { value: 'today', label: { en: 'Anchor: Dec 31, 2026', vi: 'Mốc: 31/12/2026' } },
      { value: '2027-01-01', label: { en: 'New Year PY 1 (Jan 1)', vi: 'Mở Năm CN 1 (01/01)' } },
      { value: '2027-06-11', label: { en: '32nd Birthday ★ (Jun 11)', vi: 'Sinh nhật 32 ★ (11/06)' } },
      { value: '2027-10-01', label: { en: 'Oct Master 11/2 Month', vi: 'Tháng 10 Bậc Thầy 11/2' } }
    ],
    icsButtonLabel: {
      en: 'Export 2027 Milestones (.ics)',
      vi: 'Tải Lịch Mốc 2027 (.ics)'
    },
    icsFilename: 'Nguyen_Thi_Kieu_An_2027_Numerology_Compass.ics',
    icsProdId: '-//Nguyen Thi Kieu An Numerological Dossier//2027 Compass//EN',
    icsCalendarName: {
      en: 'Nguyen Thi Kieu An — 2027 Numerological Compass',
      vi: 'Nguyễn Thị Kiều An — Lịch Vận Trình 2027'
    },
    icsUidPrefix: 'kieu-an',
    icsMilestones: [
      {
        uid: 'kieu-an-2027-ny@illuminated-dossier',
        dtStart: '20270101',
        dtEnd: '20270102',
        summary: {
          en: '2027 Launch: Personal Year 1 (10/1) in Universal Year 11/2',
          vi: 'Khởi Động 2027: Năm Cá Nhân 1 (10/1) trong Năm Thế Giới 11/2'
        },
        description: {
          en: 'PY 1 · PM 2 · PD 3 · UD 4. Entering her 27-year Master 11/2 Productive Cycle and Doubled Pinnacle 8.',
          vi: 'Năm CN 1 · Tháng CN 2 · Ngày CN 3 · Ngày TG 4. Khai mở Giai đoạn Kiến tạo 27 năm 11/2 và Đỉnh Cao 8.'
        }
      },
      {
        uid: 'kieu-an-2027-bday@illuminated-dossier',
        dtStart: '20270611',
        dtEnd: '20270612',
        summary: {
          en: '32nd Birthday Portal ★ (PM 7 · PD 9 · Full PY 1 Lock-In)',
          vi: 'Cổng Sinh Nhật Tuổi 32 ★ (Tháng 7 · Ngày 9 · Khóa Trọn Năm CN 1)'
        },
        description: {
          en: 'Completes the Jan 1–Jun 10 PY 9→1 handover window. Age 32 Essence 15/6 (Year 2/4).',
          vi: 'Hoàn tất giai đoạn chuyển giao 01/01–10/06 từ Năm 9 sang Năm 1. Chu kỳ Tinh Chất 15/6 (Năm 2/4).'
        }
      },
      {
        uid: 'kieu-an-2027-oct-master@illuminated-dossier',
        dtStart: '20271001',
        dtEnd: '20271002',
        summary: {
          en: 'Master 11/2 Personal Month (Oct 2027) — Intuitive Breakthrough',
          vi: 'Tháng Cá Nhân Bậc Thầy 11/2 (10/2027) — Đột Phá Trực Giác'
        },
        description: {
          en: 'PY(1) + Oct(10) = 11/2 Master Month inside Master UY 11/2. Prime month for signature partnerships and creative visibility.',
          vi: 'Năm CN(1) + Tháng 10 = Tháng Bậc Thầy 11/2 trong Năm Thế Giới 11/2. Thời điểm vàng cho hợp tác chiến lược và tỏa sáng.'
        }
      }
    ],
    rollingTrajectory: [
      {
        year: 2025,
        ageTurning: 30,
        uy: '9',
        uyRoot: 9,
        pyComp: '17/8',
        pyHoriz: '26/8',
        pyRoot: 8,
        essence: '11/2',
        en: {
          theme: 'Executive Awakening & Age-30 Master 11',
          focus: 'Step into tangible leadership, clarify financial standards, and honor the first flashes of Master 11/2 intuition.',
          watchOut: 'Overworking to prove competence before refining what truly aligns with your soul.'
        },
        vi: {
          theme: 'Thức Tỉnh Bản Lĩnh & Bậc Thầy 11 Tuổi 30',
          focus: 'Khẳng định năng lực thực thi, thiết lập chuẩn mực tài chính và lắng nghe những tín hiệu đầu tiên của trực giác 11/2.',
          watchOut: 'Làm việc quá sức để chứng minh bản thân trước khi lọc rõ điều trái tim thực sự mong muốn.'
        }
      },
      {
        year: 2026,
        ageTurning: 31,
        uy: '10/1',
        uyRoot: 1,
        pyComp: '9',
        pyHoriz: '18/9',
        pyRoot: 9,
        essence: '15/6',
        en: {
          theme: 'Sacred Completion & Clearing the Runway (Age Digit 7)',
          focus: 'Close outgrown 20s chapters cleanly, forgive lingering drains, and create space for the massive 2027 cycle shift.',
          watchOut: 'Forcing premature new launches during a PY 9 harvest year or clinging to commitments past their expiry.'
        },
        vi: {
          theme: 'Khép Lại Chu Kỳ Cũ & Dọn Đường Băng (Tuổi 7)',
          focus: 'Gói gọn những chương cũ của tuổi 20, buông bỏ nguồn tiêu hao năng lượng và tạo khoảng trống cho cú chuyển chu kỳ 2027.',
          watchOut: 'Gượng ép khởi sự quá sớm trong Năm Cá Nhân 9 hoặc níu giữ những cam kết đã hết duyên.'
        }
      },
      {
        year: 2027,
        ageTurning: 32,
        uy: '11/2',
        uyRoot: 2,
        pyComp: '10/1',
        pyHoriz: '28/10/1',
        pyRoot: 1,
        essence: '15/6',
        en: {
          theme: 'The Grand 9-Year Launch inside Master UY 11/2 (Age Digit 9)',
          focus: 'Plant flagship career, creative, and personal seeds—launching your 27-year Master 11/2 Productive Period & Doubled Pinnacle 8.',
          watchOut: 'Impatience during the Jan 1–Jun 10 birthday handover window or trying to sprint solo without supportive allies.'
        },
        vi: {
          theme: 'Khởi Đầu Chu Kỳ 9 Năm Trong Năm TG 11/2 (Tuổi 9)',
          focus: 'Gieo hạt những dự án sự nghiệp và sáng tạo trọng điểm—chính thức mở 27 năm Giai đoạn 11/2 và Đỉnh Cao 8 thứ hai.',
          watchOut: 'Nóng vội trong giai đoạn giao thoa 01/01–10/06 trước sinh nhật hoặc tự gánh mọi thứ một mình.'
        }
      },
      {
        year: 2028,
        ageTurning: 33,
        uy: '12/3',
        uyRoot: 3,
        pyComp: '11/2',
        pyHoriz: '20/2',
        pyRoot: 2,
        essence: '15/6',
        en: {
          theme: 'Master 11/2 Alliances & Deepening Roots',
          focus: 'Nurture the seeds planted in 2027 through strategic partnerships, mentorship, and refined emotional diplomacy.',
          watchOut: 'Doubting quiet gestation months or letting nervous sensitivity slow your momentum.'
        },
        vi: {
          theme: 'Hợp Tác Bậc Thầy 11/2 & Bén Rễ Sâu',
          focus: 'Nuôi dưỡng những hạt giống đã gieo năm 2027 thông qua đối tác chiến lược, cố vấn và nghệ thuật đồng hành tinh tế.',
          watchOut: 'Nghi ngờ bản thân trong những tháng ươm mầm thầm lặng hoặc để sự nhạy cảm gây chùng bước.'
        }
      },
      {
        year: 2029,
        ageTurning: 34,
        uy: '13/4',
        uyRoot: 4,
        pyComp: '12/3',
        pyHoriz: '21/3',
        pyRoot: 3,
        essence: '15/6',
        en: {
          theme: 'Expressive Bloom & Brand Radiance',
          focus: 'Speak, publish, network, and expand visibility—supported by your 4th and final year of warm 15/6 Essence.',
          watchOut: 'Scattering creative sparkle across too many side invitations without locking in operational systems.'
        },
        vi: {
          theme: 'Tỏa Sáng Sáng Tạo & Lan Tỏa Thương Hiệu',
          focus: 'Xuất hiện tự tin, kể câu chuyện thương hiệu, mở rộng kết nối—được nâng đỡ bởi năm thứ tư của Tinh Chất 15/6.',
          watchOut: 'Dàn trải cảm hứng vào quá nhiều lời mời phụ mà quên củng cố hệ thống chuẩn bị cho năm 2030.'
        }
      },
      {
        year: 2030,
        ageTurning: 35,
        uy: '14/5',
        uyRoot: 5,
        pyComp: '13/4',
        pyHoriz: '22/4',
        pyRoot: 4,
        essence: '13/4',
        en: {
          theme: 'The Master Builder Convergence (13/4 · 22/4)',
          focus: 'Triple-4 alignment (PY 13/4 / Master 22/4 + Essence 13/4 + Expression 13/4): build lasting assets, systems, and legacy craft.',
          watchOut: 'Cutting corners or neglecting physical stamina while constructing your biggest milestone yet.'
        },
        vi: {
          theme: 'Đại Hội Tụ Kiến Tạo (13/4 · Bậc Thầy 22/4)',
          focus: 'Bộ ba hội tụ số 4 (Năm CN 13/4 · 22/4 + Tinh Chất 13/4 + Sứ Mệnh 13/4): xây dựng tài sản, hệ thống và cột mốc bền vững.',
          watchOut: 'Đốt cháy giai đoạn hoặc bỏ quên sức bền thể chất khi đang dựng công trình lớn nhất thập kỷ.'
        }
      }
    ],
    monthlyFocus: [
      {
        m: 1,
        nameEn: 'January',
        nameVi: 'Tháng 1',
        formula: 'PY(1) + 1 = 2 (Bday Conv: PM 1)',
        pm: '2',
        pmRoot: 2,
        um11: '12/3',
        um2: '3',
        tags: ['handover', 'launch'],
        themeEn: 'Poised Partnerships & Quiet Alignment',
        themeVi: 'Đồng Hành Tinh Tế & Cân Chỉnh Nhịp Mở',
        actionEn: 'Set your 2027 core theme gently; listen deeply to key allies while the Jan–Jun PY 9→1 handover begins.',
        actionVi: 'Định hình mục tiêu cốt lõi 2027 một cách điềm tĩnh; lắng nghe cộng sự chủ chốt khi bước vào vùng giao thoa T1–T6.',
        watchEn: 'Rushing big contracts before gathering intuitive clarity.',
        watchVi: 'Vội vã chốt cam kết lớn trước khi trực giác thật sự rõ ràng.'
      },
      {
        m: 2,
        nameEn: 'February',
        nameVi: 'Tháng 2',
        formula: 'PY(1) + 2 = 3 (Bday Conv: PM 2)',
        pm: '3',
        pmRoot: 3,
        um11: '13/4',
        um2: '4',
        tags: ['handover', 'creative'],
        themeEn: 'Creative Spark & Social Momentum',
        themeVi: 'Tia Sáng Sáng Tạo & Kết Nối Rộn Ràng',
        actionEn: 'Pitch fresh concepts, refresh visual branding, and reconnect with inspiring circles.',
        actionVi: 'Trình bày ý tưởng mới, làm mới hình ảnh cá nhân và tái kết nối những vòng tròn truyền cảm hứng.',
        watchEn: 'Overbooking social energy and leaving follow-ups unfinished.',
        watchVi: 'Lịch gặp gỡ dày đặc khiến các đầu việc hậu cần bị bỏ lửng.'
      },
      {
        m: 3,
        nameEn: 'March',
        nameVi: 'Tháng 3',
        formula: 'PY(1) + 3 = 4 (Bday Conv: PM 3)',
        pm: '4',
        pmRoot: 4,
        um11: '14/5',
        um2: '5',
        tags: ['handover', 'grounding'],
        themeEn: 'Spring Architecture & Missing-4 Anchor',
        themeVi: 'Dựng Khung Mùa Xuân & Neo Vững Số 4',
        actionEn: 'Install one clean weekly workflow, budget check, and workspace rhythm—your Q1 grounding anchor!',
        actionVi: 'Thiết lập một quy trình tuần gọn gàng, rà soát ngân sách và nhịp làm việc cố định—điểm neo số 4 của Quý 1!',
        watchEn: 'Resisting mundane details or feeling boxed in by checklists.',
        watchVi: 'Ngại xử lý chi tiết nhỏ hoặc cảm thấy gò bó trước kế hoạch.'
      },
      {
        m: 4,
        nameEn: 'April',
        nameVi: 'Tháng 4',
        formula: 'PY(1) + 4 = 5 (Bday Conv: PM 4)',
        pm: '5',
        pmRoot: 5,
        um11: '15/6',
        um2: '6',
        tags: ['handover', 'creative'],
        themeEn: 'Dynamic Pivot & Fresh Horizons',
        themeVi: 'Chuyển Mình Linh Hoạt & Chân Trời Mới',
        actionEn: 'Welcome travel, unexpected opportunities, and agile experiments—a natural playground for Life Path 5.',
        actionVi: 'Đón nhận chuyến đi, cơ hội bất ngờ và thử nghiệm mới—sân chơi cực kỳ hợp nhịp Đường Đời 5.',
        watchEn: 'Impulsive detours that pull energy away from your top 2027 priority.',
        watchVi: 'Rẽ ngang theo cảm hứng nhất thời làm phân tán trọng tâm 2027.'
      },
      {
        m: 5,
        nameEn: 'May',
        nameVi: 'Tháng 5',
        formula: 'PY(1) + 5 = 6 (Bday Conv: PM 5)',
        pm: '6',
        pmRoot: 6,
        um11: '16/7',
        um2: '7',
        tags: ['handover', 'rest'],
        themeEn: 'Heart Sanctuary & AN Resonance',
        themeVi: 'Tổ Ấm Hài Hòa & Cộng Hưởng Tên AN',
        actionEn: 'Beautify your living space (apply Kua 1 East/SE touches), nurture loved ones, and strengthen client trust.',
        actionVi: 'Chăm chút không gian sống (ứng dụng hướng Đông/Đông Nam Kua 1), gắn kết gia đình và củng cố niềm tin đối tác.',
        watchEn: 'Saying yes to emotional obligations out of guilt.',
        watchVi: 'Nhận lời giúp đỡ vượt quá giới hạn chỉ vì cả nể.'
      },
      {
        m: 6,
        nameEn: 'June',
        nameVi: 'Tháng 6',
        formula: 'PY(1) + 6 = 7 (Bday Jun 11 ★)',
        pm: '7',
        pmRoot: 7,
        isBirthday: true,
        um11: '17/8',
        um2: '8',
        tags: ['milestone', 'rest'],
        themeEn: '32nd Birthday Portal & Inner Calibration',
        themeVi: 'Cổng Sinh Nhật 32 & Định Vị Nội Tâm',
        actionEn: 'Celebrate June 11 with spacious reflection—locking in full PY 1 momentum and sharpening Q3 strategy.',
        actionVi: 'Đón sinh nhật 11/06 trong không gian tĩnh tại—chính thức khóa trọn năng lượng Năm CN 1 và tinh chỉnh chiến lược Quý 3.',
        watchEn: 'Over-analyzing or isolating when a calm strategic review is all that’s needed.',
        watchVi: 'Suy nghĩ vòng vo quá mức thay vì nhìn thẳng vào dữ kiện cốt lõi.'
      },
      {
        m: 7,
        nameEn: 'July',
        nameVi: 'Tháng 7',
        formula: 'PY(1) + 7 = 8',
        pm: '8',
        pmRoot: 8,
        um11: '18/9',
        um2: '9',
        tags: ['milestone', 'launch'],
        themeEn: 'Executive Breakthrough & Pinnacle 8 Echo',
        themeVi: 'Bứt Phá Thực Thi & Cộng Hưởng Đỉnh Cao 8',
        actionEn: 'Negotiate boldly, finalize commercial agreements, and claim visible leadership—triple-8 resonance!',
        actionVi: 'Đàm phán tự tin, chốt thỏa thuận thương mại và khẳng định vị thế dẫn dắt—cộng hưởng mạnh với Đỉnh Cao 8!',
        watchEn: 'Power struggles or pushing team members faster than they can absorb.',
        watchVi: 'Căng thẳng quyền lực hoặc thúc ép tiến độ vượt nhịp cộng sự.'
      },
      {
        m: 8,
        nameEn: 'August',
        nameVi: 'Tháng 8',
        formula: 'PY(1) + 8 = 9',
        pm: '9',
        pmRoot: 9,
        um11: '19/1',
        um2: '1',
        tags: ['rest'],
        themeEn: 'Graceful Release & Big-Picture Pruning',
        themeVi: 'Buông Bỏ Thanh Thoát & Tinh Gọn Tầm Nhìn',
        actionEn: 'Trim non-essential tasks, wrap up Q1–Q2 loose ends, and align your work with Maturity 9 purpose.',
        actionVi: 'Cắt tỉa đầu việc phụ, khép gọn tồn đọng nửa đầu năm và căn chỉnh công việc theo giá trị Số Trưởng Thành 9.',
        watchEn: 'Emotional fatigue from carrying unfinished commitments.',
        watchVi: 'Mệt mỏi cảm xúc do giữ lại những đầu việc không còn phù hợp.'
      },
      {
        m: 9,
        nameEn: 'September',
        nameVi: 'Tháng 9',
        formula: 'PY(1) + 9 = 10/1',
        pm: '10/1',
        pmRoot: 1,
        um11: '20/2',
        um2: '2',
        tags: ['launch', 'creative'],
        themeEn: 'Double-1 Ignition & Signature Launch',
        themeVi: 'Cú Hích Kép Số 1 & Khởi Sự Nổi Bật',
        actionEn: 'Launch your boldest autumn initiative! PY 1 + PM 10/1 delivers crisp pioneer clarity and fresh autonomy.',
        actionVi: 'Ra mắt dự án trọng điểm mùa thu! Năm CN 1 + Tháng 10/1 tiếp sức tiên phong sắc nét và tự chủ mạnh mẽ.',
        watchEn: 'Rushing past stakeholder feedback in the thrill of launch.',
        watchVi: 'Quá hứng khởi khởi chạy mà bỏ qua góp ý thực tế từ cộng sự.'
      },
      {
        m: 10,
        nameEn: 'October',
        nameVi: 'Tháng 10',
        formula: 'PY(1) + 10 = 11/2 (Master)',
        pm: '11/2',
        pmRoot: 2,
        isMaster: true,
        um11: '21/3',
        um2: '3',
        tags: ['milestone', 'launch'],
        themeEn: 'Master 11/2 Portal — Illuminated Peak',
        themeVi: 'Cổng Bậc Thầy 11/2 — Đỉnh Sáng Trực Giác',
        actionEn: 'Peak intuitive month of 2027! Trust serendipitous introductions, showcase visionary craft, and protect restorative sleep.',
        actionVi: 'Tháng trực giác thăng hoa nhất năm 2027! Đón nhận những kết nối hữu duyên, tỏa sáng tầm nhìn và giữ giấc ngủ sâu.',
        watchEn: 'Sensory overstimulation or absorbing others’ stress.',
        watchVi: 'Quá tải thần kinh hoặc hấp thụ căng thẳng từ môi trường xung quanh.'
      },
      {
        m: 11,
        nameEn: 'November',
        nameVi: 'Tháng 11',
        formula: 'PY(1) + 11 = 12/3 (UM 22/4!)',
        pm: '12/3',
        pmRoot: 3,
        um11: '22/4',
        um2: '4',
        tags: ['creative', 'milestone'],
        themeEn: 'Storytelling Meets Master 22/4 Craft',
        themeVi: 'Truyền Cảm Hứng Gặp Nền Móng 22/4',
        actionEn: 'Share wins publicly, host warm gatherings, and pair joyful 3 voice with Universal Month 22/4 structural rigor.',
        actionVi: 'Chia sẻ thành quả, tổ chức kết nối ấm áp và ghép giọng nói sáng tạo số 3 cùng sự bài bản của Tháng TG 22/4.',
        watchEn: 'Scattering focus before locking in Q4 deliverables.',
        watchVi: 'Phân tán năng lượng trước khi chốt xong mục tiêu Quý 4.'
      },
      {
        m: 12,
        nameEn: 'December',
        nameVi: 'Tháng 12',
        formula: 'PY(1) + 12 = 13/4 (Karmic)',
        pm: '13/4',
        pmRoot: 4,
        isKarmic: true,
        um11: '23/5',
        um2: '5',
        tags: ['grounding'],
        themeEn: 'Year-End Stone Foundations (13/4)',
        themeVi: 'Khóa Sổ Bền Vững Cuối Năm (13/4)',
        actionEn: 'Audit finances, document SOPs, and celebrate every habit that held steady—preparing cleanly for Master 2028 (PY 11/2).',
        actionVi: 'Tổng kết tài chính, lưu chuẩn quy trình và ghi nhận từng thói quen đã giữ vững—tạo đà đẹp bước sang 2028 (Năm CN 11/2).',
        watchEn: 'Year-end perfectionism or trying to cram a quarter’s admin into one frantic week.',
        watchVi: 'Cầu toàn cuối năm hoặc dồn toàn bộ việc giấy tờ vào tuần cuối cùng.'
      }
    ],
    dailyGuidance: {
      1: {
        en: {
          title: 'Bold Initiation & Fresh Autonomy',
          aff: 'I initiate clearly and let decisive action open new doors.',
          prompt: 'What single priority deserves your first bold step today before checking other people’s agendas?'
        },
        vi: {
          title: 'Khởi Xướng Tự Chủ & Tiên Phong',
          aff: 'Mình khởi sự rõ ràng và để hành động quyết đoán mở ra cánh cửa mới.',
          prompt: 'Việc quan trọng nào xứng đáng nhận bước đi chủ động đầu tiên của bạn hôm nay?'
        }
      },
      2: {
        en: {
          title: 'Intuitive Diplomacy & Calm Listening',
          aff: 'My quiet radar reads what matters without rushing.',
          prompt: 'Where can gentle listening or thoughtful partnership accomplish more than pushing solo today?'
        },
        vi: {
          title: 'Ngoại Giao Trực Giác & Lắng Nghe',
          aff: 'Trực giác điềm tĩnh giúp mình nhìn thấu điều cốt lõi mà không cần vội vàng.',
          prompt: 'Ở đâu sự lắng nghe tinh tế và hợp tác mềm mại sẽ hiệu quả hơn việc tự mình đẩy nhanh hôm nay?'
        }
      },
      3: {
        en: {
          title: 'Expressive Spark & Creative Voice',
          aff: 'I share ideas with warmth, wit, and effortless clarity.',
          prompt: 'What story, pitch, or creative concept wants to be voiced aloud rather than kept inside?'
        },
        vi: {
          title: 'Tia Sáng Sáng Tạo & Tiếng Nói Cuốn Hút',
          aff: 'Mình sẻ chia ý tưởng bằng sự ấm áp, duyên dáng và rõ ràng.',
          prompt: 'Ý tưởng, câu chuyện hay lời đề xuất nào hôm nay cần được cất lên thay vì giữ kín trong đầu?'
        }
      },
      4: {
        en: {
          title: 'Stone Foundations & Grounded Craft',
          aff: 'Simple daily systems protect my freedom and amplify my talent.',
          prompt: 'Which one recurring process, checklist, or financial detail can you tidy in 30 focused minutes today?'
        },
        vi: {
          title: 'Nền Móng Vững Chắc & Kỷ Luật Êm Ái',
          aff: 'Những nề nếp gọn gàng mỗi ngày bảo vệ tự do và nhân đôi tài năng của mình.',
          prompt: 'Quy trình, bảng việc hay chi tiết tài chính nào bạn có thể sắp xếp gọn ghẽ trong 30 phút hôm nay?'
        }
      },
      5: {
        en: {
          title: 'Agile Motion & Catalytic Curiosity',
          aff: 'I welcome fresh perspectives while keeping my core compass steady.',
          prompt: 'How can you invite healthy variety into today’s routine without scattering your main commitment?'
        },
        vi: {
          title: 'Nhịp Chuyển Động Linh Hoạt & Tò Mò',
          aff: 'Mình đón nhận góc nhìn mới mẻ trong khi vẫn giữ vững trục định hướng cốt lõi.',
          prompt: 'Làm sao để thêm một chút mới mẻ đầy hứng khởi hôm nay mà không làm lệch mục tiêu chính?'
        }
      },
      6: {
        en: {
          title: 'Venusian Warmth & Balanced Boundaries',
          aff: 'I care deeply for beauty and people while honoring my own space.',
          prompt: 'How can you bring warmth to a relationship or workspace today without over-giving?'
        },
        vi: {
          title: 'Hơi Ấm Sao Kim & Ranh Giới Lành Mạnh',
          aff: 'Mình chăm chút cái đẹp và người thân yêu trong sự tôn trọng ranh giới của chính mình.',
          prompt: 'Bạn có thể lan tỏa sự ấm áp cho một mối quan hệ hay không gian sống hôm nay theo cách nhẹ nhõm nhất như thế nào?'
        }
      },
      7: {
        en: {
          title: 'Quiet Discernment & Inner Calibration',
          aff: 'Solitude sharpens my clarity and recharges my nervous system.',
          prompt: 'What 30-minute quiet pause will let your sharp mind filter signal from noise today?'
        },
        vi: {
          title: 'Tĩnh Lặng Chiêm Nghiệm & Lọc Tín Hiệu',
          aff: 'Khoảng lặng giúp trí tuệ mình sáng tỏ và tái tạo năng lượng thần kinh.',
          prompt: '30 phút tĩnh lặng nào hôm nay sẽ giúp bạn tách bạch điều thật sự quan trọng khỏi nhiễu loạn?'
        }
      },
      8: {
        en: {
          title: 'Executive Leverage & Fair Value',
          aff: 'I claim the true value of my craft with calm, ethical authority.',
          prompt: 'What high-leverage decision, pricing standard, or strategic milestone deserves firm ownership today?'
        },
        vi: {
          title: 'Bản Lĩnh Điều Hành & Giá Trị Xứng Đáng',
          aff: 'Mình khẳng định giá trị xứng đáng của bản thân bằng sự điềm tĩnh và chính trực.',
          prompt: 'Quyết định chiến lược hay cột mốc giá trị nào hôm nay cần sự dứt khoát rõ ràng của bạn?'
        }
      },
      9: {
        en: {
          title: 'Compassionate Closure & Wide Horizon',
          aff: 'Releasing what is complete creates spaciousness for what is next.',
          prompt: 'What outdated task, expectation, or lingering clutter can you gracefully finish and release today?'
        },
        vi: {
          title: 'Khép Lại Bao Dung & Chân Trời Rộng Mở',
          aff: 'Buông nhẹ những gì đã trọn vẹn mở ra khoảng trời thênh thang cho điều mới đến.',
          prompt: 'Đầu việc cũ, kỳ vọng cũ hay sự bừa bộn nào hôm nay đã sẵn sàng được khép lại nhẹ nhàng?'
        }
      },
      11: {
        en: {
          title: 'Master 11/2 Day · Illuminated Radar',
          aff: 'I trust my clear intuitive flash and ground it in calm, practical grace.',
          prompt: 'What sudden insight or synchronicity surfaced today—and what one grounded step honors it?'
        },
        vi: {
          title: 'Ngày Bậc Thầy 11/2 · Trực Giác Khai Sáng',
          aff: 'Mình tin vào tia sáng trực giác trong trẻo và neo nó vào một bước đi thực tế êm ái.',
          prompt: 'Tín hiệu trực giác hay sự trùng hợp tinh tế nào xuất hiện hôm nay, và một bước nhỏ nào giúp hiện thực hóa nó?'
        }
      },
      22: {
        en: {
          title: 'Master 22/4 Day · Visionary Architecture',
          aff: 'I turn inspired vision into tangible craft, one steady stone at a time.',
          prompt: 'What long-term dream can you translate into a concrete blueprint or repeatable habit today?'
        },
        vi: {
          title: 'Ngày Bậc Thầy 22/4 · Kiến Trúc Tầm Nhìn',
          aff: 'Mình chuyển hóa cảm hứng lớn thành công trình thực tế bằng từng viên gạch vững chắc.',
          prompt: 'Ước mơ dài hạn nào hôm nay có thể được phác thảo thành một bản kế hoạch hoặc thói quen cụ thể?'
        }
      }
    }
  },

  chaldean: {
    subtitle: {
      en: 'Comparing ancient Babylonian 1–8 phonetic vibrations (9 Sacred) across NGUYEN THI KIEU AN (55→10/1), AN (6), KIEU AN (20/2), and NGUYEN AN (31/4).',
      vi: 'Đối chiếu rung động âm vị cổ Babylon 1–8 (số 9 thiêng) qua NGUYEN THI KIEU AN (55→10/1), AN (6), KIEU AN (20/2) và NGUYEN AN (31/4).'
    },
    comparisonBanner: {
      birthBannerSuffix: {
        en: 'Chaldean 55 → 10/1 (Sub-9: 46 → 37) · 8 Divergent Tiles',
        vi: 'Chaldean 55 → 10/1 (Trừ 9: 46 → 37) · 8 Ô Khác Giá Trị'
      },
      dailyBannerSuffix: {
        en: '100% Cross-System Invariant (A=1, N=5)',
        vi: 'Bất Biến Liên Hệ Thống 100% (A=1, N=5)'
      },
      summaryHeader: {
        en: 'AN · EAST = WEST MATCH',
        vi: 'AN · ĐỒNG NHẤT ĐÔNG – TÂY'
      },
      summaryValue: '6 (Venus)',
      summarySubtext: {
        en: 'Expr 6 · SU 1 · Pers 5',
        vi: 'SM 6 · LH 1 · NC 5'
      }
    },
    compounds: [
      {
        num: '55 → 10/1',
        nameEn: 'The Wheel of Fortune (Dual >52 Rule: 46/37)',
        nameVi: 'Bánh Xe Vận Mệnh (Quy Tắc >52: 46/37)',
        whereEn: 'Full Birth Name NGUYEN THI KIEU AN (25+10+14+6 = 55) & THI (10)',
        whereVi: 'Họ Tên Khai Sinh NGUYEN THI KIEU AN (55) & Tên Đệm THI (10)',
        cheiroEn: 'Cheiro views 10 as the Wheel of Fortune—rise, honor, and self-determined destiny—while subtracting 9 from 55 yields 46 (equivalent to 37: extraordinary good fortune in love, friendship, and loyal partnerships).',
        cheiroVi: 'Cheiro gọi số 10 là Bánh Xe Vận Mệnh—biểu tượng của danh dự, thăng tiến và làm chủ vận trình—còn phép trừ 9 từ 55 cho ra 46 (tương đương 37: phúc lộc đặc biệt trong tình yêu, tri kỷ và hợp tác bền đẹp).',
        goodmanEn: 'Psychologically, both 10/1 and 37 emphasize that her name’s outer reputation rises swiftly whenever courage, ethical fairness, and generous partnerships work hand in hand.',
        goodmanVi: 'Dưới góc nhìn tâm lý, cả 10/1 và 37 đều cho thấy uy tín của Kiều An tỏa sáng mạnh mẽ nhất khi bản lĩnh tiên phong đi cùng lòng chính trực và những cộng sự tin cậy.'
      },
      {
        num: '6',
        nameEn: 'Venus — Magnetic Harmony & Grace',
        nameVi: 'Sao Kim — Sức Hút Hài Hòa & Duyên Dáng',
        whereEn: 'Daily Operating Name AN (A1 + N5 = 6 — 100% Invariant)',
        whereVi: 'Tên Thường Gọi AN (A1 + N5 = 6 — Bất Biến 100%)',
        cheiroEn: 'Pure Venus vibration: magnetic charm, aesthetic refinement, social ease, and effortless attraction of supportive people and refined environments.',
        cheiroVi: 'Rung động thuần khiết của Sao Kim: sức hút tự nhiên, gu thẩm mỹ tinh tế, dễ tạo thiện cảm và thu hút quý nhân cùng môi trường sống thanh lịch.',
        goodmanEn: 'Because both A(1) and N(5) are identical in Pythagorean and Chaldean tables, AN operates with zero East–West friction—filling her missing Karmic Lesson 6 every single day.',
        goodmanVi: 'Nhờ cả A(1) và N(5) đều giữ nguyên giá trị giữa hai hệ, tên AN vận hành hoàn toàn mượt mà không ma sát—bù đắp trực tiếp Bài học Nghiệp quả 6 mỗi ngày.'
      },
      {
        num: '25/7',
        nameEn: 'Strength Gained Through Experience',
        nameVi: 'Bản Lĩnh Chín Muồi Qua Trải Nghiệm',
        whereEn: 'Surname NGUYEN (N5+G3+U6+Y1+E5+N5 = 25 → 7)',
        whereVi: 'Họ NGUYEN (5+3+6+1+5+5 = 25 → 7)',
        cheiroEn: 'Cheiro describes 25 as discernment earned not from sheltered theory, but from real-world trials—rewarding the bearer with calm wisdom and late-blooming durability.',
        cheiroVi: 'Cheiro mô tả số 25 là sự sắc sảo không đến từ lý thuyết sách vở, mà được tôi luyện qua trải nghiệm thực tế—mang lại trí tuệ vững vàng và độ bền lâu dài.',
        goodmanEn: 'Echoes her Life Path 5 learning style and Subconscious Self 7: early experiments become the exact competitive moat that makes her mid-30s leadership unshakable.',
        goodmanVi: 'Đồng điệu sâu sắc với Đường Đời 5 và Tiềm Thức 7: chính những trải nghiệm thực chiến tuổi 20 trở thành lợi thế cạnh tranh vững chắc ở tuổi 30+.'
      },
      {
        num: '20/2',
        nameEn: 'The Awakening (Spiritual Call)',
        nameVi: 'Sự Thức Tỉnh (Tiếng Gọi Nội Tâm)',
        whereEn: 'Compound Given Name KIEU AN (KIEU 14 + AN 6 = 20 → 2)',
        whereVi: 'Tên Ghép KIEU AN (KIEU 14 + AN 6 = 20 → 2)',
        cheiroEn: 'Called “The Awakening” or “Judgement” in classical symbolism: signals a fresh purpose, elevated ideals, and a focus on meaningful mission over purely materialistic striving.',
        cheiroVi: 'Trong biểu tượng cổ điển mang tên “Sự Thức Tỉnh”: đánh dấu bước chuyển nhận thức mới, lý tưởng cao đẹp và hướng về ý nghĩa sâu xa thay vì chỉ chạy theo vật chất thuần túy.',
        goodmanEn: 'Makes KIEU AN a lovely signature for mentoring, writing, creative direction, and purpose-led work—echoing her Master 11/2 Birthday and emerging Maturity 9.',
        goodmanVi: 'Biến KIEU AN thành chữ ký tuyệt đẹp cho viết lách, sáng tạo, cố vấn và các dự án giàu giá trị nhân văn—hòa nhịp với Ngày Sinh 11/2 và Trưởng Thành 9.'
      },
      {
        num: '31/4',
        nameEn: 'The Recluse vs. Pythagorean Master 11/2',
        nameVi: 'Ẩn Sĩ Độc Bản vs. Bậc Thầy 11/2',
        whereEn: 'Short Professional Signature NGUYEN AN (Chaldean 31/4 vs. Pyth 38/11/2)',
        whereVi: 'Chữ Ký Ngắn NGUYEN AN (Chaldean 31/4 đối chiếu Pythagoras 38/11/2)',
        cheiroEn: 'Cheiro cautions that 31 carries brilliant, independent originality yet can feel solitary or isolated materially—standing in dramatic contrast to its Pythagorean Master 11/2 total!',
        cheiroVi: 'Cheiro lưu ý số 31 mang trí tuệ độc đáo, tự lập cao nhưng có thể tạo cảm giác đơn độc về mặt vật chất—tạo nên sự tương phản cực kỳ đáng chú ý với tổng Bậc Thầy 11/2 bên Pythagoras!',
        goodmanEn: 'Strategic takeaway: deploy AN (6) for daily warmth and client rapport, KIEU AN (20/2) for creative depth, and reserve NGUYEN AN selectively for visionary solo thought-leadership rather than purely transactional commerce.',
        goodmanVi: 'Chiến lược ứng dụng: ưu tiên AN (6) cho giao tiếp và kết nối khách hàng, KIEU AN (20/2) cho chiều sâu sáng tạo, và chỉ dùng NGUYEN AN có chủ đích cho vai trò chuyên gia tư tưởng độc lập.'
      },
      {
        num: '14/5',
        nameEn: 'Movement, Communication & Prudent Risk',
        nameVi: 'Dịch Chuyển, Giao Tiếp & Quản Trị Rủi Ro',
        whereEn: 'Middle Name KIEU (K2+I1+E5+U6 = 14 → 5)',
        whereVi: 'Tên Đệm KIEU (2+1+5+6 = 14 → 5)',
        cheiroEn: 'Associated with dynamic motion, commerce, media, and magnetic public reach—advising caution against speculative gambles and hasty pledges.',
        cheiroVi: 'Gắn liền với truyền thông, thương mại, sự linh hoạt và sức lan tỏa—nhắc nhở quản trị rủi ro tỉnh táo và tránh đầu cơ cảm tính.',
        goodmanEn: 'Reinforces her Life Path 5 vitality: verify details before signing, and channel kinetic energy into high-craft communications and adaptable ventures.',
        goodmanVi: 'Cộng hưởng với sức sống Đường Đời 5: luôn kiểm chứng kỹ điều khoản trước khi ký kết và dồn năng lượng vào truyền thông tinh tế, sáng tạo.'
      }
    ]
  },

  playbook: {
    paradoxMasteryLabel: {
      en: 'Integration Strategy:',
      vi: 'Chiến Lược Dung Hòa:'
    },
    journalPlaceholder: {
      en: 'Write your private thoughts, 2027 goals, or daily reflections here (stored only in this browser)...',
      vi: 'Ghi lại chiêm nghiệm riêng, mục tiêu 2027 hoặc nhật ký hằng ngày của bạn tại đây (chỉ lưu trên trình duyệt này)...'
    },
    paradoxes: [
      {
        id: 'freedom-structure',
        numbers: 'LP 23/5 + HP 5 ↔ Expr 13/4 + Missing 4',
        en: {
          title: 'The Unchained Builder Paradox',
          friction: 'Five 5s in her name plus Life Path 5 crave open horizons and rapid variety, while Expression 13/4 and Doubled Challenge 4 refuse shortcuts—yet digit 4 is absent from both birthdate and name.',
          strategy: 'Build “minimum viable structure”: 2-hour protected deep-work blocks, one visual Kanban board, and automated savings—so reliable systems liberate your 5 mind to explore without chaos.'
        },
        vi: {
          title: 'Nghịch Lý Kiến Trúc Sư Yêu Tự Do',
          friction: 'Năm chữ số 5 cùng Đường Đời 5 khao khát tự do và đổi mới liên tục, trong khi Sứ Mệnh 13/4 và Thử Thách kép 4 từ chối đường tắt—dù số 4 vắng bóng ở cả ngày sinh lẫn tên.',
          strategy: 'Xây “kỷ luật tối giản thông minh”: khung 2 giờ tập trung sâu mỗi sáng, một bảng quản lý trực quan và tiết kiệm tự động—để hệ thống giải phóng tâm trí số 5 bay cao mà không rối nhịp.'
        }
      },
      {
        id: 'warmth-reserve',
        numbers: 'Soul Urge 24/6 ↔ Pers 16/7 + Missing 6',
        en: {
          title: 'The Warm Sanctuary Behind Poised Glass',
          friction: 'Her inner heart (24/6) craves beauty, loyal connection, and caring community, yet strangers first meet composed, analytical 16/7 reserve—and missing 6 tests clean relational boundaries.',
          strategy: 'Lead daily interactions with AN (Venus 6 · Pers 5) to invite instant warmth, then let honest boundaries protect your energy so generosity never tips into quiet resentment.'
        },
        vi: {
          title: 'Trái Tim Ấm Áp Sau Lớp Kính Điềm Tĩnh',
          friction: 'Nội tâm (24/6) yêu cái đẹp và sự gắn kết chân thành, nhưng người mới gặp lại thấy vẻ 16/7 kín đáo, sắc sảo—còn bài học khuyết 6 thử thách ranh giới trong việc cho đi.',
          strategy: 'Khởi đầu giao tiếp bằng tên AN (Sao Kim 6 · Nhân cách 5) để mở thiện cảm tự nhiên, đồng thời giữ ranh giới trung thực để lòng tốt luôn nhẹ nhõm, bền lâu.'
        }
      },
      {
        id: 'lightning-grounding',
        numbers: 'Master 11/2 + Vacillating 53.3% ↔ Grounded 6.7%',
        en: {
          title: 'High-Voltage Antenna on Fast Feet',
          friction: 'Master 11/2 sensitivity plus Strong Mental/Intuitive planes (66.7%) and 53.3% Vacillating letters (Master 38/11) can trigger overstimulation and decision fatigue when moving at 5’s speed.',
          strategy: 'Anchor your nervous system physically every day: Kua 1 Water/Wood sanctuary rituals (morning walks, breathwork, facing SE/E/S/N while working), and never make major calls when exhausted.'
        },
        vi: {
          title: 'Ăng-Ten Cao Áp Trên Đôi Chân Thần Tốc',
          friction: 'Độ nhạy Bậc Thầy 11/2 cùng 66,7% Trí tuệ/Trực giác và 53,3% nhịp Dao động (38/11) dễ gây quá tải thần kinh hoặc mệt mỏi quyết định khi chạy theo tốc độ của số 5.',
          strategy: 'Neo cơ thể về mặt đất mỗi ngày: đi bộ ngoài trời, hít thở sâu, bài trí góc làm việc hợp hướng Kua 1 (Đông Nam, Đông, Nam, Bắc) và không bao giờ chốt việc lớn lúc kiệt sức.'
        }
      },
      {
        id: 'signature-duality',
        numbers: 'NGUYEN AN: Pyth 11/2 ↔ Chaldean 31/4',
        en: {
          title: 'The Strategic Signature Paradox',
          friction: 'Short signature NGUYEN AN illuminates Pythagorean Master 11/2 yet translates to Chaldean 31/4 (The Recluse)—brilliant originality that can feel solitary in pure commerce.',
          strategy: 'Deploy your three names intentionally like precision lenses: AN (6) for daily magnetism & client trust, KIEU AN (25/7 · 20/2) for creative depth & mentoring, and full legal NGUYEN THI KIEU AN (13/4 · 55→10/1) for lasting contracts.'
        },
        vi: {
          title: 'Nghịch Lý Chiến Lược Chữ Ký',
          friction: 'Chữ ký ngắn NGUYEN AN sáng rực Bậc Thầy 11/2 theo Pythagoras nhưng lại mang số 31/4 (Ẩn sĩ) bên Chaldean—sắc sảo độc bản nhưng dễ tạo cảm giác đơn độc trong thương mại thuần túy.',
          strategy: 'Sử dụng linh hoạt bộ ba tên gọi có chủ đích: AN (6) cho giao tiếp và khách hàng, KIEU AN (25/7 · 20/2) cho sáng tạo và cố vấn, và họ tên đầy đủ NGUYEN THI KIEU AN (13/4 · 55→10/1) cho hợp đồng dài hạn.'
        }
      }
    ],
    domains: [
      {
        id: 'career-signature',
        en: {
          title: 'Career, Leadership & Signature Strategy',
          summary: 'Thrive in roles uniting people, adaptability, intuitive trend-sensing, and tangible craft—such as brand strategy, UX/design, consulting, hospitality leadership, communications, or entrepreneurship.',
          checks: [
            'Use AN (Venus 6 · 100% invariant) for everyday networking, client trust, and approachable leadership.',
            'Use KIEU AN (Pyth 25/7 · Chaldean 20/2) for creative direction, speaking, writing, and advisory depth.',
            'Leverage Doubled Pinnacle 8 (2027–2035) to negotiate fair commercial equity and scale flagship offerings.'
          ]
        },
        vi: {
          title: 'Sự Nghiệp, Lãnh Đạo & Chiến Lược Tên Gọi',
          summary: 'Tỏa sáng nhất ở các vai trò giao thoa giữa con người, sự linh hoạt, bắt nhịp xu hướng và sản phẩm hữu hình—như chiến lược thương hiệu, thiết kế/UX, tư vấn, quản trị dịch vụ cao cấp, truyền thông hoặc khởi nghiệp.',
          checks: [
            'Dùng tên AN (Sao Kim 6 · bất biến 100%) cho kết nối hằng ngày, xây dựng lòng tin khách hàng và dẫn dắt gần gũi.',
            'Dùng tên KIEU AN (Pyth 25/7 · Chaldean 20/2) cho định hướng sáng tạo, viết lách, chia sẻ chuyên môn và cố vấn.',
            'Tận dụng Đỉnh Cao 8 thứ hai (2027–2035) để đàm phán giá trị xứng đáng và mở rộng quy mô sự nghiệp bền vững.'
          ]
        }
      },
      {
        id: 'grounding-4-kua1',
        en: {
          title: 'Grounding the Missing 4 & Kua 1 Sanctuary',
          summary: 'Turn your empty 4 cell and Lo Shu 4–3–8 gap into a calm competitive edge—paired with Female Kua 1 (Kan Water · East Group · Wood Birth-Year) spatial alignment.',
          checks: [
            'Protect one 90-minute morning focus block with phone silenced before diving into dynamic 5 communications.',
            'Keep a single lightweight weekly review (money, top 3 deliverables, rest) so 13/4 craft stays effortless.',
            'Orient your desk or headboard toward Kua 1 auspicious sectors: Southeast (Wealth), East (Health), South (Harmony), or North (Calm).'
          ]
        },
        vi: {
          title: 'Neo Vững Số 4 & Không Gian Phong Thủy Kua 1',
          summary: 'Biến ô trống số 4 và trục Lo Shu 4–3–8 thành lợi thế cạnh tranh điềm tĩnh—kết hợp hài hòa với Nữ Kua 1 (Khảm Thủy · Đông Tứ Mệnh · Năm sinh hành Mộc).',
          checks: [
            'Bảo vệ một khung 90 phút tập trung sâu buổi sáng (tắt thông báo) trước khi bước vào nhịp giao tiếp số 5.',
            'Duy trì 1 buổi rà soát ngắn mỗi tuần (tài chính, 3 đầu việc chính, lịch nghỉ) để làm chủ 13/4 thật nhẹ nhàng.',
            'Ưu tiên hướng bàn làm việc hoặc đầu giường theo 4 hướng cát Kua 1: Đông Nam (Tài lộc), Đông (Sức khỏe), Nam (Hòa hợp), Bắc (Bình an).'
          ]
        }
      },
      {
        id: 'love-boundaries',
        en: {
          title: 'Love, Partnership & Emotional Boundaries',
          summary: 'Harmonize Life Path 5’s need for breathing room with Soul Urge 24/6’s craving for warm devotion and Master 11/2’s deep emotional empathy.',
          checks: [
            'Seek partners and close collaborators who celebrate your curiosity and respect your solo recharge space.',
            'Practice clean “warm no’s” so Karmic Lesson 6 stays generous rather than quietly overextended.',
            'Honor your 4-year Essence 15/6 plateau (Ages 31–34) by investing in home beauty and loyal, reciprocal ties.'
          ]
        },
        vi: {
          title: 'Tình Cảm, Đồng Hành & Ranh Giới Cảm Xúc',
          summary: 'Hòa điệu nhu cầu không gian tự do của Đường Đời 5 với khát vọng gắn bó ấm áp của Linh Hồn 24/6 và độ thấu cảm sâu sắc của Bậc Thầy 11/2.',
          checks: [
            'Chọn người đồng hành và cộng sự biết trân trọng trí tò mò, sự phát triển và khoảng lặng riêng của bạn.',
            'Thực hành lời từ chối dịu dàng mà rõ ràng để Bài học Nghiệp quả 6 luôn tràn đầy niềm vui thay vì quá tải.',
            'Tận hưởng 4 năm Chu Kỳ Tinh Chất 15/6 (Tuổi 31–34) để vun đắp tổ ấm tinh tế và những mối quan hệ tương xứng.'
          ]
        }
      },
      {
        id: 'roadmap-2027',
        en: {
          title: '2027 Quarter-by-Quarter Launch Roadmap',
          summary: 'Navigate your PY 1 launch inside Master Universal Year 11/2 with rhythmic precision—honoring the Jan 1–Jun 10 handover before full ignition.',
          checks: [
            'Q1 (Jan–Mar · PM 2→3→4): Align key allies, pitch fresh concepts, and install your March missing-4 workflow.',
            'Q2 (Apr–Jun · PM 5→6→7): Experiment boldly in April, beautify sanctuary in May, and recalibrate on June 11 (32nd Birthday).',
            'Q3–Q4 (Jul–Dec · PM 8→9→10/1→11/2→12/3→13/4): Claim July authority, launch in Sept, shine in Oct 11/2, and cement systems in Dec 13/4.'
          ]
        },
        vi: {
          title: 'Lộ Trình Hành Động 4 Quý Năm 2027',
          summary: 'Dẫn nhịp Năm Cá Nhân 1 trong Năm Thế Giới Bậc Thầy 11/2 thật chuẩn xác—tôn trọng giai đoạn chuyển giao T1–T6 trước khi bứt tốc toàn lực.',
          checks: [
            'Quý 1 (T1–T3 · Tháng 2→3→4): Gắn kết cộng sự chủ chốt, khởi ý sáng tạo và dựng nề nếp số 4 vào Tháng 3.',
            'Quý 2 (T4–T6 · Tháng 5→6→7): Thử nghiệm linh hoạt Tháng 4, chăm chút tổ ấm Tháng 5 và định vị lại dịp Sinh nhật 11/06.',
            'Quý 3–4 (T7–T12 · Tháng 8→13/4): Chốt vị thế Tháng 7, ra mắt lớn Tháng 9, tỏa sáng Tháng 10 (11/2) và khóa nền móng Tháng 12 (13/4).'
          ]
        }
      }
    ]
  },

  auditEntries: {
    'life-path': {
      titleEn: 'Life Path Number · 1995-06-11',
      titleVi: 'Kiểm Chứng Số Đường Đời · 11/06/1995',
      steps: [
        '3-Cycle Component Preserving Master 11 (Primary · Decoz/Goodwin): Month 06 (6) + Day 11 (11) + Year 1995 (1+9+9+5 = 24 → 6) = 6 + 11 + 6 = 23 → 23/5 (Root 5 · Royal Star)',
        'Straight Horizontal Summation: 1 + 9 + 9 + 5 + 0 + 6 + 1 + 1 = 32 → 32/5 (Root 5)',
        'Vertical Column Addition: 1995 + 6 + 11 = 2012 → 2 + 0 + 1 + 2 = 5 (2012/5)',
        'Single-Digit 3-Cycle Variant (Day 11→2): 6 + 2 + 6 = 14 → 14/5 (Methodological KD 14 artifact)'
      ],
      noteEn: 'All four reduction methods converge unanimously on Root 5. Preserving Master Day 11 per Decoz/Goodwin reveals the luminous 23/5 compound without creating the 14/5 pre-reduction artifact.',
      noteVi: 'Cả bốn phương pháp đều hội tụ tuyệt đối về Số Gốc 5. Giữ nguyên Ngày Sinh Bậc Thầy 11 theo chuẩn Decoz/Goodwin cho ra hợp số 23/5 rạng rỡ thay vì biến thể 14/5.'
    },
    'birthday-sun': {
      titleEn: 'Master 11/2 Birthday & Sun / Attitude Number (17/8)',
      titleVi: 'Ngày Sinh Bậc Thầy 11/2 & Số Thái Độ / Mặt Trời (17/8)',
      steps: [
        'Birthday Number: Calendar Day 11 → Master 11/2 (Sunday birth; single root 2; zero Karmic Debt)',
        'Sun / Attitude Number: Birth Month (6) + Birth Day (11) = 17 → 17/8 (Single-digit check: 6 + 2 = 8)',
        'Annual Personal Year Anchor: Sun Root 8 is added to each Universal Year root (with Master Day 11 tracked in horizontal checks)'
      ],
      noteEn: 'Her Master 11/2 Birthday acts as a high-sensitivity intuitive antenna, balanced by crisp executive poise from Sun Attitude 17/8.',
      noteVi: 'Ngày Sinh Bậc Thầy 11/2 đóng vai trò ăng-ten trực giác nhạy bén, được cân bằng bởi phong thái bản lĩnh của Số Thái Độ 17/8.'
    },
    'expression-birth': {
      titleEn: 'Expression (Destiny) · NGUYEN THI KIEU AN',
      titleVi: 'Số Sứ Mệnh · NGUYEN THI KIEU AN (Tên Khai Sinh)',
      showLetters: 'birth',
      steps: [
        'Word Totals: NGUYEN = 5+7+3+7+5+5 = 32 (5) | THI = 2+8+9 = 19 (10/1) | KIEU = 2+9+5+3 = 19 (10/1) | AN = 1+5 = 6',
        'Component Reduction: 5 + 1 + 1 + 6 = 13 → 13/4 (Karmic Debt 13 · Root 4)',
        'Straight Horizontal Summation: 32 + 19 + 19 + 6 = 76 → 7 + 6 = 13 → 13/4 (Exact agreement!)'
      ],
      noteEn: 'Note: Single-word sums THI=19 and KIEU=19 are secondary sub-vibrations only, not core Karmic Debts. Both primary methods lock cleanly on Expression 13/4.',
      noteVi: 'Lưu ý: Tổng từ đơn THI=19 và KIEU=19 chỉ là sắc thái phụ, không tính là Nợ Nghiệp cốt lõi. Cả hai cách cộng chính đều khớp tuyệt đối Sứ Mệnh 13/4.'
    },
    'expression-daily': {
      titleEn: 'Expression (Destiny) · Daily Name AN',
      titleVi: 'Số Sứ Mệnh · Tên Thường Gọi AN',
      showLetters: 'daily',
      steps: [
        'Daily Name Letters: A(1) + N(5) = 6 (Pure Root 6 — Venus)',
        'Cross-System Verification: Pythagorean A(1)+N(5)=6 | Chaldean A(1)+N(5)=6 (100% Invariant!)',
        'Cultural Variants: KIEU AN = 25/7 (Comp 7) | NGUYEN AN = 38/11/2 (Comp 5+6 = Master 11/2) | THI KIEU AN = 44/8 (Comp 8)'
      ],
      noteEn: 'AN supplies the exact 6 energy absent from NGUYEN THI KIEU AN (Karmic Lesson 6) with zero friction between Pythagorean and Chaldean systems.',
      noteVi: 'Tên AN bổ sung đúng tần số 6 đang khuyết trong tên khai sinh (Bài học Nghiệp quả 6) và đồng nhất 100% giữa hai hệ Pythagoras và Chaldean.'
    },
    'soul-birth': {
      titleEn: 'Soul Urge (Vowels) · NGUYEN THI KIEU AN (Dual Y Audit)',
      titleVi: 'Số Linh Hồn (Nguyên Âm) · NGUYEN THI KIEU AN (Đối Chiếu Chữ Y)',
      showLetters: 'birth',
      steps: [
        'Primary (Vietnamese Phonology · Y = Vowel in uyê): NGUYEN(U3+Y7+E5=15→6) + THI(I9=9) + KIEU(I9+E5+U3=17→8) + AN(A1=1) = 24 → 24/6 (Straight: 42/6)',
        'Secondary Toggle (Decoz Positional Rule · Y = Consonant): NGUYEN(U3+E5=8) + THI(9) + KIEU(8) + AN(1) = 26 → 26/8 (Straight: 35/8)',
        'Checksum Parity: Vowels(42) + Consonants(34) = 76 [Y=V]  |  Vowels(35) + Consonants(41) = 76 [Y=C]'
      ],
      noteEn: 'Vietnamese phonology classifies Y in NGUYEN as a vowel (diphthong uyê), yielding warm 24/6 Soul Urge; Decoz’s English positional rule shifts it to executive 26/8.',
      noteVi: 'Theo ngữ âm Việt, chữ Y trong NGUYEN là nguyên âm (vần đôi uyê), cho ra Linh Hồn 24/6 ấm áp; quy tắc tiếng Anh của Decoz chuyển sang biến thể 26/8.'
    },
    'soul-daily': {
      titleEn: 'Soul Urge (Vowels) · Daily Name AN',
      titleVi: 'Số Linh Hồn (Nguyên Âm) · Tên Thường Gọi AN',
      showLetters: 'daily',
      steps: [
        'Vowel in AN: A = 1 (Pure Root 1 — Identical in Pythagorean & Chaldean)',
        'Cultural Variants: KIEU AN Vowels = 18/9 (Comp 9) | NGUYEN AN Vowels = 16/7 (Y=V) or 9 (Y=C)'
      ],
      noteEn: 'Adds bold, decisive 1 initiative directly into her inner drive, countering Master 11/2 hesitation.',
      noteVi: 'Bổ sung xung lực tiên phong và quyết đoán của số 1 vào nội tâm, giúp hóa giải sự do dự của Ngày Sinh 11/2.'
    },
    'personality-birth': {
      titleEn: 'Personality (Consonants) · NGUYEN THI KIEU AN (Dual Y Audit)',
      titleVi: 'Số Nhân Cách (Phụ Âm) · NGUYEN THI KIEU AN (Đối Chiếu Chữ Y)',
      showLetters: 'birth',
      steps: [
        'Primary (Y = Vowel): NGUYEN(N5+G7+N5=17→8) + THI(T2+H8=10→1) + KIEU(K2=2) + AN(N5=5) = 16 → 16/7 (KD 16 · Straight: 34/7)',
        'Secondary Toggle (Y = Consonant): NGUYEN(N5+G7+Y7+N5=24→6) + THI(1) + KIEU(2) + AN(5) = 14 → 14/5 (KD 14 · Straight: 41/5)'
      ],
      noteEn: 'Remarkable structural nuance: Straight addition (34/7 or 41/5) bypasses Karmic Debt, whereas Decoz component reduction surfaces a Personality Karmic Debt (16/7 or 14/5) under either Y rule.',
      noteVi: 'Điểm học thuật tinh tế: Cộng thẳng (34/7 hoặc 41/5) không hiện Nợ Nghiệp, nhưng cộng từng phần chuẩn Decoz hiện rõ 16/7 (hoặc 14/5) ở cả hai cách phân loại chữ Y.'
    },
    'personality-daily': {
      titleEn: 'Personality (Consonants) · Daily Name AN',
      titleVi: 'Số Nhân Cách (Phụ Âm) · Tên Thường Gọi AN',
      showLetters: 'daily',
      steps: [
        'Consonant in AN: N = 5 (Pure Root 5 — Identical in Pythagorean & Chaldean)',
        'Cultural Variants: KIEU AN Consonants = K(2)+N(5) = 7 | NGUYEN AN Consonants = 13/4 (22/4 raw, Y=V) or 11/2 (29/11 raw, Y=C)'
      ],
      noteEn: 'Brings her agile Life Path 5 right to the surface of first impressions—warming her poised 16/7 birth aura.',
      noteVi: 'Đưa nét duyên hoạt bát của Đường Đời 5 lên thẳng ấn tượng ban đầu—làm mềm vẻ ngoài kín đáo 16/7.'
    },
    'maturity-birth': {
      titleEn: 'Maturity Number · NGUYEN THI KIEU AN',
      titleVi: 'Số Trưởng Thành · NGUYEN THI KIEU AN',
      steps: [
        'Standard Root Addition: Life Path (5) + Birth Expression (4) = 9',
        'Compound Check: Life Path (23) + Expression (13) = 36 → 36/9 (Root 9)',
        'Activation Window: Surfaces progressively around ages 30–35 (active now at age 31!)'
      ],
      noteEn: 'Synthesizes her adventurous 5 freedom and disciplined 4 craft into compassionate, broad-impact 9 leadership.',
      noteVi: 'Hợp nhất tinh thần tự do số 5 và kỷ luật số 4 thành tầm nhìn nhân văn, cố vấn và lan tỏa của số 9.'
    },
    'maturity-daily': {
      titleEn: 'Daily Maturity Activation · AN',
      titleVi: 'Kích Hoạt Trưởng Thành · Tên Thường Gọi AN',
      steps: [
        'Daily Overlay Activation: Life Path (5) + Daily Expression AN (6) = 11 → Master 11/2',
        'Resonance Lock: Mirrors Birthday 11/2 & 27-Year Productive Period 11/2 (2027–2053)'
      ],
      noteEn: 'Speaking her daily name AN directly tunes her Life Path 5 into her Master 11/2 intuitive octave.',
      noteVi: 'Tên gọi hằng ngày AN điều chỉnh Đường Đời 5 cộng hưởng trực tiếp với tần số trực giác Bậc Thầy 11/2.'
    },
    'bridges-audit': {
      titleEn: 'Bridge Numbers Reconciliation',
      titleVi: 'Đối Chiếu Các Chỉ Số Cầu Nối',
      steps: [
        'LP–Expression Bridge: |LP(5) − Expr(4)| = 1 (Self-authored structure)',
        'SU–Personality Bridge (Y=Vowel): |SU(6) − Pers(7)| = 1 | (Y=Consonant): |8 − 5| = 3',
        'LP–Birthday Bridge: |LP(5) − Bday root(2)| = 3 (Creative expression)',
        'LP–Soul Urge Bridge: |5 − 6| = 1 (Y=Vowel) | |5 − 8| = 3 (Y=Consonant)'
      ],
      noteEn: 'Per Hans Decoz convention, Master Numbers are reduced to single roots when calculating Bridges.',
      noteVi: 'Theo quy chuẩn Hans Decoz, Số Bậc Thầy được rút về số gốc đơn khi tính Chỉ số Cầu nối.'
    },
    'balance-rt': {
      titleEn: 'Balance, Habit Challenge & Rational Thought Audit',
      titleVi: 'Kiểm Chứng Số Cân Bằng, Thói Quen & Tư Duy Lý Trí',
      steps: [
        'Balance Number (Initials N-T-K-A): 5 + 2 + 2 + 1 = 10 → 10/1 (Root 1)',
        'Habit Challenge (Total Letters): 6 + 3 + 4 + 2 = 15 → 15/6 (Root 6)',
        'Rational Thought (Functional AN + Day 11): 6 + 11 = 17 → 17/8 (Single: 6+2 = 8)',
        'Rational Thought (Compound KIEU AN + Day 11): 7 + 11 = 18 → 18/9 (Single: 7+2 = 9)',
        'Rational Thought (Literal NGUYEN caveat): 5 + 11 = 16 → 16/7'
      ],
      noteEn: 'Functional Vietnamese mapping (AN = Given Name) prevents Western left-to-right parsers from misreading surname NGUYEN as her first name.',
      noteVi: 'Ánh xạ chuẩn tên Việt (AN là tên chính) tránh lỗi các phần mềm phương Tây đọc nhầm họ NGUYEN thành tên gọi.'
    },
    'inclusion-audit': {
      titleEn: 'Inclusion Table, Planes Checksum & Subconscious Self',
      titleVi: 'Bảng Tần Suất, Kiểm Chứng Mặt Phẳng & Tiềm Thức',
      showLetters: 'birth',
      steps: [
        'NGUYEN THI KIEU AN (15 letters): 1:1(A) | 2:2(T,K) | 3:2(U,U) | 4:0 | 5:5(N,E,N,E,N) | 6:0 | 7:2(G,Y) | 8:1(H) | 9:2(I,I)',
        'Hidden Passion: 5 (5 occurrences = 33.3%) | Karmic Lessons: 4 & 6 | Subconscious Self: 9 − 2 = 7',
        'Planes Checksum: Physical(10) + Mental(31) + Emotional(20) + Intuitive(15) = 76 → 13/4',
        'Modes Checksum: Grounded(7) + Vacillating(38/11) + Creative(31) = 76 → 13/4'
      ],
      noteEn: 'Every horizontal and vertical sum across Letters, Vowels+Consonants, Planes, and Modes independently reproduces 76 → 13/4 with 100% parity.',
      noteVi: 'Mọi tổng ngang và tổng dọc từ Chữ cái, Nguyên âm+Phụ âm, Mặt phẳng đến Hành vi đều tái lập chính xác 76 → 13/4.'
    },
    'temporal-cycles': {
      titleEn: 'Periods, Pinnacles & Challenges (M=6, D=11/2, Y=6)',
      titleVi: 'Giai Đoạn, Đỉnh Cao & Thử Thách (T=6, N=11/2, N=6)',
      steps: [
        'Birth Components: Month 06 = 6 | Day 11 = 11/2 | Year 1995 = 24 → 6',
        'Period Cycles (36−LP 5 = Age 31; 31+27 = 58): Formative 6 (0–31) | Productive 11/2 (31–58, 2027–2053) | Harvest 24/6 (58+)',
        'Four Pinnacles: P1 17/8 (0–31) | P2 17/8 (32–40, 2027–2035) | P3 16/7 (41–49, 2036–2044) | P4 12/3 (50+)',
        'Four Challenges: C1 |6−2|=4 | C2 |2−6|=4 | Main C3 |4−4|=0 | C4 |6−6|=0'
      ],
      noteEn: 'Both the 36−LP rule (age 31) and Decoz’s PY-1 rule converge on 2027—marking a rare, decisive generational pivot.',
      noteVi: 'Cả quy tắc 36−ĐĐ (tuổi 31) lẫn quy tắc Năm CN 1 của Decoz đều hội tụ ngay năm 2027—tạo nên bước ngoặt chuyển giao cực kỳ rõ nét.'
    },
    'essence-cycle': {
      titleEn: 'Letter Transits & Essence Cycles (Ages 28–42)',
      titleVi: 'Chuyển Vận Chữ Cái & Chu Kỳ Tinh Chất (Tuổi 28–42)',
      steps: [
        'Functional Vietnamese Loops: Physical AN (6y) | Mental THIKIEU (38y) | Spiritual NGUYEN (32y)',
        'Age 30 (Jun 2025–26): A(1) + E(5) + N(5) = 11 → Master 11/2',
        'Ages 31–34 (Jun 2026–30 · 4-yr Plateau): N(5) + E(5) + N(5) = 15 → 15/6',
        'Age 35 (Jun 2030–31): N(5) + U(3) + N(5) = 13 → 13/4 (Locks with 2030 PY 13/4 · 22/4!)',
        'Age 36 (Jun 2031–32): A(1) + U(3) + N(5) = 9 | Compound Given Alt (KIEUAN/THI/NGUYEN) Ages 29–35 = 23/5'
      ],
      noteEn: 'Notice how Essence 15/6 provides 4 consecutive years of inner warmth and creative harmony right as she launches her bold 2027 PY 1 and Pinnacle 8 era.',
      noteVi: 'Chu kỳ Tinh Chất 15/6 kéo dài suốt 4 năm liên tiếp tạo bệ đỡ ấm áp và hài hòa đúng lúc Kiều An bước vào Năm CN 1 (2027) và Đỉnh Cao 8.'
    },
    'forecast-cycles': {
      titleEn: '2025–2030 Personal Years & 2027 Dual-Convention Months',
      titleVi: 'Công Thức Năm Cá Nhân 2025–2030 & 12 Tháng 2027',
      steps: [
        'Sun Anchor: Month(6) + Day(11) = 17 → Root 8',
        '2026 (UY 10/1): PY = 8+1 = 9 (Horiz 18/9) | Anchor 2026-12-31 → PY 9, PM 3, PD 7, UD 8',
        '2027 (UY 11/2 Master): PY = 8+2 = 10/1 (Keep-Master 6+11+11 = 28/10/1) | Jan 1 → PY 1, PM 2, PD 3, UD 4 | Jun 11 → PY 1, PM 7, PD 9, UD 1',
        '2028 (UY 3): PY = 8+3 = 11/2 Master | 2029 (UY 4): PY = 12/3 | 2030 (UY 5): PY = 13/4 std / 22/4 Master Day kept',
        'Handover Window (Jan 1–Jun 10, 2027): Calendar PY 1 (PM 2→6) vs. Birthday PY 9 (PM 1→5); both unite on Jun 11!'
      ],
      noteEn: 'Displaying both Calendar-Year (Jan 1) and Birthday-to-Birthday (Jun 11) Personal Month conventions transparently explains the transitional feel of early 2027.',
      noteVi: 'Đối chiếu song song Năm Dương lịch (01/01) và Năm Sinh nhật (11/06) giúp lý giải rõ cảm giác chuyển giao mượt mà trong 5 tháng đầu năm 2027.'
    },
    'chaldean-audit': {
      titleEn: 'Chaldean 1–8 Phonetic & Lo Shu / Kua 1 Audit',
      titleVi: 'Kiểm Chứng Chaldean 1–8 & Lo Shu / Phong Thủy Kua 1',
      showLetters: 'both',
      steps: [
        'Chaldean Word Sums: NGUYEN(25/7) + THI(10/1) + KIEU(14/5) + AN(6) = 55 → 10/1 (Wheel of Fortune; Sub-9: 55−9 = 46 → 37)',
        'Daily & Variant Totals: AN = 6 (100% Invariant!) | KIEU AN = 20/2 (Awakening) | NGUYEN AN = 31/4 (Recluse vs. Pyth Master 11/2)',
        'Lo Shu & Feng Shui (Female, 1995 post-Li Chun): Mulank 2 (Moon) | Bhagyank 5 (Mercury) | Kua 1 (9+5=14→5; 5+5=10→1 · Kan Water · East Group)',
        'Kua 1 Auspicious Directions: SE (Sheng Qi / Wealth), E (Tian Yi / Health), S (Yan Nian / Love), N (Fu Wei / Calm)'
      ],
      noteEn: 'Across all four traditions (Pythagorean, Chaldean, Phillips 3×3, and Lo Shu), her chart converges on one luminous story: high willpower and intuitive charm mastering grounded structure.',
      noteVi: 'Trên cả bốn hệ thống (Pythagoras, Chaldean, Lưới Phillips 3×3 và Lo Shu), hồ sơ của Kiều An hội tụ về một thông điệp nhất quán: ý chí mạnh mẽ và sức hút trực giác làm chủ nền móng bền vững.'
    }
  },

  glossarySubjectNotes: {
    'horizontal-vs-component': {
      formula: '3-Cycle Master 11: 6+11+6 = 23/5  |  Horiz: 32/5  |  Single-Digit: 14/5',
      en: 'In Nguyen Thi Kieu An’s birthdate (1995-06-11), all four methods resolve to Root 5; keeping Master 11 yields charismatic 23/5 instead of the 14/5 single-digit artifact.',
      vi: 'Với ngày sinh 11/06/1995 của Kiều An, cả 4 cách đều về gốc 5; giữ Bậc Thầy 11 cho ra số 23/5 rạng rỡ thay vì biến thể 14/5.'
    },
    'birth-vs-daily': {
      formula: 'Birth: NGUYEN THI KIEU AN (13/4 · 24/6 · 16/7)  |  Daily: AN (6 · 1 · 5)',
      en: 'NGUYEN THI KIEU AN sets her builder’s mandate (13/4) and poised depth (16/7); AN injects missing 6 warmth, bold 1 spark, and approachable 5 charm daily.',
      vi: 'NGUYEN THI KIEU AN đặt nền móng kiến tạo (13/4) và chiều sâu (16/7); tên AN bổ sung hơi ấm số 6, xung lực số 1 và nét duyên số 5 mỗi ngày.'
    },
    'light-shadow': {
      en: 'For Life Path 23/5 + Expression 13/4, Light is versatile mastery that builds lasting craft; Shadow is restless scattering or cutting corners under pressure.',
      vi: 'Với Đường Đời 23/5 + Sứ Mệnh 13/4, Ánh sáng là sự linh hoạt kiến tạo nên giá trị bền lâu; Bóng tối là dàn trải nóng vội hoặc đi đường tắt.'
    },
    'life-path': {
      en: '23/5 (Component keeping Master 11) / 32/5 (Horizontal) / 2012/5 (Vertical): The Royal Star Catalyst and Explorer.',
      vi: '23/5 (Từng phần giữ 11) / 32/5 (Cộng ngang) / 2012/5 (Cộng dọc): Người Khám Phá và Kết Nối đầy sức hút.'
    },
    expression: {
      en: 'Birth Expression 76/13/4 (zero-shortcuts Builder); Daily AN shifts overlay to 6 (Venus), filling Karmic Lesson 6.',
      vi: 'Sứ Mệnh khai sinh 76/13/4 (Kiến tạo bền bỉ không đi đường tắt); tên AN chuyển lớp phủ sang số 6 (Sao Kim), bù khuyết số 6.'
    },
    'soul-urge': {
      en: '24/6 (42/6 raw, Vietnamese Y=Vowel) longing for beauty and loyal harmony; secondary Y=Consonant toggle shows 26/8; AN adds decisive 1.',
      vi: '24/6 (thô 42/6, Y=Nguyên âm tiếng Việt) khát khao cái đẹp và hòa hợp; biến thể Y=Phụ âm ra 26/8; tên AN thêm nét quyết đoán số 1.'
    },
    personality: {
      en: 'Composed, observant 16/7 (34/7 raw; or 14/5 if Y=Consonant) in birth name, softened into breezy, magnetic 5 through AN.',
      vi: 'Vẻ ngoài điềm tĩnh kín đáo 16/7 (thô 34/7; hoặc 14/5 nếu Y=Phụ âm), được tên AN làm mềm thành sức hút số 5 thân thiện.'
    },
    birthday: {
      en: 'Born on the 11th (Sunday) → Master 11/2: High-sensitivity intuitive antenna, emotional intelligence, and artistic discernment.',
      vi: 'Sinh ngày 11 (Chủ Nhật) → Bậc Thầy 11/2: Trực giác cực kỳ nhạy bén, trí tuệ cảm xúc và cảm quan nghệ thuật tinh tế.'
    },
    maturity: {
      en: '36/9 (LP 5 + Expr 4), surfacing now in her early 30s—broad humanitarian vision; Daily AN + LP 5 activates Master 11/2.',
      vi: '36/9 (ĐĐ 5 + SM 4), đang trỗi dậy ngay đầu tuổi 30—tầm nhìn nhân văn rộng mở; ĐĐ 5 + AN (6) kích hoạt Bậc Thầy 11/2.'
    },
    'sun-attitude': {
      en: 'Month 6 + Day 11 = 17/8: Executive composure, commercial clarity, and strong personal presence.',
      vi: 'Tháng 6 + Ngày 11 = 17/8: Phong thái bản lĩnh, tư duy thương mại sắc bén và sức ảnh hưởng vững vàng.'
    },
    cornerstone: {
      en: 'Functional Vietnamese AN (A / A / N) & KIEU AN (K / I / N) vs. Western literal caveat NGUYEN (N / U / N).',
      vi: 'Tên Việt AN (A / A / N) & KIEU AN (K / I / N) đối chiếu lưu ý máy tính phương Tây NGUYEN (N / U / N).'
    },
    bridges: {
      en: 'LP–Expr 1 (self-authored systems), SU–Pers 1 (Y=V) or 3 (Y=C), LP–Bday 3 (joyful expression of 11/2 intuition).',
      vi: 'ĐĐ–SM 1 (tự chủ kỷ luật), LH–NC 1 (Y=NÂ) hoặc 3 (Y=PÂ), ĐĐ–NS 3 (diễn đạt sáng tạo nguồn trực giác 11/2).'
    },
    balance: {
      en: 'Initials N(5)+T(2)+K(2)+A(1) = 10/1: Independent self-leadership and decisive focus during sudden turbulence.',
      vi: 'Chữ đầu N(5)+T(2)+K(2)+A(1) = 10/1: Giữ thế chủ động độc lập và rõ ràng trước biến cố bất ngờ.'
    },
    'rational-thought': {
      en: 'Functional AN (6+11 = 17/8: strategic ROI reasoning) vs. Compound KIEU AN (7+11 = 18/9: visionary synthesis).',
      vi: 'Tên chính AN (6+11 = 17/8: tư duy chiến lược hiệu quả) vs. Tên ghép KIEU AN (7+11 = 18/9: tổng hợp bao quát).'
    },
    'hidden-passion': {
      en: 'Five 5s (N, E, N, E, N = 33.3% of name) double her Life Path 5 urge for autonomy, reinvention, and dynamic motion.',
      vi: 'Năm chữ số 5 (N, E, N, E, N = 33,3% tên) nhân đôi khát khao tự chủ, đổi mới và dịch chuyển của Đường Đời 5.'
    },
    'karmic-lessons': {
      en: 'Missing 4 & 6: 4 is absent from BOTH birthdate and name (mastered via Expr 13/4 & Ch 4); 6 is directly supplied daily by AN (6).',
      vi: 'Khuyết 4 & 6: số 4 trống ở cả ngày sinh lẫn tên (rèn qua SM 13/4 & TT 4); số 6 được tên AN (6) bù trực tiếp mỗi ngày.'
    },
    'subconscious-self': {
      en: '9 − 2 = 7: Calm analytical poise in emergencies—steps back, reads the pattern clearly, and relies on keen discernment.',
      vi: '9 − 2 = 7: Điềm tĩnh phân tích khi gặp tình huống khẩn cấp—lùi nửa bước đọc vị vấn đề thay vì hoảng loạn.'
    },
    'planes-of-expression': {
      en: 'Strong Mental (40.0%, 31/4) + Strong Intuitive (26.7%, 15/6); high Vacillating flow (53.3%, Master 38/11) vs. 1 Grounded letter (G, 6.7%).',
      vi: 'Mạnh Trí tuệ (40,0%, 31/4) + Trực giác (26,7%, 15/6); nhịp Dao động cao (53,3%, 38/11) so với 1 chữ Vững chãi (G, 6,7%).'
    },
    'pythagorean-grid': {
      en: '1995-06-11 plots 111, 5, 6, 99 (0 Phillips Absence Arrows). Combining full birth name fills 2, 3, 7, 8—leaving ONLY 4 empty!',
      vi: 'Ngày sinh 11/06/1995 gồm 111, 5, 6, 99 (0 Mũi tên Trống). Chồng tên khai sinh lấp đầy 2, 3, 7, 8—chỉ trống duy nhất số 4!'
    },
    'arrows-of-individuality': {
      en: 'Natal 1–5–9 Determination Arrow (matching Lo Shu 9–5–1 Willpower); full name unlocks 5 more arrows; AN relieves 5 (6×→2×) & 9 (4×→2×).',
      vi: 'Bẩm sinh có Mũi tên Quyết tâm 1–5–9 (khớp trục Ý chí Lo Shu 9–5–1); tên khai sinh mở thêm 5 mũi tên; AN giảm tải ô 5 và 9.'
    },
    'master-numbers': {
      en: 'Master 11/2 anchors her Birthday, 27-yr Productive Cycle (2027–2053), 2027 UY & 2028 PY; Master 22/4 awakens in 2030 (age 35).',
      vi: 'Bậc Thầy 11/2 định vị Ngày Sinh, Giai đoạn 27 năm (2027–2053), Năm TG 2027 & Năm CN 2028; Bậc Thầy 22/4 bừng sáng năm 2030.'
    },
    'karmic-debts': {
      en: 'Zero birthdate Karmic Debts (with Master 11 kept). Core growth keys: 13/4 Expression, 16/7 Personality (or 14/5 Y=C) & Pinnacle 3 (16/7).',
      vi: 'Không có Nợ Nghiệp ngày sinh (khi giữ 11). Trọng tâm chuyển hóa: Sứ Mệnh 13/4, Nhân Cách 16/7 (hoặc 14/5) & Đỉnh Cao 3 (16/7).'
    },
    'life-path-periods': {
      en: 'Formative 6 (0–31, 1995–2026) → Productive Master 11/2 (31–58, 2027–2053 — Entering Now!) → Harvest 24/6 (58+).',
      vi: 'Hình thành 6 (0–31, 1995–2026) → Kiến tạo Bậc Thầy 11/2 (31–58, 2027–2053 — Đang mở ra!) → Thu hoạch 24/6 (58+).'
    },
    pinnacles: {
      en: 'Doubled Pinnacle 8 (0–31 & 32–40, 2027–2035) paired with Doubled Challenge 4, followed by Pinnacle 3 (16/7) & Doubled Challenge 0.',
      vi: 'Hai Đỉnh Cao 8 liên tiếp (0–31 & 32–40, 2027–2035) đi cùng Thử Thách kép 4, tiếp nối bởi Đỉnh Cao 3 (16/7) & Thử Thách kép 0.'
    },
    'essence-cycle': {
      formula: 'Functional AN / THIKIEU / NGUYEN (Jun 11 → Jun 10)',
      en: 'Age 30 Master 11/2 → Ages 31–34 warm 4-year 15/6 plateau → Age 35 milestone 13/4 (Compound KIEUAN alt: 23/5 across ages 29–35).',
      vi: 'Tuổi 30 Bậc Thầy 11/2 → Tuổi 31–34 bốn năm liền 15/6 ấm áp → Tuổi 35 cột mốc 13/4 (Tên ghép KIEUAN: 23/5 tuổi 29–35).'
    },
    'personal-year': {
      formula: 'PY = Sun(8) + UY  |  PM = PY + Month  |  PD = PM + Day',
      en: '2026 PY 9 closes cleanly into 2027 PY 1 (10/1 · 28/10/1) inside Master UY 11/2, leading to Master 2028 PY 11/2 & 2030 PY 13/4 (22/4).',
      vi: 'Năm 2026 (Năm CN 9) khép lại để mở Năm 2027 (Năm CN 1) trong Năm TG 11/2, tiến tới 2028 (11/2) & 2030 (13/4 · 22/4).'
    },
    'chaldean-system': {
      en: 'Full Name 55 → 10/1 Wheel of Fortune (Sub-9: 46/37); AN = 6 Venus; KIEU AN = 20/2 Awakening; NGUYEN AN = 31/4 Recluse.',
      vi: 'Họ tên 55 → 10/1 Bánh Xe Vận Mệnh (Trừ 9: 46/37); AN = 6 Sao Kim; KIEU AN = 20/2 Thức Tỉnh; NGUYEN AN = 31/4 Ẩn Sĩ.'
    },
    'cross-system-invariance': {
      en: 'Both letters of daily name AN (A=1, N=5) belong to the 10 invariant letters—producing identical 6, 1, and 5 totals across East & West!',
      vi: 'Cả hai chữ cái của tên AN (A=1, N=5) đều thuộc nhóm 10 chữ bất biến—cho kết quả 6, 1, 5 giống hệt 100% ở cả Đông và Tây!'
    }
  }
};
