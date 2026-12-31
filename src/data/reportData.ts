/* ==========================================================================
   src/data/reportData.ts — Single Source of Truth for Subject Report Data
   Subject: LANA LE · LE THI LAN ANH (Born 1958-08-02)
   100% audited calculations · Bilingual English (EN) & Cultured Vietnamese (VI)
   Swap this file to generate an identical dossier for any other subject.
   ========================================================================== */

import type { ReportData } from './reportSchema';

export const REPORT_DATA: ReportData = {
  documentMeta: {
    pageTitle: 'LANA LE · LE THI LAN ANH — The Illuminated Numerological Dossier & Life Compass',
    metaDescription:
      'An interactive bilingual (English / Vietnamese) Modern Pythagorean and Chaldean numerological dossier, real-time cosmic calendar, and life compass for Lana Le (Le Thi Lan Anh).',
    brandTitle: 'Lana Le',
    brandAriaLabel: 'Lana Le Numerological Dossier Home',
    shortTitleSuffix: 'LANA LE — Numerological Dossier'
  },

  meta: {
    schemaVersion: '1.0.0',
    referenceDate: '2026-12-31',
    forecastWindow: '2027-2031',
    primarySystem: 'Modern Pythagorean (Hans Decoz / Matthew Oliver Goodwin)',
    secondarySystem: 'Chaldean (Cheiro / Linda Goodman)',
    gridOrientation: 'Pythagorean Birth Chart (David A. Phillips: Top 3-6-9, Mid 2-5-8, Bottom 1-4-7)',
    normalizationRule: 'Vietnamese diacritics stripped; strict unaccented Latin characters; no letter Y present.',
    storageKey: 'lana_le_illuminated_dossier_v1',
    exportAppName: 'Lana Le Illuminated Numerological Dossier',
    backupFilename: 'Lana_Le_Reflections_Backup.json',
    disclaimer: {
      en: 'This illuminated numerological dossier is crafted as a structured symbolic framework for self-reflection, creative strategy, and rhythmic pacing—never deterministic fortune-telling, medical, or financial advice.',
      vi: 'Hồ sơ Thần số học này được biên soạn như một công cụ biểu tượng phục vụ sự tự chiêm nghiệm, hoạch định sáng tạo và giữ nhịp sống hài hòa cho Cô Lana Le—không mang tính bói toán định mệnh, y khoa hay tư vấn tài chính.'
    }
  },

  subject: {
    birthName: 'LE THI LAN ANH',
    dailyName: 'LANA LE',
    dailyShortTag: 'LANA',
    birthDate: '1958-08-02',
    birthDateVi: '02/08/1958',
    birthMonth: 8,
    birthDay: 2,
    birthYear: 1958,
    birthYearReduced: '23/5',
    birthdayShort: { en: 'Aug 2', vi: '02/08' },
    gender: 'Female',
    currentAge: 68,
    lifePathHorizontal: '33/6',
    lifePathComponent: '15/6',
    chartLabelShort: { en: 'Lana’s Chart:', vi: 'Hồ sơ Cô Lana:' },
    chartLabelLong: { en: 'In Ms. Lana Le’s Chart:', vi: 'Trong Hồ Sơ Cô Lana Le:' },
    lifeStageIntegrationLabel: { en: 'Late-60s Integration:', vi: 'Tích Hợp Tuổi 68+:' }
  },

  defaults: {
    selectedGridDigit: 8,
    selectedMaster: '33',
    selectedAge: 68,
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
      descEn: 'Life Path 33/6, Expression, Soul Urge, Personality, Birthday & Maturity.',
      descVi: 'Đường Đời 33/6, Sứ Mệnh, Linh Hồn, Nhân Cách, Ngày Sinh & Trưởng Thành.'
    },
    {
      id: 'name-shift',
      num: '03',
      navEn: 'Name Shift',
      navVi: 'Cấu trúc Tên',
      en: 'Deep Name Architecture',
      vi: 'Cấu Trúc Tên Chuyên Sâu',
      descEn: 'Interactive letter workbench, Inclusion 1–9, Planes, Modes & Bridges.',
      descVi: 'Bàn soi chữ cái, Bảng Tần suất 1–9, Mặt phẳng, Hành vi & Cầu nối.'
    },
    {
      id: 'grid',
      num: '04',
      navEn: '3×3 Grid',
      navVi: 'Biểu đồ 3×3',
      en: 'Pythagorean 3×3 Grid',
      vi: 'Biểu Đồ Ngày Sinh 3×3',
      descEn: 'David Phillips 3×3 grid, glowing Arrows & LANA LE load relief gauge.',
      descVi: 'Lưới 3×3 chuẩn David Phillips, các Mũi tên & thước giảm tải LANA LE.'
    },
    {
      id: 'karmic-masters',
      num: '05',
      navEn: 'Masters',
      navVi: 'Số Chủ đạo',
      en: 'Master Dial & Karmic Audit',
      vi: 'Bậc Thầy & Nợ Nghiệp',
      descEn: 'Interactive 33/11/22 Voltage Dial & empowering Karmic Debt reframers.',
      descVi: 'Đồng hồ điện áp 33/11/22 & thấu hiểu chuyển hóa Nợ Nghiệp.'
    },
    {
      id: 'timeline',
      num: '06',
      navEn: 'Timeline',
      navVi: 'Vận trình',
      en: 'Lifespan Timeline',
      vi: 'Dòng Thời Gian Cuộc Đời',
      descEn: 'Age 0–74 scrubber, Periods, Pinnacles, Challenges & Letter Transits.',
      descVi: 'Thanh tuổi 0–74, Giai đoạn, Đỉnh cao, Thử thách & Chuyển vận chữ cái.'
    },
    {
      id: 'calendar',
      num: '07',
      navEn: 'Calendar',
      navVi: 'Lịch 2027',
      en: 'Calendar & 2027 Compass',
      vi: 'Lịch Vận Trình & 2027',
      descEn: 'Real-time 2026–2031 calendar, 6-year trajectory & .ics export.',
      descVi: 'Lịch thực tế 2026–2031, quỹ đạo 6 năm & xuất lịch mốc .ics.'
    },
    {
      id: 'chaldean',
      num: '08',
      navEn: 'Chaldean',
      navVi: 'Chaldean',
      en: 'East-Meets-West Chaldean',
      vi: 'Lăng Kính Chaldean',
      descEn: '1–8 phonetic comparison, LANA LE invariance & Cheiro vs. Goodman.',
      descVi: 'Đối chiếu âm vị 1–8, tính bất biến LANA LE & Cheiro vs. Goodman.'
    },
    {
      id: 'playbook',
      num: '09',
      navEn: 'Playbook',
      navVi: 'Cẩm nang',
      en: 'Playbook & Private Journal',
      vi: 'Cẩm Nang & Nhật Ký',
      descEn: 'Four creative paradoxes, alignment checklists & local reflections.',
      descVi: 'Bốn nghịch lý sáng tạo, danh mục ứng dụng & nhật ký riêng tư.'
    }
  ],

  letterTables: {
    birthName: [
      { position: 1, wordIndex: 1, word: 'LE', letter: 'L', type: 'Consonant', pythagorean: 3, chaldean: 3, plane: 'Mental', mode: 'Grounded' },
      { position: 2, wordIndex: 1, word: 'LE', letter: 'E', type: 'Vowel', pythagorean: 5, chaldean: 5, plane: 'Physical', mode: 'Creative' },
      { position: 3, wordIndex: 2, word: 'THI', letter: 'T', type: 'Consonant', pythagorean: 2, chaldean: 4, plane: 'Emotional', mode: 'Vacillating' },
      { position: 4, wordIndex: 2, word: 'THI', letter: 'H', type: 'Consonant', pythagorean: 8, chaldean: 5, plane: 'Mental', mode: 'Vacillating' },
      { position: 5, wordIndex: 2, word: 'THI', letter: 'I', type: 'Vowel', pythagorean: 9, chaldean: 1, plane: 'Emotional', mode: 'Creative' },
      { position: 6, wordIndex: 3, word: 'LAN', letter: 'L', type: 'Consonant', pythagorean: 3, chaldean: 3, plane: 'Mental', mode: 'Grounded' },
      { position: 7, wordIndex: 3, word: 'LAN', letter: 'A', type: 'Vowel', pythagorean: 1, chaldean: 1, plane: 'Mental', mode: 'Creative' },
      { position: 8, wordIndex: 3, word: 'LAN', letter: 'N', type: 'Consonant', pythagorean: 5, chaldean: 5, plane: 'Mental', mode: 'Vacillating' },
      { position: 9, wordIndex: 4, word: 'ANH', letter: 'A', type: 'Vowel', pythagorean: 1, chaldean: 1, plane: 'Mental', mode: 'Creative' },
      { position: 10, wordIndex: 4, word: 'ANH', letter: 'N', type: 'Consonant', pythagorean: 5, chaldean: 5, plane: 'Mental', mode: 'Vacillating' },
      { position: 11, wordIndex: 4, word: 'ANH', letter: 'H', type: 'Consonant', pythagorean: 8, chaldean: 5, plane: 'Mental', mode: 'Vacillating' }
    ],
    dailyName: [
      { position: 1, wordIndex: 1, word: 'LANA', letter: 'L', type: 'Consonant', pythagorean: 3, chaldean: 3, plane: 'Mental', mode: 'Grounded' },
      { position: 2, wordIndex: 1, word: 'LANA', letter: 'A', type: 'Vowel', pythagorean: 1, chaldean: 1, plane: 'Mental', mode: 'Creative' },
      { position: 3, wordIndex: 1, word: 'LANA', letter: 'N', type: 'Consonant', pythagorean: 5, chaldean: 5, plane: 'Mental', mode: 'Vacillating' },
      { position: 4, wordIndex: 1, word: 'LANA', letter: 'A', type: 'Vowel', pythagorean: 1, chaldean: 1, plane: 'Mental', mode: 'Creative' },
      { position: 5, wordIndex: 2, word: 'LE', letter: 'L', type: 'Consonant', pythagorean: 3, chaldean: 3, plane: 'Mental', mode: 'Grounded' },
      { position: 6, wordIndex: 2, word: 'LE', letter: 'E', type: 'Vowel', pythagorean: 5, chaldean: 5, plane: 'Physical', mode: 'Creative' }
    ]
  },

  hero: {
    en: {
      kicker: 'Illuminated Numerological Dossier · Born August 2, 1958',
      title: 'The Luminous Bridge-Builder & Sovereign Sage',
      subtitle: 'Age 68 transitioning from late 2026 into 2027 · Modern Pythagorean & Comparative Chaldean Compass',
      p1: 'At sixty-eight, crossing the threshold from late 2026 into 2027, <strong>LE THI LAN ANH</strong>—moving daily as <strong>LANA LE</strong>—embodies the rare poise of a woman who pairs wholehearted human devotion with crisp intellectual sovereignty. Anchored by a <button type="button" class="term-link" data-term="life-path">Life Path</button> of <strong>33/6 (15/6)</strong> and a diplomatic <button type="button" class="term-link" data-term="birthday">Birthday 2</button>, she senses emotional subtext before a word is spoken—yet beneath that warmth operates a lucid <button type="button" class="term-link" data-term="planes-of-expression">Mental Plane</button> (72.7% → 83.3%) and a truth-seeking <strong>7 Soul Urge</strong>.',
      p2: 'Operating daily as <strong>LANA LE</strong> is a luminous act of self-authorship: it preserves her authentic <strong>7</strong> inner compass while dissolving the <strong>16/7</strong> friction of her birth vowels, elevates her outer <button type="button" class="term-link" data-term="personality">Personality</button> straight to <strong>Master 11/2</strong>—mirroring her activated Birth <button type="button" class="term-link" data-term="maturity">Maturity 11/2</button>—and achieves 100% <button type="button" class="term-link" data-term="cross-system-invariance">cross-system invariance</button> across both Pythagorean and Chaldean traditions.',
      p3: 'Entering <strong>2027</strong>—a joyful <strong>Personal Year 3</strong> inside a collective <strong>Master 11/2 Universal Year</strong>, underpinned by two consecutive years of <strong>Master 22/4 Essence (Ages 68–69)</strong>—she steps into an uncommon creative renaissance.'
    },
    vi: {
      kicker: 'Hồ Sơ Thần Số Học Khai Sáng · Sinh ngày 02/08/1958',
      title: 'Người Xây Cầu Ánh Sáng & Hiền Triết Tự Chủ',
      subtitle: 'Tuổi 68 chuyển nhịp từ cuối 2026 sang 2027 · La bàn Pythagoras Hiện đại & Đối chiếu Chaldean',
      p1: 'Ở tuổi 68, khi bước qua ngưỡng cửa từ cuối năm 2026 sang 2027, <strong>Cô Lê Thị Lan Anh</strong>—thân quen trong đời sống hằng ngày với tên gọi <strong>Cô Lana Le</strong>—hội tụ khí chất hiếm có giữa tấm lòng tận tụy ấm áp và bản lĩnh trí tuệ sắc sảo. Neo trên <button type="button" class="term-link" data-term="life-path">Số Đường Đời</button> <strong>33/6 (15/6)</strong> cùng <button type="button" class="term-link" data-term="birthday">Ngày Sinh 2</button> tinh tế, cô cảm nhận sâu sắc mạch ngầm cảm xúc xung quanh, nhưng bên dưới vẻ dịu dàng ấy là một <button type="button" class="term-link" data-term="planes-of-expression">Mặt Phẳng Trí Tuệ</button> vô cùng sáng rõ (72,7% → 83,3%) và <button type="button" class="term-link" data-term="soul-urge">Số Linh Hồn 7</button> luôn hướng về chân lý.',
      p2: 'Việc sử dụng tên thường gọi <strong>LANA LE</strong> là một bước tinh chỉnh đầy nghệ thuật: giữ trọn trục nội tâm <strong>7</strong> nguyên bản trong khi hóa giải áp lực <strong>16/7</strong> của tên khai sinh, đồng thời nâng <button type="button" class="term-link" data-term="personality">Số Nhân Cách</button> bên ngoài lên <strong>Con Số Bậc Thầy 11/2</strong>—cộng hưởng tuyệt đối với <button type="button" class="term-link" data-term="maturity">Số Trưởng Thành 11/2</button> đang ở độ chín rực rỡ—và đạt <button type="button" class="term-link" data-term="cross-system-invariance">tính bất biến 100%</button> giữa cả hai hệ Pythagoras và Chaldean.',
      p3: 'Bước vào năm <strong>2027</strong>—<strong>Năm Cá Nhân 3</strong> rạng rỡ trong lòng <strong>Năm Thế Giới 11/2</strong>, được nâng đỡ bởi hai năm liên tiếp mang <button type="button" class="term-link" data-term="essence-cycle">Chu Kỳ Tinh Chất</button> <strong>Bậc Thầy 22/4 (Tuổi 68–69)</strong>—cô mở ra một chương hồi sinh sáng tạo đầy hứng khởi và bền vững.'
    }
  },

  overview: {
    resonanceConnector: {
      ariaLabel: 'Master 11/2 Resonance Link',
      bannerTitle: {
        en: 'Master 11/2 Resonance Link:',
        vi: 'Liên Kết Cộng Hưởng Bậc Thầy 11/2:'
      },
      bannerBody: {
        en: 'Choosing LANA LE elevates her daily Personality directly to Master 11/2—bringing her activated Birth Maturity (11/2) right to the surface of everyday presence.',
        vi: 'Tên gọi LANA LE nâng Số Nhân Cách hằng ngày lên đúng Bậc Thầy 11/2—đưa nguồn sáng Số Trưởng Thành (11/2) tỏa rạng ngay trong giao tiếp thường nhật.'
      },
      leftLabel: { en: 'PERSONALITY · LANA LE', vi: 'NHÂN CÁCH · LANA LE' },
      leftValue: 'Master 11/2',
      centerBadge: '11',
      rightLabel: { en: 'BIRTH MATURITY · AGE 68+', vi: 'TRƯỞNG THÀNH · KHAI SINH' },
      rightValue: 'Master 11/2'
    }
  },

  signatureMatrix: [
    {
      id: 'lifepath',
      metricEn: 'Life Path',
      metricVi: 'Số Đường Đời',
      natal: { label: '33/6 · 15/6 · 24/6', auditId: 'life-path', tone: 'indigo' },
      birth: null,
      daily: null,
      synthesisEn: 'Master Teacher octave grounded in 6 compassionate stewardship',
      synthesisVi: 'Quãng Người Thầy 33 neo vững trong tình thương công tâm của số 6'
    },
    {
      id: 'birthday',
      metricEn: 'Birthday / Attitude',
      metricVi: 'Ngày Sinh / Thái Độ',
      natal: { label: 'Day 2 · Sun 10/1', auditId: 'birthday-sun', tone: 'gold' },
      birth: null,
      daily: null,
      synthesisEn: 'Diplomatic, intuitive 2 paired with pioneering 10/1 attitude',
      synthesisVi: 'Trực giác hòa giải số 2 song hành cùng khí chất tiên phong 10/1'
    },
    {
      id: 'expression',
      metricEn: 'Expression (Destiny)',
      metricVi: 'Số Sứ Mệnh',
      natal: null,
      birth: { label: '50/5 (23/5)', auditId: 'expression-birth', tone: 'gold' },
      daily: { label: '18/9 (9)', auditId: 'expression-daily', tone: 'jade' },
      synthesisEn: 'Shifts from agile versatility (5) to humanitarian completion (9)',
      synthesisVi: 'Chuyển từ sự linh hoạt đa tài (5) sang tầm nhìn nhân đạo bao dung (9)'
    },
    {
      id: 'soulurge',
      metricEn: 'Soul Urge (Vowels)',
      metricVi: 'Số Linh Hồn',
      natal: null,
      birth: { label: '16/7', auditId: 'soul-birth', tone: 'terracotta' },
      daily: { label: '7 (Pure)', auditId: 'soul-daily', tone: 'jade' },
      synthesisEn: 'Retains truth-seeking 7 core while lifting 16/7 inner friction',
      synthesisVi: 'Giữ nguyên chiều sâu số 7 nhưng gỡ bỏ áp lực Nợ Nghiệp 16/7'
    },
    {
      id: 'personality',
      metricEn: 'Personality (Consonants)',
      metricVi: 'Số Nhân Cách',
      natal: null,
      birth: { label: '34/7 (16/7)', auditId: 'personality-birth', tone: 'gold' },
      daily: { label: '11/2 Master', auditId: 'personality-daily', tone: 'indigo' },
      resonance: true,
      synthesisEn: 'Transforms reserved 7 aura into radiant 11/2 warmth — activates Birth Maturity 11/2',
      synthesisVi: 'Chuyển vẻ điềm đạm kín đáo (7) thành hào quang 11/2 ấm áp — kích hoạt Số Trưởng Thành 11/2'
    },
    {
      id: 'maturity',
      metricEn: 'Maturity Number',
      metricVi: 'Số Trưởng Thành',
      natal: null,
      birth: { label: '11/2 Master', auditId: 'maturity-birth', tone: 'indigo' },
      daily: { label: '15/6', auditId: 'maturity-daily', tone: 'jade' },
      resonance: true,
      synthesisEn: 'Fully activated age 68+; LANA LE grounds 11/2 into Component LP 15/6 peace',
      synthesisVi: 'Kích hoạt trọn vẹn từ tuổi 68+; LANA LE neo nguồn sáng 11/2 về sự bình an 15/6'
    },
    {
      id: 'balance',
      metricEn: 'Balance / Rational Thought',
      metricVi: 'Cân Bằng / Tư Duy Lý Trí',
      natal: null,
      birth: { label: 'Bal 9 · RT 7 (10/1)', auditId: 'balance-rt', tone: 'gold' },
      daily: { label: 'Bal 6 · RT 12/3', auditId: 'balance-rt', tone: 'jade' },
      synthesisEn: 'Crisis coping shifts 9→6; reasoning gains playful 12/3 ideation alongside 7 rigor',
      synthesisVi: 'Ứng phó biến cố chuyển 9→6; tư duy thêm nét sáng tạo 12/3 bên cạnh sự sắc sảo số 7'
    },
    {
      id: 'cycles',
      metricEn: 'Active 2026–2027 Cycles',
      metricVi: 'Chu Kỳ Hiện Hành 2026–2027',
      natal: { label: 'Harv 23/5 · Pin 13/4 · Ch 3', auditId: 'temporal-cycles', tone: 'gold' },
      birth: { label: 'Essence 22/4 (68–69)', auditId: 'essence-cycle', tone: 'indigo' },
      daily: { label: '2026 PY 11/2 → 2027 PY 12/3', auditId: 'forecast-cycles', tone: 'jade' },
      synthesisEn: 'Rare triad of 11, 22, and 33 Masters entering expressive Personal Year 3',
      synthesisVi: 'Hội tụ hiếm có của bộ ba Bậc Thầy 11 · 22 · 33 khi bước vào Năm Cá Nhân 3 rực rỡ'
    },
    {
      id: 'chaldean',
      metricEn: 'Chaldean System',
      metricVi: 'Đối Chiếu Chaldean',
      natal: { label: 'Day 2 (Moon)', auditId: 'chaldean-audit', tone: 'gold' },
      birth: { label: '38/11/2 (Moon)', auditId: 'chaldean-audit', tone: 'indigo' },
      daily: { label: '18/9 (Exact Match)', auditId: 'chaldean-audit', tone: 'jade' },
      synthesisEn: 'LANA LE yields 100% identical totals (18/9, 7, 11/2) across East & West',
      synthesisVi: 'LANA LE đạt đồng nhất 100% (18/9, 7, 11/2) giữa hai hệ Đông – Tây'
    }
  ],

  bigSix: [
    {
      id: 'life-path',
      auditId: 'life-path',
      tone: 'indigo',
      interactiveType: 'lifepath-toggle',
      displayHoriz: '33/6',
      displayComp: '15/6',
      displayVert: '24/6',
      en: {
        kicker: '01 · Natal Axis · 1958-08-02',
        title: 'Life Path Number',
        summary: 'Straight horizontal summation yields <button type="button" class="term-link" data-term="master-numbers">Master 33/6</button> (Master Teacher), while <button type="button" class="term-link" data-term="horizontal-vs-component">component reduction</button> grounds cleanly to <strong>15/6</strong> (Vertical: <strong>24/6</strong>). Her daily baseline operates through warm, curious 15/6 stewardship, crowned by a luminous 33/6 octave whenever she mentors or uplifts others.',
        light: 'Luminous wise guardianship, refined aesthetic taste, moral fairness, and the gift of making others feel dignified and genuinely heard.',
        shadow: 'Over-responsibility and quiet martyrdom—absorbing loved ones’ emotional weather or holding herself to unforgiving perfection.',
        integration: 'At age 68+, 33/6 mastery shifts from carrying others to modeling joyful sovereignty—loving wholeheartedly without rescuing.'
      },
      vi: {
        kicker: '01 · Trục Ngày Sinh · 02/08/1958',
        title: 'Số Đường Đời',
        summary: 'Phép cộng ngang trực tiếp mang lại <button type="button" class="term-link" data-term="master-numbers">Con Số Bậc Thầy 33/6</button> (Người Thầy Chữa Lành), trong khi phép <button type="button" class="term-link" data-term="horizontal-vs-component">rút gọn từng phần</button> neo vững về <strong>15/6</strong> (Cộng dọc: <strong>24/6</strong>). Nền nhịp hằng ngày của Cô Lana vận hành êm ấm qua 15/6, và thăng hoa lên quãng 33/6 mỗi khi cô dẫn dắt hay nâng đỡ cộng đồng.',
        light: 'Sự đồng hành minh triết, gu thẩm mỹ thanh lịch, lòng công tâm và khả năng khiến người đối diện cảm thấy được tôn trọng, thấu hiểu.',
        shadow: 'Xu hướng ôm đồm trách nhiệm hoặc hy sinh âm thầm—dễ mang theo nỗi lo của người thân hay tự khắt khe với tiêu chuẩn hoàn hảo.',
        integration: 'Ở tuổi 68+, đỉnh cao của 33/6 là yêu thương trọn vẹn mà không gánh thay—lấy niềm vui tự chủ của chính cô làm ngọn đèn truyền cảm hứng.'
      }
    },
    {
      id: 'expression',
      auditId: 'expression-birth',
      auditIdAlt: 'expression-daily',
      tone: 'jade',
      interactiveType: 'talent-slider',
      birthVal: '50/5 · 23/5',
      dailyVal: '18/9 · 9',
      sliderConfig: {
        leftLabel: '50/5 · LE THI LAN ANH',
        rightLabel: '18/9 · LANA LE',
        ariaLabel: 'Expression Talent Spectrum 5 to 9',
        lowReadout: {
          en: 'Leaning 5 (Agility, travel & fresh inquiry)',
          vi: 'Ưu tiên số 5 (Khám phá, du lịch, học hỏi mới)'
        },
        midReadout: {
          en: 'Balanced 5 ↔ 9 (Curiosity fueling timeless mentorship)',
          vi: 'Giao hòa 5 ↔ 9 (Linh hoạt mở rộng kết hợp sẻ chia sâu sắc)'
        },
        highReadout: {
          en: 'Leaning 9 (Humanitarian mentorship & legacy)',
          vi: 'Ưu tiên số 9 (Cố vấn, di sản nhân văn, bao dung)'
        }
      },
      en: {
        kicker: '02 · Innate Toolkit · Full Name',
        title: 'Expression (Destiny) Number',
        summary: 'Her birth name <strong>LE THI LAN ANH</strong> carries agile, freedom-loving <strong>50/5 (23/5)</strong>—the Royal Star of the Lion, rich in poise and adaptability. Daily name <strong>LANA LE</strong> redirects that versatility to humanitarian <strong>18/9</strong>, forming a natural 6–9 Heart Triad with her Life Path.',
        light: 'Lifelong curiosity, cultural fluency, articulate grace (5), ripening into generous mentorship, artistic refinement, and big-picture legacy (9).',
        shadow: 'Birth 5 grows restless under dull monotony; daily 18/9 warns against blurred emotional or financial boundaries while giving generously.',
        integration: 'Pair Birth 5 (travel, fresh learning inside her 23/5 Harvest) with Daily 9 (storytelling, philanthropy, and mentoring that endures).'
      },
      vi: {
        kicker: '02 · Bộ Công Cụ Bẩm Sinh · Họ Tên Đầy Đủ',
        title: 'Số Sứ Mệnh',
        summary: 'Tên khai sinh <strong>LE THI LAN ANH</strong> mang tần số <strong>50/5 (23/5)</strong>—linh hoạt, yêu tự do và uyển chuyển giao tiếp. Tên thường gọi <strong>LANA LE</strong> nâng chuyển tài năng ấy sang <strong>18/9</strong> nhân ái và bao quát, tạo thành tam giác hòa hợp 6–9 tuyệt đẹp với Số Đường Đời.',
        light: 'Tâm thế ham học hỏi suốt đời, phong thái duyên dáng đa tài (5), chín muồi thành tầm nhìn nghệ thuật, sự bao dung và di sản lan tỏa (9).',
        shadow: 'Số 5 dễ bồn chồn trong khuôn khổ tẻ nhạt; số 18/9 nhắc nhở giữ ranh giới tài chính và cảm xúc minh bạch để cho đi mà không kiệt sức.',
        integration: 'Kết hợp nhịp khám phá số 5 (du lịch, trải nghiệm mới) với trái tim số 9 (cố vấn, sẻ chia và lưu giữ giá trị cho thế hệ sau).'
      }
    },
    {
      id: 'soul-urge',
      auditId: 'soul-birth',
      auditIdAlt: 'soul-daily',
      tone: 'terracotta',
      interactiveType: 'vowel-highlight',
      birthVal: '16/7',
      dailyVal: '7',
      vowelStripLabel: {
        en: 'Birth Vowels (E·I·A·A = 16/7) → Daily Vowels (A·A·E = Pure 7):',
        vi: 'Nguyên âm Khai sinh (E·I·A·A = 16/7) → Thường gọi (A·A·E = 7 thuần):'
      },
      en: {
        kicker: '03 · Heart’s Desire · Vowels',
        title: 'Soul Urge Number',
        summary: 'Both names anchor on the exact same <strong>7</strong> inner compass: truth, contemplative depth, and quiet authenticity. Remarkably, <strong>LANA LE</strong> dissolves the <button type="button" class="term-link" data-term="karmic-debts">16/7 Karmic Debt</button> compound of her birth vowels (E, I, A, A), returning a serene, friction-free <strong>7</strong> (A, A, E).',
        light: 'Philosophical clarity, spiritual discernment, unhurried inner peace, and deep nourishment from nature, reading, and candid 1-to-1 dialogue.',
        shadow: 'Historic 16/7 dismantling of brittle expectations or quiet withdrawal when surrounding conversations feel shallow or chaotic.',
        integration: 'Guard one unscheduled quiet hour daily for reading, walking, or contemplation—solitude is the wellspring of her 33/6 warmth.'
      },
      vi: {
        kicker: '03 · Khát Vọng Nội Tâm · Nguyên Âm',
        title: 'Số Linh Hồn',
        summary: 'Cả hai cái tên đều đồng nhất tuyệt đối ở trục <strong>7</strong>: khao khát sự chân thật, chiều sâu tư tưởng và bình an nội tại. Điều kỳ diệu là <strong>LANA LE</strong> hóa giải trọn vẹn lớp <button type="button" class="term-link" data-term="karmic-debts">Nợ Nghiệp 16/7</button> từ các nguyên âm khai sinh (E, I, A, A), trả về số <strong>7</strong> thuần khiết (A, A, E).',
        light: 'Trí tuệ chiêm nghiệm sâu sắc, khả năng nhìn thấu bản chất, yêu sự tĩnh lặng, sách hay, thiên nhiên và những cuộc trò chuyện tri kỷ.',
        shadow: 'Dấu ấn 16/7 từng buộc cô buông bỏ những kỳ vọng cứng nhắc; đôi khi dễ thu mình lại khi môi trường xung quanh quá ồn ào, hời hợt.',
        integration: 'Hãy xem khoảng lặng một mình mỗi ngày là nguồn dưỡng sinh thiết yếu—chính sự tĩnh tại của số 7 nuôi dưỡng vẻ ấm áp của số 33/6.'
      }
    },
    {
      id: 'personality',
      auditId: 'personality-birth',
      auditIdAlt: 'personality-daily',
      tone: 'indigo',
      interactiveType: 'resonance-link',
      birthVal: '34/7 · 16/7',
      dailyVal: '11/2',
      resonanceStripText: {
        en: 'Master Resonance: LANA LE Personality (11/2) ↔ Birth Maturity (11/2)',
        vi: 'Cộng hưởng Bậc Thầy: Nhân Cách LANA LE (11/2) ↔ Số Trưởng Thành (11/2)'
      },
      en: {
        kicker: '04 · Outer Aura · Consonants',
        title: 'Personality Number',
        summary: 'The single boldest shift in her chart: birth consonants project composed, selectively private <strong>34/7 (16/7)</strong>, whereas <strong>LANA LE</strong> elevates outer presence to <strong>Master 11/2</strong>—matching her Birth Maturity 11/2 directly.',
        light: 'Approachable grace, intuitive empathy, diplomatic radiance, and an unmistakable calming presence that inspires trust on first meeting.',
        shadow: 'Birth 7 can read as reserved; daily 11/2 brings heightened sensory and emotional permeability inside loud or tense environments.',
        integration: 'Honor LANA LE’s luminous warmth with gentle acoustic and aesthetic boundaries—calming rooms and unhurried social pacing.'
      },
      vi: {
        kicker: '04 · Diện Mạo Bên Ngoài · Phụ Âm',
        title: 'Số Nhân Cách',
        summary: 'Bước chuyển ấn tượng nhất toàn hồ sơ: tên khai sinh tỏa ra phong thái điềm đạm, kín đáo của <strong>34/7 (16/7)</strong>, còn <strong>LANA LE</strong> nâng hào quang giao tiếp lên <strong>Bậc Thầy 11/2</strong>—trùng khớp hoàn toàn với Số Trưởng Thành 11/2.',
        light: 'Phong thái thanh nhã, dễ gần, thấu cảm trực giác và nguồn năng lượng dịu dàng khiến người mới gặp đã cảm thấy tin cậy, được truyền cảm hứng.',
        shadow: 'Số 7 đôi khi tạo cảm giác xa cách; còn 11/2 lại rất nhạy cảm với không gian ồn ã hay bầu không khí căng thẳng kéo dài.',
        integration: 'Gìn giữ nét tỏa sáng của Cô Lana bằng không gian sống êm dịu, thẩm mỹ tinh tế và lịch trình gặp gỡ vừa vặn, thong dong.'
      }
    },
    {
      id: 'birthday-attitude',
      auditId: 'birthday-sun',
      tone: 'gold',
      interactiveType: 'pair-pill',
      birthVal: 'Day 2',
      dailyVal: 'Sun 10/1',
      en: {
        kicker: '05 · Innate Gift & Posture · Aug 2',
        title: 'Birthday 2 & Attitude 10/1',
        summary: 'Born on the <strong>2nd</strong>, she holds the refined relational radar of the Intuitive Diplomat. Paired with her <button type="button" class="term-link" data-term="sun-attitude">Sun / Attitude Number</button> <strong>10/1</strong> (Month 8 + Day 2), gentle tact walks hand in hand with quiet pioneering courage.',
        light: 'Effortless reading of unspoken nuance, graceful peacemaking, loyal 1-to-1 friendship (2) backed by crisp personal initiative (10/1).',
        shadow: 'Hesitating over personal preferences to keep outward peace, or silently absorbing minor slights instead of speaking clearly.',
        integration: 'Let 10/1 empower 2: she can remain unmistakably gracious while stating her wishes cleanly and without apology.'
      },
      vi: {
        kicker: '05 · Thiên Phú & Thái Độ · Ngày 02/08',
        title: 'Ngày Sinh 2 & Thái Độ 10/1',
        summary: 'Sinh vào mùng <strong>2</strong>, cô mang thiên phú ngoại giao tinh tế và trực giác thấu cảm sâu sắc. Kết hợp cùng <button type="button" class="term-link" data-term="sun-attitude">Số Thái Độ</button> <strong>10/1</strong> (Tháng 8 + Ngày 2), sự mềm mại luôn đi cùng khí chất tiên phong rõ nét.',
        light: 'Nắm bắt nhanh những điều chưa nói thành lời, khéo léo hòa giải, thủy chung trong tình bạn (2) và giàu bản lĩnh khởi xướng (10/1).',
        shadow: 'Đôi lúc ngập ngừng trước mong muốn riêng vì sợ làm mất hòa khí, hoặc âm thầm chịu thiệt thay vì bày tỏ thẳng thắn.',
        integration: 'Để 10/1 tiếp sức cho 2: Cô Lan Anh hoàn toàn có thể giữ trọn sự nhã nhặn mà vẫn nói rõ ranh giới và lựa chọn của mình.'
      }
    },
    {
      id: 'maturity',
      auditId: 'maturity-birth',
      auditIdAlt: 'maturity-daily',
      tone: 'indigo',
      interactiveType: 'activated-meter',
      birthVal: '11/2 (Prime)',
      dailyVal: '15/6',
      activationStripLeft: { en: 'Activation Status · Age 68+', vi: 'Trạng thái kích hoạt Tuổi 68+' },
      activationStripRight: { en: '100% Fully Activated', vi: '100% Độ Chín Viên Mãn' },
      activationPct: 100,
      en: {
        kicker: '06 · Fully Activated Age 68+ · Second Life Path',
        title: 'Maturity Number',
        summary: 'Every calculation path for <strong>LE THI LAN ANH</strong> locks onto <strong>Master 11/2</strong> (6+5=11; 33+5=38→11)—fully activated in her late 60s and 70s. Meanwhile, <strong>LANA LE</strong> adds a serene <strong>15/6</strong> Maturity anchor mirroring her Component Life Path.',
        light: 'Her late 60s and 70s are architected as her most intuitive, lucid, and quietly inspiring decades—acting as a calm lighthouse for younger generations.',
        shadow: 'Unchanneled 11/2 nervous voltage can show up as light sleep, mental over-activity, or empathic fatigue during crowded weeks.',
        integration: 'Channel 11/2 into writing, mentoring, curating beauty, and meaningful dialogue, resting daily in its calm root 2 and 15/6 sanctuary.'
      },
      vi: {
        kicker: '06 · Kích Hoạt Trọn Vẹn Tuổi 68+ · Đường Đời Thứ Hai',
        title: 'Số Trưởng Thành',
        summary: 'Mọi cách cộng từ <strong>LE THI LAN ANH</strong> đều hội tụ về <strong>Bậc Thầy 11/2</strong> (6+5=11; 33+5=38→11)—nguồn năng lượng đang ở độ chín viên mãn từ tuổi 68 trở đi. Song song, <strong>LANA LE</strong> mang lại điểm neo <strong>15/6</strong> trùng khớp với Đường Đời từng phần.',
        light: 'Giai đoạn cuối tuổi 60 và tuổi 70 là những thập niên sáng suốt, giàu trực giác và truyền cảm hứng sâu lắng nhất—như ngọn hải đăng bình an cho gia đình.',
        shadow: 'Điện áp cao của 11/2 nếu thiếu kênh giải tỏa có thể gây suy tư nhiều về đêm, khó ngủ sâu hoặc mỏi mệt khi lịch trình quá dày.',
        integration: 'Dẫn dòng sáng 11/2 vào viết lách, chăm chút thẩm mỹ, cố vấn tâm tình và nghỉ ngơi đều đặn trong nhịp êm đềm của số 2 và 15/6.'
      }
    }
  ],

  deepName: {
    subtitle: {
      en: 'Compare LE THI LAN ANH (11 letters) with LANA LE (6 letters) across vowels, cultural ordering, Inclusion frequencies, and Decoz Planes/Modes.',
      vi: 'Đối chiếu LE THI LAN ANH (11 chữ cái) với LANA LE (6 chữ cái) qua nguyên âm, thứ tự văn hóa, Bảng Tần suất và Mặt phẳng Biểu đạt.'
    },
    divergentFilterLabel: {
      en: 'Chaldean Divergences (T·H·I)',
      vi: 'Khác biệt Chaldean (T·H·I)'
    },
    birthRowSummary: {
      en: '11 letters (4V · 7C)',
      vi: '11 chữ cái (4NÂ · 7PÂ)'
    },
    birthRowBadge: '50/5 · 23/5',
    dailyRowSummary: {
      en: '6 letters (3V · 3C · 50/50 Symmetry)',
      vi: '6 chữ cái (3NÂ · 3PÂ · Cân xứng 50/50)'
    },
    dailyRowBadge: '18/9',
    inclusionMetaLine: {
      en: 'Hidden Passion: 5 (Birth) → 1·3·5 (Daily)',
      vi: 'Đam mê ẩn giấu: 5 → 1·3·5'
    },
    inclusionLegendBirth: {
      en: 'LE THI LAN ANH (+1 elevated)',
      vi: 'Tên Khai Sinh (+1 nổi trội)'
    },
    inclusionLegendDaily: {
      en: 'LANA LE (1·3·5 triad)',
      vi: 'LANA LE (1·3·5 cân bằng)'
    },
    planesTakeaway: {
      en: 'LANA LE sharpens Mental clarity (72.7% → 83.3%) and dramatically cuts Vacillating energy (45.5% → 16.7%), raising Creative (50.0%) and Grounded (33.3%) poise.',
      vi: 'LANA LE tăng cường độ sáng rõ Trí tuệ (72,7% → 83,3%) và giảm mạnh sự Dao động (45,5% → 16,7%), nâng cao Sáng tạo (50,0%) và Vững chãi (33,3%).'
    },
    karmicLessonsHeading: {
      en: 'Karmic Lessons (4, 6, 7) — Structural Compensation Audit',
      vi: 'Bài Học Nghiệp Quả (4, 6, 7) — Đối Chiếu Bù Đắp Tự Nhiên'
    },
    baseline: { 1: 2, 2: 1, 3: 1, 4: 1, 5: 2, 6: 1, 7: 1, 8: 1, 9: 2 },
    birthInclusion: { 1: 2, 2: 1, 3: 2, 4: 0, 5: 3, 6: 0, 7: 0, 8: 2, 9: 1 },
    dailyInclusion: { 1: 2, 2: 0, 3: 2, 4: 0, 5: 2, 6: 0, 7: 0, 8: 0, 9: 0 },
    birthHiddenPassion: [5],
    dailyHiddenPassion: [1, 3, 5],
    birthElevated: [3, 5, 8],
    dailyElevated: [3],
    karmicLessons: [
      {
        digit: 4,
        en: {
          title: 'Lesson 4 · Patient Structure',
          desc: 'Invites steady follow-through and rhythmic daily architecture instead of relying purely on improvisation.',
          comp: 'Compensated by Fourth Pinnacle 13/4 (2007+) & Master 22/4 Essence (Ages 68–69)'
        },
        vi: {
          title: 'Bài học 4 · Nền Nếp Kiên Bền',
          desc: 'Mời gọi sự bền bỉ từng bước và nhịp sinh hoạt quy củ thay vì chỉ dựa vào ngẫu hứng.',
          comp: 'Được bù đắp bởi Đỉnh Cao 4 (13/4) & Chu Kỳ Tinh Chất 22/4 (Tuổi 68–69)'
        }
      },
      {
        digit: 6,
        en: {
          title: 'Lesson 6 · Spacious Care',
          desc: 'Teaches the poised boundary between generous love and over-involvement so responsibility feels warm, never heavy.',
          comp: 'Compensated by Life Path 33/6 (15/6) & Subconscious Self 6'
        },
        vi: {
          title: 'Bài học 6 · Yêu Thương Thong Dong',
          desc: 'Rèn ranh giới tinh tế giữa quan tâm chân thành và ôm đồm lo toan để tình thương luôn nhẹ nhõm.',
          comp: 'Được bù đắp bởi Số Đường Đời 33/6 (15/6) & Số Tiềm Thức 6'
        }
      },
      {
        digit: 7,
        en: {
          title: 'Lesson 7 · Serene Inner Trust',
          desc: 'Cultivates quiet spiritual faith and comfort with mystery beyond analytical proof alone.',
          comp: 'Compensated by Soul Urge 16/7 → 7 & Birth Personality 34/7'
        },
        vi: {
          title: 'Bài học 7 · Niềm Tin Tĩnh Tại',
          desc: 'Nuôi dưỡng đức tin nội tại và sự an nhiên trước những điều chưa cần chứng minh bằng lý trí.',
          comp: 'Được bù đắp bởi Số Linh Hồn 16/7 → 7 & Số Nhân Cách 34/7'
        }
      }
    ],
    planes: [
      { key: 'mental', labelEn: 'Mental Plane', labelVi: 'Mặt phẳng Trí tuệ', birthPct: 72.7, birthSum: '34/7', birthCount: 8, dailyPct: 83.3, dailySum: '13/4', dailyCount: 5, color: 'indigo' },
      { key: 'emotional', labelEn: 'Emotional Plane', labelVi: 'Mặt phẳng Cảm xúc', birthPct: 18.2, birthSum: '11/2', birthCount: 2, dailyPct: 0.0, dailySum: '0', dailyCount: 0, color: 'terracotta' },
      { key: 'physical', labelEn: 'Physical Plane', labelVi: 'Mặt phẳng Thể chất', birthPct: 9.1, birthSum: '5', birthCount: 1, dailyPct: 16.7, dailySum: '5', dailyCount: 1, color: 'jade' },
      { key: 'intuitive', labelEn: 'Intuitive Plane', labelVi: 'Mặt phẳng Trực giác', birthPct: 0.0, birthSum: '0', birthCount: 0, dailyPct: 0.0, dailySum: '0', dailyCount: 0, color: 'gold' }
    ],
    modes: [
      { key: 'creative', labelEn: 'Creative (Initiating)', labelVi: 'Sáng tạo (Khởi xướng)', birthPct: 36.4, birthSum: '16/7', birthCount: 4, dailyPct: 50.0, dailySum: '7', dailyCount: 3, color: 'jade' },
      { key: 'vacillating', labelEn: 'Vacillating (Adaptable)', labelVi: 'Dao động (Linh hoạt)', birthPct: 45.5, birthSum: '28/10/1', birthCount: 5, dailyPct: 16.7, dailySum: '5', dailyCount: 1, color: 'terracotta' },
      { key: 'grounded', labelEn: 'Grounded (Steady)', labelVi: 'Vững chãi (Kiên định)', birthPct: 18.2, birthSum: '6', birthCount: 2, dailyPct: 33.3, dailySum: '6', dailyCount: 2, color: 'gold' }
    ],
    culturalLenses: {
      cultural: {
        labelEn: 'Vietnamese Given: ANH / LAN ANH',
        labelVi: 'Tên Gọi Việt: ANH / LAN ANH',
        btnEn: 'Vietnamese Given: ANH / LAN ANH',
        btnVi: 'Tên Việt: ANH / LAN ANH',
        targetName: 'birth',
        specialPositions: [6, 7, 9, 11],
        cornerstone: 'A (1) / L (3)',
        firstVowel: 'A (1)',
        capstone: 'H (8)',
        en: 'In Vietnamese order, given name <strong>ANH</strong> opens with independent <strong>A (1)</strong>—freethinking, purposeful, and quietly sovereign—while compound <strong>LAN ANH</strong> opens with warm, reflective <strong>L (3)</strong>. Both share First Vowel <strong>A (1)</strong> and close on visionary, resilient Capstone <strong>H (8)</strong>.',
        vi: 'Theo văn hóa Việt, tên chính <strong>ANH</strong> mở đầu bằng chữ <strong>A (1)</strong> độc lập, chủ kiến vững vàng; còn tên gọi thân mật <strong>LAN ANH</strong> mở bằng chữ <strong>L (3)</strong> ôn hòa, chân thành. Cả hai cùng có Nguyên âm đầu <strong>A (1)</strong> và chữ cuối <strong>H (8)</strong> bền bỉ, giàu ý chí hoàn thành.'
      },
      literal: {
        labelEn: 'Literal Order: LE THI LAN ANH',
        labelVi: 'Thứ Tự Văn Bản: LE THI LAN ANH',
        btnEn: 'Literal: LE…ANH',
        btnVi: 'Văn bản: LE…ANH',
        targetName: 'birth',
        specialPositions: [1, 2, 11],
        cornerstone: 'L (3)',
        firstVowel: 'E (5)',
        capstone: 'H (8)',
        en: 'Reading formal documents left-to-right places thoughtful, fair-minded <strong>L (3)</strong> at the Cornerstone, sharp-eyed freedom-loving <strong>E (5)</strong> as First Vowel, and durable <strong>H (8)</strong> as Full-Name Capstone (with nimble <strong>E</strong> closing the surname LE).',
        vi: 'Đọc từ trái sang phải trên giấy tờ chính thức, chữ đầu <strong>L (3)</strong> thể hiện sự cân nhắc công tâm, Nguyên âm đầu <strong>E (5)</strong> mang nét tinh anh yêu tự do, và chữ cuối <strong>H (8)</strong> neo lại sức bền thực tế.'
      },
      daily: {
        labelEn: 'Western Daily: LANA LE',
        labelVi: 'Tên Thường Gọi: LANA LE',
        btnEn: 'Western Daily: LANA LE',
        btnVi: 'Thường gọi: LANA LE',
        targetName: 'daily',
        specialPositions: [1, 2, 4, 6],
        cornerstone: 'L (3)',
        firstVowel: 'A (1)',
        capstone: 'A (1) · E (5)',
        en: '<strong>LANA LE</strong> achieves rare elegance: it preserves the exact <strong>L (3)</strong> Cornerstone of LE/LAN ANH and the exact <strong>A (1)</strong> First Vowel of ANH, yet exchanges weighty Capstone <strong>H (8)</strong> for buoyant <strong>A (1)</strong> and agile <strong>E (5)</strong>—helping projects finish with freshness rather than heavy duty.',
        vi: '<strong>LANA LE</strong> tạo nên sự tinh gọn tuyệt khéo: giữ đúng chữ đầu <strong>L (3)</strong> của LAN ANH và nguyên âm đầu <strong>A (1)</strong> của ANH, nhưng thay chữ cuối nặng trách nhiệm <strong>H (8)</strong> bằng <strong>A (1)</strong> và <strong>E (5)</strong> nhẹ nhàng, giúp mọi việc khép lại thanh thoát hơn.'
      }
    },
    subCards: [
      {
        id: 'bridges',
        auditId: 'bridges-audit',
        en: {
          kicker: 'Inner Harmonizers · Decoz Bridges',
          title: 'Bridge Numbers: LP–Expr (1 → 3) & SU–Pers (0 → 5)',
          body: 'In <strong>LE THI LAN ANH</strong>, <button type="button" class="term-link" data-term="bridges">LP–Expression Bridge 1</button> (|6−5|) asks for clear personal boundaries so caregiving never absorbs individuality, while <strong>SU–Personality Bridge 0</strong> (|7−7|) confirms rare inner–outer congruence. In <strong>LANA LE</strong>, <strong>LP–Expr shifts to 3</strong> (|6−9|, joyful voice & storytelling—echoing 2027!) and <strong>SU–Pers opens to 5</strong> (|7−2|, playful social spontaneity bridging her 7 soul with her 11/2 radiance).'
        },
        vi: {
          kicker: 'Nhịp Cầu Dung Hòa · Chỉ Số Cầu Nối',
          title: 'Số Cầu Nối: ĐĐ–SM (1 → 3) & LH–NC (0 → 5)',
          body: 'Ở <strong>LE THI LAN ANH</strong>, <button type="button" class="term-link" data-term="bridges">Cầu Nối Đường Đời–Sứ Mệnh 1</button> (|6−5|) khuyên cô giữ ranh giới tự chủ để lòng tận tụy không lấn át bản sắc riêng; còn <strong>Cầu Nối Linh Hồn–Nhân Cách 0</strong> (|7−7|) cho thấy trong ngoài đồng nhất. Với <strong>LANA LE</strong>, cầu nối chuyển sang <strong>3</strong> (biểu đạt vui tươi, cộng hưởng năm 2027) và <strong>5</strong> (sự cởi mở linh hoạt nối liền nội tâm số 7 với vẻ rạng rỡ 11/2).'
        }
      },
      {
        id: 'balance',
        auditId: 'balance-rt',
        en: {
          kicker: 'Stress-Response Compass · Word Initials',
          title: 'Balance Number: 9 (L-T-L-A) → 6 (L-L)',
          body: 'Under turbulence, her birth <button type="button" class="term-link" data-term="balance">Balance 9</button> zooms out with panoramic compassion and fairness (watch-out: retreating into an abstract ivory tower). <strong>LANA LE</strong> shifts to <strong>Balance 6</strong>—direct, hands-on warmth that calms the room (watch-out: taking on conflicts she did not cause). Mastery blends both: zoom out with 9, act with 6 and loving boundaries.'
        },
        vi: {
          kicker: 'La Bàn Ứng Phó Áp Lực · Chữ Cái Đầu Từ',
          title: 'Số Cân Bằng: 9 (L-T-L-A) → 6 (L-L)',
          body: 'Khi gặp biến cố, <button type="button" class="term-link" data-term="balance">Số Cân Bằng 9</button> giúp cô lùi lại nhìn toàn cảnh bằng sự bao dung công tâm (lưu ý tránh quá tách biệt lý trí). <strong>LANA LE</strong> chuyển sang <strong>Số Cân Bằng 6</strong>—chủ động xoa dịu, chăm lo trực tiếp để giữ hòa khí (lưu ý không gánh lỗi thay người khác). Đỉnh cao là nhìn rộng bằng 9 rồi hành động ấm áp, rõ ranh giới bằng 6.'
        }
      },
      {
        id: 'rational-thought',
        auditId: 'balance-rt',
        en: {
          kicker: 'Cognitive Mode Switcher · Given Name + Day 2',
          title: 'Rational Thought: 7 (ANH / LAN ANH) · 10/1 (LE) → 12/3 (LANA)',
          body: 'Both Vietnamese personal-name forms yield <button type="button" class="term-link" data-term="rational-thought">Rational Thought 7</button> (ANH 14+2=16/7; LAN ANH 23+2=25/7)—a methodical investigator who tests assumptions carefully, backed by crisp <strong>10/1</strong> decisiveness in LE. <strong>LANA</strong> unlocks nimble <strong>12/3</strong> lateral brainstorming: ideate freely in LANA’s 3 mode, then refine with ANH’s 7 rigor.'
        },
        vi: {
          kicker: 'Chuyển Đổi Tư Duy · Tên Gọi + Ngày Sinh 2',
          title: 'Tư Duy Lý Trí: 7 (ANH / LAN ANH) · 10/1 (LE) → 12/3 (LANA)',
          body: 'Cả hai cách gọi tên Việt đều ra <button type="button" class="term-link" data-term="rational-thought">Tư Duy Lý Trí 7</button> (ANH 14+2=16/7; LAN ANH 23+2=25/7)—sắc bén, kiểm chứng kỹ lưỡng, đi cùng sự quyết đoán <strong>10/1</strong> của họ LE. Tên gọi <strong>LANA</strong> mở thêm tầng tư duy <strong>12/3</strong> giàu liên tưởng sáng tạo: khởi ý bay bổng bằng LANA (3), rồi tinh lọc chắc chắn bằng ANH (7).'
        }
      },
      {
        id: 'subconscious-self',
        auditId: 'inclusion-audit',
        en: {
          kicker: 'Crisis Readiness · 9 − 3 Karmic Lessons',
          title: 'Subconscious Self: 6 (Protective Poise)',
          body: 'With 6 of 9 digits present in <strong>LE THI LAN ANH</strong>, her <button type="button" class="term-link" data-term="subconscious-self">Subconscious Self 6</button> delivers calm, protective steadiness when emergencies leave no time to deliberate. She instinctively steadies the room and cares for vulnerable loved ones—remembering to ground her own breath first so her poise endures.'
        },
        vi: {
          kicker: 'Bản Năng Ứng Biến · 9 − 3 Bài Học Nghiệp Quả',
          title: 'Số Tiềm Thức: 6 (Điềm Tĩnh Chở Che)',
          body: 'Sở hữu 6 trên 9 con số trong tên khai sinh, <button type="button" class="term-link" data-term="subconscious-self">Số Tiềm Thức 6</button> mang lại cho Cô Lan Anh sự điềm tĩnh bản năng khi gặp chuyện đột xuất. Cô tự nhiên trấn an mọi người và tìm giải pháp nhân ái—chỉ cần nhớ hít thở và chăm sóc sức khỏe bản thân trước tiên.'
        }
      }
    ]
  },

  grid: {
    subtitle: {
      en: 'Top Row: 3–6–9 Mental · Middle Row: 2–5–8 Emotional · Bottom Row: 1–4–7 Practical · Zero Arrows of Absence!',
      vi: 'Hàng trên: 3–6–9 Trí tuệ · Hàng giữa: 2–5–8 Cảm xúc · Hàng dưới: 1–4–7 Thực tế · Hoàn toàn không có Mũi tên Trống!'
    },
    svgFooter: {
      en: 'Tap any cell for bilingual insight · Two natal zeros (08, 02) stand outside grid',
      vi: 'Nhấn vào từng ô để xem luận giải song ngữ · Hai số 0 nằm ngoài lưới (08, 02)'
    },
    arrowsCardHeading: {
      en: 'Active Arrows & Zero Arrows of Absence',
      vi: 'Các Mũi Tên Sức Mạnh · 0 Mũi Tên Trống'
    },
    arrowsAbsenceBadge: {
      en: '0 Arrows of Absence',
      vi: '0 Mũi Tên Trống'
    },
    loadGaugeHeading: {
      en: 'Grid Load Relief Gauge (LANA LE)',
      vi: 'Thước Giảm Tải Năng Lượng (LANA LE)'
    },
    loadGaugeSummary: {
      en: 'LANA LE relieves digit 8 from heavy 4× duty back to her poised natal 2× and moderates digit 5 from 4× to 3× while keeping the 1–2–3 Planner Arrow illuminated.',
      vi: 'LANA LE giảm tải số 8 từ mức 4× nặng gánh về mức 2× cân bằng bẩm sinh và điều hòa số 5 từ 4× về 3× mà vẫn giữ sáng Mũi tên Kế hoạch 1–2–3.'
    },
    loadReliefMetrics: [
      {
        label: { en: 'Digit 8 Load (Executive Duty)', vi: 'Cường độ số 8 (Trách nhiệm)' },
        fromCount: 4,
        toCount: 2,
        maxCount: 4,
        readout: { en: '4× → 2× (Balanced)', vi: '4× → 2× (Cân bằng)' },
        fromTone: 'terracotta',
        toTone: 'jade'
      },
      {
        label: { en: 'Digit 5 Load (Restless Motion)', vi: 'Cường độ số 5 (Tự do / Biến động)' },
        fromCount: 4,
        toCount: 3,
        maxCount: 4,
        readout: { en: '4× → 3× (Buoyant)', vi: '4× → 3× (Hài hòa)' },
        fromTone: 'gold',
        toTone: 'jade'
      }
    ],
    cells: {
      1: {
        natal: 1, birthAdded: 2, dailyAdded: 2, plane: 'Practical',
        en: { title: 'Digit 1 · Thoughtful Self-Expression', natalDesc: 'Single 1 (1×): Understated, gentle communication of clear inner convictions, ripening into quiet authority.', overlayDesc: 'Both names add two 1s (A, A → 3×), strengthening articulate voice and unlocking the 1–2–3 Planner Arrow.' },
        vi: { title: 'Số 1 · Biểu Đạt Điềm Đạm', natalDesc: 'Một số 1 (1×): Bày tỏ chính kiến nhẹ nhàng, sâu sắc, càng trưởng thành càng toát lên uy tín tự nhiên.', overlayDesc: 'Cả hai tên đều thêm hai chữ A (1 → 3×), tiếp thêm sự rõ ràng trong lời nói và mở Mũi tên Kế hoạch 1–2–3.' }
      },
      2: {
        natal: 1, birthAdded: 1, dailyAdded: 0, plane: 'Emotional',
        en: { title: 'Digit 2 · Balanced Intuition', natalDesc: 'Single 2 (1×): Trustworthy intuitive radar and graceful tact without emotional overwhelm.', overlayDesc: 'LE THI LAN ANH adds T (2×, deepened sensitivity); LANA LE keeps natal 1× for serene clarity.' },
        vi: { title: 'Số 2 · Trực Giác Cân Bằng', natalDesc: 'Một số 2 (1×): Trực giác tinh tế, ngoại giao khéo léo mà không bị cảm xúc lấn át.', overlayDesc: 'Tên khai sinh thêm chữ T (2×, tăng độ nhạy cảm); LANA LE giữ nguyên 1× nhẹ nhõm, sáng rõ.' }
      },
      3: {
        natal: 0, birthAdded: 2, dailyAdded: 2, plane: 'Mental',
        en: { title: 'Digit 3 · Unlocked Mental Spark', natalDesc: 'Absent in natal birthdate (0×): Invites deliberate cultivation of playful recall and expressive lightness.', overlayDesc: 'Both names immediately supply two 3s (L, L → 2×), activating vivid imagination and unlocking the 1–2–3 Planner Arrow.' },
        vi: { title: 'Số 3 · Tia Sáng Trí Tuệ Được Mở Khóa', natalDesc: 'Khuyết ở ngày sinh (0×): Mời gọi sự chủ động nuôi dưỡng niềm vui sáng tạo và sự nhẹ nhõm.', overlayDesc: 'Cả hai tên đều bổ sung ngay hai chữ L (3 → 2×), kích hoạt trí tưởng tượng và mở Mũi tên Kế hoạch 1–2–3.' }
      },
      4: {
        natal: 0, birthAdded: 0, dailyAdded: 0, plane: 'Practical',
        en: { title: 'Digit 4 · Conscious Craftsmanship', natalDesc: 'Absent in birthdate and both names (0×): Resists dull bureaucratic drudgery; learns chosen structure gracefully.', overlayDesc: 'Directly cultivated across maturity through her active Fourth Pinnacle 13/4 (2007+) and Master 22/4 Essence (Ages 68–69).' },
        vi: { title: 'Số 4 · Kỷ Luật Do Tự Chọn', natalDesc: 'Khuyết ở cả ngày sinh và tên (0×): Không thích khuôn mẫu máy móc; xây dựng nề nếp bằng sự lựa chọn chủ động.', overlayDesc: 'Được bồi đắp mạnh mẽ qua Đỉnh Cao 4 (13/4) và Chu Kỳ Tinh Chất 22/4 (Tuổi 68–69).' }
      },
      5: {
        natal: 1, birthAdded: 3, dailyAdded: 2, plane: 'Emotional',
        en: { title: 'Digit 5 · Centered Heart Compass', natalDesc: 'Single 5 (1×) at the exact geometric core: anchors freedom, emotional balance, and prevents any Arrow of Absence.', overlayDesc: 'LE THI LAN ANH raises 5 to 4× (high restless energy); LANA LE moderates it to a buoyant, focused 3×.' },
        vi: { title: 'Số 5 · Trục Tâm Cân Bằng', natalDesc: 'Một số 5 (1×) tọa ngay tâm lưới: giữ trục tự do, cân bằng cảm xúc và hóa giải mọi Mũi tên Trống.', overlayDesc: 'Tên khai sinh đẩy số 5 lên 4× (dễ bồn chồn); LANA LE tiết chế về 3× linh hoạt mà vững vàng.' }
      },
      6: {
        natal: 0, birthAdded: 0, dailyAdded: 0, plane: 'Mental',
        en: { title: 'Digit 6 · Chosen Devotion', natalDesc: 'Absent in raw grid (0×): Spares her from compulsive domestic worry, letting her Life Path 33/6 love stay spacious.', overlayDesc: 'Carried richly via Life Path 33/6 (15/6), Subconscious Self 6, and LANA LE Balance 6.' },
        vi: { title: 'Số 6 · Tình Thương Khoan Thai', natalDesc: 'Khuyết trên lưới thô (0×): Giúp cô tránh nỗi lo toan vụn vặt, để tình thương của Đường Đời 33/6 luôn khoáng đạt.', overlayDesc: 'Được bồi tụ dồi dào qua Số Đường Đời 33/6 (15/6), Số Tiềm Thức 6 và Số Cân Bằng 6 của LANA LE.' }
      },
      7: {
        natal: 0, birthAdded: 0, dailyAdded: 0, plane: 'Practical',
        en: { title: 'Digit 7 · Earned Philosophical Peace', natalDesc: 'Absent in raw grid (0×): Wisdom is earned through reflective inquiry rather than passive sacrifice.', overlayDesc: 'Filled deeply by her invariant 7 Soul Urge across both names and her 34/7 Birth Personality.' },
        vi: { title: 'Số 7 · Minh Triết Từ Chiêm Nghiệm', natalDesc: 'Khuyết trên lưới thô (0×): Trí tuệ đến từ sự tự vấn tỉnh thức và trải nghiệm sâu sắc.', overlayDesc: 'Được lấp đầy trọn vẹn qua Số Linh Hồn 7 bất biến ở cả hai tên và Nhân Cách 34/7.' }
      },
      8: {
        natal: 2, birthAdded: 2, dailyAdded: 0, plane: 'Emotional',
        en: { title: 'Digit 8 · Ethical Powerhouse', natalDesc: 'Double 8 (2×) — her sole repeated natal digit: sharp evaluative judgment, ethics, reliability, and material resilience.', overlayDesc: 'LE THI LAN ANH adds H, H → 4× (heavy duty load). LANA LE drops H, H to preserve her crisp, balanced natal 2×!' },
        vi: { title: 'Số 8 · Bản Lĩnh Chính Trực', natalDesc: 'Cặp đôi số 8 (2×) — con số lặp duy nhất ở ngày sinh: đánh giá tinh tường, đạo đức vững vàng và độ tin cậy cao.', overlayDesc: 'Tên khai sinh thêm hai chữ H → 4× (dễ mang cảm giác nặng gánh). LANA LE giữ trọn mức 2× cân bằng, thanh thoát!' }
      },
      9: {
        natal: 1, birthAdded: 1, dailyAdded: 0, plane: 'Mental',
        en: { title: 'Digit 9 · Grounded Idealism', natalDesc: 'Single 9 (1×): Mature humanitarian vision, aesthetic empathy, and responsible aspiration.', overlayDesc: 'LE THI LAN ANH adds I (2× idealism); LANA LE carries 9 gracefully through its full 18/9 Expression total.' },
        vi: { title: 'Số 9 · Lý Tưởng Nhân Văn', natalDesc: 'Một số 9 (1×): Tầm nhìn nhân hậu, khát vọng tử tế và cảm quan nghệ thuật chín chắn.', overlayDesc: 'Tên khai sinh thêm chữ I (2×); LANA LE chuyển hóa số 9 trọn vẹn vào tổng Sứ Mệnh 18/9.' }
      }
    },
    arrows: [
      {
        id: '2-5-8',
        cells: [2, 5, 8],
        alwaysActive: true,
        tone: 'gold',
        en: { name: 'Arrow of Emotional Balance', desc: 'Natal Strength (1, 1, 2): Deep emotional poise, empathy, and mature serenity. Keep lighthearted company close so depth never turns overly solemn.' },
        vi: { name: 'Mũi Tên Cân Bằng Cảm Xúc', desc: 'Sức mạnh bẩm sinh (1, 1, 2): Tâm thế ổn định, thấu cảm sâu và độ chín cảm xúc cao. Luôn giữ niềm vui nhẹ nhàng để tránh quá nghiêm nghị.' }
      },
      {
        id: '1-5-9',
        cells: [1, 5, 9],
        alwaysActive: true,
        tone: 'indigo',
        en: { name: 'Arrow of Determination', desc: 'Natal Strength (1, 1, 1): Quiet, persistent endurance connecting selfhood (1), adaptability (5), and humanitarian vision (9).' },
        vi: { name: 'Mũi Tên Quyết Tâm', desc: 'Sức mạnh bẩm sinh (1, 1, 1): Ý chí bền bỉ thầm lặng nối liền bản sắc (1), sự linh hoạt (5) và lý tưởng nhân văn (9).' }
      },
      {
        id: '1-2-3',
        cells: [1, 2, 3],
        alwaysActive: false,
        tone: 'jade',
        en: { name: 'Arrow of the Planner', desc: 'Unlocked by BOTH names (+2 threes via L, L): Activates inspired planning, graceful order, and structured foresight.' },
        vi: { name: 'Mũi Tên Kế Hoạch', desc: 'Kích hoạt bởi CẢ HAI TÊN (thêm hai số 3 từ L, L): Khơi mở khả năng hoạch định tinh tế, ngăn nắp và tầm nhìn xa.' }
      }
    ]
  },

  mastersAndKarmic: {
    subtitle: {
      en: 'All three Master Numbers (11, 22, 33) are active across 2026–2028. Drag the dial to calibrate between grounded root peace and visionary high-voltage expression.',
      vi: 'Cả ba Con Số Bậc Thầy (11, 22, 33) đều đồng hiện giai đoạn 2026–2028. Kéo thanh điều chỉnh để cân bằng giữa điểm neo êm dịu và quãng cao áp khai sáng.'
    },
    masterOrder: ['33', '11', '22'],
    masters: {
      '33': {
        compound: '33/6',
        root: 6,
        auditId: 'life-path',
        tone: 'indigo',
        shortLabel: { en: 'Teacher', vi: 'Người Thầy' },
        en: {
          name: 'Master Teacher (33/6)',
          locations: 'Life Path (Straight Horizontal Summation: 1+9+5+8+0+8+0+2 = 33)',
          lowTitle: '0% · Grounded Daily Anchor (Root 6)',
          lowGuidance: 'Rest warmly in Root 6: tend your home sanctuary, savor aesthetic beauty, enjoy unhurried meals with family, and care for loved ones without rescuing or carrying their choices.',
          midTitle: '50% · Balanced Synthesis (15/6 ↔ 33/6)',
          midGuidance: 'Offer wise, fair perspective when asked, blending 15/6 curiosity with 33/6 heart integrity. Keep your calendar spacious so generosity stays radiant rather than duty-bound.',
          highTitle: '100% · High-Voltage Octave (Master 33)',
          highGuidance: 'Step into catalytic mentorship: your lived dignity, calm honesty, and compassionate presence naturally heal and elevate wider circles—always by invitation, never from guilt.'
        },
        vi: {
          name: 'Người Thầy Bậc Thầy (33/6)',
          locations: 'Số Đường Đời (Cộng ngang trực tiếp: 1+9+5+8+0+8+0+2 = 33)',
          lowTitle: '0% · Điểm Neo Thường Nhật (Số Gốc 6)',
          lowGuidance: 'An trú ấm áp nơi số 6: chăm chút tổ ấm thanh tao, thưởng thức cái đẹp, sum vầy thư thái cùng gia đình và yêu thương mà không gánh thay phần trách nhiệm của người lớn khác.',
          midTitle: '50% · Nhịp Điều Hòa Cân Bằng (15/6 ↔ 33/6)',
          midGuidance: 'Sẻ chia lời khuyên công tâm khi được tin cậy hỏi han, hòa quyện sự cởi mở của 15/6 với lòng nhân hậu của 33/6 trong một lịch trình thảnh thơi.',
          highTitle: '100% · Quãng Cao Áp Khai Sáng (Bậc Thầy 33)',
          highGuidance: 'Tỏa sáng ở vai trò người dẫn dắt tinh thần: chính sự điềm đạm, chính trực và trái tim rộng mở của Cô Lana tự nhiên chữa lành và nâng đỡ cộng đồng.'
        }
      },
      '11': {
        compound: '11/2',
        root: 2,
        auditId: 'maturity-birth',
        tone: 'indigo',
        shortLabel: { en: 'Illuminator', vi: 'Khai Sáng' },
        en: {
          name: 'Master Illuminator (11/2)',
          locations: 'Birth Maturity · LANA LE Personality · Emotional Plane · Chaldean 38/11/2 · 2026 PY · 2027 UY · Aug 2027 PM',
          lowTitle: '0% · Grounded Daily Anchor (Root 2)',
          lowGuidance: 'Honor nervous-system peace: unhurried mornings, gentle diplomacy, listening deeply, soft lighting, and stepping away from noisy or emotionally charged rooms.',
          midTitle: '50% · Balanced Synthesis (2 ↔ 11)',
          midGuidance: 'Let LANA LE’s approachable 11/2 aura shine in intimate 2-to-4-person circles—combining quiet intuition with calm, practical discernment.',
          highTitle: '100% · High-Voltage Octave (Master 11)',
          highGuidance: 'Channel piercing intuitive flashes into tangible artistry, writing, or uplifting counsel—giving electric insight a calm landing pad so illumination feels serene.'
        },
        vi: {
          name: 'Người Khai Sáng Bậc Thầy (11/2)',
          locations: 'Số Trưởng Thành · Nhân Cách LANA LE · Mặt Phẳng Cảm Xúc · Chaldean 38/11/2 · Năm 2026 · Năm TG 2027 · Tháng 8/2027',
          lowTitle: '0% · Điểm Neo Thường Nhật (Số Gốc 2)',
          lowGuidance: 'Nâng niu sự êm dịu của hệ thần kinh: buổi sáng thong thả, giao tiếp nhẹ nhàng, không gian yên tĩnh và chủ động tránh xa sự ồn ào, căng thẳng.',
          midTitle: '50% · Nhịp Điều Hòa Cân Bằng (2 ↔ 11)',
          midGuidance: 'Để hào quang ấm áp 11/2 của LANA LE tỏa sáng trong những cuộc gặp gỡ tri kỷ ít người—kết hợp trực giác sắc sảo với sự tinh tế điềm đạm.',
          highTitle: '100% · Quãng Cao Áp Khai Sáng (Bậc Thầy 11)',
          highGuidance: 'Chuyển hóa những tia chớp trực giác thành chữ viết, tác phẩm nghệ thuật hay lời khuyên khai mở—luôn neo trực giác vào hành động dịu dàng, rõ ràng.'
        }
      },
      '22': {
        compound: '22/4',
        root: 4,
        auditId: 'essence-cycle',
        tone: 'jade',
        shortLabel: { en: 'Builder', vi: 'Kiến Tạo' },
        en: {
          name: 'Master Builder (22/4)',
          locations: 'Active Essence Cycle Ages 68–69 (Aug 2026–Aug 2028) · 2028 PY (Horiz.) · Nov 2027 UM',
          lowTitle: '0% · Grounded Daily Anchor (Root 4)',
          lowGuidance: 'Lay one calm brick at a time: clear calendars, tidy finances, restorative morning walks, and manageable weekly checklists without rushing.',
          midTitle: '50% · Balanced Synthesis (4 ↔ 22)',
          midGuidance: 'Pair 2027’s joyful Personal Year 3 sparks with gentle 4 structure—turning playful ideas into clean outlines ready for 2028’s milestone year.',
          highTitle: '100% · High-Voltage Octave (Master 22)',
          highGuidance: 'Translate decades of lived wisdom into enduring form: a family chronicle, curated creative body of work, mentored legacy, or serene home sanctuary built to last.'
        },
        vi: {
          name: 'Kiến Trúc Sư Bậc Thầy (22/4)',
          locations: 'Chu Kỳ Tinh Chất Tuổi 68–69 (08/2026–08/2028) · Năm Cá Nhân 2028 (Ngang) · Tháng TG 11/2027',
          lowTitle: '0% · Điểm Neo Thường Nhật (Số Gốc 4)',
          lowGuidance: 'Đặt từng viên gạch vững vàng mỗi ngày: lịch trình rõ ràng, tài chính ngăn nắp, đi bộ dưỡng sinh và hoàn thành từng việc nhỏ đều đặn.',
          midTitle: '50% · Nhịp Điều Hòa Cân Bằng (4 ↔ 22)',
          midGuidance: 'Đưa những cảm hứng vui tươi của Năm Cá Nhân 3 (2027) vào khung kế hoạch nhẹ nhàng số 4, sẵn sàng cho cột mốc tuổi 70 năm 2028.',
          highTitle: '100% · Quãng Cao Áp Kiến Tạo (Bậc Thầy 22)',
          highGuidance: 'Kết tinh trí tuệ cả đời thành di sản hữu hình: hồi ký gia đình, dự án sáng tạo dấu ấn, hoạt động cố vấn hay một không gian sống an yên bền vững.'
        }
      }
    },
    natalAuditHeading: {
      en: 'Natal Birthdate Karmic Audit: Zero Birthdate Debts',
      vi: 'Kiểm Chứng Ngày Sinh: 0 Nợ Nghiệp Bẩm Sinh'
    },
    natalAuditBody: {
      en: 'Month 08, Day 02, Year 1958 (23/5), Component LP (15/6), Vertical (24/6), and Horizontal (33/6) carry zero Karmic Debt numbers. Karmic Debts enter selectively as focal growth catalysts in her Birth Name and active mature cycles.',
      vi: 'Tháng 08, Ngày 02, Năm 1958 (23/5) và mọi phép tính Đường Đời (33/6, 15/6, 24/6) đều hoàn toàn không chứa Nợ Nghiệp. Các chỉ số 16/7, 13/4, 14/5, 19/1 chỉ xuất hiện chọn lọc như điểm tựa rèn luyện trưởng thành.'
    },
    karmicDebts: [
      {
        compound: '16/7',
        tierEn: 'Primary Core',
        tierVi: 'Cốt Lõi Chính',
        auditId: 'soul-birth',
        en: {
          archetype: 'The Awakened Phoenix',
          locations: 'Birth Soul Urge (Horiz. & Comp.) · Birth Personality (Comp.) · Rational Thought ANH · 2031 PY',
          body: 'Never a punishment—16/7 clears brittle ego expectations and perfectionism so authentic spiritual humility and lucid truth emerge. At age 68, its heaviest dismantling is long integrated, leaving serene discernment. Notably, <strong>LANA LE</strong> clears 16/7 directly into pure <strong>7</strong>.'
        },
        vi: {
          archetype: 'Phượng Hoàng Tỉnh Thức',
          locations: 'Linh Hồn Khai Sinh · Nhân Cách Khai Sinh (TP) · Tư Duy ANH · Năm 2031',
          body: 'Không phải định mệnh khắc nghiệt—16/7 giúp tháo gỡ lớp vỏ cầu toàn và ảo tưởng kiểm soát để sự khiêm cung, sáng tỏ nội tâm nở rộ. Ở tuổi 68, phần thử thách nặng nhất đã được chuyển hóa thành trí tuệ điềm nhiên; và tên gọi <strong>LANA LE</strong> đã thanh lọc 16/7 về số <strong>7</strong> thuần khiết.'
        }
      },
      {
        compound: '13/4',
        tierEn: 'Primary Active Cycle',
        tierVi: 'Chu Kỳ Chính Hiện Hành',
        auditId: 'temporal-cycles',
        en: {
          archetype: 'The Master Craftsperson',
          locations: 'Fourth Pinnacle (Age 49+ / 2007+) · LANA LE Mental Plane · ANH Consonants · Oct 2027 PM · 2028 PY (Comp.)',
          body: 'Cultivates patient, step-by-step craftsmanship and finishing meaningful work without shortcuts or resentment. Directly compensates for her missing-letter <strong>4 Karmic Lesson</strong>—showing that calm daily rhythm is the very frame that protects her freedom.'
        },
        vi: {
          archetype: 'Nghệ Nhân Kỷ Luật',
          locations: 'Đỉnh Cao 4 (Từ 2007+) · Mặt Phẳng Trí Tuệ LANA LE · Phụ Âm ANH · Tháng 10/2027 · Năm 2028 (TP)',
          body: 'Rèn luyện sự kiên nhẫn xây dựng từng bước và niềm vui hoàn thiện công việc bền bỉ. Năng lượng này bù đắp trực tiếp cho <strong>Bài học Nghiệp quả 4</strong>, biến nề nếp nhẹ nhàng thành khung bảo vệ cho sự tự do của cô.'
        }
      },
      {
        compound: '14/5',
        tierEn: 'Secondary Undertone',
        tierVi: 'Sắc Thái Bổ Trợ',
        auditId: 'expression-birth',
        en: {
          archetype: 'Freedom Through Moderation',
          locations: 'Given Name ANH (1+5+8=14) · Nov 2027 PM · 2029 PY (Comp.)',
          body: 'Balances her vibrant 5 curiosity, travel, and sensory richness with steady self-regulation. Reminds her that enduring liberty flourishes through chosen anchors rather than over-committing.'
        },
        vi: {
          archetype: 'Tự Do Nhờ Điều Độ',
          locations: 'Tên Chính ANH (1+5+8=14) · Tháng 11/2027 · Năm 2029 (TP)',
          body: 'Cân bằng niềm đam mê khám phá, dịch chuyển và trải nghiệm phong phú của số 5 với nhịp tiết chế khôn ngoan—nhắc rằng tự do bền vững đến từ sự chọn lọc chứ không phải ôm đồm.'
        }
      },
      {
        compound: '19/1',
        tierEn: 'Secondary Undertone',
        tierVi: 'Sắc Thái Bổ Trợ',
        auditId: 'essence-cycle',
        en: {
          archetype: 'Sovereign Interdependence',
          locations: 'Middle Name THI (2+8+9=19) · Age 71 Essence (Aug 2029–Aug 2030)',
          body: 'Refines quiet self-reliance so independence never hardens into stubborn isolation—inviting gracious collaboration and welcoming support warmly as she steps into her early 70s.'
        },
        vi: {
          archetype: 'Độc Lập Đi Cùng Tương Trợ',
          locations: 'Tên Đệm THI (2+8+9=19) · Chu Kỳ Tinh Chất Tuổi 71 (08/2029–08/2030)',
          body: 'Tinh lọc năng lực tự chủ để bản lĩnh độc lập không biến thành tự gánh một mình—mời gọi sự cộng tác cởi mở và đón nhận yêu thương khi cô bước sang tuổi 71.'
        }
      }
    ]
  },

  temporal: {
    kicker: {
      en: 'Section 06 · Temporal Architecture (1958–2032)',
      vi: 'Phần 06 · Kiến Trúc Thời Gian (1958–2032)'
    },
    subtitle: {
      en: 'Scrub from Age 0 to Age 74 to inspect all four temporal lanes simultaneously—and toggle Cultural vs. Literal transits to verify identical Essence totals.',
      vi: 'Kéo thanh tuổi từ 0 đến 74 để quan sát 4 đường vận trình song song—và đối chiếu hai cách chia tên để thấy tổng Chu Kỳ Tinh Chất giống hệt 100%.'
    },
    maxAge: 74,
    ageTicks: [0, 10, 20, 30, 40, 49, 58, 68, 70, 74],
    essenceBandStartAge: 68,
    essenceBandEndAge: 74,
    essenceBandLabel: '22/4→17/8',
    preEssenceBarLabel: {
      en: 'Progressive Birth-Name Letter Transits (Ages 0–67)',
      vi: 'Chuyển vận chữ cái LE THI LAN ANH (Tuổi 0–67)'
    },
    essenceTableHeading: {
      en: '2026–2031 Progressive Letter Transits & Essence Table (Click any age)',
      vi: 'Bảng Chuyển Vận Chữ Cái & Tinh Chất 2026–2031 (Nhấn chọn tuổi)'
    },
    essenceTableNote: {
      en: 'Mental Transit I(9) anchors Aug 2024–Aug 2033 across all models',
      vi: 'Chữ I(9) giữ trục Trí tuệ suốt 2024–2033'
    },
    presets: [
      { age: 30, en: 'Age 30', vi: 'Tuổi 30' },
      { age: 49, en: 'Age 49 (P4)', vi: 'Tuổi 49 (Đ4)' },
      { age: 58, en: 'Age 58 (Harvest)', vi: 'Tuổi 58 (Thu hoạch)' },
      { age: 68, en: 'Now: Age 68–69', vi: 'Hiện tại: 68–69' },
      { age: 70, en: 'Age 70 Milestone', vi: 'Mốc Tuổi 70' },
      { age: 72, en: 'Age 72', vi: 'Tuổi 72' }
    ],
    transitConfig: {
      cultural: {
        label: { en: 'Cultural: ANH / THILAN / LE', vi: 'Văn hóa: ANH / THILAN / LE' },
        physical: [
          { letter: 'A', value: 1 },
          { letter: 'N', value: 5 },
          { letter: 'H', value: 8 }
        ],
        mental: [
          { letter: 'T', value: 2 },
          { letter: 'H', value: 8 },
          { letter: 'I', value: 9 },
          { letter: 'L', value: 3 },
          { letter: 'A', value: 1 },
          { letter: 'N', value: 5 }
        ],
        spiritual: [
          { letter: 'L', value: 3 },
          { letter: 'E', value: 5 }
        ]
      },
      literal: {
        label: { en: 'Literal: LE / THILAN / ANH', vi: 'Văn bản: LE / THILAN / ANH' },
        physical: [
          { letter: 'L', value: 3 },
          { letter: 'E', value: 5 }
        ],
        mental: [
          { letter: 'T', value: 2 },
          { letter: 'H', value: 8 },
          { letter: 'I', value: 9 },
          { letter: 'L', value: 3 },
          { letter: 'A', value: 1 },
          { letter: 'N', value: 5 }
        ],
        spiritual: [
          { letter: 'A', value: 1 },
          { letter: 'N', value: 5 },
          { letter: 'H', value: 8 }
        ]
      }
    },
    periods: [
      { id: 1, start: 0, end: 30, num: '8', years: '1958–1988', nameEn: 'Formative Period (Month 08)', nameVi: 'Giai Đoạn Hình Thành (Tháng 08)', descEn: 'Early grit, self-reliance, navigating material realities, and building quiet ethical stamina.', descVi: 'Rèn bản lĩnh sớm, tự lập vững vàng trước thực tế và xây nền đạo đức kiên định.' },
      { id: 2, start: 31, end: 57, num: '2', years: '1989–2015', nameEn: 'Productive Period (Day 02)', nameVi: 'Giai Đoạn Kiến Tạo (Ngày 02)', descEn: 'Partnership, diplomacy, patient collaboration, relational nuance, and steady support.', descVi: 'Gắn kết đối tác, ngoại giao khéo léo, đồng hành bền bỉ và nuôi dưỡng chiều sâu quan hệ.' },
      { id: 3, start: 58, end: 74, num: '23/5', years: '2016–Onward', isHighlight: true, nameEn: 'Harvest Period (Year 1958 → 23/5)', nameVi: 'Giai Đoạn Thu Hoạch (Năm 1958 → 23/5)', descEn: 'Late-life liberation! Intellectual curiosity, travel, expressive vitality, and resonance with Birth Expression 23/5.', descVi: 'Sự giải phóng rực rỡ của hậu vận! Du lịch, học hỏi mới mẻ, tự do tinh thần và cộng hưởng trực tiếp với Sứ Mệnh 23/5.' }
    ],
    pinnacles: [
      { id: 1, start: 0, end: 30, num: '10/1', formula: 'M(8)+D(2)=10', years: '1958–1988', descEn: 'Forging personal identity, independence, grit, and courageous self-definition.', descVi: 'Định hình bản sắc cá nhân, ý chí tự lập và bản lĩnh khởi đầu.' },
      { id: 2, start: 31, end: 39, num: '7', formula: 'D(2)+Y(5)=7', years: '1989–1997', descEn: 'Specialization, deep study, private spiritual refinement, and analytical clarity.', descVi: 'Đào sâu chuyên môn, chiêm nghiệm nội tâm và mài sắc tư duy phân tích.' },
      { id: 3, start: 40, end: 48, num: '8', formula: 'P1(1)+P2(7)=8', years: '1998–2006', descEn: 'Peak material stewardship, executive authority, and financial consolidation.', descVi: 'Đỉnh cao quản trị thực tiễn, khẳng định uy tín và củng cố nền tảng vật chất.' },
      { id: 4, start: 49, end: 74, num: '13/4', formula: 'M(8)+Y(5)=13', years: '2007–Onward', isKarmic: true, isHighlight: true, descEn: 'Enduring Legacy & Craft: building durable foundations, structured wellness, and lasting contributions.', descVi: 'Di Sản & Nghệ Thuật Kiến Tạo: dựng xây nền móng bền lâu, nếp sống dưỡng sinh và giá trị truyền đời.' }
    ],
    challenges: [
      { id: 1, start: 0, end: 30, num: '6', formula: '|8-2|=6', descEn: 'Balancing family loyalty with selfhood; softening rigid ideals in duty.', descVi: 'Cân bằng trách nhiệm gia đình với bản sắc riêng, làm mềm sự cầu toàn.' },
      { id: 2, start: 31, end: 39, num: '3', formula: '|2-5|=3', isHighlight: true, descEn: 'Moving beyond shyness or self-editing to speak and create openly.', descVi: 'Vượt qua sự dè dặt, tự kiểm duyệt để bày tỏ tiếng nói và sáng tạo tự nhiên.' },
      { id: 3, start: 40, end: 48, num: '3 (Main)', formula: '|6-3|=3', isHighlight: true, descEn: 'Lifelong Main Challenge: silencing the inner critic and claiming unapologetic joy.', descVi: 'Thử thách Chính suốt đời: làm dịu “nhà phê bình nội tâm” để đón nhận niềm vui trọn vẹn.' },
      { id: 4, start: 49, end: 74, num: '3', formula: '|8-5|=3', isHighlight: true, descEn: 'Mature Voice & Playfulness: refusing to let seriousness eclipse warmth, wit, and art.', descVi: 'Tiếng Nói Chín Muồi & Sự Tươi Vui: không để vẻ nghiêm nghị che khuất khiếu hài hước và nghệ thuật.' }
    ],
    essenceWindow: [
      { age: 68, span: 'Aug 2, 2026 – Aug 1, 2027', essence: '22/4', isMaster: true, titleEn: 'Master Builder Peak (Year 1)', titleVi: 'Đỉnh Kiến Tạo Bậc Thầy (Năm 1)', descEn: 'Translating decades of insight into concrete form; physical stamina (H 8) meets compassionate mental clarity (I 9) and spiritual liberty (E 5).', descVi: 'Hiện thực hóa tầm nhìn tích lũy nhiều thập niên thành hình hài rõ nét; sức bền (H 8) hòa cùng trí tuệ bao dung (I 9) và tự do tinh thần (E 5).' },
      { age: 69, span: 'Aug 2, 2027 – Aug 1, 2028', essence: '22/4', isMaster: true, titleEn: 'Master Builder Harvest (Year 2)', titleVi: 'Thu Hoạch Kiến Tạo (Năm 2)', descEn: 'Culmination of her 8-year H cycle! Completing signature multi-year endeavors with poised executive clarity.', descVi: 'Điểm chín cuối của chu kỳ 8 năm chữ H! Hoàn thiện những công trình, dấu ấn tâm huyết với phong thái đĩnh đạc.' },
      { age: 70, span: 'Aug 2, 2028 – Aug 1, 2029', essence: '15/6', isMaster: false, titleEn: 'Life Path Resonance (70th Milestone)', titleVi: 'Cộng Hưởng Đường Đời (Cột Mốc Tuổi 70)', descEn: 'Fresh A (1) physical spark entering her 70th year! Warm home sanctuary, loving bonds, and creative beauty—mirroring Component LP 15/6.', descVi: 'Luồng sinh khí mới mẻ từ chữ A (1) đón tuổi 70! Tổ ấm rạng rỡ, tình thân đầm ấm và thẩm mỹ tinh tế—trùng khớp Đường Đời 15/6.' },
      { age: 71, span: 'Aug 2, 2029 – Aug 1, 2030', essence: '19/10/1', isKarmic: true, titleEn: 'Sovereign Renewal', titleVi: 'Đổi Mới Tự Chủ', descEn: 'Dynamic N (5) + E (5) adventure meets 19/1 leadership! Bold independent choices, travel, and vibrant personal vitality.', descVi: 'Sự năng động của N (5) + E (5) hội tụ cùng bản lĩnh tự chủ 19/1! Khởi sắc du lịch, lựa chọn mới mẻ và sức sống dồi dào.' },
      { age: 72, span: 'Aug 2, 2030 – Aug 1, 2031', essence: '17/8', isMaster: false, titleEn: 'Dignified Mastery', titleVi: 'Uy Tín Điềm Đạm', descEn: 'Spiritual transit enters uplifting L (3), blending with N (5) and I (9) into 17/8—quiet authority, respect, and material peace.', descVi: 'Chuyển vận tâm linh sang chữ L (3) tươi sáng, kết hợp N (5) và I (9) thành 17/8—uy tín, vững chãi tài chính và bình an.' },
      { age: 73, span: 'Aug 2, 2031 – Aug 1, 2032', essence: '17/8', isMaster: false, titleEn: 'Sustained Harvest & Legacy', titleVi: 'Thu Hoạch Bền Vững', descEn: 'Second consecutive 17/8 Essence year—consolidating wisdom, mentoring, financial peace, and dignified creative command.', descVi: 'Năm thứ hai liên tiếp ở Tinh chất 17/8—củng cố di sản, an tâm tài chính và chia sẻ minh triết sâu lắng.' }
    ]
  },

  forecast: {
    kicker: {
      en: 'Section 07 · Real-Time Compass & 2027–2031 Strategy',
      vi: 'Phần 07 · La Bàn Thời Gian Thực & Chiến Lược 2027–2031'
    },
    title: {
      en: 'Real-Time Calendar, 5-Year Wave & 2027 Navigator',
      vi: 'Lịch Vận Trình Thực Tế, Sóng 6 Năm & 12 Tháng 2027'
    },
    windowStartYear: 2026,
    windowEndYear: 2031,
    focusYear: 2027,
    trajectoryHeading: {
      en: '6-Year Strategic Trajectory (2026–2031)',
      vi: 'Quỹ Đạo Chiến Lược 6 Năm (2026–2031)'
    },
    trajectoryLegendPY: {
      en: 'Personal Year (2→7) · Click any year node',
      vi: 'Năm Cá Nhân (2→7) · Nhấn điểm năm để xem chiến lược'
    },
    trajectoryLegendUY: {
      en: 'Universal Year (1→6)',
      vi: 'Năm Thế Giới (1→6)'
    },
    focusMonthsHeading: {
      en: '2027 Month-by-Month Personal Navigator (Personal Year 3)',
      vi: 'La Bàn 12 Tháng Năm 2027 (Năm Cá Nhân 3)'
    },
    focusMonthFilters: [
      { id: 'all', label: { en: 'All (12)', vi: 'Tất cả (12)' } },
      { id: 'action', label: { en: 'Peak Action & Creative', vi: 'Hành Động & Sáng Tạo' } },
      { id: 'rest', label: { en: 'Sacred Rest (Apr/Jun/Aug)', vi: 'Nghỉ Dưỡng (T4/T6/T8)' } },
      { id: 'master', label: { en: 'Master & Karmic (Aug/Oct/Nov)', vi: 'Bậc Thầy & Nợ Nghiệp' } }
    ],
    calendarPresets: [
      { value: 'today', label: { en: 'Jump to Today', vi: 'Về Hôm Nay' } },
      { value: '2027-01-01', label: { en: 'Jan 2027', vi: 'Tháng 1/2027' } },
      { value: '2027-08-02', label: { en: 'Aug 2, 2027 (69th)', vi: '02/08/2027 (Tuổi 69)' } },
      { value: '2028-08-02', label: { en: 'Aug 2, 2028 (70th)', vi: '02/08/2028 (Tuổi 70)' } }
    ],
    icsButtonLabel: {
      en: 'Export 2027 Milestones (.ics)',
      vi: 'Xuất Lịch Mốc 2027 (.ics)'
    },
    icsFilename: 'Lana_Le_2027_Numerological_Compass.ics',
    icsProdId: '-//Lana Le Illuminated Numerological Dossier//Life Compass 2027//EN',
    icsCalendarName: {
      en: 'Lana Le 2027 Numerological Compass',
      vi: 'La Ban Than So Hoc 2027 - Co Lana Le'
    },
    icsUidPrefix: 'lana',
    icsMilestones: [
      {
        uid: 'lana-birthday-2027@illuminated-dossier',
        dtStart: '20270802',
        dtEnd: '20270803',
        summary: {
          en: 'Lana Le 69th Birthday Portal — PM 11/2 & Essence 22/4 (Year 2)',
          vi: 'Sinh Nhat Tuoi 69 Co Lana Le — Cong 11/2 & Tinh Chat 22/4 (Nam 2)'
        },
        description: {
          en: 'Entering Year 2 of Master 22/4 Essence inside Master 11/2 Personal Month. Celebrate soulfully with serene beauty!',
          vi: 'Buoc vao nam thu 2 cua Chu Ky Tinh Chat Bac Thay 22/4 trong Thang Ca Nhan 11/2. Chuc Co Lana mot tuoi 69 ruc ro va binh an!'
        }
      },
      {
        uid: 'lana-birthday-2028@illuminated-dossier',
        dtStart: '20280802',
        dtEnd: '20280803',
        summary: {
          en: 'Lana Le 70th Milestone Birthday — Essence 15/6 Life Path Resonance',
          vi: 'Cot Moc Tuoi 70 Co Lana Le — Tinh Chat 15/6 Cong Huong Duong Doi'
        },
        description: {
          en: 'Essence transitions from Master 22/4 to warm 15/6 (mirroring Component Life Path 15/6) during Personal Year 13/4 & 22/4.',
          vi: 'Chuyen tu Tinh Chat 22/4 sang 15/6 (trung khop Duong Doi 15/6) trong Nam Ca Nhan 13/4 & 22/4.'
        }
      }
    ],
    rollingTrajectory: [
      {
        year: 2026, ageTurning: 68, uy: '10/1', uyRoot: 1, pyComp: '11/2', pyHoriz: '20/2', pyRoot: 2, essence: '22/4',
        en: { theme: 'Quiet Gestation & Intuitive Calibration', focus: 'Patient listening, relational nuance, inner calibration, and resting before 2027’s spotlight.', watchOut: 'Heightened emotional sensitivity under 11/2; avoid forcing rapid outward outcomes.' },
        vi: { theme: 'Lắng Đọng Nuôi Dưỡng & Hiệu Chỉnh Trực Giác', focus: 'Kiên nhẫn lắng nghe, tinh chỉnh các mối quan hệ và tích tụ nội lực trước khi bước sang 2027.', watchOut: 'Độ nhạy cảm xúc cao dưới nhịp 11/2; tránh nóng vội thúc ép kết quả bên ngoài.' }
      },
      {
        year: 2027, ageTurning: 69, uy: '11/2', uyRoot: 2, pyComp: '12/3', pyHoriz: '21/3', pyRoot: 3, essence: '22/4',
        en: { theme: 'Creative Renaissance & Joyful Visibility', focus: 'Storytelling, artistic craft, warm social circles, mentoring, and healing her Triple-3 Challenge under Crown of the Magi (21/3).', watchOut: 'Scattering focus across too many invitations; protect quiet margins inside collective UY 11/2.' },
        vi: { theme: 'Phục Hưng Sáng Tạo & Tỏa Sáng Vui Tươi', focus: 'Viết lách, nghệ thuật, gặp gỡ tri kỷ, cố vấn và hóa giải Thử thách bộ ba số 3 dưới vầng sáng 21/3.', watchOut: 'Tránh phân tán năng lượng vào quá nhiều lời mời; giữ khoảng tĩnh lặng giữa Năm Thế Giới 11/2.' }
      },
      {
        year: 2028, ageTurning: 70, uy: '12/3', uyRoot: 3, pyComp: '13/4', pyHoriz: '22/4', pyRoot: 4, essence: '22/4 → 15/6',
        en: { theme: 'Milestone 70th-Year Legacy Architecture', focus: 'Concrete structuring, estate/home stewardship, publishing or codifying craft, and sustainable 70s wellness rhythms.', watchOut: 'Overworking or rigid perfectionism (13/4); steady daily steps outperform bursts.' },
        vi: { theme: 'Kiến Tạo Di Sản Cột Mốc Tuổi 70', focus: 'Sắp xếp nền tảng tài chính, tổ ấm, hoàn thiện dự án tâm huyết và thiết lập nhịp dưỡng sinh bền vững cho tuổi 70.', watchOut: 'Tránh làm việc quá sức hay cầu toàn căng thẳng (13/4); nhịp điềm tĩnh hằng ngày hiệu quả nhất.' }
      },
      {
        year: 2029, ageTurning: 71, uy: '13/4', uyRoot: 4, pyComp: '14/5', pyHoriz: '23/5', pyRoot: 5, essence: '15/6 → 19/10/1',
        en: { theme: 'Dynamic Expansion & Harvest Resonance', focus: 'Travel, cultural discovery, fresh learning, and lively friendships echoing her 23/5 Harvest Cycle.', watchOut: 'Impulsive over-commitment (14/5); keep the serene anchors built in 2028 intact.' },
        vi: { theme: 'Mở Rộng Sống Động & Cộng Hưởng Thu Hoạch', focus: 'Du lịch, khám phá văn hóa, học hỏi mới và kết giao tươi trẻ đúng nhịp Giai đoạn Thu hoạch 23/5.', watchOut: 'Giữ chừng mực (14/5), không ôm đồm lịch trình làm xáo trộn nhịp an yên.' }
      },
      {
        year: 2030, ageTurning: 72, uy: '5', uyRoot: 5, pyComp: '15/6', pyHoriz: '15/6', pyRoot: 6, essence: '19/10/1 → 17/8',
        en: { theme: 'Sanctuary, Beauty & Heart Stewardship', focus: 'Radiant homecoming mirroring Component LP 15/6: family celebrations, beautified home spaces, and gracious community leadership.', watchOut: 'Absorbing relatives’ burdens as her own; protect solo restoration while hosting.' },
        vi: { theme: 'Tổ Ấm Thanh Nhã & Chăm Chút Yêu Thương', focus: 'Năm trở về ấm áp trùng khớp Đường Đời 15/6: sum họp gia đình, làm đẹp không gian sống và dẫn dắt cộng đồng.', watchOut: 'Không gánh thay lo toan của con cháu; vẫn giữ khoảng nghỉ riêng giữa những dịp sum vầy.' }
      },
      {
        year: 2031, ageTurning: 73, uy: '6', uyRoot: 6, pyComp: '16/7', pyHoriz: '16/7', pyRoot: 7, essence: '17/8',
        en: { theme: 'Contemplative Sabbatical & Lucid Truth', focus: 'Restorative sabbatical mirroring Birth Soul Urge 16/7: memoir, spiritual study, unhurried retreats, and serene inner sovereignty.', watchOut: 'Excessive seclusion or over-analyzing the past; stay gently connected to trusted allies.' },
        vi: { theme: 'Khoảng Lặng Chiêm Nghiệm & Chân Lý Sáng Tỏ', focus: 'Năm lắng sâu trùng khớp Linh Hồn 16/7: viết hồi ký, đọc sách tâm linh, nghỉ dưỡng tĩnh tại và tận hưởng sự tự tại.', watchOut: 'Tránh khép mình quá lâu hoặc suy tư chuyện cũ; giữ sợi dây ấm áp với những người bạn tri kỷ.' }
      }
    ],
    monthlyFocus: [
      { m: 1, nameEn: 'January', nameVi: 'Tháng 1', formula: '3 + 1 = 4', pm: '4', pmRoot: 4, um11: '12/3', um2: '3', tags: ['action'], themeEn: 'Grounded Blueprinting', themeVi: 'Phác Thảo Nền Móng', actionEn: 'Translate 2027’s creative spark into a calm calendar, realistic budget, and gentle weekly rhythm.', actionVi: 'Chuyển cảm hứng đầu năm thành lịch trình gọn gàng, kế hoạch rõ ràng và nhịp sinh hoạt êm ái.', watchEn: 'Avoid rigid over-scheduling; keep breathing room inside new plans.', watchVi: 'Tránh xếp lịch quá dày; luôn chừa khoảng thở thư thái.' },
      { m: 2, nameEn: 'February', nameVi: 'Tháng 2', formula: '3 + 2 = 5', pm: '5', pmRoot: 5, um11: '13/4', um2: '4', tags: ['action'], themeEn: 'Breezy Momentum & Movement', themeVi: 'Nhịp Chuyển Động Nhẹ Nhàng', actionEn: 'Take a refreshing getaway, meet lively friends, or sample a fresh creative medium.', actionVi: 'Tận hưởng chuyến đi ngắn ngày, làm mới vòng giao lưu hoặc thử một bộ môn sáng tạo mới.', watchEn: 'Double-check travel/logistics details under UM 13/4; avoid scattering focus.', watchVi: 'Kiểm tra kỹ lịch trình di chuyển dưới Tháng Thế Giới 13/4; tránh phân tán.' },
      { m: 3, nameEn: 'March', nameVi: 'Tháng 3', formula: '3 + 3 = 6', pm: '6', pmRoot: 6, um11: '14/5', um2: '5', tags: ['action'], themeEn: 'Beauty, Home & Harmony', themeVi: 'Thẩm Mỹ, Tổ Ấm & Hòa Điệu', actionEn: 'Host intimate gatherings, refresh home aesthetics, and nurture cherished family ties.', actionVi: 'Đón tiếp những buổi họp mặt ấm cúng, tô điểm không gian sống và chăm chút tình thân.', watchEn: 'Guard against the 6 habit of over-giving; balance hospitality with quiet solo evenings.', watchVi: 'Cân bằng giữa sự hiếu khách và những buổi tối tĩnh lặng riêng cho mình.' },
      { m: 4, nameEn: 'April', nameVi: 'Tháng 4', formula: '3 + 4 = 7', pm: '7', pmRoot: 7, um11: '15/6', um2: '6', tags: ['rest'], themeEn: 'Prime Rest & Contemplation', themeVi: 'Nghỉ Ngơi & Chiêm Nghiệm Sâu', actionEn: 'Key Reflection Window: prioritize quiet reading, spiritual study, solitary walks, and creative incubation.', actionVi: 'Khoảng lặng vàng: ưu tiên đọc sách, đi dạo giữa thiên nhiên, dưỡng tâm và ấp ủ ý tưởng.', watchEn: 'Do not force high-volume socializing; honor your 7 Soul Urge’s restorative stillness.', watchVi: 'Không gượng ép giao tiếp dày đặc; trân trọng sự tĩnh tại hồi phục của Linh Hồn 7.' },
      { m: 5, nameEn: 'May', nameVi: 'Tháng 5', formula: '3 + 5 = 8', pm: '8', pmRoot: 8, um11: '16/7', um2: '7', tags: ['action'], themeEn: 'Executive Clarity & Abundance', themeVi: 'Sáng Suốt Tài Chính & Uy Tín', actionEn: 'Review finances, investments, or legacy plans; step into poised leadership and fair value.', actionVi: 'Rà soát tài chính, kế hoạch di sản; tự tin khẳng định giá trị và sự sáng suốt điều hành.', watchEn: 'Stay transparent and ethical under UM 16/7; steer clear of tense power struggles.', watchVi: 'Giữ mọi thỏa thuận minh bạch dưới Tháng TG 16/7; tránh tranh luận căng thẳng.' },
      { m: 6, nameEn: 'June', nameVi: 'Tháng 6', formula: '3 + 6 = 9', pm: '9', pmRoot: 9, um11: '17/8', um2: '8', tags: ['rest'], themeEn: 'Graceful Completion & Release', themeVi: 'Khép Lại Thanh Thản & Thanh Lọc', actionEn: 'Key Declutter Window: wrap up lingering tasks, donate unused items, forgive old friction.', actionVi: 'Tháng thanh lọc dịu dàng: hoàn tất việc tồn đọng, sẻ chia đồ dùng dư thừa và buông nhẹ vướng bận cũ.', watchEn: 'Release attachments gracefully without nostalgia-driven hesitation; closure clears soil for July.', watchVi: 'Buông tay nhẹ nhõm không luyến tiếc để mở đất lành cho khởi đầu tháng 7.' },
      { m: 7, nameEn: 'July', nameVi: 'Tháng 7', formula: '3 + 7 = 10', pm: '10/1', pmRoot: 1, um11: '18/9', um2: '9', tags: ['action'], themeEn: 'Sovereign Spark & Initiation', themeVi: 'Khởi Xướng Tự Chủ', actionEn: 'Launch a fresh personal project, creative pursuit, or lifestyle upgrade on your own terms.', actionVi: 'Bắt đầu một dự án cá nhân mới, thú vui sáng tạo hoặc thói quen chăm sóc bản thân đầy hứng khởi.', watchEn: 'Move steadily without rushing others who are closing chapters under UM 18/9.', watchVi: 'Đi nhịp chắc chắn, không vội vã kéo theo những ai đang cần khép lại chu kỳ cũ.' },
      { m: 8, nameEn: 'August', nameVi: 'Tháng 8 (Sinh Nhật)', formula: '3 + 8 = 11', pm: '11/2', pmRoot: 2, isMaster: true, isBirthday: true, um11: '19/1', um2: '10/1', tags: ['rest', 'master'], themeEn: 'Illuminated Birthday Portal (Turning 69)', themeVi: 'Cổng Sinh Nhật Khai Sáng (Tuổi 69)', actionEn: 'Celebrate turning 69 soulfully on Aug 2! Trust vivid intuitive downloads and mentor with grace.', actionVi: 'Đón sinh nhật tuổi 69 thật sâu lắng ngày 02/08! Tin vào trực giác sáng rõ và sẻ chia ấm áp.', watchEn: 'High Sensitivity Window: prioritize restful pacing, serene beauty, and low-friction gatherings.', watchVi: 'Nhạy cảm năng lượng cao: ưu tiên nhịp sống thư thả, không gian đẹp và tiệc mừng tinh tế, nhẹ nhàng.' },
      { m: 9, nameEn: 'September', nameVi: 'Tháng 9', formula: '3 + 9 = 12', pm: '12/3', pmRoot: 3, um11: '20/2', um2: '11/2', tags: ['action'], themeEn: 'Peak Double-3 Radiance', themeVi: 'Đỉnh Cao Rạng Rỡ Kép Số 3', actionEn: 'Share your voice, art, or writing openly; savor laughter, travel, and vibrant social joy (3 PM inside 3 PY).', actionVi: 'Tự tin chia sẻ tác phẩm, câu chuyện hay tiếng nói riêng; tận hưởng tiếng cười và niềm vui giao lưu.', watchEn: 'Pace your social calendar; celebrate freely without letting the inner 3 critic audit your delight.', watchVi: 'Giữ nhịp gặp gỡ vừa sức và gạt bỏ sự tự phán xét để tận hưởng niềm vui trọn vẹn.' },
      { m: 10, nameEn: 'October', nameVi: 'Tháng 10', formula: '3 + 10 = 13 (alt 3+1=4)', pm: '13/4', pmRoot: 4, isKarmic: true, um11: '21/3', um2: '12/3', tags: ['action', 'master'], themeEn: 'Focused Craft & Consolidation', themeVi: 'Tập Trung Chế Tác & Củng Cố', actionEn: 'Anchor September’s brightest creative sparks into tangible milestones honoring your 13/4 Fourth Pinnacle.', actionVi: 'Biến những cảm hứng đẹp của tháng 9 thành thành quả hữu hình đúng nhịp Đỉnh Cao 13/4.', watchEn: 'Watch fatigue or perfectionistic tension (13/4); steady daily increments outperform marathons.', watchVi: 'Lưu ý sự cầu toàn gây mệt mỏi (13/4); tiến từng bước nhỏ đều đặn mỗi ngày.' },
      { m: 11, nameEn: 'November', nameVi: 'Tháng 11', formula: '3 + 11 = 14 (alt 3+2=5)', pm: '14/5', pmRoot: 5, isKarmic: true, um11: '22/4', um2: '13/4', tags: ['action', 'master'], themeEn: 'Adaptive Pivot & Master Wave', themeVi: 'Chuyển Nhịp Linh Hoạt & Sóng Bậc Thầy', actionEn: 'Explore fresh horizons, travel, or collaborate on substantial plans riding the collective 22/4 Universal Month.', actionVi: 'Mở rộng tầm nhìn, du lịch hoặc hợp tác những kế hoạch có chiều sâu nương theo Tháng TG 22/4.', watchEn: 'Practice 14/5 moderation—avoid over-extending commitments or hasty financial risks.', watchVi: 'Giữ sự điều độ 14/5—tránh hứa hẹn quá nhiều hay quyết định tài chính vội vàng.' },
      { m: 12, nameEn: 'December', nameVi: 'Tháng 12', formula: '3 + 12 = 15 (alt 3+3=6)', pm: '15/6', pmRoot: 6, um11: '23/5', um2: '14/5', tags: ['action'], themeEn: 'Warm Sanctuary & Gratitude', themeVi: 'Tổ Ấm Tri Ân & Chuẩn Bị 2028', actionEn: 'Savor holiday beauty, express heartfelt gratitude, review 2027’s harvest, and prep calmly for 2028 (4 PY).', actionVi: 'Tận hưởng vẻ đẹp mùa lễ hội, gửi lời tri ân, nhìn lại mùa gặt 2027 và chuẩn bị êm ái cho năm 2028.', watchEn: 'Protect peaceful margins amid festive 5 collective bustle; rest deeply before 2028.', watchVi: 'Giữ khoảng lặng bình an giữa nhịp cuối năm rộn ràng để nạp năng lượng cho cột mốc tuổi 70.' }
    ],
    dailyGuidance: {
      1: {
        en: { title: 'Fresh Initiative & Clarity', aff: 'I begin with calm independence and clear self-trust.', prompt: 'What one small venture or personal decision deserves your crisp first step today?' },
        vi: { title: 'Khởi Đầu Sáng Rõ & Tự Chủ', aff: 'Tôi bước vào ngày mới với tâm thế tự chủ, nhẹ nhàng và tin vào trực giác của mình.', prompt: 'Hôm nay có một việc nhỏ hay quyết định riêng nào xứng đáng để Cô Lana đặt bước khởi đầu đầu tiên?' }
      },
      2: {
        en: { title: 'Diplomatic Grace & Quiet Listening', aff: 'My gentleness is strength; I listen deeply without absorbing others’ burdens.', prompt: 'Where can unhurried patience and warm one-to-one connection enrich your afternoon?' },
        vi: { title: 'Hòa Điệu Dịu Dàng & Lắng Nghe Sâu', aff: 'Sự dịu dàng là sức mạnh của tôi; tôi lắng nghe trọn vẹn mà vẫn giữ tâm an nhiên.', prompt: 'Hôm nay cuộc trò chuyện thân tình hay khoảng nghỉ êm ái nào sẽ nuôi dưỡng trái tim cô?' }
      },
      3: {
        en: { title: 'Joyful Voice & Creative Spark', aff: 'I release the inner critic and let warmth, humor, and beauty flow freely.', prompt: 'What can you write, sketch, cook, or share today purely for the delight of creating?' },
        vi: { title: 'Tiếng Nói Tươi Vui & Cảm Hứng Sáng Tạo', aff: 'Tôi gác lại sự cầu toàn để đón nhận niềm vui, khiếu hài hước và vẻ đẹp tự nhiên.', prompt: 'Hôm nay cô muốn viết, vẽ, trang trí hay kể lại một kỷ niệm đẹp nào chỉ thuần túy vì niềm vui?' }
      },
      4: {
        en: { title: 'Serene Craft & Grounded Order', aff: 'Steady rhythm protects my freedom; one thoughtful brick builds lasting peace.', prompt: 'Which practical task or creative foundation will feel wonderfully satisfying once completed today?' },
        vi: { title: 'Nề Nếp An Yên & Chăm Chút Bền Vững', aff: 'Nhịp sống ngăn nắp bảo vệ sự tự do của tôi; từng bước nhỏ tạo nên nền tảng bình an.', prompt: 'Công việc ngăn nắp hay chi tiết thiết thực nào hoàn thành hôm nay sẽ khiến cô thấy nhẹ lòng nhất?' }
      },
      5: {
        en: { title: 'Open Horizons & Lively Curiosity', aff: 'I welcome fresh scenery, joyful movement, and spontaneous discovery with poise.', prompt: 'How can you invite a refreshing change of pace—a new walk, book, or conversation—into today?' },
        vi: { title: 'Chân Trời Rộng Mở & Khám Phá Tươi Mới', aff: 'Tôi đón nhận sự mới mẻ, vận động thư thái và những cuộc gặp gỡ thú vị với tâm thế thong dong.', prompt: 'Cô có thể đổi gió hôm nay bằng một cung đường dạo bộ mới, cuốn sách hay hoặc một lời hỏi thăm bất ngờ?' }
      },
      6: {
        en: { title: 'Warm Sanctuary & Balanced Love', aff: 'I nourish beauty and family harmony while honoring my own spacious rest.', prompt: 'How can you bring tactile beauty into your home today while loving without rescuing?' },
        vi: { title: 'Tổ Ấm Thanh Nhã & Yêu Thương Công Tâm', aff: 'Tôi vun vén vẻ đẹp và sự ấm áp quanh mình, đồng thời trân trọng khoảng nghỉ của chính tôi.', prompt: 'Hôm nay cô muốn chăm chút góc nhỏ nào trong nhà để lan tỏa sự bình yên mà vẫn thật thảnh thơi?' }
      },
      7: {
        en: { title: 'Contemplative Sanctuary & Lucid Truth', aff: 'Unhurried solitude restores my clarity and deepens my quiet wisdom.', prompt: 'Protect an uninterrupted quiet hour today—what subtle insight rises when the noise settles?' },
        vi: { title: 'Tĩnh Lặng Chiêm Nghiệm & Trí Tuệ Sáng Tỏ', aff: 'Khoảng lặng một mình hồi phục năng lượng và khơi sâu sự minh triết trong tôi.', prompt: 'Khi dành trọn một giờ yên tĩnh hôm nay, điều sâu lắng nào trong tâm trí cô trở nên sáng rõ?' }
      },
      8: {
        en: { title: 'Executive Poise & Ethical Stewardship', aff: 'My calm judgment and steady integrity bring clarity to material affairs.', prompt: 'Which financial, administrative, or legacy detail benefits from your sharp Double-8 clarity today?' },
        vi: { title: 'Bản Lĩnh Điều Hành & Quản Trị Sáng Suốt', aff: 'Sự chính trực và óc đánh giá tinh tường giúp tôi sắp xếp mọi việc thực tế thật gọn gàng.', prompt: 'Hôm nay có kế hoạch tài chính hay giấy tờ nào sẽ trở nên mạch lạc hơn dưới góc nhìn tỉnh táo của cô?' }
      },
      9: {
        en: { title: 'Generous Completion & Compassionate Release', aff: 'I close chapters with gratitude, making gracious room for what comes next.', prompt: 'What lingering obligation, clutter, or old expectation can you release softly today?' },
        vi: { title: 'Khép Lại Bao Dung & Thanh Lọc Nhẹ Nhõm', aff: 'Tôi khép lại những điều đã trọn vẹn bằng lòng biết ơn để đón chào làn gió mới.', prompt: 'Hôm nay có việc tồn đọng, món đồ cũ hay vướng bận nào cô có thể buông nhẹ thật thanh thản?' }
      },
      11: {
        en: { title: 'Master 11/2 · Illuminated Intuition', aff: 'I receive vivid intuitive clarity calmly and ground it in peaceful pacing.', prompt: 'Notice quiet synchronicities today; keep your environment serene so high-voltage insight feels effortless.' },
        vi: { title: 'Bậc Thầy 11/2 · Trực Giác Khai Sáng', aff: 'Tôi đón nhận những tia sáng trực giác bằng tâm thế êm dịu và nhịp sống khoan thai.', prompt: 'Hãy lắng nghe những cảm nhận tinh tế hôm nay trong một không gian tĩnh đẹp, tránh ồn ã.' }
      },
      22: {
        en: { title: 'Master 22/4 · Visionary Architecture', aff: 'I translate timeless wisdom into one clear, tangible step that endures.', prompt: 'What meaningful legacy detail can you sketch or anchor calmly today inside your 22/4 Essence?' },
        vi: { title: 'Bậc Thầy 22/4 · Kiến Tạo Di Sản', aff: 'Tôi chuyển hóa trải nghiệm sâu sắc thành từng bước đi thực tế, bền vững.', prompt: 'Hôm nay cô có thể ghi chép hoặc hoàn thiện một mảnh ghép nhỏ nào cho công trình tâm huyết của mình?' }
      }
    }
  },

  chaldean: {
    subtitle: {
      en: 'Comparing Pythagorean (1–9) against ancient Babylonian Chaldean (1–8 phonetic values, sacred 9): LANA LE achieves 100% invariance while LE THI LAN ANH reveals the hidden Moon (38/11/2).',
      vi: 'Đối chiếu Pythagoras (1–9) với hệ Chaldean cổ đại (âm vị 1–8, số 9 thiêng): LANA LE bất biến 100%, còn LE THI LAN ANH hé lộ Mặt Trăng 38/11/2 đồng điệu Ngày Sinh 2.'
    },
    comparisonBanner: {
      birthBannerSuffix: {
        en: 'Diverges at T, H, I (50/5 → 38/11/2 Moon)',
        vi: 'Khác biệt tại T, H, I (50/5 → 38/11/2 Mặt Trăng)'
      },
      dailyBannerSuffix: {
        en: '100% East–West Cross-System Invariance (18/9 · Vowels 7 · Consonants 11/2)',
        vi: 'Bất biến 100% Đông – Tây (18/9 · Linh Hồn 7 · Nhân Cách 11/2)'
      },
      summaryHeader: {
        en: 'PYTHAGOREAN = CHALDEAN',
        vi: 'PYTHAGORAS = CHALDEAN'
      },
      summaryValue: '18/9 · 7 · 11/2',
      summarySubtext: {
        en: '0 divergent letters',
        vi: '0 chữ cái sai khác'
      },
      dailyWordBreakIndex: 4
    },
    compounds: [
      {
        num: '10',
        nameEn: 'Wheel of Fortune',
        nameVi: 'Bánh Xe Vận Mệnh',
        whereEn: 'LANA (10/1) · THI (10/1)',
        whereVi: 'LANA (10/1) · THI (10/1)',
        cheiroEn: 'Symbol of honor, faith, self-confidence, rise and fall according to one’s own integrity; explicitly ranked fortunate when intentions stay true.',
        cheiroVi: 'Biểu tượng danh dự, niềm tin và sự xoay chuyển cát tường khi giữ tâm chính trực; được Cheiro xếp vào nhóm số hợp tốt lành.',
        goodmanEn: 'Instant manifestation through poised self-belief: plans initiated cleanly under LANA’s 10 carry sunlit momentum and earned respect.',
        goodmanVi: 'Năng lượng thành tựu nhờ sự tự tin điềm tĩnh: các kế hoạch khởi xướng dưới tên LANA (10) mang đà thuận lợi và uy tín.'
      },
      {
        num: '11',
        nameEn: 'The Clenched Hand / Strength',
        nameVi: 'Bàn Tay Vững / Sức Mạnh Nội Lực',
        whereEn: 'ANH (11/2) · LANA LE Consonants (11/2)',
        whereVi: 'ANH (11/2) · Phụ Âm LANA LE (11/2)',
        cheiroEn: 'Hidden trials and tests of courage that require quiet composure—symbolized by the Lion Muzzled awaiting disciplined mastery.',
        cheiroVi: 'Thử thách tiềm ẩn đòi hỏi bản lĩnh điềm tĩnh—hình ảnh Sư tử được chế ngự bằng trí tuệ và kỷ luật nội tâm.',
        goodmanEn: 'Illuminated intuition forged through resilience: quiet inner strength that stays graceful and perceptive even in complex dynamics.',
        goodmanVi: 'Trực giác sáng suốt tôi luyện qua trải nghiệm: sức mạnh nội tâm dịu dàng nhưng kiên cường trước mọi tình huống.'
      },
      {
        num: '18',
        nameEn: 'Tarot XVIII · The Moon',
        nameVi: 'Lá Bài XVIII · Ánh Trăng',
        whereEn: 'LANA LE Full Name (18/9 · Mars)',
        whereVi: 'Tên Thường Gọi LANA LE (18/9 · Sao Hỏa)',
        cheiroEn: 'Classical caution of material–spiritual conflict, family friction, or misleading alliances—urging vigilance in agreements.',
        cheiroVi: 'Cảnh báo cổ điển về xung đột giữa lý tưởng và vật chất, khuyên thận trọng khi ký kết hoặc chọn người đồng hành.',
        goodmanEn: 'Ethical clarity in material affairs: trust your sharp Double-8 judgment, keep contracts transparent, and let integrity outshine convenience.',
        goodmanVi: 'Bài học giữ vững liêm chính và ranh giới sáng rõ trong vấn đề vật chất: tin vào trực giác đánh giá tinh tường của cô.'
      },
      {
        num: '29 / 38',
        nameEn: 'Grace Under Pressure',
        nameVi: 'Phong Thái Điềm Tĩnh Giữa Áp Lực',
        whereEn: 'LE THI LAN ANH Full Name (38/11/2 · Moon)',
        whereVi: 'Tên Khai Sinh LE THI LAN ANH (38/11/2 · Mặt Trăng)',
        cheiroEn: 'Compound 38 borrows 29: cautions against misplaced trust, unexpected tests, and emotional disappointment through unreliable partners.',
        cheiroVi: 'Số hợp 38 mượn sắc thái 29: nhắc nhở thận trọng khi trao gửi niềm tin để tránh thất vọng từ những mối liên kết thiếu vững.',
        goodmanEn: '“Grace Under Pressure”: spiritual dignity and wise discernment that turn demanding tests into unshakable poise and compassion.',
        goodmanVi: '“Phong thái Điềm tĩnh Giữa Áp lực”: tôi luyện sự điềm đạm cao quý, biết chọn bạn mà chơi và giữ tâm an trước sóng gió.'
      },
      {
        num: '30',
        nameEn: 'The Contemplative Thinker',
        nameVi: 'Nhà Tư Tưởng Trầm Mặc',
        whereEn: 'LE THI LAN ANH Consonants (30/3 · Jupiter)',
        whereVi: 'Phụ Âm LE THI LAN ANH (30/3 · Sao Mộc)',
        cheiroEn: 'Thoughtful deduction, mental superiority over material pursuits; places ideas, honor, and truth above worldly chase.',
        cheiroVi: 'Tư duy suy luận sắc sảo, đề cao giá trị tinh thần, danh dự và tri thức hơn là chạy theo lợi ích vật chất thuần túy.',
        goodmanEn: 'Philosophical sovereignty echoing her 72.7% Pythagorean Mental Plane and 7 Soul Urge—clarity of mind is her truest wealth.',
        goodmanVi: 'Sự tự chủ triết lý đồng điệu hoàn hảo với Mặt phẳng Trí tuệ 72,7% và Linh Hồn 7—trí tuệ sáng rõ chính là gia tài lớn nhất.'
      }
    ]
  },

  playbook: {
    paradoxMasteryLabel: {
      en: 'Age 68+ Mastery:',
      vi: 'Hóa Giải Tuổi 68+:'
    },
    journalPlaceholder: {
      en: 'Write your quiet reflections, intentions, or 2027 ideas here...',
      vi: 'Ghi lại cảm nhận, dự định hoặc những điều tâm đắc cho năm 2027 của Cô Lana tại đây...'
    },
    paradoxes: [
      {
        id: 'caretaker-vs-philosopher',
        numbers: '33/6 + 2  ↔  16/7 + 72.7–83.3% Mental',
        en: {
          title: '1. The Warm Caretaker vs. The Private Philosopher',
          friction: 'Deeply loving and magnetically approachable, yet quickly drained by superficial chatter, family drama, or feeling obligated to “fix” everyone.',
          strategy: 'Protect non-negotiable daily solitude first, then engage wholeheartedly. Offer counsel as a serene sage (7 + 33), never as a depleted rescuer (6 shadow).'
        },
        vi: {
          title: '1. Người Chăm Sóc Ấm Áp ↔ Nhà Triết Lý Thầm Lặng',
          friction: 'Hết lòng yêu thương và rất dễ gần, nhưng lại nhanh cạn năng lượng trước chuyện phiếm hời hợt hay áp lực phải “lo liệu” cho tất cả mọi người.',
          strategy: 'Bảo vệ giờ tĩnh lặng riêng mỗi ngày trước tiên, rồi hãy mở lòng sẻ chia. Đồng hành như bậc hiền triết điềm tĩnh (7 + 33), không làm người gánh thay kiệt sức.'
        }
      },
      {
        id: 'free-spirit-vs-architect',
        numbers: '23/5 + 50/5  ↔  13/4 + 22/4',
        en: {
          title: '2. The Free Spirit vs. The Master Architect',
          friction: 'Simultaneously craving travel, fresh learning, and open skies (5) while feeling a quiet inner call to build lasting order and finish legacy work (4 / 22).',
          strategy: 'Practice “Rhythmic Freedom”: reserve calm, structured morning windows (4) for craft and stewardship, keeping afternoons and travel seasons wide open for curiosity (5).'
        },
        vi: {
          title: '2. Tâm Hồn Tự Do ↔ Kiến Trúc Sư Bậc Thầy',
          friction: 'Vừa khao khát du lịch, học hỏi và bầu trời rộng mở (5), vừa có thôi thúc sâu xa muốn xây dựng nề nếp bền vững và hoàn thiện di sản (4 / 22).',
          strategy: 'Thực hành “Tự do Có Nhịp điệu”: dành buổi sáng ngăn nắp, tập trung (4) cho công việc tâm huyết, để buổi chiều và các mùa du lịch rộng mở cho cảm hứng (5).'
        }
      },
      {
        id: 'inner-critic-vs-spotlight',
        numbers: 'Triple-3 Challenge + 7  ↔  2027 PY 3 + Bridge 3',
        en: {
          title: '3. The Silent Inner Critic vs. The 2027 Creative Spotlight',
          friction: 'Wanting to write, create, host, or speak more openly in 2027 while a quiet internal editor whispers “Is it polished enough?”',
          strategy: 'Embrace deliberate playful imperfection: create things purely for enjoyment (essays, art, intimate salons) before editing—healing the Triple-3 Challenge through joy.'
        },
        vi: {
          title: '3. Nhà Phê Bình Nội Tâm ↔ Ánh Đèn Sáng Tạo 2027',
          friction: 'Mong muốn viết lách, sáng tác, tổ chức gặp gỡ hay lên tiếng cởi mở hơn trong năm 2027, nhưng tiếng nói cầu toàn bên trong lại ngập ngừng “đã đủ hoàn hảo chưa?”.',
          strategy: 'Đón nhận vẻ đẹp tự nhiên chưa cần trau chuốt vội: hãy sáng tạo thuần túy vì niềm vui trước khi biên tập—chữa lành Thử thách bộ ba số 3 bằng nụ cười.'
        }
      },
      {
        id: 'roots-vs-visibility',
        numbers: 'LE THI LAN ANH (50/5 · 34/7)  ↔  LANA LE (18/9 · 11/2)',
        en: {
          title: '4. Deep Ancestral Roots vs. Radiant Daily Visibility',
          friction: 'Feeling subtly more analytical and reserved in formal or legal settings, yet noticeably warmer, lighter, and more magnetic in daily social circles.',
          strategy: 'Treat both names as complementary instruments: LE THI LAN ANH is her sovereign root and analytical backbone; LANA LE is her luminous, blooming canopy.'
        },
        vi: {
          title: '4. Cội Rễ Tổ Tiên Sâu Xa ↔ Vẻ Rạng Rỡ Thường Nhật',
          friction: 'Cảm thấy điềm đạm, phân tích và kín kẽ hơn trong bối cảnh giấy tờ, truyền thống, nhưng lại cởi mở, nhẹ nhàng và cuốn hút hơn khi giao tiếp thường ngày.',
          strategy: 'Trân quý cả hai tên như hai nhạc cụ bổ trợ: LE THI LAN ANH là bộ rễ tự chủ vững chãi; LANA LE là tán lá rực rỡ, ấm áp tỏa bóng mỗi ngày.'
        }
      }
    ],
    domains: [
      {
        id: 'creative',
        en: {
          title: 'Creative & Purposeful Expression',
          summary: 'With Master 22/4 Essence through Aug 2028, Personal Year 3 in 2027, and 13/4 & 22/4 in 2028, select one flagship creation to shape joyfully.',
          checks: [
            'Choose one signature 2027–2028 legacy creation (family chronicle, essays, visual art, or mentoring).',
            'Brainstorm playfully in LANA’s 3 mode without editing; polish later with ANH’s 7 rigor.',
            'Share one imperfect creative piece in September 2027 (Peak Double-3 Radiance).'
          ]
        },
        vi: {
          title: 'Biểu Đạt Sáng Tạo & Di Sản',
          summary: 'Nương theo Tinh chất 22/4 đến tháng 8/2028, Năm Cá Nhân 3 (2027) và Năm 4 (2028), hãy chọn một tác phẩm hoặc dấu ấn tâm huyết để nuôi dưỡng.',
          checks: [
            'Chọn một công trình tâm huyết cho giai đoạn 2027–2028 (hồi ký gia đình, tản văn, nghệ thuật hay cố vấn).',
            'Phác thảo bay bổng bằng tư duy LANA (3) không phán xét, rồi tinh lọc bằng sự sắc sảo của ANH (7).',
            'Chia sẻ một sản phẩm sáng tạo đầy niềm vui vào Tháng 9/2027 (Đỉnh cao Kép số 3).'
          ]
        }
      },
      {
        id: 'relationships',
        en: {
          title: 'Relationships & Depth-First Community',
          summary: 'Honor the clear line between supporting loved ones and carrying their responsibilities, favoring intimate, authentic circles.',
          checks: [
            'Pause 24 hours before accepting major relational or collaborative commitments (L Cornerstone & Chaldean 38/18).',
            'Curate small 2-to-4-person dinners, reading salons, or kindred mentoring dialogues.',
            'Practice loving without rescuing—offering 33/6 warmth with serene boundaries.'
          ]
        },
        vi: {
          title: 'Quan Hệ & Cộng Đồng Tri Kỷ',
          summary: 'Giữ ranh giới dịu dàng giữa đồng hành ủng hộ và gánh thay trách nhiệm, ưu tiên những vòng kết nối nhỏ mà sâu sắc.',
          checks: [
            'Dành 24 giờ tĩnh tâm trước khi nhận lời cam kết lớn (tôn trọng chữ L đầu tên & Chaldean 38/18).',
            'Ưu tiên những bữa cơm thân mật 2–4 người, nhóm đọc sách hoặc trà đàm tri kỷ.',
            'Thực hành yêu thương không gánh thay—trao sự ấm áp 33/6 với ranh giới thanh thản.'
          ]
        }
      },
      {
        id: 'wellbeing',
        en: {
          title: 'Well-Being & Energetic Pacing',
          summary: 'Support simultaneous active Master harmonics (11/2, 22/4, 33/6) and nimble E (5) physicality with varied outdoor beauty and protected rest windows.',
          checks: [
            'Protect a daily unscheduled quiet hour for contemplation, reading, or nature walks (7 Soul Urge).',
            'Favor varied, joyful outdoor movement over rigid monotony (E Physical Plane & H Capstone).',
            'Block sacred restorative space in April (7 PM), June (9 PM), and early August 2027 (11/2 Birthday Portal).'
          ]
        },
        vi: {
          title: 'Dưỡng Sinh & Nhịp Năng Lượng',
          summary: 'Nâng niu hệ thần kinh nhạy cảm dưới ba tần số Bậc Thầy (11/2, 22/4, 33/6) bằng vận động ngoài trời đa dạng và các tháng nghỉ ngơi chủ động.',
          checks: [
            'Giữ cố định một giờ tĩnh lặng mỗi ngày để đọc sách, dạo bộ hoặc chiêm nghiệm (Linh Hồn 7).',
            'Chọn vận động ngoài trời phong phú, thư thái thay vì lặp lại cứng nhắc (Mặt phẳng Thể chất E).',
            'Chủ động dành khoảng nghỉ dưỡng tâm trong Tháng 4 (7), Tháng 6 (9) và đầu Tháng 8/2027 (11/2).'
          ]
        }
      },
      {
        id: 'name-alignment',
        en: {
          title: 'Conscious Name Alignment (LANA LE ↔ LE THI LAN ANH)',
          summary: 'Deploy each name intentionally as a tuned instrument—blooming canopy for daily connection, sovereign root for deep stewardship.',
          checks: [
            'Use LANA LE for daily creative publishing, mentoring, hosting, travel, and warm visibility (18/9 · 7 · 11/2).',
            'Keep agreements clean and well-documented in LANA LE ventures (Chaldean 18/9 integrity).',
            'Anchor in LE THI LAN ANH for legal stewardship, ancestral heritage, and deep analytical research.'
          ]
        },
        vi: {
          title: 'Ứng Dụng Hai Tên Có Chủ Đích',
          summary: 'Vận dụng cả hai tên như hai nhạc cụ hài hòa—tán lá rực rỡ cho kết nối hằng ngày, bộ rễ vững vàng cho quản trị và cội nguồn.',
          checks: [
            'Dùng LANA LE cho đời sống hằng ngày, sáng tác, cố vấn, du lịch và giao lưu ấm áp (18/9 · 7 · 11/2).',
            'Luôn minh bạch giấy tờ, thỏa thuận trong hợp tác dưới tên LANA LE (liêm chính Chaldean 18/9).',
            'Neo về LE THI LAN ANH cho pháp lý, gia phả truyền thống và những quyết định cần phân tích sâu.'
          ]
        }
      }
    ]
  },

  auditEntries: {
    'life-path': {
      titleEn: 'Life Path Number · 1958-08-02',
      titleVi: 'Kiểm Chứng Số Đường Đời · 02/08/1958',
      steps: [
        'Straight Horizontal Summation: 1 + 9 + 5 + 8 + 0 + 8 + 0 + 2 = 33 → Master 33/6 (Root 6)',
        'Component Reduction (Decoz / Goodwin): Month 08 (8) + Day 02 (2) + Year 1958 (1+9+5+8 = 23 → 5) = 8 + 2 + 5 = 15 → 15/6 (Root 6)',
        'Vertical Column Addition: 1958 + 8 + 2 = 1968 → 1 + 9 + 6 + 8 = 24 → 24/6 (Root 6)'
      ],
      noteEn: 'Scholarly Transparency: Hans Decoz recognizes 33 as a full Master Teacher vibration, whereas Matthew Oliver Goodwin and Kevin Quinn Avery limit Master Numbers to 11 and 22 and reduce 33 directly to 6. Both traditions converge on Root 6.',
      noteVi: 'Minh bạch Học thuật: Hans Decoz công nhận đầy đủ 33 là Con Số Bậc Thầy (Người Thầy), trong khi Matthew Oliver Goodwin và Avery chỉ công nhận 11 và 22 rồi rút gọn 33 về 6. Cả hai trường phái đều quy về Số Gốc 6.'
    },
    'birthday-sun': {
      titleEn: 'Birthday (2) & Sun / Attitude Number (10/1)',
      titleVi: 'Ngày Sinh (2) & Số Thái Độ / Mặt Trời (10/1)',
      steps: [
        'Birthday Number: Calendar Day 02 → 2 (No reduction required)',
        'Sun / Attitude Number: Birth Month (8) + Birth Day (2) = 10 → 10/1 (Root 1)',
        'Fixed Annual Anchor: Sun Number 1 is added to every calendar year to compute Personal Year'
      ],
      noteEn: 'Her 2 Birthday anchors intuitive diplomacy, while her 10/1 Sun Number adds quiet pioneering clarity and governs her Personal Year progression.',
      noteVi: 'Ngày sinh 2 mang thiên phú ngoại giao trực giác, còn Số Mặt Trời 10/1 bổ sung bản lĩnh tiên phong và là hằng số tính Năm Cá Nhân.'
    },
    'expression-birth': {
      titleEn: 'Expression (Destiny) · LE THI LAN ANH',
      titleVi: 'Số Sứ Mệnh · LE THI LAN ANH (Tên Khai Sinh)',
      showLetters: 'birth',
      steps: [
        'Word Totals: LE = 3+5 = 8 | THI = 2+8+9 = 19 (10/1) | LAN = 3+1+5 = 9 | ANH = 1+5+8 = 14 (5)',
        'Straight Horizontal: 8 + 19 + 9 + 14 = 50 → 50/5 (Root 5)',
        'Component Reduction: 8 + 1 + 9 + 5 = 23 → 23/5 (Root 5 · Royal Star of the Lion)'
      ],
      noteEn: 'No letter Y is present; standard Latin normalization (A–Z) and vowels (A, E, I, O, U) keep every reduction unambiguous.',
      noteVi: 'Không có chữ Y trong tên; quy chuẩn bỏ dấu tiếng Việt sang bảng chữ cái Latinh (A–Z) cho kết quả nhất quán tuyệt đối.'
    },
    'expression-daily': {
      titleEn: 'Expression (Destiny) · LANA LE',
      titleVi: 'Số Sứ Mệnh · LANA LE (Tên Thường Gọi)',
      showLetters: 'daily',
      steps: [
        'Word Totals: LANA = 3+1+5+1 = 10 (1) | LE = 3+5 = 8',
        'Straight Horizontal: 10 + 8 = 18 → 18/9 (Root 9)',
        'Component Reduction: 1 + 8 = 9 → 9 (Exact Pythagorean & Chaldean match)'
      ],
      noteEn: 'Every letter of LANA LE (L=3, A=1, N=5, E=5) belongs to the 10 cross-system invariant letters, yielding 18/9 identically in both Pythagorean and Chaldean systems.',
      noteVi: 'Mọi chữ cái trong LANA LE (L=3, A=1, N=5, E=5) đều thuộc nhóm 10 chữ cái bất biến, cho cùng kết quả 18/9 ở cả Pythagoras và Chaldean.'
    },
    'soul-birth': {
      titleEn: 'Soul Urge (Vowels) · LE THI LAN ANH',
      titleVi: 'Số Linh Hồn (Nguyên Âm) · LE THI LAN ANH',
      showLetters: 'birth',
      steps: [
        'Vowels in LE THI LAN ANH: E(5), I(9), A(1), A(1)',
        'Straight Horizontal & Component: 5 + 9 + 1 + 1 = 16 → 16/7 (Karmic Debt · Root 7)'
      ],
      noteEn: '16/7 is identical under both horizontal and component reduction—marking a primary core invitation to release brittle illusions into serene 7 truth.',
      noteVi: 'Cả hai phương pháp đều cho ra 16/7—lời mời gọi cốt lõi tháo gỡ kỳ vọng cứng nhắc để đạt tới sự sáng tỏ bình an của số 7.'
    },
    'soul-daily': {
      titleEn: 'Soul Urge (Vowels) · LANA LE',
      titleVi: 'Số Linh Hồn (Nguyên Âm) · LANA LE',
      showLetters: 'daily',
      steps: [
        'Vowels in LANA LE: A(1), A(1), E(5)',
        'Horizontal: 1 + 1 + 5 = 7 | Component: LANA(2) + LE(5) = 7 (Pure Root 7)'
      ],
      noteEn: 'Preserves her exact 7 spiritual core while cleanly removing the 16/7 Karmic Debt friction.',
      noteVi: 'Giữ nguyên bản sắc nội tâm số 7 trong khi thanh lọc hoàn toàn sắc thái Nợ Nghiệp 16/7.'
    },
    'personality-birth': {
      titleEn: 'Personality (Consonants) · LE THI LAN ANH',
      titleVi: 'Số Nhân Cách (Phụ Âm) · LE THI LAN ANH',
      showLetters: 'birth',
      steps: [
        'Consonants: L(3), T(2), H(8), L(3), N(5), N(5), H(8)',
        'Straight Horizontal: 3+2+8+3+5+5+8 = 34 → 34/7 (Root 7)',
        'Component Reduction: LE(3) + THI(2+8=10→1) + LAN(3+5=8) + ANH(5+8=13→4) = 16 → 16/7'
      ],
      noteEn: 'Both methods resolve to Root 7, creating a 0 Bridge with her 7 Soul Urge (deep inner–outer congruence).',
      noteVi: 'Cả hai cách cộng đều quy về gốc 7, tạo Cầu Nối bằng 0 với Số Linh Hồn 7 (sự đồng nhất trong – ngoài hiếm có).'
    },
    'personality-daily': {
      titleEn: 'Personality (Consonants) · LANA LE',
      titleVi: 'Số Nhân Cách (Phụ Âm) · LANA LE',
      showLetters: 'daily',
      steps: [
        'Consonants: L(3), N(5), L(3)',
        'Straight Horizontal: 3 + 5 + 3 = 11 → Master 11/2',
        'Component Reduction: LANA(3+5=8) + LE(3) = 11 → Master 11/2'
      ],
      noteEn: 'Both Pythagorean and Chaldean systems lock onto Master 11/2—directly mirroring her Birth Maturity Number (11/2).',
      noteVi: 'Cả hệ Pythagoras và Chaldean đều cho ra Bậc Thầy 11/2—kích hoạt trực tiếp Số Trưởng Thành 11/2 trong giao tiếp hằng ngày.'
    },
    'maturity-birth': {
      titleEn: 'Maturity Number · LE THI LAN ANH',
      titleVi: 'Số Trưởng Thành · LE THI LAN ANH',
      steps: [
        'Standard Root Addition: Life Path (6) + Birth Expression (5) = 11 → Master 11/2',
        'Master-Retained Check: 33 + 5 = 38 → 3+8 = 11 → Master 11/2',
        'Compound Checks: 15+23=38 (11/2) | 33+50=83 (11/2) | 33+23=56 (11/2) | 15+50=65 (11/2)'
      ],
      noteEn: 'Every single mathematical combination converges on Master 11/2—fully activated at age 68+.',
      noteVi: 'Mọi phép kiểm chứng đều hội tụ tuyệt đối về Bậc Thầy 11/2—đang ở giai đoạn kích hoạt mạnh nhất từ tuổi 68+.'
    },
    'maturity-daily': {
      titleEn: 'Maturity Activation · LANA LE',
      titleVi: 'Kích Hoạt Trưởng Thành · LANA LE',
      steps: [
        'Standard Addition: Life Path (6) + Daily Expression (9) = 15 → 15/6 (Root 6)',
        'Master-Retained Check: 33 + 9 = 42 → 6 | 33 + 18 = 51 → 6'
      ],
      noteEn: 'Mirrors her exact Component Life Path (15/6), grounding Master 11/2 voltage into domestic beauty and calm stewardship.',
      noteVi: 'Trùng khớp chính xác với Đường Đời từng phần (15/6), giúp neo nguồn sáng 11/2 vào sự bình an của tổ ấm.'
    },
    'bridges-audit': {
      titleEn: 'Bridge Numbers Reconciliation',
      titleVi: 'Đối Chiếu Các Chỉ Số Cầu Nối',
      steps: [
        'Birth LP–Expression Bridge: |LP(6) − Expr(5)| = 1',
        'Birth SU–Personality Bridge: |SU(7) − Pers(7)| = 0',
        'Daily LP–Expression Bridge: |LP(6) − Expr(9)| = 3',
        'Daily SU–Personality Bridge: |SU(7) − Pers root(2)| = 5 (unreduced Master 11 note: |7 − 11| = 4)'
      ],
      noteEn: 'Per Hans Decoz convention, Master Numbers are reduced to single roots when computing Bridges.',
      noteVi: 'Theo quy chuẩn Hans Decoz, các Số Bậc Thầy được rút gọn về số gốc khi tính Chỉ số Cầu nối.'
    },
    'balance-rt': {
      titleEn: 'Balance & Rational Thought Audit',
      titleVi: 'Kiểm Chứng Số Cân Bằng & Tư Duy Lý Trí',
      steps: [
        'Birth Balance (Initials L-T-L-A): 3 + 2 + 3 + 1 = 9',
        'Daily Balance (Initials L-L): 3 + 3 = 6',
        'Rational Thought (Given ANH + Day 2): 14/5 + 2 = 16/7 → 7',
        'Rational Thought (Compound LAN ANH + Day 2): 23/5 + 2 = 25/7 → 7',
        'Rational Thought (Literal LE + Day 2): 8 + 2 = 10/1',
        'Rational Thought (Daily LANA + Day 2): 10/1 + 2 = 12/3 → 3'
      ],
      noteEn: 'Evaluating both Vietnamese given-name position (ANH / LAN ANH) and Western daily order (LANA) honors cultural naming accurately.',
      noteVi: 'Đối chiếu song song cả thứ tự tên tiếng Việt (ANH / LAN ANH) và tên thường gọi phương Tây (LANA) giúp luận giải chính xác theo văn hóa.'
    },
    'inclusion-audit': {
      titleEn: 'Inclusion Table, Karmic Lessons & Subconscious Self',
      titleVi: 'Bảng Tần Suất, Bài Học Nghiệp Quả & Tiềm Thức',
      showLetters: 'birth',
      steps: [
        'Short-Name Baseline (1–12 letters): 1:2, 2:1, 3:1, 4:1, 5:2, 6:1, 7:1, 8:1, 9:2',
        'LE THI LAN ANH (11 letters): 1:2, 2:1, 3:2(+1), 4:0, 5:3(+1 HP), 6:0, 7:0, 8:2(+1), 9:1',
        'LANA LE (6 letters): 1:2, 2:0, 3:2(+1), 4:0, 5:2, 6:0, 7:0, 8:0, 9:0 (Tied HP: 1, 3, 5)',
        'Birth Karmic Lessons (0 count): 4, 6, 7 → Subconscious Self = 9 − 3 = 6'
      ],
      noteEn: 'Notice how LANA LE shifts Vacillating Mode from 45.5% down to 16.7% while raising Creative Mode to 50.0% and Grounded Mode to 33.3%.',
      noteVi: 'Tên LANA LE giảm chế độ Dao động từ 45,5% xuống còn 16,7%, đồng thời nâng Sáng tạo lên 50,0% và Vững chãi lên 33,3%.'
    },
    'temporal-cycles': {
      titleEn: 'Periods, Pinnacles & Challenges (M=8, D=2, Y=5)',
      titleVi: 'Giai Đoạn, Đỉnh Cao & Thử Thách (T=8, N=2, N=5)',
      steps: [
        'Reduced Birth Components: Month 08 = 8 | Day 02 = 2 | Year 1958 = 23 → 5',
        'Life Path Periods (LP 6 bounds): Formative 8 (0–30) | Productive 2 (31–57) | Harvest 23/5 (58+ Active)',
        'Pinnacle 1 (0–30): 8+2 = 10/1 | Pinnacle 2 (31–39): 2+5 = 7 | Pinnacle 3 (40–48): 1+7 = 8 | Pinnacle 4 (49+ Active): 8+5 = 13/4',
        'Challenge 1: |8−2|=6 | Challenge 2: |2−5|=3 | Main Challenge 3: |6−3|=3 | Challenge 4: |8−5|=3'
      ],
      noteEn: 'Pinnacle 1 ends at age 36 − LP root (6) = 30. Her Triple-3 Challenge (C2, C3, C4 = 3) pairs directly with Fourth Pinnacle 13/4.',
      noteVi: 'Đỉnh cao 1 kết thúc ở tuổi 36 − 6 = 30. Bộ ba Thử thách số 3 song hành trực tiếp cùng Đỉnh Cao 4 (13/4).'
    },
    'essence-cycle': {
      titleEn: 'Letter Transits & Essence Cycles (2026–2031)',
      titleVi: 'Chuyển Vận Chữ Cái & Chu Kỳ Tinh Chất (2026–2031)',
      steps: [
        'Loops from Age 0: ANH = 14y (A1, N5, H8) | THILAN = 28y (T2, H8, I9, L3, A1, N5) | LE = 8y (L3, E5)',
        'Age 68 (Aug 2026–Aug 2027): H(8, yr 7/8) + I(9, yr 3/9) + E(5, yr 2/5) = 22 → Master 22/4',
        'Age 69 (Aug 2027–Aug 2028): H(8, yr 8/8) + I(9, yr 4/9) + E(5, yr 3/5) = 22 → Master 22/4',
        'Age 70 (Aug 2028–Aug 2029): A(1) + I(9) + E(5) = 15 → 15/6',
        'Age 71 (Aug 2029–Aug 2030): N(5) + I(9) + E(5) = 19 → 19/10/1',
        'Ages 72–73 (Aug 2030–Aug 2032): N(5) + I(9) + L(3) = 17 → 17/8'
      ],
      noteEn: 'Cultural Mapping (ANH / THILAN / LE) and Literal Mapping (LE / THILAN / ANH) merely swap Physical and Spiritual letters, producing the EXACT SAME Essence every single year.',
      noteVi: 'Cách chia theo văn hóa (ANH / THILAN / LE) và theo văn bản (LE / THILAN / ANH) chỉ hoán đổi kênh Thể chất – Tâm linh nên tổng Chu Kỳ Tinh Chất giống hệt 100% mọi năm.'
    },
    'forecast-cycles': {
      titleEn: '2026–2031 Personal Years & 2027 Monthly Math',
      titleVi: 'Công Thức Năm Cá Nhân 2026–2031 & 12 Tháng 2027',
      steps: [
        'Sun Anchor: Birth Month (8) + Birth Day (2) = 10 → 1',
        '2026: UY 10/1 (1) → PY = 10+1 = 11/2 (Comp.) | 8+2+10 = 20/2 (Horiz.)',
        '2027: UY 11/2 (2) → PY = 10+2 = 12/3 (Comp.) | 8+2+11 = 21/3 (Horiz.)',
        '2028: UY 12/3 (3) → PY = 10+3 = 13/4 (Comp.) | 8+2+12 = 22/4 (Horiz.)',
        '2027 Personal Months = PY(3) + Calendar Month (1–12): Aug = 3+8 = 11/2 | Oct = 3+10 = 13/4 | Nov = 3+11 = 14/5 | Dec = 3+12 = 15/6'
      ],
      noteEn: 'Hans Decoz reduces Master Personal Years to single digits (reading 2026 as 2), while compound-aware frameworks highlight 11/2 and 22/4 nuances.',
      noteVi: 'Hans Decoz rút gọn Năm Cá Nhân về số đơn, trong khi các trường phái giữ số hợp lưu ý thêm sắc thái 11/2 và 22/4.'
    },
    'chaldean-audit': {
      titleEn: 'Chaldean 1–8 Phonetic Audit (Cheiro / Goodman)',
      titleVi: 'Kiểm Chứng Hệ Chaldean 1–8 (Cheiro / Goodman)',
      showLetters: 'both',
      steps: [
        'Chaldean Table: 1:A,I,J,Q,Y | 2:B,K,R | 3:C,G,L,S | 4:D,M,T | 5:E,H,N,X | 6:U,V,W | 7:O,Z | 8:F,P (9 Sacred)',
        'LE THI LAN ANH: LE(3+5=8) + THI(4+5+1=10/1) + LAN(3+1+5=9) + ANH(1+5+5=11/2) = 38 → 38/11/2 (Moon)',
        'Birth Divergent Letters: T(2→4), H(8→5), I(9→1) | Vowels = 8 (Saturn) | Consonants = 30/3 (Jupiter)',
        'LANA LE: LANA(3+1+5+1=10/1) + LE(3+5=8) = 18/9 (Mars) | Vowels = 7 | Consonants = 11/2 — 100% Invariant!'
      ],
      noteEn: 'Only 10 letters of the 26-letter alphabet (A,B,C,D,E,J,K,L,M,N) share identical values across Pythagorean & Chaldean tables—and every letter of LANA LE belongs to that set.',
      noteVi: 'Trong 26 chữ cái chỉ có đúng 10 chữ cái (A,B,C,D,E,J,K,L,M,N) giữ nguyên giá trị ở cả hai hệ—và toàn bộ các chữ cái của LANA LE đều nằm trong nhóm này.'
    }
  },

  glossarySubjectNotes: {
    'horizontal-vs-component': {
      formula: 'Horiz: 1+9+5+8+0+8+0+2 = 33/6  |  Comp: 8 + 2 + 5 = 15/6',
      en: 'In Ms. Lana Le’s birthdate (1958-08-02), Horizontal yields Master 33/6, Component yields 15/6, and Vertical yields 24/6—all anchored on Root 6.',
      vi: 'Với ngày sinh 02/08/1958 của Cô Lana: Cộng ngang ra Bậc Thầy 33/6, Rút gọn từng phần ra 15/6 và Cộng dọc ra 24/6—cùng hội tụ về Số Gốc 6.'
    },
    'birth-vs-daily': {
      formula: 'Birth: LE THI LAN ANH  |  Daily Overlay: LANA LE',
      en: 'LE THI LAN ANH is her sovereign analytical root (50/5, 16/7, 34/7); LANA LE is her luminous daily canopy (18/9, 7, 11/2).',
      vi: 'LE THI LAN ANH là bộ rễ tự chủ sắc sảo (50/5, 16/7, 34/7); còn LANA LE là tán lá rực rỡ, ấm áp mỗi ngày (18/9, 7, 11/2).'
    },
    'light-shadow': {
      en: 'For Life Path 33/6, Light is wise, joyful stewardship; Shadow is quiet martyrdom or carrying adult family members’ choices.',
      vi: 'Với Đường Đời 33/6, Ánh sáng là sự đồng hành minh triết; Bóng tối là sự hy sinh âm thầm hoặc gánh thay trách nhiệm của người khác.'
    },
    'life-path': {
      en: 'Master 33/6 (Horizontal) / 15/6 (Component) / 24/6 (Vertical): Wise compassionate guardianship paired with spacious curiosity.',
      vi: 'Bậc Thầy 33/6 (Ngang) / 15/6 (Từng phần) / 24/6 (Dọc): Người đồng hành minh triết, công tâm và giàu lòng nhân ái.'
    },
    expression: {
      en: 'Shifts from versatile 50/5 (23/5) in LE THI LAN ANH to humanitarian 18/9 in LANA LE, harmonizing naturally with her 6 Life Path.',
      vi: 'Chuyển từ sự đa tài linh hoạt 50/5 (23/5) ở tên khai sinh sang tầm nhìn nhân đạo 18/9 ở LANA LE, hòa điệu với Đường Đời 6.'
    },
    'soul-urge': {
      en: 'Both names hold Root 7 (truth, depth, quiet sanctuary); LANA LE lifts the 16/7 Karmic Debt of LE THI LAN ANH into pure 7.',
      vi: 'Cả hai tên đều giữ trọn trục số 7 (chân lý, chiều sâu, tĩnh tại); LANA LE gỡ bỏ Nợ Nghiệp 16/7 về số 7 thuần khiết.'
    },
    personality: {
      en: 'LE THI LAN ANH projects composed 34/7 (16/7); LANA LE elevates outer aura straight to Master 11/2—externalizing her Birth Maturity 11/2.',
      vi: 'Tên khai sinh tỏa vẻ điềm đạm 34/7 (16/7); LANA LE nâng hào quang giao tiếp lên Bậc Thầy 11/2—cộng hưởng trực tiếp với Số Trưởng Thành 11/2.'
    },
    birthday: {
      en: 'Day 02 → 2: The Intuitive Diplomat and Peacemaker, harmonizing with her 11/2 Maturity and Chaldean Moon vibration.',
      vi: 'Ngày 02 → 2: Nhà Ngoại giao Trực giác và Hòa giải, đồng điệu với Số Trưởng Thành 11/2 và Mặt Trăng Chaldean.'
    },
    maturity: {
      en: 'Fully activated at age 68+: Master 11/2 in LE THI LAN ANH (every formula agrees), grounded by 15/6 in LANA LE.',
      vi: 'Kích hoạt trọn vẹn từ tuổi 68+: Bậc Thầy 11/2 ở tên khai sinh (mọi phép tính đồng nhất), neo êm ấm bằng 15/6 ở LANA LE.'
    },
    'sun-attitude': {
      en: 'Month 8 + Day 2 = 10/1: Pioneering clarity and self-respect that empowers her gentle Birthday 2.',
      vi: 'Tháng 8 + Ngày 2 = 10/1: Khí chất tiên phong sáng rõ, tiếp sức tự chủ cho Ngày Sinh 2 dịu dàng.'
    },
    cornerstone: {
      en: 'Vietnamese Given ANH (A / A / H) and LAN ANH (L / A / H) vs. Western LANA LE (L / A / A–E): LANA LE keeps L & A while exchanging heavy H(8) for buoyant A/E.',
      vi: 'Tên Việt ANH (A / A / H) và LAN ANH (L / A / H) đối chiếu LANA LE (L / A / A–E): giữ nguyên L và A nhưng đổi chữ cuối H(8) nặng nề sang A/E nhẹ nhõm.'
    },
    bridges: {
      en: 'Birth Bridges: LP–Expr 1 (healthy autonomy), SU–Pers 0 (deep congruence). Daily LANA LE: LP–Expr 3 (joyful voice, echoes 2027), SU–Pers 5 (social ease).',
      vi: 'Tên khai sinh: ĐĐ–SM 1 (tự chủ lành mạnh), LH–NC 0 (đồng nhất cao). LANA LE: ĐĐ–SM 3 (tiếng nói vui tươi, hợp 2027), LH–NC 5 (cởi mở linh hoạt).'
    },
    balance: {
      en: 'Birth Balance 9 (L-T-L-A: panoramic compassion) shifts to Daily Balance 6 (L-L: direct warm stewardship).',
      vi: 'Cân Bằng khai sinh 9 (L-T-L-A: tầm nhìn bao dung toàn cảnh) chuyển sang Cân Bằng 6 ở LANA LE (L-L: xoa dịu, chăm lo trực tiếp).'
    },
    'rational-thought': {
      en: 'ANH (14+2=16/7) and LAN ANH (23+2=25/7) both yield probing 7 analysis; LE gives 10/1; LANA unlocks agile 12/3 creative ideation.',
      vi: 'ANH và LAN ANH đều ra Tư duy 7 phân tích sắc sảo; họ LE ra 10/1; tên LANA mở thêm tư duy sáng tạo 12/3 linh hoạt.'
    },
    'hidden-passion': {
      en: 'Birth Hidden Passion 5 (3×) with rare elevated 8 (+1) & 3 (+1). LANA LE balances into an exact 1–3–5 triad (2× each).',
      vi: 'Đam mê ẩn giấu khai sinh là 5 (3×) kèm số 8 và 3 vượt chuẩn (+1). LANA LE cân bằng thành bộ ba 1–3–5 (mỗi số 2×).'
    },
    'karmic-lessons': {
      en: 'Missing 4, 6, 7 in LE THI LAN ANH—all three richly compensated by Fourth Pinnacle 13/4 & Essence 22/4, Life Path 33/6, and Soul Urge 7.',
      vi: 'Khuyết 4, 6, 7 trong tên khai sinh—cả ba đều được bù đắp mạnh mẽ qua Đỉnh Cao 13/4 & Tinh Chất 22/4, Đường Đời 33/6 và Linh Hồn 7.'
    },
    'subconscious-self': {
      en: '9 − 3 = 6: Calm, protective steadiness under pressure; instinctively cares for vulnerable loved ones first.',
      vi: '9 − 3 = 6: Điềm tĩnh chở che trước biến cố, luôn tự nhiên trấn an và lo cho người yếu thế trước tiên.'
    },
    'planes-of-expression': {
      en: 'Overwhelmingly lucid Mental Plane (72.7% → 83.3%); LANA LE cuts Vacillating mode sharply (45.5% → 16.7%) while raising Creative (50%) and Grounded (33.3%).',
      vi: 'Mặt phẳng Trí tuệ cực kỳ sáng rõ (72,7% → 83,3%); LANA LE giảm mạnh độ Dao động (45,5% → 16,7%) và tăng Sáng tạo (50%) cùng Vững chãi (33,3%).'
    },
    'pythagorean-grid': {
      en: '1958-08-02 plots 1, 2, 5, 8×2, 9 (Double 8 powerhouse, centered 5). Zero Arrows of Absence!',
      vi: 'Ngày sinh 02/08/1958 gồm 1, 2, 5, 8×2, 9 (cặp đôi 8 bản lĩnh, số 5 tọa tâm). Hoàn toàn không có Mũi tên Trống nào!'
    },
    'arrows-of-individuality': {
      en: 'Natal Strengths: 2–5–8 Emotional Balance & 1–5–9 Determination. Both names unlock 1–2–3 Planner; LANA LE relieves digit 8 from 4× back to a crisp 2×.',
      vi: 'Bẩm sinh có Mũi tên Cân bằng Cảm xúc (2–5–8) và Quyết tâm (1–5–9). Cả hai tên mở thêm Mũi tên Kế hoạch (1–2–3); LANA LE giảm tải số 8 từ 4× về 2×.'
    },
    'master-numbers': {
      en: 'Rare Triad active in 2026–2028: Life Path 33/6, Maturity & LANA LE Personality 11/2, and Essence Cycle 22/4 (Ages 68–69).',
      vi: 'Bộ ba Bậc Thầy hiếm có cùng hoạt động giai đoạn 2026–2028: Đường Đời 33/6, Trưởng Thành & Nhân Cách LANA LE 11/2, và Tinh Chất 22/4 (Tuổi 68–69).'
    },
    'karmic-debts': {
      en: 'Zero natal birthdate Karmic Debts. Primary Core: 16/7 Birth Soul Urge (cleared by LANA LE) & Active Cycle 13/4 Fourth Pinnacle.',
      vi: 'Ngày sinh không có Nợ Nghiệp. Cốt lõi chính là 16/7 ở Linh Hồn khai sinh (được LANA LE thanh lọc) và 13/4 ở Đỉnh Cao 4 hiện hành.'
    },
    'life-path-periods': {
      en: 'Formative 8 (0–30) → Productive 2 (31–57) → Harvest 23/5 (58+ Active since 2016: open horizons, travel & expressive renewal).',
      vi: 'Hình thành 8 (0–30) → Kiến tạo 2 (31–57) → Thu hoạch 23/5 (từ tuổi 58 / 2016+: mở rộng chân trời, du lịch và đổi mới rực rỡ).'
    },
    pinnacles: {
      en: 'Active Fourth Pinnacle 13/4 (age 49+) meets her lifelong Triple-3 Challenge—building calm containers (4) for joyful, unedited creative voice (3).',
      vi: 'Đỉnh Cao 4 (13/4 từ tuổi 49+) gặp bộ ba Thử Thách số 3—tạo khung nhịp điềm tĩnh (4) để nuôi dưỡng niềm vui sáng tạo không tự phán xét (3).'
    },
    'essence-cycle': {
      formula: 'Physical + Mental + Spiritual active birth-name letter values (Aug 2 → Aug 1)',
      en: 'Ages 68–69 (Aug 2026–Aug 2028): Rare 2-year Master 22/4 Essence (H8+I9+E5), identical under both Cultural and Literal mappings.',
      vi: 'Tuổi 68–69 (08/2026–08/2028): Hai năm liên tiếp mang Tinh Chất Bậc Thầy 22/4 (H8+I9+E5), giống hệt ở cả hai cách chia tên.'
    },
    'personal-year': {
      formula: 'PY = Sun(1) + UY  |  PM = PY + Month  |  PD = PM + Day',
      en: '2026 PY 11/2 (gestation) transitions Jan 1, 2027 into joyful PY 3 (12/3 · 21/3) inside Universal Year 11/2.',
      vi: 'Năm 2026 (11/2 lắng đọng) chuyển sang ngày 01/01/2027 vào Năm Cá Nhân 3 (12/3 · 21/3) rực rỡ trong Năm Thế Giới 11/2.'
    },
    'chaldean-system': {
      en: 'LE THI LAN ANH shifts to 38/11/2 (Moon — Grace Under Pressure), echoing her Aug 2 Moon Birthday; LANA LE stays 18/9 (Mars).',
      vi: 'LE THI LAN ANH chuyển sang 38/11/2 (Mặt Trăng — Phong thái Điềm tĩnh Giữa Áp lực), hòa điệu Ngày sinh 2; LANA LE giữ nguyên 18/9 (Sao Hỏa).'
    },
    'cross-system-invariance': {
      en: 'Every letter in LANA LE (L=3, A=1, N=5, E=5) is invariant—producing identical 18/9, 7, 11/2, and 10/1 totals in both systems!',
      vi: 'Toàn bộ chữ cái của LANA LE (L=3, A=1, N=5, E=5) đều bất biến—tạo ra các tổng 18/9, 7, 11/2 và 10/1 giống hệt 100% ở cả hai hệ!'
    }
  }
};
