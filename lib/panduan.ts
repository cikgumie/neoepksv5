/**
 * ============================================================================
 * PANDUAN PENGGUNAAN BERGAMBAR NEO ePKS v5 (MOD TELEFON)
 * ============================================================================
 * Setiap modul mengandungi beberapa langkah. Setiap langkah ada:
 *  - image      : fail tangkapan skrin dalam public/panduan/
 *  - title      : tajuk langkah
 *  - penerangan : apa yang dipaparkan pada skrin
 *  - langkah    : arahan berturutan (klik/isi/pilih)
 *  - tip        : (pilihan) nota penting
 *
 * Tangkapan skrin diambil dalam paparan telefon (375 x 812).
 * Nama & No. KP murid/guru telah dikaburkan untuk privasi.
 * ============================================================================
 */

export type PanduanIcon =
  | "home"
  | "report"
  | "attendance"
  | "program"
  | "badge"
  | "sparkle"
  | "trophy"
  | "school"
  | "settings"

export interface PanduanStep {
  image: string
  title: string
  penerangan: string
  langkah: string[]
  tip?: string
}

export interface PanduanModul {
  id: string
  title: string
  short: string
  icon: PanduanIcon
  pengguna: string
  ringkasan: string
  steps: PanduanStep[]
}

export const PANDUAN_MODUL: PanduanModul[] = [
  {
    id: "mula",
    title: "Mula & Navigasi Sistem",
    short: "Mula",
    icon: "home",
    pengguna: "Semua Guru",
    ringkasan:
      "Kenali skrin Utama (Dashboard), menu sisi dan butang navigasi bawah sebelum mula menggunakan modul lain.",
    steps: [
      {
        image: "01-dashboard.jpg",
        title: "Skrin Utama (Dashboard)",
        penerangan:
          "Selepas log masuk, anda dibawa ke skrin Utama. Di sini dipaparkan jumlah murid berdaftar (lelaki & perempuan), bilangan guru, unit kokurikulum, program selesai dan rekod pencapaian, serta rumusan penglibatan murid bagi setiap unit.",
        langkah: [
          "Buka pautan sistem sekolah anda di pelayar telefon (Chrome / Safari) dan log masuk.",
          "Lihat kad ungu di atas untuk jumlah pendaftaran murid. Tekan carta bulat untuk membuka senarai murid.",
          "Tekan kad Guru / Unit Koko untuk melihat senarai terperinci.",
          "Pada bahagian Rumusan Unit Kokurikulum, pilih kategori (contoh: Sukan & Permainan) untuk melihat bilangan ahli setiap unit.",
          "Gunakan bar bawah: Laporan (kiri), Utama (tengah) dan Program (kanan) untuk bertukar modul dengan pantas."
        ],
        tip: "Ikon bulan di penjuru kanan atas menukar mod gelap/cerah. Ikon buku membuka panduan ini."
      },
      {
        image: "02-menu.jpg",
        title: "Menu Sisi (Semua Modul)",
        penerangan:
          "Menu sisi menyenaraikan semua modul sistem: Laporan Perjumpaan, Kehadiran Perjumpaan, Program / Aktiviti, Jawatan Unit, Ekstra Kurikulum, Pencapaian Murid dan Pencapaian Sekolah. Di bahagian bawah terdapat Panduan Penggunaan dan Pengurusan & Admin.",
        langkah: [
          "Tekan ikon ☰ (tiga garisan) di penjuru kiri atas.",
          "Tekan nama modul untuk membukanya.",
          "Tekan anak panah › di sebelah modul untuk membuka submenu (contoh: Analisis & Semakan).",
          "Tekan ✕ atau kawasan gelap di sebelah kanan untuk menutup menu.",
          "Butang ⟲ di bawah memuat semula data; butang ⇥ untuk log keluar."
        ],
        tip: "Menu Pengurusan & Admin hanya dipaparkan kepada akaun Pentadbir / Penyelaras."
      }
    ]
  },
  {
    id: "laporan-perjumpaan",
    title: "Laporan Perjumpaan",
    short: "Laporan",
    icon: "report",
    pengguna: "Guru Penasihat",
    ringkasan:
      "Catat laporan setiap perjumpaan mingguan unit (aktiviti, refleksi & 4 gambar) dan jana Laporan Format A4 sedia cetak.",
    steps: [
      {
        image: "03-laporan-kategori.jpg",
        title: "Pilih Kategori Unit",
        penerangan:
          "Unit kokurikulum dikumpulkan mengikut 4 kategori: Badan Beruniform (BB), Kelab & Persatuan (KP), Sukan & Permainan (SP) dan Rumah Sukan (RS). Nombor dalam kurungan ialah bilangan unit.",
        langkah: [
          "Tekan Laporan di bar bawah (atau Menu ☰ → Laporan Perjumpaan).",
          "Tekan kategori unit anda untuk membukanya."
        ]
      },
      {
        image: "04-laporan-pilih-unit.jpg",
        title: "Pilih Unit Anda",
        penerangan: "Senarai unit dalam kategori dipaparkan. Setiap unit mempunyai singkatan berwarna.",
        langkah: ["Tekan nama unit yang anda pimpin (contoh: BOMBA & PENYELAMAT)."]
      },
      {
        image: "05-laporan-senarai.jpg",
        title: "Senarai Laporan Unit",
        penerangan:
          "Paparan ini menunjukkan jumlah perjumpaan, laporan lengkap dan draf yang perlu dilengkapkan. Setiap kad laporan memaparkan bilangan perjumpaan, tarikh, tajuk, kadar kehadiran dan gambar.",
        langkah: [
          "Semak kad PERJUMPAAN / LENGKAP / PERLU LENGKAP di atas.",
          "Tekan Format A4 untuk melihat laporan rasmi sesuatu perjumpaan.",
          "Tekan Kemaskini untuk membetulkan laporan sedia ada.",
          "Tekan butang + Tambah Laporan (bawah kanan) untuk laporan baharu.",
          "Tekan ← untuk kembali ke senarai unit."
        ]
      },
      {
        image: "06-laporan-borang.jpg",
        title: "Isi Borang Laporan",
        penerangan:
          "Borang Catat Laporan Perjumpaan dibuka. Bil. perjumpaan dan tarikh diisi secara automatik.",
        langkah: [
          "Semak Bil. Perjumpaan dan Tarikh Perjumpaan.",
          "Pilih Guru Pembimbing dari senarai.",
          "Pilih modul PPIkeBM jika berkaitan (pilihan).",
          "Isi Tajuk Aktiviti (contoh: Ikatan & Simpulan).",
          "Huraikan Aktiviti Perjumpaan yang dijalankan.",
          "Tatal ke bawah dan isi Refleksi & Impak serta Catatan (jika ada)."
        ],
        tip: "Medan bertanda * wajib diisi sebelum laporan boleh disimpan."
      },
      {
        image: "07-laporan-borang-gambar.jpg",
        title: "Muat Naik Gambar & Simpan",
        penerangan:
          "Anda boleh melampirkan sehingga 4 keping gambar aktiviti terus dari kamera atau galeri telefon.",
        langkah: [
          "Tekan kotak GAMBAR 1 → pilih Kamera atau Galeri.",
          "Ulang untuk Gambar 2 hingga 4 (pilihan).",
          "Isi Disediakan Oleh (pilih atau taip nama) dan Jawatan.",
          "Tekan Simpan Laporan. Tunggu mesej berjaya dipaparkan."
        ],
        tip: "Gambar dimampatkan secara automatik supaya muat naik lebih pantas walaupun dengan data mudah alih."
      },
      {
        image: "08-laporan-a4.jpg",
        title: "Pratonton & Cetak Format A4",
        penerangan:
          "Laporan rasmi A4 dijana secara automatik lengkap dengan logo sekolah, analisis kehadiran murid & guru, ringkasan aktiviti, refleksi, 4 foto dan ruang tandatangan.",
        langkah: [
          "Tekan Format A4 pada kad laporan.",
          "Tekan ikon ⛶ untuk zum / paparan penuh.",
          "Tekan ikon pencetak untuk Cetak atau Simpan sebagai PDF.",
          "Tekan ✕ untuk menutup pratonton."
        ]
      },
      {
        image: "09-laporan-analisis.jpg",
        title: "Analisis & Semakan (Penyelaras)",
        penerangan:
          "Jadual matriks menunjukkan status laporan setiap unit bagi setiap perjumpaan: ✓ (sudah dihantar) atau ✕ (belum).",
        langkah: [
          "Buka Menu ☰ → Laporan Perjumpaan → Analisis & Semakan.",
          "Leret jadual ke kanan untuk melihat perjumpaan seterusnya.",
          "Kenal pasti unit bertanda ✕ dan maklumkan kepada guru penasihat berkenaan."
        ]
      }
    ]
  },
  {
    id: "kehadiran",
    title: "Kehadiran Perjumpaan",
    short: "Kehadiran",
    icon: "attendance",
    pengguna: "Guru Penasihat",
    ringkasan:
      "Tanda kehadiran ahli unit bagi setiap perjumpaan mingguan dan semak analisis kehadiran murid serta guru.",
    steps: [
      {
        image: "10-kehadiran-kategori.jpg",
        title: "Pilih Kategori & Unit",
        penerangan:
          "Sama seperti modul Laporan, unit disusun mengikut kategori BB, KP, SP dan RS.",
        langkah: [
          "Buka Menu ☰ → Kehadiran Perjumpaan.",
          "Tekan kategori unit anda, kemudian tekan nama unit."
        ]
      },
      {
        image: "11-kehadiran-senarai.jpg",
        title: "Rekod Kehadiran Unit",
        penerangan:
          "Dipaparkan jumlah Ahli Unit, bilangan Perjumpaan dan Purata Hadir. Setiap kad menunjukkan minggu (P1, P2…), tajuk, tarikh, bilangan hadir dan peratus.",
        langkah: [
          "Semak peratus kehadiran setiap perjumpaan.",
          "Tekan Kemaskini untuk membetulkan kehadiran sedia ada.",
          "Ikon tong sampah merah memadam rekod (berhati-hati).",
          "Tekan + Rekod Kehadiran untuk perjumpaan baharu."
        ],
        tip: "Label 'Laporan Ada' bermaksud laporan perjumpaan minggu tersebut sudah dihantar."
      },
      {
        image: "12-kehadiran-borang.jpg",
        title: "Tanda Kehadiran Murid",
        penerangan:
          "Senarai ahli dipaparkan mengikut tingkatan (tab T2, T3, T4…). Kiraan Hadir / Tidak Hadir dan peratus dikemas kini secara langsung.",
        langkah: [
          "Semak Minggu dan Tarikh Perjumpaan.",
          "Pilih tab tingkatan (contoh: T2).",
          "Tekan Tanda Semua (Tab Ini) untuk menanda semua murid hadir.",
          "Tekan nama murid yang TIDAK hadir untuk menukar statusnya.",
          "Gunakan kotak carian untuk mencari murid dengan nama atau No. KP.",
          "Ulang untuk tab tingkatan lain, kemudian tekan Simpan Kehadiran."
        ],
        tip: "Cara paling pantas: Tanda Semua dahulu, kemudian nyahtanda murid yang tidak hadir sahaja."
      },
      {
        image: "13-kehadiran-analisis.jpg",
        title: "Analisis Kehadiran Murid / Guru",
        penerangan:
          "Jadual matriks kehadiran setiap murid mengikut unit atau kelas, beserta jumlah murid dan purata kehadiran.",
        langkah: [
          "Buka Menu ☰ → Kehadiran Perjumpaan → Analisis Kehadiran.",
          "Pilih tab Analisis Kehadiran Murid atau Analisis Kehadiran Guru.",
          "Pilih Jenis (kategori), Unit dan Tingkatan / Kelas.",
          "Tekan Muat Semula untuk menjana jadual.",
          "Gunakan carian untuk mencari murid tertentu."
        ],
        tip: "Petunjuk: ✓ Hadir, ✕ Tidak Hadir, – Belum Rekod (unit belum isi kehadiran)."
      }
    ]
  },
  {
    id: "program",
    title: "Program / Aktiviti",
    short: "Program",
    icon: "program",
    pengguna: "Guru Penasihat / Pengiring",
    ringkasan:
      "Aliran 3 langkah: 1) Daftar program & peserta, 2) Isi laporan pencapaian & gambar, 3) Laporan Selesai sedia dicetak. Markah PAJSK peserta dikira automatik.",
    steps: [
      {
        image: "14-program-daftar-senarai.jpg",
        title: "Tab 1: Daftar Program",
        penerangan:
          "Senarai program yang telah didaftar (Pra-Daftar). Terdapat 3 tab mengikut aliran kerja dan penapis Kategori, Peringkat serta carian.",
        langkah: [
          "Tekan Program di bar bawah (atau Menu ☰ → Program / Aktiviti).",
          "Pastikan tab 1. Daftar Program dipilih.",
          "Tekan Surat Kebenaran untuk mencetak surat kebenaran waris.",
          "Tekan Edit untuk ubah maklumat, atau Lapor untuk terus mengisi laporan.",
          "Tekan + Daftar Program untuk program baharu."
        ]
      },
      {
        image: "15-program-daftar-borang.jpg",
        title: "Isi Maklumat Program",
        penerangan:
          "Borang Daftar Program Baharu (Pra-Pendaftaran) mempunyai 2 bahagian: Maklumat Program dan Senarai Peserta.",
        langkah: [
          "Isi Nama Program / Pertandingan / Aktiviti.",
          "Pilih Kategori dan Anjuran Unit.",
          "Pilih Peringkat (markah PAJSK ditunjukkan dalam kurungan).",
          "Tetapkan Tarikh Mula dan Tarikh Hingga.",
          "Tatal ke bawah: isi Tempat Program, Penganjur dan pilih Guru Pengiring.",
          "Tekan Seterusnya: Senarai Peserta, pilih murid, kemudian simpan."
        ],
        tip: "Selepas didaftar, Surat Kebenaran Waris boleh terus dicetak dengan senarai peserta."
      },
      {
        image: "16-program-laporan-senarai.jpg",
        title: "Tab 2: Laporan Program",
        penerangan:
          "Program yang sudah berlangsung dan menunggu laporan. Isi pencapaian dan gambar di sini.",
        langkah: [
          "Tekan tab 2. Laporan Program.",
          "Cari program anda, kemudian tekan Isi Laporan & Gambar.",
          "Atau tekan Buat Laporan Program untuk program yang tidak didaftar awal."
        ]
      },
      {
        image: "17-program-wizard-1.jpg",
        title: "Langkah 1: Semak Maklumat Program",
        penerangan:
          "Wizard Laporan Penuh & Pencapaian Program dibuka. Maklumat program yang telah didaftar dipaparkan.",
        langkah: [
          "Semak nama program, tarikh, peringkat, tempat dan unit.",
          "Tekan Kemaskini Maklumat Asas jika ada pembetulan.",
          "Tekan Seterusnya: Senarai Peserta."
        ],
        tip: "Tekan Simpan Deraf pada bila-bila masa untuk menyimpan dan sambung kemudian."
      },
      {
        image: "18-program-wizard-2.jpg",
        title: "Langkah 2: Pencapaian Peserta",
        penerangan:
          "Senarai murid peserta bersama pencapaian / penglibatan. Markah PAJSK dikira secara automatik berdasarkan peringkat dan pencapaian.",
        langkah: [
          "Pilih pencapaian setiap murid (Penyertaan, Johan, Naib Johan, dll.).",
          "Gunakan butang pukal Set \"Penyertaan\", Set \"AJK\" atau Set \"Penyokong\" untuk semua murid sekaligus.",
          "Tekan + Tambah Peserta jika ada murid tambahan.",
          "Tekan Seterusnya: Upload Gambar."
        ]
      },
      {
        image: "19-program-wizard-3.jpg",
        title: "Langkah 3: Gambar Dokumentasi",
        penerangan: "Muat naik maksimum 4 keping gambar aktiviti (JPG, PNG, WEBP).",
        langkah: [
          "Tekan kotak GAMBAR 1 hingga 4 dan pilih gambar dari kamera atau galeri.",
          "Tekan ikon potong untuk melaras nisbah gambar jika perlu.",
          "Tekan Seterusnya: Catatan / Refleksi."
        ]
      },
      {
        image: "20-program-wizard-4.jpg",
        title: "Langkah 4: Catatan & Lengkapkan",
        penerangan:
          "Isi catatan rumusan program. Ringkasan semakan menunjukkan bilangan peserta, gambar dan pencapaian tertinggi.",
        langkah: [
          "Tulis Catatan Rumusan & Ulasan Penasihat / Penganjur.",
          "Semak Ringkasan Semakan Laporan.",
          "Tekan Simpan & Lengkapkan Laporan. Program akan berpindah ke tab 3."
        ]
      },
      {
        image: "21-program-selesai.jpg",
        title: "Tab 3: Laporan Selesai",
        penerangan: "Program yang telah lengkap dilaporkan bertanda Selesai Laporan.",
        langkah: [
          "Tekan tab 3. Laporan Selesai.",
          "Tekan Laporan Penuh untuk pratonton laporan A4.",
          "Tekan Surat untuk surat kebenaran, atau Edit untuk pembetulan."
        ]
      },
      {
        image: "22-program-laporan-a4.jpg",
        title: "Laporan Dokumentasi Program A4",
        penerangan:
          "Muka surat 1: maklumat program, catatan dan 4 foto aktiviti. Muka surat 2: Lampiran senarai peserta & keputusan pencapaian.",
        langkah: [
          "Tatal untuk melihat kedua-dua muka surat.",
          "Tekan ikon pencetak untuk Cetak / Simpan PDF.",
          "Tekan ✕ untuk menutup."
        ]
      }
    ]
  },
  {
    id: "jawatan",
    title: "Jawatan Unit",
    short: "Jawatan",
    icon: "badge",
    pengguna: "Guru Penasihat",
    ringkasan:
      "Lantik jawatankuasa murid (Pengerusi, Setiausaha, AJK…) bagi setiap unit dan jana Carta Organisasi A4. Markah jawatan PAJSK direkod automatik.",
    steps: [
      {
        image: "23-jawatan-pilih-unit.jpg",
        title: "Pilih Unit",
        penerangan:
          "Senarai unit mengikut kategori dengan status pelantikan (Belum Dilantik / bilangan dilantik).",
        langkah: [
          "Buka Menu ☰ → Jawatan Unit.",
          "Tekan Segerak Unit jika unit baharu tidak dipaparkan.",
          "Buka kategori dan tekan nama unit anda."
        ]
      },
      {
        image: "24-jawatan-carta.jpg",
        title: "Carta / Jadual Jawatankuasa",
        penerangan:
          "Paparan Carta (organisasi) atau Jadual bagi jawatankuasa unit. Jika belum ada pelantikan, butang Lantik Jawatankuasa Pertama dipaparkan.",
        langkah: [
          "Tukar paparan Carta atau Jadual.",
          "Tekan ikon carta (kanan atas) untuk Carta Organisasi A4 sedia cetak.",
          "Tekan + Lantik Jawatankuasa untuk melantik murid."
        ]
      },
      {
        image: "25-jawatan-lantik.jpg",
        title: "Lantik Jawatankuasa",
        penerangan:
          "Pilih murid, jawatan dan muat naik gambar pasport (pilihan). Markah PAJSK jawatan dipaparkan dalam senarai.",
        langkah: [
          "Semak Unit Kokurikulum.",
          "Pilih sumber: Ahli Unit atau Semua Murid, kemudian cari nama / kelas / No. KP.",
          "Pilih Jawatan (contoh: Pengerusi – 10 markah).",
          "Tekan Pilih Gambar untuk gambar murid (pilihan).",
          "Isi Catatan Tambahan jika perlu dan tekan Simpan Jawatankuasa.",
          "Ulang untuk setiap jawatan."
        ]
      }
    ]
  },
  {
    id: "ekstra",
    title: "Ekstra Kurikulum",
    short: "Ekstra",
    icon: "sparkle",
    pengguna: "Penyelaras / Guru Bertugas",
    ringkasan:
      "Daftar dan urus penglibatan khas murid seperti Pengawas, Pembaca Ikrar, PRS dan Pengawas PSS. Penglibatan dikira dalam PAJSK.",
    steps: [
      {
        image: "26-ekstra-senarai.jpg",
        title: "Senarai Aktiviti Khas",
        penerangan:
          "Kad ringkasan menunjukkan bilangan aktiviti khas, jumlah murid dan status modul. Setiap aktiviti dipaparkan sebagai kad.",
        langkah: [
          "Buka Menu ☰ → Ekstra Kurikulum.",
          "Gunakan carian atau penapis kategori (Perkhidmatan Sekolah, Anugerah Khas, dll.).",
          "Tekan ikon pensel untuk edit, tong sampah untuk padam.",
          "Tekan + Daftar Ekstra Kurikulum untuk aktiviti baharu.",
          "Tekan Urus / Daftar Murid untuk menambah ahli."
        ]
      },
      {
        image: "27-ekstra-urus.jpg",
        title: "Urus Aktiviti",
        penerangan:
          "Panel aktiviti memaparkan guru penasihat, tempat dan jumlah ahli terdaftar. Bahagian 1 untuk Daftar Murid (Pukal).",
        langkah: [
          "Tekan Cetak Senarai untuk mencetak senarai ahli.",
          "Pada Daftar Murid (Pukal), tapis Tingkatan / Tahun dan Kelas.",
          "Cari murid melalui nama atau No. KP."
        ]
      },
      {
        image: "28-ekstra-daftar-pukal.jpg",
        title: "Daftar Murid Secara Pukal",
        penerangan:
          "Tandakan beberapa murid sekaligus dan tetapkan peranan / jawatan mereka.",
        langkah: [
          "Isi Peranan / Jawatan Ditetapkan (contoh: Pengawas).",
          "Tandakan bulatan di sebelah nama murid (atau Pilih Semua).",
          "Tekan Daftarkan Murid Terpilih (Pukal).",
          "Atau tekan Daftar Seluruh Murid Ditapis untuk semua murid dalam tapisan.",
          "Semak hasilnya di bahagian 2. Senarai Ahli Terdaftar."
        ]
      }
    ]
  },
  {
    id: "pencapaian-murid",
    title: "Pencapaian Murid",
    short: "Pencapaian",
    icon: "trophy",
    pengguna: "Semua Guru",
    ringkasan:
      "Profil kokurikulum menyeluruh setiap murid (pencapaian, penglibatan, jawatan, kehadiran & ekstra kurikulum) serta rumusan mengikut unit.",
    steps: [
      {
        image: "29-pencapaian-profil.jpg",
        title: "Profil Murid",
        penerangan:
          "Kad ringkasan: jumlah murid, pencapaian / pingat, penglibatan program, jawatan dilantik dan ekstra kurikulum.",
        langkah: [
          "Buka Menu ☰ → Pencapaian Murid → Pencapaian.",
          "Pastikan tab Profil Murid dipilih.",
          "Tekan Rekod Pencapaian untuk merekod kejayaan murid."
        ]
      },
      {
        image: "30-pencapaian-rekod.jpg",
        title: "Rekod Pencapaian & Anugerah",
        penerangan:
          "Borang untuk merekod pertandingan, pingat atau kedudukan kokurikulum murid secara individu.",
        langkah: [
          "Taip nama atau No. KP murid dan pilih dari senarai.",
          "Isi Nama Pertandingan / Program.",
          "Pilih Kategori, Peringkat Pertandingan dan Kedudukan / Pencapaian.",
          "Tetapkan Tarikh, Tempat dan Penganjur.",
          "Tekan Simpan Rekod Pencapaian."
        ]
      },
      {
        image: "31-pencapaian-tapis.jpg",
        title: "Tapis & Cari Murid",
        penerangan:
          "Penapis rekod murid mengikut Tingkatan, Kelas, Nama atau No. KP. Tab Terbaik Keseluruhan menyenaraikan murid dengan markah tertinggi.",
        langkah: [
          "Pilih Tahun / Tingkatan dan Kelas.",
          "Pilih nama murid atau taip No. KP di kotak Cari.",
          "Tukar tab: Semua Murid, Terbaik Keseluruhan, dll.",
          "Tekan nama murid untuk melihat profil penuh."
        ]
      },
      {
        image: "32-pencapaian-rumusan.jpg",
        title: "Rumusan Unit",
        penerangan:
          "Rumusan bagi unit terpilih: jumlah ahli, purata kehadiran, bilangan pingat dan peringkat tertinggi.",
        langkah: [
          "Tekan tab Rumusan Unit (atau Menu → Pencapaian Murid → Rumusan Pencapaian).",
          "Tatal ke bawah ke Penapis Rumusan."
        ]
      },
      {
        image: "33-pencapaian-rumusan-tapis.jpg",
        title: "Penapis Rumusan & Cetak",
        penerangan: "Pilih unit untuk menjana senarai ahli lengkap dengan rumusan pencapaian.",
        langkah: [
          "Pilih Unit Kokurikulum.",
          "Tapis Tingkatan, Kelas atau cari nama.",
          "Tekan Cetak Rumusan A4 (di atas penapis) untuk laporan bercetak."
        ]
      }
    ]
  },
  {
    id: "pencapaian-sekolah",
    title: "Pencapaian Sekolah",
    short: "Sekolah",
    icon: "school",
    pengguna: "Penyelaras / Pentadbir",
    ringkasan:
      "Rumusan keseluruhan kejayaan sekolah: pingat emas, perak, gangsa, jumlah peserta dan program mengikut peringkat.",
    steps: [
      {
        image: "34-sekolah-pingat.jpg",
        title: "Pencapaian & Pingat Sekolah",
        penerangan:
          "Kad Johan / Emas, Naib Johan / Perak, Ketiga / Gangsa, Saguhati / Khas dan Jumlah Peserta dikira automatik daripada laporan program.",
        langkah: [
          "Buka Menu ☰ → Pencapaian Sekolah.",
          "Tekan Muat Semula untuk data terkini.",
          "Tekan Cetak Laporan A4 untuk laporan pencapaian sekolah."
        ]
      },
      {
        image: "35-sekolah-tapis.jpg",
        title: "Rumusan Mengikut Peringkat & Penapis",
        penerangan:
          "Kad peringkat (Antarabangsa, Kebangsaan, Negeri, Daerah/PPD, Zon/Sekolah) dan senarai program yang boleh ditapis.",
        langkah: [
          "Tekan kad peringkat untuk menapis dengan pantas.",
          "Atau pilih Peringkat Pertandingan, Kategori Unit dan Status Kejayaan.",
          "Gunakan Carian Bebas untuk nama program / tempat.",
          "Tukar paparan senarai atau grid; Set Semula untuk kosongkan penapis."
        ]
      }
    ]
  },
  {
    id: "admin",
    title: "Pengurusan & Admin",
    short: "Admin",
    icon: "settings",
    pengguna: "Pentadbir / Penyelaras",
    ringkasan:
      "Tetapan awal sistem: profil sekolah, tema & logo, data murid, pendaftaran unit, data unit dan data guru. Lakukan sekali pada awal sesi.",
    steps: [
      {
        image: "36-admin-setup.jpg",
        title: "Setup Sistem: Profil Sekolah",
        penerangan:
          "Tab utama Setup Sistem mengandungi sub-tab: Profil Sekolah, Modul PPIkeBM, Peringkat Program, Pencapaian Murid, Jawatan & Markah, Bilangan Perjumpaan dan Singkatan Tingkatan.",
        langkah: [
          "Buka Menu ☰ → Pengurusan & Admin.",
          "Pada Profil Sekolah, semak Nama Sekolah (dikunci dari Master Sheet).",
          "Kemas kini Sesi dan Alamat sekolah.",
          "Leret sub-tab ke kanan untuk menetapkan Modul PPIkeBM, Peringkat, Jawatan & Markah serta Bilangan Perjumpaan.",
          "Tekan Simpan selepas setiap perubahan."
        ],
        tip: "Tetapan Jawatan & Markah dan Peringkat Program menentukan pengiraan markah PAJSK."
      },
      {
        image: "37-admin-tema-logo.jpg",
        title: "Tema Warna & Logo Sekolah",
        penerangan: "Pilih warna rasmi sistem dan muat naik logo sekolah untuk laporan A4.",
        langkah: [
          "Tatal ke bawah dalam Profil Sekolah.",
          "Pilih salah satu Warna Rasmi atau masukkan kod warna tersuai.",
          "Pada Penjenamaan Portal & Logo, tekan Klik untuk muat naik dan pilih fail logo (PNG disyorkan).",
          "Semak Prebiu Semasa dan simpan."
        ]
      },
      {
        image: "38-admin-data-murid.jpg",
        title: "Data Murid",
        penerangan: "Senarai murid mengikut tingkatan. Data boleh diimport secara pukal dari Excel.",
        langkah: [
          "Tekan tab Data Murid.",
          "Tekan Templat Excel untuk muat turun templat.",
          "Isi templat dan tekan Import Excel untuk memuat naik.",
          "Tekan + Tambah untuk menambah murid seorang demi seorang.",
          "Kosongkan Data hanya digunakan untuk memulakan sesi baharu (tidak boleh diundur)."
        ],
        tip: "Pastikan No. KP murid betul kerana ia digunakan sebagai ID unik dalam semua modul."
      },
      {
        image: "39-admin-daftar-unit.jpg",
        title: "Daftar Unit (Pendaftaran Murid)",
        penerangan:
          "Rekod pendaftaran unit setiap murid (Badan Beruniform, Kelab, Sukan, Rumah Sukan).",
        langkah: [
          "Tekan tab Daftar Unit.",
          "Tekan Segerak Data Induk untuk menarik data terkini.",
          "Tekan Urus Koko untuk menetapkan unit murid, atau Templat Excel untuk import pukal.",
          "Gunakan carian dan penapis unit untuk menyemak pendaftaran."
        ]
      },
      {
        image: "40-admin-data-unit.jpg",
        title: "Data Unit",
        penerangan: "Senarai semua unit kokurikulum mengikut kategori (BB, KP, SP, RS).",
        langkah: [
          "Tekan tab Data Unit.",
          "Tapis mengikut kategori menggunakan butang berwarna.",
          "Tekan + Tambah untuk unit baharu; ikon pensel untuk edit; tong sampah untuk padam.",
          "Tekan Segerak Dari Pendaftaran untuk menjana unit daripada data pendaftaran murid."
        ]
      },
      {
        image: "41-admin-data-guru.jpg",
        title: "Data Guru Penasihat",
        penerangan: "Senarai guru penasihat yang akan dipaparkan dalam borang laporan & program.",
        langkah: [
          "Tekan tab Data Guru.",
          "Tekan + Tambah Guru untuk guru baharu.",
          "Atau muat turun Templat Excel, isi, dan tekan Import Excel."
        ]
      }
    ]
  }
]

export const PANDUAN_JUMLAH_LANGKAH = PANDUAN_MODUL.reduce((n, m) => n + m.steps.length, 0)
