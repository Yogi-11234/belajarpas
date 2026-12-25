export const RESULT_DISCLAIMER =
  'Ini gambaran preferensi, bukan diagnosis. Coba juga cara belajar lain.';

export const RESULTS = {
  V: {
    code: 'V',
    label: 'Visual',
    headline: 'Kecenderungan belajarmu: Visual',
    shortDescription:
      'Kamu lebih mudah menangkap informasi lewat gambar, warna, bagan, dan tata letak yang rapi.',
    description:
      'Kamu cenderung nyaman memahami ide baru ketika informasi tersusun secara visual, misalnya lewat diagram, warna penanda, atau peta konsep yang jelas.',
    tips: [
      'Buat mind map',
      'Tandai poin penting dengan warna',
      'Ubah teks menjadi bagan',
    ],
    theme: {
      cardBg: 'bg-visual-soft',
      cardBorder: 'border-visual-border',
      textDark: 'text-visual-dark',
      badgeBg: 'bg-visual',
      barFill: 'bg-visual',
      barTrack: 'bg-purple-100',
      iconWrap: 'bg-purple-100 text-visual',
    },
  },
  A: {
    code: 'A',
    label: 'Auditori',
    headline: 'Kecenderungan belajarmu: Auditori',
    shortDescription:
      'Kamu paling terbantu saat mendengarkan penjelasan, berdiskusi, atau mengucapkan materi dengan lantang.',
    description:
      'Kamu cenderung cepat menyerap pelajaran lewat suara, ritme penjelasan, obrolan diskusi, maupun rangkuman yang didengarkan ulang.',
    tips: [
      'Jelaskan materi dengan suara keras',
      'Diskusi kelompok',
      'Rekam rangkuman lalu dengarkan',
    ],
    theme: {
      cardBg: 'bg-auditori-soft',
      cardBorder: 'border-auditori-border',
      textDark: 'text-auditori-dark',
      badgeBg: 'bg-auditori',
      barFill: 'bg-auditori',
      barTrack: 'bg-emerald-100',
      iconWrap: 'bg-emerald-100 text-auditori',
    },
  },
  K: {
    code: 'K',
    label: 'Kinestetik',
    headline: 'Kecenderungan belajarmu: Kinestetik',
    shortDescription:
      'Kamu lebih paham ketika langsung mencoba, bergerak, dan mengerjakan contoh nyata.',
    description:
      'Kamu cenderung belajar paling optimal lewat pengalaman langsung, latihan soal, eksperimen, dan sesi belajar aktif dengan jeda bergerak.',
    tips: [
      'Kerjakan contoh langsung',
      'Belajar dalam sesi pendek dengan jeda bergerak',
      'Pakai kartu atau alat peraga',
    ],
    theme: {
      cardBg: 'bg-kinestetik-soft',
      cardBorder: 'border-kinestetik-border',
      textDark: 'text-kinestetik-dark',
      badgeBg: 'bg-kinestetik',
      barFill: 'bg-kinestetik',
      barTrack: 'bg-orange-100',
      iconWrap: 'bg-orange-100 text-kinestetik',
    },
  },
};