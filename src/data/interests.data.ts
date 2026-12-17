export type InterestCategoryId = 'technology' | 'networking' | 'music' | 'other';

export interface InterestHighlight {
  title: string;
  detail: string;
  meta?: string;
}

export interface SpotifyPlaylistConfig {
  title: string;
  curator: string;
  mood: string;
  url: string;
  tracksPreview: string[];
}

export interface InterestCategory {
  id: InterestCategoryId;
  label: string;
  shortLabel: string;
  headline: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  highlights: InterestHighlight[];
  spotify?: SpotifyPlaylistConfig;
}

export const interestsData: InterestCategory[] = [
  {
    id: 'technology',
    label: 'Teknologi',
    shortLabel: 'Teknologi',
    headline: 'Teknologi informasi, perangkat keras pribadi, dan perangkat lunak yang efisien.',
    summary:
      'Mengeksplorasi bagaimana perangkat komputasi, sistem operasi, dan arsitektur perangkat lunak yang bersih berpadu agar alat kerja terasa ringan dan dapat diandalkan.',
    image: '/src/assets/images/gallery_desk_minimal_1797257579360.jpg',
    imageAlt: 'Meja kerja minimalis bernuansa hitam dengan laptop, keyboard mekanikal, dan headphone studio',
    highlights: [
      {
        title: 'Teknologi Informasi',
        detail:
          'Mengikuti perkembangan arsitektur TI yang praktis, standar web modern, dan alur kerja digital yang menjaga privasi.',
        meta: 'Sistem · Web · Alur Kerja',
      },
      {
        title: 'Komputer & Perangkat Elektronik',
        detail:
          'Menyukai perangkat input taktil, penyetelan akustik, prosesor hemat daya, dan tata letak meja yang minimalis.',
        meta: 'Perangkat Keras · Akustik · Ergonomi',
      },
      {
        title: 'Harmoni Software & Hardware',
        detail:
          'Menguji utilitas Linux, kenyamanan sistem operasi, serta alat diagnostik ringan yang tidak mengganggu fokus.',
        meta: 'Sistem Operasi · Utilitas',
      },
      {
        title: 'Eksplorasi Teknologi Terbaru',
        detail:
          'Terus mengikuti perkembangan komputasi lokal, infrastruktur edge, dan cara baru manusia berinteraksi dengan teknologi.',
        meta: 'Riset · Eksplorasi',
      },
    ],
  },
  {
    id: 'networking',
    label: 'Jaringan',
    shortLabel: 'Jaringan',
    headline: 'Jalur paket data, MikroTik RouterOS, dan infrastruktur internet yang tangguh.',
    summary:
      'Ketertarikan mendalam pada fondasi tak terlihat di balik internet—mulai dari segmentasi VLAN yang rapi, tautan optik, hingga kebijakan routing yang terstruktur.',
    image: '/src/assets/images/gallery_network_rack_1797257578092.jpg',
    imageAlt: 'Switch jaringan dengan kabel fiber optik yang tertata rapi',
    highlights: [
      {
        title: 'Jaringan Komputer',
        detail:
          'Dalam pemahaman dasar TCP/IP, subnetting, kebersihan DNS, inspeksi paket, dan switching lokal berlatensi rendah.',
        meta: 'TCP/IP · VLAN · DNS',
      },
      {
        title: 'MikroTik & RouterOS',
        detail:
          'Dalam pemahamanmengonfigurasi firewall RouterOS, failover multi-WAN, manajemen antrean bandwidth, dan tunnel WireGuard.',
        meta: 'RouterOS · Firewall · WireGuard',
      },
      {
        title: 'Infrastruktur Jaringan',
        detail:
          'Pengkabelan terstruktur, uplink optik SFP+, penataan rak perangkat yang bersih, serta perencanaan daya cadangan.',
        meta: 'Fiber · Switching · Uptime',
      },
      {
        title: 'Teknologi Internet',
        detail:
          'Dalam pemahaman konsep peering BGP, adopsi IPv6, dan protokol transport terenkripsi di seluruh jaringan web terbuka.',
        meta: 'IPv6 · Routing · Transport',
      },
    ],
  },
  {
    id: 'music',
    label: 'Musik',
    shortLabel: 'Musik',
    headline: 'Kurasi suara, sesi mendengarkan larut malam, dan daftar putar favorit.',
    summary:
      'Musik menjaga ritme saat fokus maupun beristirahat. Anda dapat mengubah genre, musisi favorit, dan tautan playlist Spotify di bawah ini kapan saja.',
    image: '/src/assets/images/gallery_vinyl_audio_1797257578991.jpg',
    imageAlt: 'Piringan hitam gelap di atas pemutar vinil berbahan aluminium',
    highlights: [
      {
        title: 'Genre Musik Favorit',
        detail:
          'Ambient elektronik, indie R&B, lo-fi instrumental, folk akustik, dan downtempo pengantar malam.',
        meta: 'Genre Dapat Diubah',
      },
      {
        title: 'Musisi & Artis Favorit',
        detail:
          'Perbarui daftar ini di file interests.data.ts dengan vokalis, produser, atau band yang paling sering Anda dengarkan.',
        meta: 'Artis Dapat Diubah',
      },
      {
        title: 'Kebiasaan Mendengarkan',
        detail:
          'Sesi headphone khusus untuk membaca dan bekerja, dipadukan dengan pemutaran audio ruangan yang hangat di malam hari.',
        meta: 'Headphone · Vinil · Streaming',
      },
    ],
    spotify: {
      title: 'Night Signal — Daftar Putar Pilihan',
      curator: 'Pilihan PAJACK',
      mood: 'Downtempo · Ambient · Fokus Malam',
      url: 'https://open.spotify.com/playlist/39Q3Xpg8AZ5raIXqZIFncl?si=4rhLHCj0RI-8HgRlZj0Kug&utm_source=copy-link&pi=uVNpgl0JT1iOq&sci=spotify%3Acard-config%3A7TbUNxUwbTVFVjDfkXuUn0',
      tracksPreview: [
        'Slot Lagu 01 — Tambahkan lagu pembuka favorit Anda',
        'Slot Lagu 02 — Instrumental ambient tengah malam',
        'Slot Lagu 03 — Eksplorasi synth analog yang hangat',
        'Slot Lagu 04 — Karya akustik penutup',
      ],
    },
  },
  {
    id: 'other',
    label: 'Aktivitas Lainnya',
    shortLabel: 'Lainnya',
    headline: 'Kebiasaan sehari-hari, pengamatan visual, dan aktivitas personal yang santai.',
    summary:
      'Di luar urusan perangkat dan jaringan, keseimbangan pribadi hadir dari melangkah keluar, mengamati cahaya dan arsitektur, serta menjaga rutinitas sederhana.',
    image: '/src/assets/images/gallery_nocturne_architecture_1797257579239.jpg',
    imageAlt: 'Studi arsitektur malam monokrom dengan kaca gelap dan beton',
    highlights: [
      {
        title: 'Fotografi & Catatan Visual',
        detail:
          'Mengabadikan garis arsitektur yang tenang, pantulan cahaya setelah hujan, dan tekstur keseharian.',
        meta: '35mm · Monokrom',
      },
      {
        title: 'Minimalisme Ruang & Meja',
        detail:
          'Menata ruang fisik agar tetap menenangkan—lebih sedikit barang, pencahayaan yang tepat, dan material yang nyaman.',
        meta: 'Minimalisme · Lingkungan',
      },
      {
        title: 'Kopi & Pagi yang Tenang',
        detail:
          'Meluangkan waktu sebelum membuka layar—menyeduh kopi secara manual dan membaca tanpa terburu-buru.',
        meta: 'Rutinitas Harian',
      },
      {
        title: 'Membaca Berkelanjutan',
        detail:
          'Menikmati esai seputar filosofi desain, sejarah internet, dan rekayasa akustik.',
        meta: 'Esai · Buku',
      },
    ],
  },
];
