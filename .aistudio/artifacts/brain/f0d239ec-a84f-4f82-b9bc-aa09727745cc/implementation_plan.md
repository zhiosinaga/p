# Transisi Shared Element Halus pada Minat Pribadi PAJACK

Rencana ini merancang ulang mekanisme pembukaan kartu di bagian Minat Pribadi agar bingkai kaca Liquid Glass beserta foto utama mengalir dan mengembang secara mulus langsung ke tampilan detail di atas halaman utama tanpa memutus tree halaman maupun menyebabkan freeze.

## User Review & Critical Decisions

> [!IMPORTANT]
> Seluruh keputusan utama UX dan animasi telah diselaraskan melalui klarifikasi pengguna:

- **Bentuk Tampilan Detail (Confirmed)**: Mengembang mulus sebagai overlay di atas halaman utama, sehingga posisi scroll dan konten latar tetap utuh tanpa loncatan layar.
- **Elemen yang Mengalir (Confirmed)**: Bingkai kaca kartu Liquid Glass dan foto sampul mengalir bersama melalui pasangan `layoutId` yang terisolasi.
- **Tempo & Karakter Gerak (Confirmed)**: Cepat dan responsif khas Apple (~300–350ms dengan kurva pegas kaku yang terkontrol, serta tetap menghormati `prefers-reduced-motion`).

---

## 1. Overview & Core Concept

- **What It Does**: Saat pengunjung mengetuk kartu Minat Pribadi yang sedang aktif di tengah slide, bingkai kartu dan fotonya langsung bermorfosis (shared-element expansion) menjadi jendela detail penuh di atas halaman utama, lengkap dengan deskripsi, poin sorotan, serta skema topologi atau playlist Spotify.
- **Target Audience / Persona**: Pengunjung portofolio personal PAJACK pada perangkat mobile maupun desktop yang menginginkan interaksi setara antarmuka iOS / Apple modern.
- **Key Value**: Menghilangkan jeda/freeze akibat pembongkaran komponen halaman penuh, pergeseran scroll paksa, dan konflik animasi blur berat saat membuka atau menutup detail minat.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. Pengunjung menggeser kartu Minat Pribadi (Teknologi, Jaringan, Musik, atau Aktivitas Lainnya) hingga kartu target berada di posisi tengah.
  2. Ketukan pada kartu tengah mengunci scroll latar belakang dengan aman dan memicu perluasan shared element ke posisi overlay tengah layar.
  3. Pengunjung membaca deskripsi lengkap, melihat foto resolusi tinggi, atau berpindah antar kategori melalui tab di dalam overlay.
  4. Menekan tombol **Kembali**, menekan tombol `Escape`, atau mengklik area latar gelap di luar kartu mengembalikan kartu menyusut mulus tepat ke posisinya di slide tanpa menggeser scroll halaman.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Apple Dark Premium & Liquid Glass, menjaga konsistensi desain portofolio PAJACK.
  - *Color Palette & Mood*: Kanvas utama Deep Black (`#050505`), permukaan overlay Dark Charcoal translucent (`#0B0C10`), teks utama Soft White (`#F5F5F7`), teks sekunder Muted Gray (`#98989F`), dan garis tepi refleksi perak halus.
  - *Typography & Hierarchy*: Mempertahankan pasangan `Plus Jakarta Sans` untuk judul/isi, `Cormorant Garamond` untuk aksen editorial, dan `JetBrains Mono` untuk elemen teknis.
  - *Component Styling & Layout*: Overlay menggunakan wadah bertingkat tunggal (`16:9` media header + konten editorial 2 kolom di bawahnya), jarak tepi yang lega, dan tombol sentuh minimal `40–44px`.

- **Interactive Feedback & Motion (Anti-Freeze Strategy)**:
  - **Tanpa Animasi `backdrop-filter` pada Kontainer yang Membesar**: Lapisan blur latar diletakkan pada backdrop statis terpisah yang hanya menganimasikan `opacity`, sementara bingkai kartu yang bergerak menggunakan permukaan gelap semi-transparan beraksen tepi perak agar GPU hanya memproses `transform` dan `border-radius` di 60–120fps.
  - **Isolasi `layoutId` Tunggal**: Hanya kartu yang berada tepat di posisi tengah (`offset === 0`) yang memiliki `layoutId` aktif, sehingga kartu kloningan di sisi kiri/kanan tidak pernah bentrok saat pengukuran layout.
  - **Pramuat Dekode Gambar**: Gambar kategori yang tampil di slide sudah terdekode di memori saat kartu muncul, sehingga saat overlay terbuka foto tampil seketika tanpa kedipan.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Overlay Mengembang di Atas Halaman vs. Penggantian Halaman Penuh**
  - *Chosen Approach*: Overlay mengembang yang menjaga halaman utama tetap terpasang di bawahnya, tetap disinkronkan dengan hash URL (`#interest/<id>`) untuk dukungan tombol Back browser.
  - *Why*: Mengganti seluruh isi halaman membongkar elemen asal sebelum sistem animasi sempat mengukur koordinat kartu dan memaksa browser merender ulang seluruh seksi saat kembali. Menjaga halaman utama tetap utuh membuat animasi shared element benar-benar mulus dan bebas lag.
  - *Alternatives Considered*: Pergantian komponen halaman penuh dengan `window.scrollTo` — ditolak karena memicu layout thrashing dan memutus kontinuitas visual kartu.

- **Decision 2: Pemisahan Lapisan Backdrop Blur dari Kontainer Morphing**
  - *Chosen Approach*: Backdrop gelap memakai `backdrop-blur` statis dengan transisi `opacity` cepat, sedangkan kartu shared element memakai warna permukaan gelap solid-halus (`rgba(11,12,16,0.96)`) selama proses pembesaran.
  - *Why*: Menganimasikan skala/ukuran elemen yang sekaligus memiliki `backdrop-filter: blur(26px)` adalah penyebab paling umum frame-drop dan freeze di peramban seluler maupun desktop.
  - *Alternatives Considered*: Memberikan `backdrop-blur` langsung pada kartu yang sedang bermorfosis — ditolak demi performa frame-rate yang stabil.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:

```text
┌──────────────────────────────────────────────────────────────────────┐
│                        App Root (LayoutGroup)                        │
│   State: activeInterestId (disinkronkan dengan hash URL & Escape)    │
└───────────────────┬──────────────────────────────────┬───────────────┘
                    │ tetap terpasang di latar         │ muncul di atas
                    ▼                                  ▼
┌───────────────────────────────────────┐  ┌───────────────────────────┐
│        Landing Sections Stack         │  │  Interest Detail Overlay  │
│  Hero ─ About ─ InterestCarousel      │  │                           │
│                 │                     │  │  • Backdrop Blur (opacity)│
│                 ▼                     │  │  • Shell (shared layoutId)│
│  [Kartu Tengah: layoutId aktif] ──────┼──┼─► Media (shared layoutId) │
│  [Kartu Samping: tanpa layoutId]      │  │  • Konten Detail (fade)   │
└───────────────────────────────────────┘  │  • Switcher Kategori      │
                                           └───────────────────────────┘
```

- **Data Model & State**:
  - `activeInterestId`: bernilai `null` atau ID kategori (`technology`, `networking`, `music`, `other`).
  - Sinkronisasi dua arah dengan URL hash agar tombol kembali browser tetap berfungsi alami tanpa memicu scroll paksa.
  - Penguncian scroll `body` yang aman hanya saat overlay terbuka, dan dikembalikan presisi saat ditutup.

- **Interactive Component & State Mapping**:
  - **Ketuk Kartu Tengah**: Mengubah `activeInterestId` ke kategori aktif; kartu tengah dan overlay berbagi `layoutId` untuk bingkai (`shell`) dan gambar (`media`).
  - **Ganti Kategori di Dalam Overlay**: Mengganti `activeInterestId` secara langsung dengan transisi lintas konten yang cepat tanpa membongkar overlay.
  - **Tutup Overlay (Kembali / Backdrop / Escape)**: Mengatur `activeInterestId` kembali ke `null`; bingkai dan foto menyusut kembali tepat ke kartu tengah di carousel dengan kurva pegas Apple yang responsif.
