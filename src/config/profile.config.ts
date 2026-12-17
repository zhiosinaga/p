export interface ProfileFact {
  label: string;
  value: string;
}

export interface ProfileConfig {
  moniker: string;
  fullName: string;
  headline: string;
  heroDescription: string;
  portraitImage: string;
  portraitAlt: string;
  shortBio: string;
  quoteAuthor: string;
  personalIntro: string;
  backgroundNotes: string;
  additionalNotes: string;
  facts: ProfileFact[];
}

/**
 * Konfigurasi profil pribadi yang mudah diubah.
 * Ganti isi di bawah ini sesuai kebutuhan tanpa mengubah file tampilan.
 */
export const profileConfig: ProfileConfig = {
  moniker: 'PAJACK',
  fullName: 'PAJACK',
  headline: 'Identitas personal yang dibentuk oleh imajinasi dadakan.',
  heroDescription:
    'Selamat datang di  Web PAJACK — web yang dibuat dengan gabut hanya karna tidak ada undangan natal .',
  portraitImage: '/src/assets/images/aboutmeblck.jpg',
  portraitAlt: 'Potret monokrom editorial untuk PAJACK',
  shortBio:
    'Kita tahu siapa diri kita, tetapi tidak tahu akan menjadi apa kita.',
  quoteAuthor: 'WILLIAM SHAKESPEARE - HAMLET',
  personalIntro:
    'Menyukai ketenangan, lebih banyak mengamati daripada berbicara, dan tertarik memahami berbagai hal dari sudut pandang yang berbeda.',
  backgroundNotes:
    'Menghargai kesederhanaan, ketulusan, serta hal-hal kecil yang sering kali luput dari perhatian. Percaya bahwa setiap orang memiliki perjalanan dan waktunya masing-masing.',
  additionalNotes:
    'Diluar kesibukan sehari-hari, menikmati musik, suasana malam hari, percakapan yang bermakna, dan waktu untuk diri sendiri. Bagiku, tidak semua hal harus terlihat, dan tidak semua hal perlu dijelaskan.',
  facts: [
    {label: 'Identitas', value: 'PAJACK'},
    {label: 'Domisili', value: 'Indonesia'},
    {label: 'Fokus', value: 'Teknologi · Jaringan · Musik'},
    {label: 'Bahasa', value: 'Indonesia'},
  ],
};
