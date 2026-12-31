'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { Poppins } from 'next/font/google';
import FeedbackForm from './FeedbackForm';

const fraunces = Poppins({ subsets: ['latin'], weight: ['500', '600', '700'], style: ['normal', 'italic'], variable: '--font-fraunces' });
const inter = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter' });

const INK = '#0B2B24';
const BRASS = '#C08829';
const BRASS_SOFT = '#DDB169';
const CREAM = '#FBF9F4';
const EMERALD = '#1F6B4F';
const STEEL = '#2A6C93';
const CLAY = '#9E3B32';
const PLUM = '#6B4A8A';

const layanan = [
  { label: 'IGD 24 Jam', desc: 'Respon cepat untuk kondisi darurat, siaga sepanjang hari.', icon: 'M12 2v20M2 12h20', color: CLAY },
  { label: 'Persalinan 24 Jam', desc: 'Layanan ibu & bayi dengan ruang perinatologi.', icon: 'M12 21c-4-3-7-6.5-7-10a7 7 0 0 1 14 0c0 3.5-3 7-7 10Z', color: BRASS },
  { label: 'Laboratorium 24 Jam', desc: 'Pemeriksaan penunjang cepat dan akurat.', icon: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3', color: STEEL },
  { label: 'Radiologi 24 Jam', desc: 'Pencitraan medis untuk diagnosis yang tepat.', icon: 'M12 2a10 10 0 1 0 10 10M12 6a6 6 0 1 0 6 6M12 12l6-6', color: EMERALD },
  { label: 'Farmasi 24 Jam', desc: 'Termasuk Sehat Ekspres — obat diantar ke rumah.', icon: 'M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7ZM8 8l8 8', color: STEEL },
  { label: 'Klinik Spesialis', desc: 'Penyakit Dalam, Anak, Kandungan, Bedah, dan lainnya.', icon: 'M4.5 9.5v3a7.5 7.5 0 0 0 15 0v-3M8 4v3M16 4v3M12 20v-2.5', color: EMERALD },
];

const faktaCepat = [
  { angka: '10+', label: 'Tahun melayani Pasirian' },
  { angka: '24', label: 'Jam siaga, setiap hari' },
  { angka: '6', label: 'Layanan utama tersedia' },
];

const sejarahRS = [
  { tahun: '2015', judul: 'Perda Pendirian', desc: 'Perda Kabupaten Lumajang No. 4/2015 menetapkan Susunan Organisasi dan Tata Kerja RSUD Pasirian, dikembangkan dari Puskesmas Pasirian.', color: STEEL },
  { tahun: '2016', judul: 'Direktur Pertama', desc: 'Perbup No. 17/2016 menetapkan dr. Wawan Arwijanto sebagai direktur pertama, dilantik 17 Juni 2016.', color: EMERALD },
  { tahun: '2017', judul: 'Resmi Beroperasi', desc: 'RSUD Pasirian mulai melayani masyarakat sejak 15 Agustus 2017, dengan izin operasional dari Bupati Lumajang.', color: BRASS },
  { tahun: '2018', judul: 'Jadi UPT Dinkes', desc: 'Perbup No. 67/2018 menetapkan RSUD Pasirian sebagai UPT Dinas Kesehatan Kabupaten Lumajang, memperkuat akuntabilitas layanan.', color: PLUM },
  { tahun: '2021', judul: 'Berstatus BLUD', desc: 'Perbup No. 87/2021 menetapkan status Badan Layanan Umum Daerah, memberi keleluasaan pengelolaan keuangan.', color: STEEL },
  { tahun: '2022', judul: 'Naik Kelas C', desc: 'Izin operasional diperpanjang dan status naik menjadi Kelas C lewat sistem OSS pada 4 Maret 2022, berlaku 5 tahun.', color: CLAY },
];

const visiMisi = {
  visi: 'Mewujudkan masyarakat Lumajang yang berdaya saing, sejahtera, dan bermartabat.',
  misi: 'Memenuhi kebutuhan layanan kesehatan dasar untuk mendorong masyarakat yang lebih sejahtera dan mandiri.',
};

const legalitas = [
  'Izin operasional resmi dari Bupati Lumajang sejak 15 Agustus 2017',
  'UPT Dinas Kesehatan Kabupaten Lumajang sejak 2018',
  'Berstatus Badan Layanan Umum Daerah (BLUD) sejak 2021',
  'Terakreditasi Kelas C, diperpanjang via OSS pada 4 Maret 2022',
];

const kepemimpinan = {
  nama: 'dr. Mohammad Zainul Arifin',
  jabatan: 'Direktur RSUD Pasirian',
  sejak: 'Menjabat sejak Mei 2026',
};

const klinikSpesialis = [
  { klinik: 'Klinik Anak', dokter: [{ nama: 'dr. Nurul Yudhi, Sp.A', aktif: true }, { nama: 'dr. Wigit K, Sp.A', aktif: true }] },
  { klinik: 'Klinik Bedah', dokter: [{ nama: 'dr. Arry Setyo D, Sp.B', aktif: true }, { nama: 'dr. Hendra S, Sp.B', aktif: true }] },
  { klinik: 'Klinik Obgyn', dokter: [{ nama: 'dr. Elvi W, Sp.OG', aktif: true }, { nama: 'dr. Ryan I, Sp.OG', aktif: true }] },
  { klinik: 'Klinik Penyakit Dalam', dokter: [{ nama: 'dr. Endra G, Sp.PD', aktif: true }, { nama: 'dr. Wiryawan P, Sp.PD', aktif: true }] },
  { klinik: 'Klinik Gigi Umum & Prostodonti', dokter: [{ nama: 'drg. Agung H, Sp.Pros', aktif: true }, { nama: 'drg. Reza H, S.KG', aktif: true }] },
  { klinik: 'Klinik Paru', dokter: [{ nama: 'dr. T.S Budi Satrio, Sp.P', aktif: true }] },
  { klinik: 'Klinik Orthopedi', dokter: [{ nama: 'dr. Rosihan E, Sp.OT', aktif: true }] },
  { klinik: 'Pelayanan Anestesi', dokter: [{ nama: 'dr. Doni T, Sp.An', aktif: true }, { nama: 'dr. Ardhani, Sp.An', aktif: true }] },
  { klinik: 'Pelayanan Radiologi', dokter: [{ nama: 'dr. Trilia, Sp.Rad', aktif: true }] },
  { klinik: 'Pelayanan Laboratorium', dokter: [{ nama: 'dr. Dwita Riadini, Sp.PK', aktif: true }] },
];

const kategoriLayanan = [
  {
    nama: 'Rawat Jalan',
    color: PLUM,
    items: ['Poliklinik', 'Bedah', 'Penyakit Dalam', 'Anak', 'Obstetri & Ginekologi', 'Paru', 'Gigi & Prostodonti', 'Orthopedi & Traumatologi', 'Fisioterapi', 'Gizi'],
  },
  {
    nama: 'Rawat Inap',
    color: BRASS,
    items: ['Kelas I', 'Kelas II', 'Kelas III', 'Isolasi', 'Perawatan Obgyn', 'Neonatologi'],
  },
  {
    nama: 'Kegawatan & Tindakan',
    color: CLAY,
    items: ['IGD', 'PONEK', 'Kamar Operasi (OK)', 'R. Bersalin (VK)'],
  },
  {
    nama: 'Penunjang',
    color: STEEL,
    items: ['Farmasi', 'Gizi', 'Radiologi', 'Laboratorium', 'Pemulasaran Jenazah', 'Ambulance', 'IPSRS'],
  },
];


const ruangRawatInap = [
  { nama: 'Mutiara', kelas: 'VIP', tt: 9, terisi: null, kosong: null, color: BRASS },
  { nama: 'Berlian', kelas: 'Kelas I', tt: 12, terisi: null, kosong: null, color: STEEL },
  { nama: 'Zamrud', kelas: 'Kelas II', tt: 18, terisi: null, kosong: null, color: EMERALD },
  { nama: 'Shapire', kelas: 'Kelas III', tt: 24, terisi: null, kosong: null, color: PLUM },
  { nama: 'ICU', kelas: 'Intensif', tt: 7, terisi: null, kosong: null, color: CLAY },
  { nama: 'PICU', kelas: 'Intensif', tt: 1, terisi: null, kosong: null, color: CLAY },
  { nama: 'NICU', kelas: 'Intensif', tt: 3, terisi: null, kosong: null, color: CLAY },
  { nama: 'Neonatologi', kelas: 'Kelas III', tt: 16, terisi: null, kosong: null, color: PLUM },
  { nama: 'Permata', kelas: 'Kelas III', tt: 10, terisi: null, kosong: null, color: PLUM },
];

const kapasitasIgd = [
  { ruang: 'Triase', tt: 7 },
  { ruang: 'Isolasi', tt: 2 },
  { ruang: 'Ponek', tt: 2 },
  { ruang: 'Transit', tt: 2 },
];

const jamPelayanan = [
  { layanan: 'IGD', jam: '24 Jam, setiap hari termasuk libur', nonstop: true, color: CLAY },
  { layanan: 'Rawat Inap', jam: '24 Jam, setiap hari', nonstop: true, color: PLUM },
  { layanan: 'Laboratorium', jam: '24 Jam, setiap hari', nonstop: true, color: STEEL },
  { layanan: 'Radiologi', jam: '24 Jam, setiap hari', nonstop: true, color: EMERALD },
  { layanan: 'Farmasi & Sehat Ekspres', jam: '24 Jam, setiap hari', nonstop: true, color: STEEL },
  { layanan: 'Pendaftaran & Loket Rawat Jalan', jam: 'Senin–Jumat, 08.00–14.30', nonstop: false, color: BRASS },
  { layanan: 'Poliklinik Spesialis', jam: 'Senin–Jumat, sesuai jadwal dokter', nonstop: false, color: EMERALD },
];

const ALAMAT_LENGKAP = 'RSUD Pasirian, Jl. Raya Pasirian No. 225A, Kebonan, Pasirian, Lumajang 67372';
const GOOGLE_MAPS_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(ALAMAT_LENGKAP)}&output=embed`;
const GOOGLE_PLACE_ID = 'ChIJE_tuvUhp1i0RIpFhHjwQThY';
const GOOGLE_MAPS_LINK = `https://www.google.com/maps/place/?q=place_id:${GOOGLE_PLACE_ID}`;
const GOOGLE_REVIEW_LINK = `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`;

const IKM_DATA = {
  periode: 'Semester I Tahun 2026',
  kpk: { skor: '83.85', kategori: 'B (Baik)' },
  menpanRb: { skor: '81,48', kategori: 'B (Baik)' },
};

const SKM_LAYANAN_TERCAKUP = [
  'Instalasi Gawat Darurat',
  'Instalasi Farmasi',
  'Rawat Jalan',
  'Pemulasaran Jenazah',
  'Rawat Inap',
  'Instalasi Gizi',
  'Kamar Operasi',
  'Laboratorium',
  'Pendaftaran Rawat Jalan',
  'Unit Pencucian dan Sterilisasi',
  'Intensive Care Unit (ICU)',
  'Ambulance',
  'Neonatologi',
  'Transfusi/Donor Darah',
  'Radiologi',
  'Pendaftaran Pasien Rawat Inap',
];

const SKM_ONLINE_LINK = 'https://skm.go.id/share/instansi/9eb408d7-7a3e-4d5d-921d-ca3005d258b2/2';
const SKM_WA_PENDAFTARAN = '6281358768216';
const SKM_INFO_LAYANAN_TELP = '(0334) 5761044';
const SKM_SOSMED = {
  website: 'rsudpasirian.lumajangkab.go.id',
  email: 'rsud.pasirian@gmail.com',
  facebook: 'Rsud Pasirian Lumajang',
  instagram: '@rsud_pasirian',
};

const panduanJknMobile = [
  { langkah: 1, judul: 'Buka Aplikasi', gambar: '/1.png', desc: 'Belum punya akun? Tekan "Daftar". Jika sudah punya akun, langsung ke langkah "Masuk".' },
  { langkah: 2, judul: 'Isi Data Pendaftaran', gambar: '/2.png', desc: 'Isi NIK, nama lengkap, tanggal lahir, dan captcha, lalu tekan "Verifikasi Data".' },
  { langkah: 3, judul: 'Tekan Masuk', gambar: '/3.png', desc: 'Kembali ke halaman awal, lalu tekan tombol "Masuk" untuk login ke akun Anda.' },
  { langkah: 4, judul: 'Login Akun', gambar: '/4.png', desc: 'Isi NIK, password Mobile JKN, dan captcha, lalu tekan "Masuk".' },
  { langkah: 5, judul: 'Ambil Antrean', gambar: '/5.png', desc: 'Pada halaman utama, tekan tombol "Ambil Antrean" di bagian Antrean Online.' },
  { langkah: 6, judul: 'Pilih Jenis Antrean', gambar: '/6.png', desc: 'Pilih "Faskes Rujukan Tingkat Lanjut" karena RSUD Pasirian adalah faskes rujukan.' },
  { langkah: 7, judul: 'Pilih RSUD Pasirian', gambar: '/7.png', desc: 'Pada daftar rujukan yang tersedia, tekan "Ambil Antrean" di RSUD Pasirian Lumajang.' },
  { langkah: 8, judul: 'Pilih Tanggal & Dokter', gambar: '/8.png', desc: 'Periksa info rujukan, pilih tanggal kunjungan dan dokter, lalu tekan "Daftar pelayanan".' },
  { langkah: 9, judul: 'Antrean Berhasil', gambar: '/9.png', desc: 'Nomor antrean poliklinik dan kode booking Anda muncul. Simpan untuk ditunjukkan saat datang.' },
];

const daftarDokter = [
  { nama: 'dr. Hendra Setiawan, Sp.B', foto: '/dokter/dr-HendraSetiawan.jpg', noSTR: '3511101421003158', noSIP: '25.1/SIP-DS.35.08/VIII/2021', poli: 'Poli Spesialis Bedah' },
  { nama: 'dr. Arry Setyo Dharma, Sp.B', foto: '/dokter/dr-ArrySetyoDharma.jpg', noSTR: '73.1.1.101.2.17.100287', noSIP: '40.1/SIP-DS.35.08/IV/2022', poli: 'Poli Spesialis Bedah' },
  { nama: 'dr. Rosihan Effendi, Sp.OT', foto: '/dokter/dr-RosihanEffendi.jpg', noSTR: '3311103421110355', noSIP: '43.1/SIP-DS.35.08/X/2021', poli: 'Poli Spesialis Ortopedi & Traumatologi' },
  { nama: 'dr. Trisasongko Budisatrio, Sp.P', foto: '/dokter/dr-TrisasongkoBudisatrio.jpg', noSTR: '3511604317047475', noSIP: '503/345.1.1/427.59/SIPDS-3508/II/2023', poli: 'Poli Spesialis Paru' },
  { nama: 'dr. Wiryawan Pradipto, Sp.Pd', foto: '/dokter/dr-WiryawanPradipto.jpg', noSTR: '3511401422094134', noSIP: '503/155.1.1/427.59/SIPDS-3508/XII/2022', poli: 'Poli Spesialis Penyakit Dalam' },
  { nama: 'dr. Endra Gunawan, Sp.Pd', foto: '/dokter/dr-EndraGunawan.jpg', noSTR: '3511401421075514', noSIP: '59.1/SIP-DS.3508/XI/2021', poli: 'Poli Spesialis Penyakit Dalam' },
  { nama: 'dr. Elvi Widiastuti, Sp.OG', foto: '/dokter/dr-ElviWidiastuti.jpg', noSTR: '1621301522016477', noSIP: '503/041.1.2/427.59/SIPDS-3508/I/2023', poli: 'Poli Spesialis Kandungan' },
  { nama: 'dr. Ryan Ishak, Sp.OG', foto: '/dokter/dr-RyanIshak.jpg', noSTR: '7111301321151356', noSIP: '61.2/SIP-DS.35.08/XI/2021', poli: 'Poli Spesialis Kandungan' },
  { nama: 'dr. Agung Hardianto, Sp.Pros', foto: '/dokter/dr-AgungHardianto.jpg', noSTR: '3512501321047436', noSIP: '30.1/SIP-DS.35.08/VIII/2021', poli: 'Poli Spesialis Gigi Tiruan' },
  { nama: 'dr. Nurul Yudhi Prihastuy, Sp.A', foto: '/dokter/dr-NurulYudhiPrihastuy.jpg', noSTR: '3521201317026057', noSIP: '36.1/SIP-DS.35.08.IV/2022', poli: 'Poli Spesialis Anak' },
  { nama: 'dr. Niken Dumilah', foto: '/dokter/dr-NikenDumilah.jpg', noSTR: 'VK00001264912538', noSIP: 'MR35082502007935', poli: 'Dokter VCT' },
  { nama: 'dr. Trilia Kurniati, Sp.Rad', foto: '/dokter/dr-TriliaKurniati.jpg', noSTR: '3521503421047490', noSIP: '55.1/SIP-DS.35.38/XI/2021', poli: 'Radiologi' },
  { nama: 'dr. Donny Tilon, Sp.An', foto: '/dokter/dr-DonnyTilon.jpg', noSTR: '3511501422047531', noSIP: '503/014.1/427.59/SIP-DokterSpesialis-3508/X/2022', poli: 'Dokter Spesialis Anestesi' },
];

function BedIcon({ color }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M2 18v-6a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v2M2 18v3M2 18h20v3M13 12h7a2 2 0 0 1 2 2v4M6 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
    </svg>
  );
}

function ServiceIcon({ d, color }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0">
      <path d={d} />
    </svg>
  );
}

function QuoteIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M9.5 6C6.5 7.2 4.8 9.6 4.8 12.7c0 2.3 1.4 3.8 3.3 3.8 1.7 0 3-1.3 3-3 0-1.6-1.1-2.8-2.6-2.9.3-1.4 1.5-2.6 3-3.2L9.5 6Zm9 0c-3 1.2-4.7 3.6-4.7 6.7 0 2.3 1.4 3.8 3.3 3.8 1.7 0 3-1.3 3-3 0-1.6-1.1-2.8-2.6-2.9.3-1.4 1.5-2.6 3-3.2L18.5 6Z" />
    </svg>
  );
}

function LeaderIcon({ color, className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" />
      <path d="M12 4.5V2.5M9 3.2l.6 1.8M15 3.2l-.6 1.8" />
    </svg>
  );
}

function DoctorIcon({ className = 'w-4.5 h-4.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M6 3v6a4 4 0 0 0 8 0V3M6 3H4.5M14 3h1.5" />
      <circle cx="19" cy="14" r="2" />
      <path d="M19 9v3M10 13v2a5 5 0 0 0 5 5h.5" />
    </svg>
  );
}

function SemeruRidge({ tone = INK, bg = 'transparent', flip = false, className = '' }) {
  return (
    <div className={`w-full leading-0 ${flip ? 'rotate-180' : ''} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="w-full h-8.5 sm:h-11.5">
        <rect width="1200" height="60" fill={bg} />
        <path
          d="M0,60 L0,44 L140,26 L210,38 L300,10 L340,22 L430,4 L470,20 L560,30 L640,14 L700,32 L780,24 L860,40 L960,20 L1040,34 L1120,12 L1200,30 L1200,60 Z"
          fill={tone}
        />
      </svg>
    </div>
  );
}

const NAV_ITEMS = [
  { id: 'tentang', label: 'Tentang' },
  {
    label: 'Info Layanan',
    children: [
      { id: 'layanan', label: 'Layanan' },
      { id: 'jam-pelayanan', label: 'Jam Pelayanan' },
    ],
  },
  {
    label: 'Dokter',
    children: [
      { id: 'dokter', label: 'Jadwal Dokter' },
      { id: 'profil-dokter', label: 'Profil Dokter' },
    ],
  },
  { id: 'testimoni', label: 'Testimoni' },
  { id: 'panduan-jkn', label: 'Panduan JKN' },
  { id: 'ikm', label: 'Survei & IKM' },
  { id: 'kontak', label: 'Kontak' },
];

function flattenNavItems(items) {
  return items.flatMap((item) => (item.children ? item.children : [item]));
}

const FLAT_NAV_ITEMS = flattenNavItems(NAV_ITEMS);

const WA_NOMOR_UMUM = '6285230703508';
const MOBILE_JKN_LINK = 'https://play.google.com/store/apps/details?id=app.bpjs.mobile';

const NAMA_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

function formatTanggalIndo(isoDate) {
  if (!isoDate) return '';
  const [tahun, bulan, tanggal] = isoDate.split('-');
  const namaBulan = NAMA_BULAN[parseInt(bulan, 10) - 1] || '';
  return `${parseInt(tanggal, 10)} ${namaBulan} ${tahun}`;
}

function getKelasColor(kelas) {
  const map = {
    Intensif: CLAY,
    VIP: BRASS,
    'Kelas I': STEEL,
    'Kelas II': EMERALD,
    'Kelas III': PLUM,
  };
  return map[kelas] || STEEL;
}

const URUTAN_KELAS = ['Intensif', 'VIP', 'Kelas I', 'Kelas II', 'Kelas III'];

function kelompokkanKapasitasPerKelas(rooms) {
  const grup = {};
  rooms.forEach((r) => {
    if (!grup[r.kelas]) grup[r.kelas] = { kelas: r.kelas, tt: 0, terisi: 0, kosong: 0, color: r.color, adaDetail: true };
    grup[r.kelas].tt += r.tt || 0;
    if (typeof r.terisi === 'number') grup[r.kelas].terisi += r.terisi;
    else grup[r.kelas].adaDetail = false;
    if (typeof r.kosong === 'number') grup[r.kelas].kosong += r.kosong;
    else grup[r.kelas].adaDetail = false;
  });
  const hasil = Object.values(grup);
  hasil.sort((a, b) => {
    const ia = URUTAN_KELAS.indexOf(a.kelas);
    const ib = URUTAN_KELAS.indexOf(b.kelas);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });
  return hasil;
}

const FORM_KOSONG = {
  tanggalKontrol: '',
  nomorRM: '',
  nik: '',
  namaLengkap: '',
  tempatLahir: '',
  tanggalLahir: '',
  alamat: '',
  telp: '',
  namaIbu: '',
  poliTujuan: '',
};

const POLI_ALIAS_WA = {
  'Dokter VCT': 'Kristal',
};

function labelPoliUntukWA(namaPoli) {
  return POLI_ALIAS_WA[namaPoli] || namaPoli;
}

function susunPesanPendaftaran(f) {
  const baris = [
    `Format pengisian pendaftaran pasien : ${f.namaLengkap}`,
    `Tanggal kontrol/periksa : ${formatTanggalIndo(f.tanggalKontrol)}`,
    `Nomor RM  : ${f.nomorRM || '-'}`,
    `NIK KTP : ${f.nik}`,
    `Nama lengkap : ${f.namaLengkap}`,
    `Tempat & tanggal Lahir : ${f.tempatLahir}, ${formatTanggalIndo(f.tanggalLahir)}`,
    `Alamat KTP Lengkap : ${f.alamat}`,
    `No. Telp Aktif : ${f.telp}`,
    `Nama ibu kandung : ${f.namaIbu}`,
    `Poli Tujuan : ${labelPoliUntukWA(f.poliTujuan)}`,
    `Jenis Pembayaran : UMUM`,
    ``,
    `Harap membawa identitas asli saat ke Rumah Sakit.`,
  ];
  return baris.join('\n');
}

function LabeledInput({ label, error, ...props }) {
  return (
    <label className="block">
      <span className="text-[12.5px] font-semibold text-[#0B2B24]/70">{label}</span>
      <input
        {...props}
        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-[13.5px] text-[#0B2B24] outline-none focus:ring-2 transition ${
          error
            ? 'border-[#9E3B32] focus:border-[#9E3B32] focus:ring-[#9E3B32]/15'
            : 'border-[#0B2B24]/12 focus:border-[#C08829] focus:ring-[#C08829]/15'
        }`}
        style={{ colorScheme: 'light' }}
      />
      {error && <p className="text-[12px] text-[#9E3B32] mt-1.5 leading-relaxed">{error}</p>}
    </label>
  );
}

function LabeledSelect({ label, options, ...props }) {
  return (
    <label className="block">
      <span className="text-[12.5px] font-semibold text-[#0B2B24]/70">{label}</span>
      <select
        {...props}
        className="mt-1.5 w-full rounded-xl border border-[#0B2B24]/12 px-3.5 py-2.5 text-[13.5px] text-[#0B2B24] outline-none focus:border-[#C08829] focus:ring-2 focus:ring-[#C08829]/15 transition bg-white"
        style={{ colorScheme: 'light' }}
      >
        <option value="" disabled>Pilih poli tujuan</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

const daftarPoli = [
  { nama: 'Poli Spesialis Bedah', dokter: [{ nama: 'dr. Hendra Setiawan, Sp.B', hari: 'Senin-Jumat', jam: '10.00-13.00' }, { nama: 'dr. Prima Budi Prayogi, Sp.B', hari: 'Jumat', jam: '12.00-15.00' }] },
  { nama: 'Poli Spesialis Ortopedi & Traumatologi', dokter: [{ nama: 'dr. Rosihan Effendi, Sp.OT', hari: 'Senin-Jumat', jam: '09.00-12.00' }] },
  { nama: 'Poli Spesialis Paru', dokter: [{ nama: 'dr. Trisasongko Budisatrio, Sp.P', hari: 'Senin-Jumat', jam: '08.30-12.00' }] },
  { nama: 'Poli Spesialis Penyakit Dalam', dokter: [{ nama: 'dr. Wiryawan Pradipto, Sp.Pd', hari: 'Senin-Jumat', jam: '08.00-12.00' }] },
  { nama: 'Poli Spesialis Kandungan', dokter: [{ nama: 'dr. Elvi Widiastuti, Sp.OG', hari: 'Senin, Rabu, Jumat', jam: '09.00-12.00' }, { nama: 'dr. Ryan Ishak, Sp.OG', hari: 'Selasa & Kamis', jam: '10.00-13.00' }] },
  { nama: 'Poli Spesialis Gigi Tiruan', dokter: [{ nama: 'dr. Agung Hardianto, Sp.Pros', hari: 'Senin-Jumat', jam: '08.00-13.00' }] },
  { nama: 'Poli Gigi Umum', dokter: [{ nama: 'dr. Reza Hesti Augustine', hari: 'Senin-Jumat', jam: '08.00-13.00' }] },
  { nama: 'Poli Spesialis Anak', dokter: [{ nama: 'dr. Nurul Yudhi Prihastuy, Sp.A', hari: 'Senin-Jumat', jam: '08.00-09.00' }] },
  { nama: 'Dokter VCT', dokter: [{ nama: 'dr. Niken Dumilah', hari: 'Senin-Jumat', jam: 'Sesuai Jam Kerja' }] },
  { nama: 'Radiologi', dokter: [{ nama: 'dr. Trilia Kurniati, Sp.Rad', hari: 'Senin-Jumat', jam: 'Sesuai Jam Kerja' }] },
  { nama: 'Laboratorium', dokter: [{ nama: 'dr. Dwita Riadini, Sp.PK', hari: 'Senin-Jumat', jam: 'Sesuai Jam Kerja' }] },
  { nama: 'Layanan Fisioterapi', dokter: [{ nama: 'Mochamad Nursaid, A.Md', hari: 'Senin-Jumat', jam: 'Sesuai Jam Kerja' }, { nama: 'David Aryanto, A.Md.F', hari: 'Senin-Jumat', jam: 'Sesuai Jam Kerja' }] },
];

const POLI_OPTIONS = daftarPoli.map((p) => p.nama);

function tanggalMinimalDaftar() {
  const besok = new Date();
  besok.setDate(besok.getDate() + 1);
  return besok.toISOString().split('T')[0];
}

function DaftarOnlineModal({ open, onClose }) {
  const [step, setStep] = useState('pilih');
  const [form, setForm] = useState(FORM_KOSONG);

  if (!open) return null;

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep('pilih');
      setForm(FORM_KOSONG);
    }, 200);
  };

  const ubah = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const ubahHuruf = (field) => (e) => {
    const v = e.target.value.replace(/[^A-Za-zÀ-ÿ\s.,'-]/g, '');
    setForm((prev) => ({ ...prev, [field]: v }));
  };

  const ubahAngka = (field, maxLength) => (e) => {
    const v = e.target.value.replace(/[^0-9]/g, '').slice(0, maxLength);
    setForm((prev) => ({ ...prev, [field]: v }));
  };

  const batasMinimalTanggal = tanggalMinimalDaftar();
  const tanggalKontrolValid = !form.tanggalKontrol || form.tanggalKontrol >= batasMinimalTanggal;
  const namaValid = form.namaLengkap.trim().length > 0;
  const nikValid = form.nik.length === 16;
  const telpValid = form.telp.length >= 10 && form.telp.length <= 13 && form.telp.startsWith('0');

  const wajibTerisi = form.tanggalKontrol && tanggalKontrolValid && namaValid && nikValid && form.tempatLahir
    && form.tanggalLahir && form.alamat && telpValid && form.namaIbu.trim().length > 0 && form.poliTujuan;

  const kirimWhatsApp = () => {
    const pesan = susunPesanPendaftaran(form);
    const url = `https://wa.me/${WA_NOMOR_UMUM}?text=${encodeURIComponent(pesan)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    handleClose();
  };

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center px-4 py-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="daftar-online-title"
    >
      <div
        className="absolute inset-0 bg-[#0B2B24]/65 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div className="relative w-full max-w-md max-h-[88vh] overflow-y-auto bg-white rounded-[28px] shadow-[0_30px_70px_rgba(11,43,36,0.3)] ring-1 ring-[#C08829]/15 p-6 sm:p-7 animate-[fadeUp_0.25s_ease-out]">
        <button
          onClick={handleClose}
          aria-label="Tutup"
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-[#0B2B24]/50 hover:bg-[#FBF9F4] hover:text-[#0B2B24] transition"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {step === 'pilih' && (
          <>
            <span className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#C08829] bg-[#C08829]/10 rounded-full px-3 py-1.5 w-fit">
              Daftar Online
            </span>
            <h3 id="daftar-online-title" className="font-fraunces font-semibold text-2xl tracking-tight mt-3 text-[#0B2B24]">
              Anda pasien apa?
            </h3>
            <p className="text-[13.5px] text-[#0B2B24]/60 mt-1.5 leading-relaxed">
              Pilih jenis pasien untuk mengetahui cara pendaftaran yang sesuai.
            </p>

            <div className="mt-6 space-y-3.5">
              <a
                href={MOBILE_JKN_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-2xl border border-[#0B2B24]/8 p-4 hover:border-[#2A6C93]/40 hover:bg-[#2A6C93]/4 transition"
              >
                <div className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center bg-[#2A6C93]/10">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#2A6C93" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M9 12l2 2 4-4M7.8 4.2 12 2l4.2 2.2L21 5v6c0 5-3.8 8.4-9 11-5.2-2.6-9-6-9-11V5l4.8-.8Z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-fraunces font-semibold text-[15px] text-[#0B2B24]">Pasien BPJS</p>
                  <p className="text-[12.5px] text-[#0B2B24]/60 mt-0.5 leading-relaxed">
                    Pendaftaran dilakukan lewat aplikasi Mobile JKN.
                  </p>
                  <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#2A6C93] mt-2 group-hover:underline">
                    Buka Mobile JKN <span>↗</span>
                  </span>
                </div>
              </a>

              <button
                onClick={() => setStep('form-umum')}
                className="group w-full flex items-start gap-4 rounded-2xl border border-[#0B2B24]/8 p-4 hover:border-[#25D366]/50 hover:bg-[#25D366]/5 transition text-left"
              >
                <div className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center bg-[#25D366]/10">
                  <svg viewBox="0 0 24 24" fill="#25D366" className="w-5 h-5">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.29-1.38a9.87 9.87 0 0 0 4.7 1.2h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.14.82.84-3.06-.2-.32a8.19 8.19 0 0 1-1.26-4.35c0-4.53 3.69-8.22 8.24-8.22 2.2 0 4.27.86 5.83 2.42a8.16 8.16 0 0 1 2.41 5.81c0 4.53-3.69 8.23-8.23 8.23Zm4.51-6.16c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.96-.15.16-.29.18-.53.06-.25-.12-1.04-.38-1.99-1.22-.73-.66-1.23-1.46-1.37-1.71-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.24-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.36-.77-1.86-.2-.49-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.16 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.57.12.16 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.46-.6 1.66-1.17.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.28Z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-fraunces font-semibold text-[15px] text-[#0B2B24]">Pasien Umum</p>
                  <p className="text-[12.5px] text-[#0B2B24]/60 mt-0.5 leading-relaxed">
                    Isi data sekali, langsung terkirim rapi ke WhatsApp kami.
                  </p>
                  <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#25D366] mt-2 group-hover:underline">
                    Isi Formulir <span>→</span>
                  </span>
                </div>
              </button>
            </div>
          </>
        )}

        {step === 'form-umum' && (
          <>
            <button
              onClick={() => setStep('pilih')}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0B2B24]/60 hover:text-[#0B2B24] transition mb-3"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><path d="M15 18l-6-6 6-6" /></svg>
              Kembali
            </button>

            <span className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#25D366] bg-[#25D366]/10 rounded-full px-3 py-1.5 w-fit">
              Pasien Umum
            </span>
            <h3 className="font-fraunces font-semibold text-2xl tracking-tight mt-3 text-[#0B2B24]">
              Formulir Pendaftaran
            </h3>
            <p className="text-[13px] text-[#0B2B24]/60 mt-1.5 leading-relaxed">
              Isi data di bawah ini, nanti otomatis tersusun rapi dan terkirim ke WhatsApp kami.
            </p>

            <div className="mt-5 space-y-3.5">
              <LabeledInput
                label="Nama lengkap (sesuai KTP)"
                type="text"
                placeholder="Contoh: Tutuk Yekti Andayani"
                value={form.namaLengkap}
                onChange={ubahHuruf('namaLengkap')}
                maxLength={80}
              />
              <div>
                <LabeledInput
                  label="Tanggal kontrol/periksa"
                  type="date"
                  min={batasMinimalTanggal}
                  value={form.tanggalKontrol}
                  onChange={ubah('tanggalKontrol')}
                />
                {form.tanggalKontrol && !tanggalKontrolValid && (
                  <p className="text-[12px] text-[#9E3B32] mt-1.5 leading-relaxed">
                    Pendaftaran online minimal H-1 sebelum jadwal periksa. Untuk periksa hari ini, silakan datang langsung ke IGD/Poliklinik atau hubungi kami di (0334) 5761114.
                  </p>
                )}
              </div>
              <LabeledInput
                label="Nomor RM (kosongkan jika pasien baru)"
                type="text"
                inputMode="numeric"
                placeholder="Contoh: 002862"
                value={form.nomorRM}
                onChange={ubahAngka('nomorRM', 15)}
              />
              <LabeledInput
                label="NIK KTP"
                type="text"
                inputMode="numeric"
                placeholder="16 digit NIK"
                value={form.nik}
                onChange={ubahAngka('nik', 16)}
                error={form.nik && !nikValid ? `NIK harus 16 digit (saat ini ${form.nik.length} digit)` : ''}
              />
              <div className="grid grid-cols-2 gap-3">
                <LabeledInput
                  label="Tempat lahir"
                  type="text"
                  placeholder="Contoh: Lumajang"
                  value={form.tempatLahir}
                  onChange={ubahHuruf('tempatLahir')}
                />
                <LabeledInput label="Tanggal lahir" type="date" value={form.tanggalLahir} onChange={ubah('tanggalLahir')} />
              </div>
              <LabeledInput label="Alamat KTP lengkap" type="text" placeholder="Sesuai KTP" value={form.alamat} onChange={ubah('alamat')} />
              <LabeledInput
                label="No. Telp aktif"
                type="tel"
                inputMode="numeric"
                placeholder="Contoh: 0857xxxxxxx"
                value={form.telp}
                onChange={ubahAngka('telp', 13)}
                error={form.telp && !telpValid ? 'Nomor harus diawali 0 dan berjumlah 10-13 digit' : ''}
              />
              <LabeledInput label="Nama ibu kandung" type="text" value={form.namaIbu} onChange={ubahHuruf('namaIbu')} />
              <LabeledSelect label="Poli tujuan" options={POLI_OPTIONS} value={form.poliTujuan} onChange={ubah('poliTujuan')} />
            </div>

            <button
              onClick={kirimWhatsApp}
              disabled={!wajibTerisi}
              className="mt-6 w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] disabled:bg-[#0B2B24]/15 disabled:cursor-not-allowed text-white font-fraunces font-bold py-3.5 rounded-full transition"
            >
              Kirim ke WhatsApp <span>↗</span>
            </button>
            <p className="text-[11.5px] text-[#0B2B24]/45 mt-3 text-center leading-relaxed">
              Harap membawa identitas asli saat ke Rumah Sakit. Balasan dilayani jam kerja Senin–Jumat, 08.00–14.30.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

function MegaphoneIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 11v3a1 1 0 0 0 1 1h2l3.5 4V5.5L6 9.5H4a1 1 0 0 0-1 1ZM15 8a4 4 0 0 1 0 8M18 5a8 8 0 0 1 0 14" />
    </svg>
  );
}

export default function LandingPage() {
  const [daftarModalOpen, setDaftarModalOpen] = useState(false);
  const [klinikData, setKlinikData] = useState(klinikSpesialis);
  const [announcement, setAnnouncement] = useState(null);
  const [announcementLoaded, setAnnouncementLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState('tentang');
  const [ruangRawatInapData, setRuangRawatInapData] = useState(ruangRawatInap);
  const [tanggalUpdateKamar, setTanggalUpdateKamar] = useState(null);
  const headerRef = useRef(null);
  const [headerHeight, setHeaderHeight] = useState(76);
  const initialHashRef = useRef(
    typeof window !== 'undefined' ? window.location.hash.replace('#', '') : ''
  );
  const suppressObserverRef = useRef(false);
  const suppressTimeoutRef = useRef(null);

  useEffect(() => {
    fetch('/api/announcement')
      .then((res) => res.json())
      .then((json) => {
        const ann = json.data;
        if (ann?.is_active && ann?.message) setAnnouncement(ann);
      })
      .catch(() => {})
      .finally(() => setAnnouncementLoaded(true));
  }, []);

  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) {
        const h = headerRef.current.offsetHeight;
        setHeaderHeight(h);
        document.documentElement.style.setProperty('--header-h', `${h + 12}px`);
        document.documentElement.style.scrollPaddingTop = `${h + 12}px`;
      }
    };
    updateHeight();
    const raf = requestAnimationFrame(updateHeight);
    window.addEventListener('resize', updateHeight);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateHeight);
    };
  }, [announcement]);

  useEffect(() => {
    if (!announcementLoaded || !headerRef.current) return;

    const h = headerRef.current.offsetHeight;
    setHeaderHeight(h);
    document.documentElement.style.setProperty('--header-h', `${h + 12}px`);
    document.documentElement.style.scrollPaddingTop = `${h + 12}px`;

    const hashId = initialHashRef.current;
    if (hashId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hashId);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
    }
  }, [announcementLoaded]);


  useEffect(() => {
    const sectionIds = FLAT_NAV_ITEMS.map((n) => n.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const visibleRatios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        if (suppressObserverRef.current) return;

        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        const doc = document.documentElement;
        const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2;

        let nextId = null;
        if (atBottom) {
          nextId = sectionIds[sectionIds.length - 1];
        } else {
          let best = null;
          sectionIds.forEach((id) => {
            const ratio = visibleRatios.get(id) || 0;
            if (ratio > 0 && (!best || ratio > best.ratio)) {
              best = { id, ratio };
            }
          });
          nextId = best ? best.id : null;
        }

        if (nextId) {
          setActiveSection((prev) => (prev !== nextId ? nextId : prev));
          if (window.location.hash !== `#${nextId}`) {
            window.history.replaceState(null, '', `#${nextId}`);
          }
        }
      },
      {
        root: null,
        rootMargin: `-${headerHeight + 24}px 0px -55% 0px`,
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headerHeight]);


  const handleNavClick = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;

    suppressObserverRef.current = true;
    if (suppressTimeoutRef.current) clearTimeout(suppressTimeoutRef.current);

    setActiveSection(id);
    window.history.replaceState(null, '', `#${id}`);

    const top = el.getBoundingClientRect().top + window.scrollY - (headerHeight + 12);
    window.scrollTo({ top, behavior: 'smooth' });

    suppressTimeoutRef.current = setTimeout(() => {
      suppressObserverRef.current = false;
    }, 700);
  };

  useEffect(() => {
    fetch('/api/poli', { cache: 'no-store' })
      .then((res) => res.json())
      .then((res) => {
        const rows = res.data || [];
        const grouped = {};
        rows.forEach((item) => {
          const namaKlinik = item.nama_poli;
          if (!grouped[namaKlinik]) grouped[namaKlinik] = [];
          let dokter = grouped[namaKlinik].find((d) => d.nama === item.nama_dokter);
          if (!dokter) {
            dokter = { nama: item.nama_dokter, aktif: item.is_active !== false, jadwal: [] };
            grouped[namaKlinik].push(dokter);
          }
          if (item.is_active === false) dokter.aktif = false;

          const hariLines = (item.hari || '').split('\n').filter(Boolean);
          const jamLines = (item.jam || '').split('\n').filter(Boolean);
          const jumlahBaris = Math.max(hariLines.length, jamLines.length);
          for (let i = 0; i < jumlahBaris; i++) {
            const hariBaris = hariLines[i] || '';
            const jamBaris = jamLines[i] || '';
            if (hariBaris || jamBaris) {
              dokter.jadwal.push(hariBaris && jamBaris ? `${hariBaris}, ${jamBaris}` : hariBaris || jamBaris);
            }
          }
        });
        const hasil = Object.entries(grouped).map(([klinik, dokter]) => ({ klinik, dokter }));
        if (hasil.length > 0) {
          setKlinikData(hasil);
        }
      })
      .catch((err) => {
        console.error('[JADWAL DOKTER FETCH ERROR]', err);
      });
  }, []);

  useEffect(() => {
    fetch('/api/kamar', { cache: 'no-store' })
      .then((res) => res.json())
      .then((json) => {
        const rows = json.data || [];
        if (rows.length > 0) {
          const rooms = rows.map((r) => ({
            nama: r.nama_ruang,
            kelas: r.kelas,
            tt: r.jumlah_bed,
            terisi: r.bed_terisi,
            kosong: r.bed_kosong,
            color: getKelasColor(r.kelas),
          }));
          setRuangRawatInapData(rooms);

          const terbaru = rows.reduce(
            (latest, r) => (!latest || new Date(r.updated_at) > new Date(latest) ? r.updated_at : latest),
            null
          );
          if (terbaru) {
            setTanggalUpdateKamar(
              new Date(terbaru).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })
            );
          }
        }
      })
      .catch((err) => {
        console.error('[KAMAR FETCH ERROR]', err);
      });
  }, []);

  const kapasitasRawatInapDinamis = kelompokkanKapasitasPerKelas(ruangRawatInapData);
  const totalTtRawatInap = ruangRawatInapData.reduce((sum, r) => sum + (r.tt || 0), 0);

  return (
    <div className={`${fraunces.variable} ${inter.variable} font-(--font-inter) min-h-screen bg-white text-[#0B2B24]`} style={{ colorScheme: 'light' }}>
      <div className="bg-[#0B2B24] text-[#F2E4C4] text-[12px]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L7.9 9.9a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z" /></svg>
              (0334) 5761114
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><path d="m3 6 9 6 9-6M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" /></svg>
              rsud.pasirian@gmail.com
            </span>
          </div>
          <span className="hidden md:inline text-[#F2E4C4]/70 tracking-wide">RSUD Kelas C &middot; Milik Pemkab Lumajang</span>
        </div>
      </div>

      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#C08829]/15 shadow-[0_1px_0_rgba(11,43,36,0.04)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center overflow-hidden shrink-0">
              <Image
                src="/logo-rs-removebg-preview.png"
                alt="Logo RSUD Pasirian"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
            <div>
              <h1 className="font-fraunces font-semibold text-[15px] leading-tight tracking-tight text-[#0B2B24]">RSUD Pasirian</h1>
              <p className="text-[11px] text-[#0B2B24]/60 tracking-[0.04em] font-medium">Lumajang, Jawa Timur</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-[13px] font-semibold text-[#0B2B24]/80">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div key={item.label} className="relative group">
                  <button
                    type="button"
                    className={`flex items-center gap-1 py-2 transition ${
                      item.children.some((c) => c.id === activeSection) ? 'text-[#C08829]' : 'hover:text-[#C08829]'
                    }`}
                  >
                    {item.label}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3 transition group-hover:rotate-180">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-1 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-150 z-50">
                    <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(11,43,36,0.18)] ring-1 ring-[#0B2B24]/8 py-2 min-w-45 overflow-hidden">
                      {item.children.map((c) => (
                        <a
                          key={c.id}
                          href={`#${c.id}`}
                          onClick={handleNavClick(c.id)}
                          className={`block px-4 py-2.5 text-[13px] font-semibold transition ${
                            activeSection === c.id ? 'text-[#C08829] bg-[#C08829]/8' : 'text-[#0B2B24]/80 hover:text-[#C08829] hover:bg-[#C08829]/6'
                          }`}
                        >
                          {c.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick(item.id)}
                  className={`transition ${
                    activeSection === item.id ? 'text-[#C08829]' : 'hover:text-[#C08829]'
                  }`}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          <button
            onClick={() => setDaftarModalOpen(true)}
            className="bg-linear-to-b from-[#DDB169] to-[#C08829] hover:from-[#e6bd7c] hover:to-[#ca9235] text-[#0B2B24] px-4 sm:px-5 py-2.5 rounded-full text-[13px] font-fraunces font-bold transition shadow-[0_8px_20px_rgba(192,136,41,0.35)] whitespace-nowrap"
          >
            Daftar Online
          </button>
        </div>

        <nav
          className="md:hidden flex items-center gap-2 overflow-x-auto px-5 pb-3 -mt-0.5 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Navigasi utama"
        >
          {FLAT_NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={handleNavClick(item.id)}
              className={`shrink-0 text-[12.5px] font-semibold px-3.5 py-1.5 rounded-full transition whitespace-nowrap ${
                activeSection === item.id
                  ? 'bg-[#C08829]/15 text-[#C08829]'
                  : 'text-[#0B2B24]/70 bg-[#0B2B24]/4 hover:bg-[#C08829]/10 hover:text-[#C08829] active:bg-[#C08829]/15'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {announcement && (
          <div className="bg-[#C08829] text-[#0B2B24] overflow-hidden">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 py-3 sm:py-3.5 flex items-center gap-3">
              <MegaphoneIcon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
              <div className="flex-1 overflow-hidden">
                <div className="flex w-max animate-marquee">
                  <p className="text-[14px] sm:text-[16px] font-semibold leading-snug whitespace-nowrap pr-24">
                    {announcement.message}
                  </p>
                  <p className="text-[14px] sm:text-[16px] font-semibold leading-snug whitespace-nowrap pr-24" aria-hidden="true">
                    {announcement.message}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      <section className="relative w-full overflow-hidden bg-[#0B2B24]">
        <div className="relative h-165 sm:h-155 md:h-165 w-full" style={{ paddingTop: headerHeight }}>
          <Image
            src="/rsud-gedung.jpg"
            alt="Gedung RSUD Pasirian Lumajang"
            fill
            priority
            quality={65}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#0B2B24]/95 via-[#0B2B24]/75 to-[#0B2B24]/35" />
          <div className="absolute inset-0 bg-linear-to-t from-[#04140f]/70 via-transparent to-transparent" />

          <svg viewBox="0 0 500 260" className="hidden sm:block absolute right-0 bottom-0 w-[60%] max-w-140 opacity-[0.14] pointer-events-none" aria-hidden="true">
            <path d="M0,260 L0,210 L90,150 L150,190 L230,60 L270,110 L330,20 L380,90 L440,140 L500,110 L500,260 Z" fill="#F2E4C4" />
          </svg>

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 h-full flex flex-col justify-center pb-8 sm:pb-0">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F2E4C4] border border-[#DDB169]/50 rounded-full px-3.5 py-1.5 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DDB169] animate-pulse" />
                Siaga 24 Jam &middot; Pasirian, Lumajang
              </span>

              <h2 className="font-fraunces font-semibold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight mt-6 text-white">
                Selamat Datang di
                <br />
                <span className="italic text-[#DDB169]">RSUD Pasirian.</span>
              </h2>

              <p className="text-[15.5px] sm:text-base text-white/80 leading-relaxed mt-5">
                Sejak 2016, kami tumbuh menjadi rumah sakit rujukan warga Pasirian dan sekitarnya.
                IGD, laboratorium, dan farmasi buka 24 jam penuh, ditangani tenaga medis berpengalaman.
                Ada juga <span className="font-semibold text-[#DDB169]">Sehat Ekspres</span>, layanan antar obat langsung ke rumah Anda.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-7">
                <Link
                  href="/chat"
                  className="inline-flex items-center gap-2 bg-linear-to-b from-[#DDB169] to-[#C08829] hover:from-[#e6bd7c] hover:to-[#ca9235] text-[#0B2B24] font-fraunces font-bold px-6 py-3.5 rounded-full shadow-[0_14px_30px_rgba(192,136,41,0.35)] transition"
                >
                  Chat dengan Kami
                </Link>
                <a
                  href="#layanan"
                  onClick={handleNavClick('layanan')}
                  className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white font-medium px-6 py-3.5 rounded-full transition"
                >
                  Lihat Layanan
                </a>
              </div>
            </div>
          </div>
        </div>

        <SemeruRidge tone="#FBF9F4" />

        <div className="relative bg-[#FBF9F4]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="-mt-11 sm:-mt-12 bg-white rounded-2xl shadow-[0_20px_50px_rgba(11,43,36,0.14)] ring-1 ring-[#C08829]/10 grid grid-cols-3 divide-x divide-[#0B2B24]/6">
              {faktaCepat.map((f) => (
                <div key={f.label} className="px-3 sm:px-6 py-5 text-center">
                  <p className="font-fraunces font-bold text-2xl sm:text-3xl text-[#0B2B24]">{f.angka}</p>
                  <p className="text-[11.5px] sm:text-[12.5px] text-[#0B2B24]/55 mt-1 leading-snug">{f.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="tentang" className="bg-[#FBF9F4] scroll-mt-[calc(var(--header-h,150px))]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C08829]">Tentang Kami</span>
            <h3 className="font-fraunces font-semibold text-3xl sm:text-[2.25rem] tracking-tight mt-2 text-[#0B2B24]">
              Mengenal RSUD Pasirian
            </h3>
            <p className="text-[#0B2B24]/60 text-[15px] mt-3">
              Tumbuh dari Puskesmas Pasirian menjadi rumah sakit rujukan kelas C yang siaga 24 jam.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {sejarahRS.map((s) => (
              <div key={s.tahun} className="bg-white border border-[#0B2B24]/6 rounded-2xl p-5 hover:shadow-[0_14px_34px_rgba(11,43,36,0.08)] transition">
                <span
                  className="inline-block text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full mb-3"
                  style={{ backgroundColor: `${s.color}14`, color: s.color }}
                >
                  {s.tahun}
                </span>
                <h4 className="font-fraunces font-semibold text-[15px] text-[#0B2B24]">{s.judul}</h4>
                <p className="text-[12.5px] text-[#0B2B24]/60 mt-1.5 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-10">
            <div className="relative overflow-hidden rounded-2xl p-7" style={{ backgroundColor: EMERALD }}>
              <QuoteIcon className="w-9 h-9 text-white/20 absolute top-5 right-5" />
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/70">Visi</span>
              <p className="font-fraunces italic font-semibold text-[19px] sm:text-[20px] text-white mt-3 leading-snug relative z-10">
                {visiMisi.visi}
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl p-7" style={{ backgroundColor: BRASS }}>
              <QuoteIcon className="w-9 h-9 text-white/25 absolute top-5 right-5" />
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0B2B24]/60">Misi</span>
              <p className="font-fraunces italic font-semibold text-[19px] sm:text-[20px] text-[#0B2B24] mt-3 leading-snug relative z-10">
                {visiMisi.misi}
              </p>
            </div>
            <div className="bg-white border border-[#0B2B24]/6 rounded-2xl p-7">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#6B4A8A]">Kepemimpinan</span>
              <div className="flex items-center gap-3 mt-3">
                <span className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${PLUM}14` }}>
                  <LeaderIcon color={PLUM} />
                </span>
                <div>
                  <p className="font-fraunces font-semibold text-[15px] text-[#0B2B24] leading-snug">{kepemimpinan.nama}</p>
                  <p className="text-[12px] text-[#0B2B24]/60">{kepemimpinan.jabatan}</p>
                </div>
              </div>
              <p className="text-[12px] text-[#0B2B24]/50 mt-3">{kepemimpinan.sejak}</p>
            </div>
          </div>

          <div className="bg-[#0B2B24] rounded-2xl p-7 sm:p-8 ring-1 ring-[#DDB169]/20">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#DDB169]">Legalitas</span>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
              {legalitas.map((l) => (
                <li key={l} className="flex items-start gap-2.5 text-[13.5px] text-white/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DDB169] mt-1.5 shrink-0" />
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <SemeruRidge tone="#ffffff" bg="#FBF9F4" />

      <section id="layanan" className="max-w-7xl mx-auto px-5 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20 scroll-mt-[calc(var(--header-h,150px))]">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#1F6B4F]">Layanan Kami</span>
          <h3 className="font-fraunces font-semibold text-3xl sm:text-[2.25rem] tracking-tight mt-2 text-[#0B2B24]">
            Fasilitas lengkap, siap melayani Anda
          </h3>
          <p className="text-[#0B2B24]/60 text-[15px] mt-3">
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {layanan.map((item) => (
            <div
              key={item.label}
              className="group bg-white border border-[#0B2B24]/6 rounded-2xl p-6 hover:border-[#C08829]/30 hover:shadow-[0_14px_34px_rgba(11,43,36,0.08)] transition"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${item.color}14` }}
              >
                <ServiceIcon d={item.icon} color={item.color} />
              </div>
              <h4 className="font-fraunces font-semibold text-[16px] text-[#0B2B24]">{item.label}</h4>
              <p className="text-[13.5px] text-[#0B2B24]/60 mt-1.5 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#6B4A8A]">Selengkapnya</span>
            <h4 className="font-fraunces font-semibold text-2xl sm:text-[1.75rem] tracking-tight mt-2 text-[#0B2B24]">
              Kategori layanan lengkap
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {kategoriLayanan.map((kat) => (
              <div key={kat.nama} className="bg-white border border-[#0B2B24]/6 rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 flex items-center gap-2" style={{ backgroundColor: '#0B2B24' }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: kat.color }} />
                  <p className="font-fraunces font-semibold text-[14.5px] text-white">{kat.nama}</p>
                </div>
                <ul className="px-5 py-4 space-y-2">
                  {kat.items.map((it) => (
                    <li key={it} className="text-[13px] text-[#0B2B24]/70 flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full mt-2 shrink-0" style={{ backgroundColor: kat.color }} />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#1F6B4F]">Kapasitas</span>
            <h4 className="font-fraunces font-semibold text-2xl sm:text-[1.75rem] tracking-tight mt-2 text-[#0B2B24]">
              Kapasitas tempat tidur
            </h4>
            {tanggalUpdateKamar && (
              <p className="text-[#0B2B24]/45 text-[12.5px] mt-2">
                Data rawat inap diperbarui {tanggalUpdateKamar}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-white border border-[#0B2B24]/6 rounded-2xl overflow-hidden">
              <div className="px-5 py-3.5 bg-[#0B2B24]">
                <p className="font-fraunces font-semibold text-[14.5px] text-white">Layanan Rawat Inap</p>
              </div>
              <table className="w-full text-[13.5px]">
                <thead>
                  <tr className="text-[11px] uppercase tracking-wide text-[#0B2B24]/40">
                    <th className="text-left font-semibold px-5 pt-3 pb-1">Kelas</th>
                    <th className="text-right font-semibold px-5 pt-3 pb-1">Kosong</th>
                    <th className="text-right font-semibold px-5 pt-3 pb-1">Total TT</th>
                  </tr>
                </thead>
                <tbody>
                  {kapasitasRawatInapDinamis.map((k, i) => (
                    <tr key={k.kelas} className={i % 2 === 1 ? 'bg-[#FBF9F4]' : ''}>
                      <td className="px-5 py-2.5 text-[#0B2B24]/75">{k.kelas}</td>
                      <td className="px-5 py-2.5 text-right font-semibold tabular-nums" style={{ color: k.adaDetail ? EMERALD : '#0B2B24' }}>
                        {k.adaDetail ? `${k.kosong} TT` : '—'}
                      </td>
                      <td className="px-5 py-2.5 text-right font-semibold text-[#0B2B24] tabular-nums">{k.tt} TT</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#0B2B24]/8">
                    <td className="px-5 py-2.5 font-semibold text-[#0B2B24]">Total</td>
                    <td className="px-5 py-2.5" />
                    <td className="px-5 py-2.5 text-right font-bold text-[#C08829] tabular-nums">
                      {totalTtRawatInap} TT
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-white border border-[#0B2B24]/6 rounded-2xl overflow-hidden">
              <div className="px-5 py-3.5 bg-[#9E3B32]">
                <p className="font-fraunces font-semibold text-[14.5px] text-white">Layanan IGD 24 Jam</p>
              </div>
              <table className="w-full text-[13.5px]">
                <tbody>
                  {kapasitasIgd.map((k, i) => (
                    <tr key={k.ruang} className={i % 2 === 1 ? 'bg-[#FBF9F4]' : ''}>
                      <td className="px-5 py-2.5 text-[#0B2B24]/75">{k.ruang}</td>
                      <td className="px-5 py-2.5 text-right font-semibold text-[#0B2B24] tabular-nums">{k.tt} TT</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#0B2B24]/8">
                    <td className="px-5 py-2.5 font-semibold text-[#0B2B24]">Total</td>
                    <td className="px-5 py-2.5 text-right font-bold text-[#9E3B32] tabular-nums">
                      {kapasitasIgd.reduce((sum, k) => sum + k.tt, 0)} TT
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C08829]">Fasilitas Kamar</span>
            <h4 className="font-fraunces font-semibold text-2xl sm:text-[1.75rem] tracking-tight mt-2 text-[#0B2B24]">
              Ruang rawat inap
            </h4>
          </div>

          <div className="bg-white border border-[#0B2B24]/6 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-[13.5px] min-w-[600px]">
                <thead>
                  <tr className="bg-[#0B2B24]">
                    <th className="text-left font-fraunces font-semibold text-white px-5 py-3.5">Ruangan</th>
                    <th className="text-left font-fraunces font-semibold text-white px-5 py-3.5">Kelas</th>
                    <th className="text-right font-fraunces font-semibold text-white px-5 py-3.5">Total TT</th>
                    <th className="text-right font-fraunces font-semibold text-white px-5 py-3.5">Terisi</th>
                    <th className="text-right font-fraunces font-semibold text-white px-5 py-3.5">Kosong</th>
                  </tr>
                </thead>
                <tbody>
                  {ruangRawatInapData.map((r, idx) => {
                    const punyaDetail = typeof r.kosong === 'number';
                    const terisi = typeof r.terisi === 'number'
                      ? r.terisi
                      : (punyaDetail ? r.tt - r.kosong : null);
                    const penuh = punyaDetail && r.kosong <= 0;

                    return (
                      <tr key={`${r.nama}-${idx}`} className={idx % 2 === 1 ? 'bg-[#FBF9F4]' : ''}>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2.5">
                            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: r.color }} />
                            <span className="font-fraunces font-semibold text-[#0B2B24]">{r.nama}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3">
                          <span
                            className="inline-block text-[10.5px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: `${r.color}14`, color: r.color }}
                          >
                            {r.kelas}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-right font-semibold text-[#0B2B24] tabular-nums">{r.tt} TT</td>
                        <td className="px-5 py-3 text-right text-[#0B2B24]/70 tabular-nums">
                          {terisi !== null ? `${terisi} TT` : '—'}
                        </td>
                        <td className="px-5 py-3 text-right">
                          {punyaDetail ? (
                            <span
                              className="inline-block text-[11px] font-bold px-2.5 py-1 rounded-full tabular-nums"
                              style={
                                penuh
                                  ? { backgroundColor: `${CLAY}14`, color: CLAY }
                                  : { backgroundColor: `${EMERALD}14`, color: EMERALD }
                              }
                            >
                              {penuh ? 'Penuh' : `${r.kosong} TT`}
                            </span>
                          ) : (
                            <span className="text-[#0B2B24]/40">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section id="jam-pelayanan" className="bg-[#FBF9F4] scroll-mt-[calc(var(--header-h,150px))]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C08829]">Jam Pelayanan</span>
            <h3 className="font-fraunces font-semibold text-3xl sm:text-[2.25rem] tracking-tight mt-2 text-[#0B2B24]">
              Kapan bisa datang ke RSUD Pasirian?
            </h3>
            <p className="text-[#0B2B24]/60 text-[15px] mt-3">
              Sebagian layanan siaga 24 jam penuh, sebagian lain mengikuti jam kerja dan jadwal dokter.
            </p>
          </div>

          <div className="max-w-3xl mx-auto bg-white border border-[#0B2B24]/6 rounded-2xl overflow-hidden divide-y divide-[#0B2B24]/6">
            {jamPelayanan.map((j) => (
              <div key={j.layanan} className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: j.color }} />
                  <p className="font-fraunces font-semibold text-[14.5px] text-[#0B2B24]">{j.layanan}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {j.nonstop && (
                    <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#1F6B4F]/10 text-[#1F6B4F]">
                      24 Jam
                    </span>
                  )}
                  <p className="text-[12.5px] sm:text-[13px] text-[#0B2B24]/65 text-right">{j.jam}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-[12.5px] text-[#0B2B24]/50 mt-6 max-w-xl mx-auto leading-relaxed">
            Jam poliklinik spesialis dapat berubah sewaktu-waktu mengikuti jadwal dokter. Untuk kepastian jadwal, dapat melihat di Jadwal Dokter atau bisa langsung klik "Chat dengan kami".
          </p>
        </div>
      </section>

      <section id="dokter" className="relative bg-[#0B2B24] py-16 sm:py-20 scroll-mt-[calc(var(--header-h,150px))]">
        <svg viewBox="0 0 500 260" className="absolute left-0 top-0 w-[40%] max-w-105 opacity-[0.06] pointer-events-none" aria-hidden="true">
          <path d="M0,0 L0,50 L90,110 L150,70 L230,200 L270,150 L330,240 L380,170 L440,120 L500,150 L500,0 Z" fill="#F2E4C4" />
        </svg>
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#DDB169]">Jadwal Dokter</span>
            <h3 className="font-fraunces font-semibold text-3xl sm:text-[2.25rem] tracking-tight mt-2 text-white">
              Dokter spesialis kami
            </h3>
            <p className="text-white/55 text-[15px] mt-3">
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {klinikData.map((k) => (
              <div
                key={k.klinik}
                className="bg-white/4 border border-white/10 rounded-2xl p-6 hover:border-[#DDB169]/40 hover:bg-white/6 transition"
              >
                <h4 className="font-fraunces font-semibold text-[16px] text-white mb-4">{k.klinik}</h4>
                <ul className="space-y-3">
                  {k.dokter.map((d, i) => (
                    <li key={`${d.nama}-${i}`} className="flex items-start gap-3">
                      <span
                        className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center ${
                          d.aktif ? 'bg-[#DDB169]/15 text-[#DDB169]' : 'bg-[#9E3B32]/15 text-[#E4938A]'
                        }`}
                      >
                        <DoctorIcon />
                      </span>
                      <div className="pt-1.5 min-w-0">
                        <span className="text-[13.5px] text-white/75 leading-snug flex flex-wrap items-center gap-2">
                          {d.nama}
                          {!d.aktif && (
                            <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#9E3B32]/25 text-[#F5B6AE]">
                              Libur
                            </span>
                          )}
                        </span>
                        {d.jadwal && d.jadwal.length > 0 && (
                          <ul className="mt-1 space-y-0.5 list-disc list-inside">
                            {d.jadwal.map((j, jIdx) => (
                              <li key={jIdx} className="text-[12px] text-white/55 leading-snug">
                                {j}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="profil-dokter" className="bg-white py-16 sm:py-20 scroll-mt-[calc(var(--header-h,150px))]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C08829]">Profil Dokter</span>
            <h3 className="font-fraunces font-semibold text-3xl sm:text-[2.25rem] tracking-tight mt-2 text-[#0B2B24]">
              Kenali dokter spesialis kami
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {daftarDokter.map((d, i) => (
              <div
                key={i}
                className="bg-white border border-[#0B2B24]/6 rounded-2xl overflow-hidden hover:border-[#C08829]/30 hover:shadow-[0_14px_34px_rgba(11,43,36,0.08)] transition min-w-0"
              >
                <div className="relative w-full aspect-4/5 bg-[#FBF9F4]">
                  <Image
                    src={d.foto}
                    alt={d.nama}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-3 sm:p-4 min-w-0">
                  <h4 className="font-fraunces font-semibold text-[12px] sm:text-[13.5px] text-[#0B2B24] leading-snug break-words">
                    {d.nama}
                  </h4>
                  <p className="text-[10px] sm:text-[11px] font-semibold text-[#C08829] mt-1 leading-snug break-words">
                    {d.poli}
                  </p>
                  <div className="text-[9px] sm:text-[10.5px] text-[#0B2B24]/60 mt-2 space-y-1">
                    <p className="break-all leading-snug">
                      <span className="text-[#0B2B24]/45 font-medium">STR: </span>
                      {d.noSTR}
                    </p>
                    <p className="break-all leading-snug">
                      <span className="text-[#0B2B24]/45 font-medium">SIP: </span>
                      {d.noSIP}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimoni" className="bg-white scroll-mt-[calc(var(--header-h,150px))]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="h-full flex flex-col bg-[#FBF9F4] border border-[#0B2B24]/6 rounded-3xl px-6 sm:px-10 py-10 sm:py-12">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C08829]">Testimoni</span>
              <h3 className="font-fraunces font-semibold text-3xl sm:text-[2.25rem] tracking-tight mt-2 text-[#0B2B24]">
                Kata mereka yang pernah berobat
              </h3>

              <div className="flex items-center gap-1 mt-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" className="w-6 h-6" fill="#C08829" stroke="#C08829" strokeWidth="1.5">
                    <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8Z" />
                  </svg>
                ))}
              </div>

              <p className="text-[#0B2B24]/60 text-[14.5px] mt-4 leading-relaxed">
                Ulasan asli dari pasien dan keluarga yang pernah berobat di RSUD Pasirian bisa dilihat langsung di Google Maps, agar Anda mendapat gambaran yang jujur dan terkini.
              </p>

              <div className="mt-6 flex items-start gap-3 bg-white border border-[#0B2B24]/6 rounded-2xl px-5 py-4">
                <QuoteIcon className="w-6 h-6 shrink-0 text-[#C08829]" />
                <p className="text-[13.5px] text-[#0B2B24]/70 leading-relaxed">
                  Pengalaman Anda berarti bagi pasien lain. Bagikan ulasan di Google Maps agar masyarakat Pasirian dan sekitarnya mendapat gambaran yang nyata.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-auto pt-7">
                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0B2B24] hover:bg-[#153b31] text-white font-fraunces font-bold px-5 py-3 rounded-full transition"
                >
                  Lihat Ulasan di Google Maps <span>↗</span>
                </a>
                <a
                  href={GOOGLE_REVIEW_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#0B2B24]/15 hover:border-[#C08829]/50 hover:bg-[#C08829]/5 text-[#0B2B24] font-fraunces font-bold px-5 py-3 rounded-full transition"
                >
                  Tulis Ulasan Anda
                </a>
              </div>
            </div>

            <FeedbackForm />
          </div>
        </div>
      </section>

      <section id="panduan-jkn" className="bg-white scroll-mt-[calc(var(--header-h,150px))]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#2A6C93]">Pasien BPJS</span>
            <h3 className="font-fraunces font-semibold text-3xl sm:text-[2.25rem] tracking-tight mt-2 text-[#0B2B24]">
              Panduan Mobile JKN
            </h3>
            <p className="text-[#0B2B24]/60 text-[15px] mt-3">
              Langkah-langkah mendaftar pemeriksaan lewat aplikasi Mobile JKN, khusus pasien BPJS.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 max-w-4xl mx-auto">
            {panduanJknMobile.map((p) => (
              <div
                key={p.langkah}
                className="bg-white border border-[#0B2B24]/6 rounded-2xl overflow-hidden hover:border-[#2A6C93]/30 hover:shadow-[0_14px_34px_rgba(11,43,36,0.08)] transition"
              >
                <div className="relative w-full aspect-3/4 bg-[#FBF9F4] flex items-center justify-center">
                  {p.gambar ? (
                    <Image
                      src={p.gambar}
                      alt={`Panduan Mobile JKN langkah ${p.langkah}: ${p.judul}`}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-[#0B2B24]/25">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="m21 15-5-5L5 21" />
                      </svg>
                      <span className="text-[10px] font-medium">Screenshot menyusul</span>
                    </div>
                  )}
                  <span className="absolute top-2 left-2 w-6 h-6 rounded-full bg-[#2A6C93] text-white text-[11px] font-bold flex items-center justify-center shadow">
                    {p.langkah}
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="font-fraunces font-semibold text-[13.5px] text-[#0B2B24]">{p.judul}</h4>
                  <p className="text-[11.5px] text-[#0B2B24]/60 mt-1 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href={MOBILE_JKN_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#2A6C93] hover:bg-[#255d80] text-white font-fraunces font-bold px-6 py-3.5 rounded-full transition"
            >
              Unduh Mobile JKN <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <SemeruRidge tone="#FBF9F4" bg="#ffffff" />

      <section id="ikm" className="bg-[#FBF9F4] scroll-mt-[calc(var(--header-h,150px))]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C08829]">Kepuasan Masyarakat</span>
            <h3 className="font-fraunces font-semibold text-3xl sm:text-[2.25rem] tracking-tight mt-2 text-[#0B2B24]">
              Survei & Indeks Kepuasan Masyarakat
            </h3>
            <p className="text-[#0B2B24]/60 text-[15px] mt-3">
              Penilaian resmi mutu pelayanan kami, serta cara memberikan masukan langsung.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-[#0B2B24] rounded-2xl p-7 sm:p-8 ring-1 ring-[#DDB169]/20">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#DDB169]">Versi KPK</span>
              <p className="font-fraunces font-bold text-5xl text-white mt-3">{IKM_DATA.kpk.skor}</p>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full mt-3 bg-[#1F6B4F]/25 text-[#7FD9AE]">
                Kategori Mutu: {IKM_DATA.kpk.kategori}
              </span>
              <p className="text-[12.5px] text-white/50 mt-4">{IKM_DATA.periode}</p>
            </div>
            <div className="bg-white border border-[#0B2B24]/6 rounded-2xl p-7 sm:p-8">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C08829]">Versi MenPAN RB</span>
              <p className="font-fraunces font-bold text-5xl text-[#0B2B24] mt-3">{IKM_DATA.menpanRb.skor}</p>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full mt-3 bg-[#1F6B4F]/10 text-[#1F6B4F]">
                Kategori Mutu: {IKM_DATA.menpanRb.kategori}
              </span>
              <p className="text-[12.5px] text-[#0B2B24]/50 mt-4">{IKM_DATA.periode}</p>
            </div>
          </div>

          <div className="bg-white border border-[#0B2B24]/6 rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#9E3B32]">
              <p className="font-fraunces font-semibold text-[14.5px] text-white">Isi Survei Kepuasan Masyarakat (SKM) Online</p>
            </div>
            <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              <div>
                <p className="text-[13.5px] text-[#0B2B24]/70 leading-relaxed">
                  Isi Survei Kepuasan Masyarakat secara online lewat tombol di bawah, atau scan QR code SKM Online yang tersedia di area layanan RSUD Pasirian. Survei ini mencakup layanan berikut:
                </p>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                  {SKM_LAYANAN_TERCAKUP.map((l) => (
                    <li key={l} className="flex items-start gap-2 text-[12.5px] text-[#0B2B24]/65">
                      <span className="w-1 h-1 rounded-full mt-2 shrink-0 bg-[#C08829]" />
                      {l}
                    </li>
                  ))}
                </ul>
                <a
                  href={SKM_ONLINE_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#9E3B32] hover:bg-[#87322a] text-white font-fraunces font-bold px-5 py-3 rounded-full transition mt-6"
                >
                  Isi Survei SKM Sekarang <span>↗</span>
                </a>
              </div>
              <div className="bg-[#FBF9F4] rounded-xl p-5 flex flex-col justify-start gap-4">
                <div className="flex items-start gap-3">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#1F6B4F" strokeWidth="1.7" className="w-5 h-5 shrink-0 mt-0.5">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L7.9 9.9a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z" />
                  </svg>
                  <div>
                    <p className="text-[13px] font-semibold text-[#0B2B24]">Info Layanan</p>
                    <p className="text-[13px] text-[#0B2B24]/65 mt-0.5">{SKM_INFO_LAYANAN_TELP}</p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/${SKM_WA_PENDAFTARAN}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:opacity-80 transition"
                >
                  <svg viewBox="0 0 24 24" fill="#25D366" className="w-5 h-5 shrink-0 mt-0.5">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.29-1.38a9.87 9.87 0 0 0 4.7 1.2h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.14.82.84-3.06-.2-.32a8.19 8.19 0 0 1-1.26-4.35c0-4.53 3.69-8.22 8.24-8.22 2.2 0 4.27.86 5.83 2.42a8.16 8.16 0 0 1 2.41 5.81c0 4.53-3.69 8.23-8.23 8.23Zm4.51-6.16c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.96-.15.16-.29.18-.53.06-.25-.12-1.04-.38-1.99-1.22-.73-.66-1.23-1.46-1.37-1.71-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.24-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.36-.77-1.86-.2-.49-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.16 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.57.12.16 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.46-.6 1.66-1.17.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.28Z" />
                  </svg>
                  <div>
                    <p className="text-[13px] font-semibold text-[#0B2B24]">Pendaftaran Online</p>
                    <p className="text-[13px] text-[#0B2B24]/65 mt-0.5">0813-5876-8216 (WhatsApp)</p>
                    <p className="text-[11.5px] text-[#0B2B24]/45 mt-0.5">Pendaftaran dilakukan sehari sebelumnya</p>
                  </div>
                </a>
                <div className="flex items-start gap-3">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#2A6C93" strokeWidth="1.7" className="w-5 h-5 shrink-0 mt-0.5">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                  </svg>
                  <div>
                    <p className="text-[13px] font-semibold text-[#0B2B24]">Sosial Media & Website</p>
                    <p className="text-[13px] text-[#0B2B24]/65 mt-0.5">{SKM_SOSMED.website}</p>
                    <p className="text-[13px] text-[#0B2B24]/65">{SKM_SOSMED.email}</p>
                    <p className="text-[13px] text-[#0B2B24]/65">Facebook: {SKM_SOSMED.facebook}</p>
                    <p className="text-[13px] text-[#0B2B24]/65">Instagram: {SKM_SOSMED.instagram}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="kontak" className="bg-[#FBF9F4] scroll-mt-[calc(var(--header-h,150px))]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#2A6C93]">Kenali Kami</span>
            <h3 className="font-fraunces font-semibold text-3xl sm:text-[2.25rem] tracking-tight mt-2 text-[#0B2B24]">
              Kunjungi & hubungi kami
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <a
              href="https://youtu.be/ruxXLi-nwAI?si=IPz4N2DIJizgnCux"
              target="_blank"
              rel="noopener noreferrer"
              className="relative block w-full aspect-video rounded-2xl overflow-hidden group ring-1 ring-[#C08829]/15 shadow-[0_20px_50px_rgba(11,43,36,0.12)]"
            >
              <div className="absolute inset-0 bg-linear-to-br from-[#04140f] via-[#0B2B24] to-[#153b31]" />
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage: 'radial-gradient(circle at 1px 1px, #F2E4C4 1px, transparent 0)',
                  backgroundSize: '22px 22px',
                }}
              />
              <svg viewBox="0 0 500 260" className="absolute right-0 bottom-0 w-[70%] opacity-[0.1]" aria-hidden="true">
                <path d="M0,260 L0,210 L90,150 L150,190 L230,60 L270,110 L330,20 L380,90 L440,140 L500,110 L500,260 Z" fill="#DDB169" />
              </svg>

              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/5 to-black/20 group-hover:via-black/10 transition-all duration-300" />
              <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-start">
                <span className="bg-white/90 backdrop-blur-md text-[#9E3B32] text-[10px] font-fraunces font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-lg">
                  Profil RS
                </span>
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center z-10 gap-4">
                <div className="w-16 h-16 bg-[#DDB169] text-[#0B2B24] rounded-full flex items-center justify-center text-xl shadow-xl group-hover:scale-110 transition-all duration-300 transform">
                  ▶
                </div>
                <p className="font-fraunces italic font-semibold text-white/90 text-lg sm:text-xl tracking-tight px-6 text-center">
                  Profil RSUD Pasirian
                </p>
              </div>
              <div className="absolute bottom-4 left-4 right-4 z-10">
                <div className="flex items-center justify-between text-[11px] text-white/70">
                  <span>Durasi: 3+ menit</span>
                  <span className="group-hover:underline flex items-center gap-1">Tonton di YouTube <span className="text-[#DDB169]">↗</span></span>
                </div>
              </div>
            </a>

            <div className="flex flex-col justify-center gap-4">
              <div className="flex items-start gap-3 bg-white border border-[#0B2B24]/6 rounded-2xl px-5 py-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="#2A6C93" strokeWidth="1.7" className="w-5 h-5 shrink-0 mt-0.5">
                  <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <div>
                  <p className="text-[13px] font-semibold text-[#0B2B24]">Alamat</p>
                  <p className="text-[13.5px] text-[#0B2B24]/65 mt-0.5">Jl. Raya Pasirian No. 225A, Kebonan, Pasirian, Lumajang 67372</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-white border border-[#0B2B24]/6 rounded-2xl px-5 py-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="#1F6B4F" strokeWidth="1.7" className="w-5 h-5 shrink-0 mt-0.5">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L7.9 9.9a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z" />
                </svg>
                <div>
                  <p className="text-[13px] font-semibold text-[#0B2B24]">Telepon</p>
                  <p className="text-[13.5px] text-[#0B2B24]/65 mt-0.5">(0334) 5761114</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-white border border-[#0B2B24]/6 rounded-2xl overflow-hidden ring-1 ring-[#C08829]/10">
            <div className="relative w-full aspect-video sm:aspect-21/9">
              <iframe
                src={GOOGLE_MAPS_EMBED_SRC}
                title="Peta lokasi RSUD Pasirian"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 sm:px-6 py-4">
              <p className="text-[12.5px] text-[#0B2B24]/60 leading-relaxed">
                Jl. Raya Pasirian No. 225A, Kebonan, Pasirian, Lumajang 67372
              </p>
              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 shrink-0 bg-[#0B2B24] hover:bg-[#153b31] text-white text-[12.5px] font-fraunces font-bold px-4 py-2.5 rounded-full transition whitespace-nowrap"
              >
                Buka di Google Maps <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0B2B24] text-white/65">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-[13.5px]">
          <div>
            <p className="font-fraunces font-semibold text-white text-[16px]">RSUD Pasirian</p>
            <p className="mt-2 leading-relaxed">Rumah sakit rujukan warga Pasirian dan sekitarnya, siaga 24 jam sejak 2016.</p>
          </div>
          <div>
            <p className="text-white font-semibold mb-2">Tautan</p>
            <ul className="space-y-1.5">
              <li><a href="#tentang" onClick={handleNavClick('tentang')} className="hover:text-[#DDB169] transition">Tentang</a></li>
              <li><a href="#layanan" onClick={handleNavClick('layanan')} className="hover:text-[#DDB169] transition">Layanan</a></li>
              <li><a href="#jam-pelayanan" onClick={handleNavClick('jam-pelayanan')} className="hover:text-[#DDB169] transition">Jam Pelayanan</a></li>
              <li><a href="#dokter" onClick={handleNavClick('dokter')} className="hover:text-[#DDB169] transition">Jadwal Dokter</a></li>
              <li><a href="#profil-dokter" onClick={handleNavClick('profil-dokter')} className="hover:text-[#DDB169] transition">Profil Dokter</a></li>
              <li><a href="#testimoni" onClick={handleNavClick('testimoni')} className="hover:text-[#DDB169] transition">Testimoni</a></li>
              <li><a href="#panduan-jkn" onClick={handleNavClick('panduan-jkn')} className="hover:text-[#DDB169] transition">Panduan JKN</a></li>
              <li><a href="#ikm" onClick={handleNavClick('ikm')} className="hover:text-[#DDB169] transition">Survei & IKM</a></li>
              <li><a href="#kontak" onClick={handleNavClick('kontak')} className="hover:text-[#DDB169] transition">Kontak</a></li>
              <li><Link href="/chat" className="hover:text-[#DDB169] transition">Chat dengan Kami</Link></li>
              <li><Link href="/cek-tiket" className="hover:text-[#DDB169] transition">Cek Status Tiket</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-2">Hubungi</p>
            <p>(0334) 5761114</p>
            <p>rsud.pasirian@gmail.com</p>
          </div>
        </div>
        <div className="border-t border-white/10 text-center text-[12px] py-4">
          &copy; {new Date().getFullYear()} RSUD Pasirian &middot; Milik Pemkab Lumajang &middot; ASA365
        </div>
      </footer>

      <Link
        href="/chat"
        className="fixed bottom-6 right-6 z-50 group"
        title="Tanya Asisten Virtual"
      >
        <span className="absolute inset-0 rounded-full bg-[#DDB169]/40 animate-ping" />
        <span className="relative flex w-14 h-14 rounded-full items-center justify-center text-[#0B2B24] shadow-[0_14px_30px_rgba(192,136,41,0.4)] transition group-hover:scale-110 bg-linear-to-br from-[#DDB169] to-[#C08829]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
            <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
          </svg>
        </span>
      </Link>

      <DaftarOnlineModal open={daftarModalOpen} onClose={() => setDaftarModalOpen(false)} />

      <style jsx global>{`
        :root {
          color-scheme: light;
        }
        html {
          color-scheme: light only;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 70s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-ping, .animate-pulse { animation: none; }
          .animate-marquee { animation: none; }
        }
      `}</style>
    </div>
  );
}