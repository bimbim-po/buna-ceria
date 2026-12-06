import { AnxietyOption, AnxietyQuestion, AnxietySeverityLevel } from '@/types';

// Skala default (kompatibilitas tipe jika diperlukan; setiap butir EPDS memiliki 4 opsi a–d sendiri)
export const anxietyScaleOptions: AnxietyOption[] = [
  { label: 'Seperti biasanya', value: 0 },
  { label: 'Kadang-kadang', value: 1 },
  { label: 'Sering', value: 2 },
  { label: 'Hampir selalu', value: 3 },
];

export const anxietyIntroTitle =
  'Skrining Edinburgh Postnatal Depression Scale (EPDS)';

export const anxietyIntroSubtitle = 'Yuk, Kenali Perasaan Bunda! ❤️';

export const anxietyIntroDescription =
  'Selama masa nifas, Bunda mungkin mengalami berbagai perubahan perasaan. Melalui skrining Edinburgh Postnatal Depression Scale (EPDS) yang terdiri dari 10 pertanyaan berikut, BUNA CERIA mengajak Bunda mengenali kondisi perasaan Bunda saat ini.';

export const anxietyInstructions: string[] = [
  'Bacalah setiap pernyataan dengan teliti.',
  'Pilih satu jawaban (a, b, c, atau d) yang paling sesuai dengan perasaan Bunda saat ini.',
  'Jawablah seluruh pertanyaan dengan jujur.',
  'Tidak ada jawaban benar atau salah.',
];

export const anxietyIntroDisclaimer =
  'Hasil skrining ini merupakan gambaran awal kondisi perasaan Bunda, bukan diagnosis medis. Jika Bunda mengalami keluhan yang mengganggu, silakan berkonsultasi dengan bidan atau tenaga kesehatan untuk mendapatkan pemeriksaan lebih lanjut. ❤️';

export const passImportantNote = anxietyIntroDisclaimer;

export const epdsMaxScore = 30; // 10 pertanyaan x 3
export const passMaxScore = epdsMaxScore;
export const passCutOffValue = 13; // >12 = Risiko tinggi depresi

// 10 Pernyataan Skrining Edinburgh Postnatal Depression Scale (EPDS)
// Catatan skor standar EPDS:
// - Nomor 1, 2, 4: a=0, b=1, c=2, d=3
// - Nomor 3, 5, 6, 7, 8, 9, 10: a=3, b=2, c=1, d=0
export const mockAnxietyQuestions: AnxietyQuestion[] = [
  {
    id: 'epds-1',
    order: 1,
    statement: 'Saya dapat tertawa dan melihat segi kelucuan hal-hal tertentu',
    options: [
      { label: 'Seperti biasanya', value: 0 },
      { label: 'Sekarang tidak terlalu sering', value: 1 },
      { label: 'Sekarang agak jarang', value: 2 },
      { label: 'Tidak sama sekali', value: 3 },
    ],
  },
  {
    id: 'epds-2',
    order: 2,
    statement:
      'Saya menanti-nanti untuk melakukan sesuatu dengan penuh harapan',
    options: [
      { label: 'Hampir seperti biasanya', value: 0 },
      { label: 'Agak berkurang dari biasanya', value: 1 },
      { label: 'Jelas berkurang dari biasanya', value: 2 },
      { label: 'Hampir tidak sama sekali', value: 3 },
    ],
  },
  {
    id: 'epds-3',
    order: 3,
    statement:
      'Saya menyalahkan diri sendiri jika ada sesuatu yang tidak berjalan dengan baik',
    options: [
      { label: 'Ya, hampir selalu', value: 3 },
      { label: 'Ya, kadang-kadang', value: 2 },
      { label: 'Tidak terlalu sering', value: 1 },
      { label: 'Tidak, tidak pernah', value: 0 },
    ],
  },
  {
    id: 'epds-4',
    order: 4,
    statement: 'Saya merasa cemas atau khawatir tanpa alasan',
    options: [
      { label: 'Tidak, sama sekali', value: 0 },
      { label: 'Hampir tidak pernah', value: 1 },
      { label: 'Ya, kadang-kadang', value: 2 },
      { label: 'Ya, amat sering', value: 3 },
    ],
  },
  {
    id: 'epds-5',
    order: 5,
    statement: 'Saya merasa takut atau panik tanpa alasan',
    options: [
      { label: 'Ya, sering sekali', value: 3 },
      { label: 'Ya, kadang-kadang', value: 2 },
      { label: 'Tidak, tidak terlalu', value: 1 },
      { label: 'Tidak, tidak pernah sama sekali', value: 0 },
    ],
  },
  {
    id: 'epds-6',
    order: 6,
    statement: 'Banyak hal menjadi beban untuk saya',
    options: [
      {
        label: 'Ya, seringkali saya sama sekali tidak dapat mengatasinya',
        value: 3,
      },
      {
        label: 'Ya, kadang saya tidak dapat mengatasi seperti biasanya',
        value: 2,
      },
      {
        label: 'Tidak, biasanya saya dapat mengatasinya dengan baik',
        value: 1,
      },
      {
        label:
          'Tidak, saya dapat mengatasinya dengan baik seperti biasanya',
        value: 0,
      },
    ],
  },
  {
    id: 'epds-7',
    order: 7,
    statement: 'Saya merasa begitu sedih sampai sulit tidur',
    options: [
      { label: 'Ya, hampir selalu', value: 3 },
      { label: 'Ya, kadang-kadang', value: 2 },
      { label: 'Tidak, tidak sering', value: 1 },
      { label: 'Tidak, tidak pernah', value: 0 },
    ],
  },
  {
    id: 'epds-8',
    order: 8,
    statement: 'Saya merasa sedih atau susah',
    options: [
      { label: 'Ya, hampir selalu', value: 3 },
      { label: 'Ya, sering', value: 2 },
      { label: 'Hanya sekali-sekali', value: 1 },
      { label: 'Tidak pernah', value: 0 },
    ],
  },
  {
    id: 'epds-9',
    order: 9,
    statement: 'Saya merasa sangat sedih sehingga saya menangis',
    options: [
      { label: 'Ya, hampir selalu', value: 3 },
      { label: 'Ya, sering', value: 2 },
      { label: 'Hanya sekali-kali', value: 1 },
      { label: 'Tidak pernah', value: 0 },
    ],
  },
  {
    id: 'epds-10',
    order: 10,
    statement: 'Pikiran untuk mencelakai diri sendiri sering muncul',
    options: [
      { label: 'Ya, agak sering', value: 3 },
      { label: 'Kadang-kadang', value: 2 },
      { label: 'Hampir tidak pernah', value: 1 },
      { label: 'Tidak pernah', value: 0 },
    ],
  },
];

export interface PassInterpretationItem {
  level: AnxietySeverityLevel;
  intervalLabel: string;
  heading: string;
  categoryLabel: string;
  badgeSubLabel?: string;
  analysis: string;
  recommendation: string;
  tableReferenceNote: string;
}

// 4 Kategori EPDS (disimpan di database/backend untuk pencatatan klinis;
// tampilan pengguna hanya menampilkan nilai akhir tanpa kriteria sesuai instruksi)
export const epdsInterpretations: Record<
  'tidak-berisiko' | 'risiko-rendah' | 'risiko-sedang' | 'risiko-tinggi',
  PassInterpretationItem
> = {
  'tidak-berisiko': {
    level: 'tidak-berisiko',
    intervalLabel: '0-4',
    heading: 'Skor EPDS 0-4 (Tidak Ada Risiko Depresi)',
    categoryLabel: 'Tidak ada risiko depresi',
    badgeSubLabel: 'Skor 0-4',
    analysis:
      'Akumulasi nilai EPDS berada pada rentang 0-4 (tidak ada risiko depresi).',
    recommendation:
      'Pertahankan kondisi positif dengan dukungan keluarga dan istirahat cukup.',
    tableReferenceNote: 'Tidak ada risiko depresi bila akumulasi nilai EPDS 0-4.',
  },
  'risiko-rendah': {
    level: 'risiko-rendah',
    intervalLabel: '5-9',
    heading: 'Skor EPDS 5-9 (Ada Risiko Rendah Depresi)',
    categoryLabel: 'Ada risiko rendah depresi',
    badgeSubLabel: 'Skor 5-9',
    analysis:
      'Akumulasi nilai EPDS berada pada rentang 5-9 (ada risiko rendah depresi).',
    recommendation:
      'Luangkan waktu beristirahat, kelola perasaan dengan tenang, dan berbagi cerita dengan pasangan.',
    tableReferenceNote: 'Ada risiko rendah depresi bila akumulasi nilai EPDS 5-9.',
  },
  'risiko-sedang': {
    level: 'risiko-sedang',
    intervalLabel: '10-12',
    heading: 'Skor EPDS 10-12 (Ada Risiko Sedang Depresi)',
    categoryLabel: 'Ada risiko sedang depresi',
    badgeSubLabel: 'Skor 10-12',
    analysis:
      'Akumulasi nilai EPDS berada pada rentang 10-12 (ada risiko sedang depresi).',
    recommendation:
      'Dianjurkan berkonsultasi dengan bidan atau tenaga kesehatan terdekat.',
    tableReferenceNote: 'Ada risiko sedang depresi bila akumulasi nilai EPDS 10-12.',
  },
  'risiko-tinggi': {
    level: 'risiko-tinggi',
    intervalLabel: '>12',
    heading: 'Skor EPDS >12 (Risiko Tinggi Depresi)',
    categoryLabel: 'Risiko tinggi depresi',
    badgeSubLabel: 'Skor >12',
    analysis:
      'Akumulasi nilai EPDS berada di atas 12 (risiko tinggi depresi).',
    recommendation:
      'Segera konsultasikan dengan tenaga kesehatan atau profesional untuk pendampingan lebih lanjut.',
    tableReferenceNote: 'Risiko tinggi depresi bila akumulasi nilai EPDS >12.',
  },
};

export const passInterpretations = epdsInterpretations;

export function evaluateEpdsScore(
  totalScore: number,
  maxScore: number = epdsMaxScore
): PassInterpretationItem {
  // Jika data lama masih menggunakan skala lama (maxScore > 30), konversi proporsional ke skala 30
  const normalizedScore =
    maxScore > epdsMaxScore
      ? Math.round((totalScore / Math.max(1, maxScore)) * epdsMaxScore)
      : totalScore;

  if (normalizedScore <= 4) {
    return epdsInterpretations['tidak-berisiko'];
  }
  if (normalizedScore <= 9) {
    return epdsInterpretations['risiko-rendah'];
  }
  if (normalizedScore <= 12) {
    return epdsInterpretations['risiko-sedang'];
  }
  return epdsInterpretations['risiko-tinggi'];
}

export const evaluatePassScore = evaluateEpdsScore;

export const anxietyClosingMessages = {
  'tidak-berisiko': {
    title: epdsInterpretations['tidak-berisiko'].heading,
    message: epdsInterpretations['tidak-berisiko'].analysis,
  },
  'risiko-rendah': {
    title: epdsInterpretations['risiko-rendah'].heading,
    message: epdsInterpretations['risiko-rendah'].analysis,
  },
  'risiko-sedang': {
    title: epdsInterpretations['risiko-sedang'].heading,
    message: epdsInterpretations['risiko-sedang'].analysis,
  },
  'risiko-tinggi': {
    title: epdsInterpretations['risiko-tinggi'].heading,
    message: epdsInterpretations['risiko-tinggi'].analysis,
  },
  minimal: {
    title: epdsInterpretations['tidak-berisiko'].heading,
    message: epdsInterpretations['tidak-berisiko'].analysis,
  },
  'ringan-sedang-bawah': {
    title: epdsInterpretations['risiko-rendah'].heading,
    message: epdsInterpretations['risiko-rendah'].analysis,
  },
  'ringan-sedang-atas': {
    title: epdsInterpretations['risiko-sedang'].heading,
    message: epdsInterpretations['risiko-sedang'].analysis,
  },
  berat: {
    title: epdsInterpretations['risiko-tinggi'].heading,
    message: epdsInterpretations['risiko-tinggi'].analysis,
  },
  rendah: {
    title: epdsInterpretations['tidak-berisiko'].heading,
    message: epdsInterpretations['tidak-berisiko'].analysis,
  },
  sedang: {
    title: epdsInterpretations['risiko-rendah'].heading,
    message: epdsInterpretations['risiko-rendah'].analysis,
  },
  tinggi: {
    title: epdsInterpretations['risiko-tinggi'].heading,
    message: epdsInterpretations['risiko-tinggi'].analysis,
  },
};
