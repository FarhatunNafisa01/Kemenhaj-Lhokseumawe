import hero1 from "../assets/Haji-reguler.jpeg";
import hero2 from "../assets/pendaftaran.jpeg";
import hero3 from "../assets/permohonan.jpeg";

export const LAYANAN = [
  {
    id: "haji-reguler",
    nama: "Pendaftaran Haji Reguler",
    gambar: hero1, // ← tambahin ini
    deskripsi: "Layanan pendaftaran bagi calon jamaah haji reguler yang baru pertama kali mendaftar.",
    persyaratan: [
      "Minimal berusia 12 tahun",
      "Fotocopy KTP (KIA bagi yang belum memiliki KTP)",
      "Fotocopy Akte Kelahiran / Buku Nikah / Ijazah",
      "Fotocopy Kartu Keluarga",
      "Fotocopy Buku tabungan haji atas nama yang bersangkutan",
    ],
    prosedur: [
      "Membuka rekening tabungan haji di bank penerima setoran",
      "Datang ke kantor layanan dengan membawa dokumen persyaratan",
      "Petugas memeriksa kelengkapan berkas",
      "Verifikasi data dan foto biometrik dibantu petugas",
      "Surat Pendaftaran Haji (SPH) diterbitkan dan nomor porsi keluar",
    ],
    waktu: "1 (satu) hari kerja",
    biaya: "Gratis, tidak dipungut biaya",
    produk: "Surat Pendaftaran Haji (SPH) & Nomor Porsi",
  },
  {
    id: "gabung-mahram",
    nama: "Permohonan Penggabungan Mahram dan Pendamping Lansia",
    gambar: hero3, // ← tambahin ini
    deskripsi: "Kami berkomitmen memberikan pelayanan yang cepat, mudah, transparan, dan profesional sesuai standar yang telah ditetapkan.",
    persyaratanGrup: [
      {
        judul: "Penggabungan Mahram",
        items: [
          "Surat permohonan kepada Kepala Kantor Kementerian Haji dan Umrah",
          "Fotocopy bukti pelunasan dari jemaah lunas tahap I",
          "Fotocopy bukti setoran awal & SPH",
          "Fotocopy KTP dan KK",
          "Fotocopy buku nikah yang dilegalisir (suami/istri)",
          "Fotocopy akta kelahiran yang dilegalisir sesuai ketentuan",
        ],
      },
      {
        judul: "Pendamping Lansia",
        items: [
          "Surat permohonan kepada Kepala Kantor Kementerian Haji dan Umrah",
          "Fotocopy bukti pelunasan dari jemaah lunas tahap I",
          "Fotocopy bukti setoran awal & SPH",
          "Fotocopy KTP dan KK",
          "Fotocopy dokumen hubungan keluarga sesuai ketentuan (akta kelahiran/buku nikah) yang telah dilegalisir",
        ],
      },
    ],
    prosedur: [
      "Pemohon datang ke kantor layanan",
      "Petugas menerima dan memeriksa kelengkapan berkas",
      "Berkas diverifikasi sesuai ketentuan",
      "Permohonan diproses oleh petugas",
      "Surat Pengantar Penggabungan Mahram/Pendamping Lansia diterbitkan",
    ],
    waktu: "1 (satu) hari kerja",
    biaya: "Gratis, tidak dipungut biaya",
    produk: "Surat Pengantar Penggabungan Mahram/Pendamping Lansia",
  },
  {
    id: "umrah",
    nama: "Pendaftaran Umrah",
    gambar: hero2, // ← tambahin ini
    deskripsi: "Layanan informasi dan verifikasi dokumen bagi calon jamaah umrah.",
    persyaratan: [
      "Paspor aktif minimal 8 bulan sebelum keberangkatan",
      "Fotocopy KTP dan Kartu Keluarga",
      "Surat vaksinasi meningitis",
      "Bukti pendaftaran pada travel/PPIU terdaftar",
    ],
    prosedur: [
      "Pemohon mengisi formulir data diri",
      "Petugas memeriksa keabsahan dokumen travel/PPIU",
      "Verifikasi paspor dan surat vaksinasi",
      "Data tercatat dalam sistem layanan umrah",
    ],
    waktu: "1 (satu) hari kerja",
    biaya: "Gratis, tidak dipungut biaya",
    produk: "Tanda Terima Verifikasi Dokumen Umrah",
  },
];