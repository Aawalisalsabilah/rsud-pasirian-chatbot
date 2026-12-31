'use client';

import { useEffect, useState } from 'react';
import { Star1, MessageText1, Like1, Dislike, Trash, Refresh2, Danger, EmojiNormal } from 'iconsax-react';

const KATEGORI = {
  pelayanan: 'Pelayanan',
  website_chatbot: 'Website & Chatbot',
  fasilitas: 'Fasilitas',
  umum: 'Lainnya',
};

const PERIODE = [
  { value: 'semua', label: 'Semua waktu' },
  { value: '7', label: '7 hari terakhir' },
  { value: '30', label: '30 hari terakhir' },
  { value: '90', label: '90 hari terakhir' },
];

const WARNA_BINTANG = { 5: '#1F6B4F', 4: '#4E8F6F', 3: '#C08829', 2: '#C7674F', 1: '#9E3B32' };
const NAMA_BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

const RINGKASAN_KOSONG = {
  total: 0,
  rata_rating: null,
  positif: 0,
  netral: 0,
  negatif: 0,
  per_bintang: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  per_kategori: {},
};

export const selectBase =
  'h-10 rounded-xl border border-[#0B2B24]/12 bg-white px-3 text-[13px] font-medium text-[#0B2B24] focus:outline-none focus:ring-2 focus:ring-[#C08829]/40';

export function formatTanggal(iso) {
  const d = new Date(iso);
  const jam = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' });
  const tgl = new Date(d.toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
  return `${tgl.getDate()} ${NAMA_BULAN[tgl.getMonth()]} ${tgl.getFullYear()}, ${jam}`;
}

export function persen(n, total) {
  return total ? Math.round((n / total) * 100) : 0;
}

export function Bintang({ nilai, size = 14 }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${nilai} dari 5 bintang`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star1 key={n} size={size} variant={n <= nilai ? 'Bold' : 'Linear'} color={n <= nilai ? '#C08829' : '#0B2B2433'} />
      ))}
    </span>
  );
}

export function KartuRingkasan({ label, nilai, sub, warna, Ikon }) {
  return (
    <div className="bg-white rounded-2xl border border-[#0B2B24]/8 px-5 py-4">
      <div className="flex items-start justify-between gap-3">
        <span className="text-[13px] font-semibold text-[#0B2B24]/75">{label}</span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: warna }}>
          <Ikon size={18} variant="Bold" color="currentColor" />
        </span>
      </div>
      <div className="mt-2 font-(family-name:--font-fraunces) font-semibold leading-tight tabular-nums text-[30px]">{nilai}</div>
      {sub && <div className="mt-1 text-[11.5px] text-[#0B2B24]/50">{sub}</div>}
    </div>
  );
}

export function SebaranRating({ perBintang, total, sub, satuan, className = '' }) {
  return (
    <section className={`rounded-2xl border border-[#0B2B24]/8 bg-white px-5 py-5 ${className}`}>
      <h3 className="font-(family-name:--font-fraunces) text-[16px] font-semibold">Sebaran Rating</h3>
      <p className="text-[11.5px] text-[#0B2B24]/50">{sub}</p>
      <ul className="mt-4 flex flex-col gap-3">
        {[5, 4, 3, 2, 1].map((b) => {
          const n = perBintang[b] || 0;
          const p = persen(n, total);
          return (
            <li key={b} className="flex items-center gap-3">
              <span className="flex w-12 shrink-0 items-center gap-1 text-[13px] font-semibold tabular-nums">
                {b} <Star1 size={14} variant="Bold" color="#C08829" />
              </span>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#0B2B24]/6">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${p}%`, backgroundColor: WARNA_BINTANG[b] }} />
              </div>
              <span className="w-24 shrink-0 text-right text-[12.5px] tabular-nums text-[#0B2B24]/70">
                <span className="font-bold text-[#0B2B24]">{n}</span> {satuan} · {p}%
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function KartuMasukan({ item, onHapus }) {
  const [konfirmasi, setKonfirmasi] = useState(false);
  const [menghapus, setMenghapus] = useState(false);

  async function hapus() {
    setMenghapus(true);
    const berhasil = await onHapus(item.id);
    if (!berhasil) {
      setMenghapus(false);
      setKonfirmasi(false);
    }
  }

  return (
    <li className="rounded-xl border border-[#0B2B24]/8 bg-white px-4 py-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Bintang nilai={item.rating} />
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-[#0B2B24]/50">
            <span className="font-semibold text-[#0B2B24]/70">{item.nama || 'Anonim'}</span>
            <span>·</span>
            <span className="rounded-full bg-[#0B2B24]/5 px-2 py-0.5 font-medium text-[#0B2B24]/65">
              {KATEGORI[item.kategori] || item.kategori}
            </span>
            <span>·</span>
            <span>{formatTanggal(item.created_at)}</span>
          </div>
        </div>
        {konfirmasi ? (
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              onClick={hapus}
              disabled={menghapus}
              className="rounded-lg bg-[#9E3B32] px-2.5 py-1.5 text-[11.5px] font-semibold text-white transition hover:bg-[#87322a] disabled:opacity-60"
            >
              {menghapus ? 'Menghapus…' : 'Hapus'}
            </button>
            <button
              onClick={() => setKonfirmasi(false)}
              disabled={menghapus}
              className="rounded-lg border border-[#0B2B24]/12 px-2.5 py-1.5 text-[11.5px] font-semibold text-[#0B2B24]/70 transition hover:bg-[#FBF9F4]"
            >
              Batal
            </button>
          </div>
        ) : (
          <button
            onClick={() => setKonfirmasi(true)}
            aria-label="Hapus feedback"
            title="Hapus (mis. spam)"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#0B2B24]/35 transition hover:bg-[#9E3B32]/8 hover:text-[#9E3B32]"
          >
            <Trash size={16} color="currentColor" />
          </button>
        )}
      </div>
      <p className="mt-2.5 whitespace-pre-line break-words text-[13.5px] leading-relaxed text-[#0B2B24]/85">{item.komentar}</p>
    </li>
  );
}

function KolomMasukan({ judul, sub, warna, Ikon, daftar, kosong, onHapus }) {
  const [tampil, setTampil] = useState(6);
  const terlihat = daftar.slice(0, tampil);

  return (
    <section className="flex flex-col rounded-2xl border border-[#0B2B24]/8 bg-[#FBF9F4]">
      <header className="flex items-center gap-3 border-b border-[#0B2B24]/8 px-5 py-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: warna }}>
          <Ikon size={18} variant="Bold" color="currentColor" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-(family-name:--font-fraunces) text-[16px] font-semibold leading-tight">{judul}</h3>
          <p className="text-[11.5px] text-[#0B2B24]/50">{sub}</p>
        </div>
        <span className="rounded-full px-2.5 py-1 text-[12px] font-bold tabular-nums" style={{ backgroundColor: `${warna}1A`, color: warna }}>
          {daftar.length}
        </span>
      </header>
      {daftar.length === 0 ? (
        <p className="px-5 py-10 text-center text-[13px] text-[#0B2B24]/45">{kosong}</p>
      ) : (
        <>
          <ul className="flex flex-col gap-2.5 p-4">
            {terlihat.map((it) => (
              <KartuMasukan key={it.id} item={it} onHapus={onHapus} />
            ))}
          </ul>
          {daftar.length > tampil && (
            <button
              onClick={() => setTampil((t) => t + 6)}
              className="mx-4 mb-4 rounded-xl border border-[#0B2B24]/12 bg-white py-2.5 text-[13px] font-semibold text-[#0B2B24]/75 transition hover:border-[#C08829]/50 hover:text-[#0B2B24]"
            >
              Tampilkan lebih banyak ({daftar.length - tampil} lagi)
            </button>
          )}
        </>
      )}
    </section>
  );
}

export default function FeedbackTab() {
  const [periode, setPeriode] = useState('semua');
  const [kategori, setKategori] = useState('');
  const [daftar, setDaftar] = useState([]);
  const [ringkasan, setRingkasan] = useState(RINGKASAN_KOSONG);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState('');
  const [pesan, setPesan] = useState(null);
  const [versi, setVersi] = useState(0);

  useEffect(() => {
    if (!pesan) return;
    const id = setTimeout(() => setPesan(null), 3500);
    return () => clearTimeout(id);
  }, [pesan]);

  useEffect(() => {
    let batal = false;
    setMemuat(true);
    setGalat('');
    const params = new URLSearchParams({ periode });
    if (kategori) params.set('kategori', kategori);
    fetch(`/api/admin/feedback?${params}`, { cache: 'no-store' })
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || 'Gagal memuat feedback.');
        return json;
      })
      .then((json) => {
        if (batal) return;
        setDaftar(json.data || []);
        setRingkasan(json.ringkasan || RINGKASAN_KOSONG);
      })
      .catch((err) => !batal && setGalat(err.message))
      .finally(() => !batal && setMemuat(false));
    return () => { batal = true; };
  }, [periode, kategori, versi]);

  async function hapusFeedback(id) {
    try {
      const res = await fetch(`/api/admin/feedback/${id}`, { method: 'DELETE' });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Gagal menghapus feedback.');
      setPesan({ teks: 'Feedback dihapus.' });
      setVersi((v) => v + 1);
      return true;
    } catch (err) {
      setPesan({ teks: err.message, galat: true });
      return false;
    }
  }

  const { total } = ringkasan;
  const berkomentar = daftar.filter((d) => d.komentar);
  const masukanBaik = berkomentar.filter((d) => d.rating >= 4);
  const masukanBuruk = berkomentar.filter((d) => d.rating <= 3);
  const rata = ringkasan.rata_rating;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-(family-name:--font-fraunces) text-[22px] font-semibold leading-tight">Rating & Feedback Website</h2>
          <p className="mt-1 text-[13px] text-[#0B2B24]/55">Penilaian dan masukan pengunjung dari form di halaman utama.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select value={periode} onChange={(e) => setPeriode(e.target.value)} className={selectBase} aria-label="Filter periode">
            {PERIODE.map((p) => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
          <select value={kategori} onChange={(e) => setKategori(e.target.value)} className={selectBase} aria-label="Filter kategori">
            <option value="">Semua kategori</option>
            {Object.entries(KATEGORI).map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
          <button
            onClick={() => setVersi((v) => v + 1)}
            disabled={memuat}
            aria-label="Muat ulang"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0B2B24]/12 bg-white text-[#0B2B24]/60 transition hover:text-[#0B2B24] disabled:opacity-50"
          >
            <Refresh2 size={17} color="currentColor" className={memuat ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {pesan && (
        <div
          className={`rounded-xl border px-4 py-2.5 text-[13px] font-medium ${
            pesan.galat ? 'border-[#9E3B32]/20 bg-[#9E3B32]/8 text-[#9E3B32]' : 'border-[#1F6B4F]/20 bg-[#1F6B4F]/8 text-[#1F6B4F]'
          }`}
        >
          {pesan.teks}
        </div>
      )}

      {galat ? (
        <div className="flex items-start gap-3 rounded-2xl border border-[#9E3B32]/20 bg-[#9E3B32]/6 px-5 py-4 text-[13px] text-[#9E3B32]">
          <Danger size={18} color="currentColor" className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">{galat}</p>
            <button onClick={() => setVersi((v) => v + 1)} className="mt-1 font-semibold underline underline-offset-2">Coba lagi</button>
          </div>
        </div>
      ) : (
        <div className={`flex flex-col gap-6 transition-opacity ${memuat ? 'opacity-60' : ''}`}>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <KartuRingkasan label="Total Feedback" nilai={total} sub={`${berkomentar.length} dengan masukan tertulis`} warna="#0B2B24" Ikon={MessageText1} />
            <KartuRingkasan
              label="Rata-rata Rating"
              nilai={rata == null ? '–' : rata.toFixed(1).replace('.', ',')}
              sub="dari skala 5 bintang"
              warna="#C08829"
              Ikon={Star1}
            />
            <KartuRingkasan label="Puas (★4–5)" nilai={ringkasan.positif} sub={`${persen(ringkasan.positif, total)}% dari total`} warna="#1F6B4F" Ikon={Like1} />
            <KartuRingkasan label="Tidak Puas (★1–2)" nilai={ringkasan.negatif} sub={`${persen(ringkasan.negatif, total)}% dari total`} warna="#9E3B32" Ikon={Dislike} />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
            <SebaranRating perBintang={ringkasan.per_bintang} total={total} sub="Jumlah pengunjung untuk setiap bintang" satuan="orang" className="lg:col-span-3" />

            <section className="rounded-2xl border border-[#0B2B24]/8 bg-white px-5 py-5 lg:col-span-2">
              <h3 className="font-(family-name:--font-fraunces) text-[16px] font-semibold">Per Kategori</h3>
              <p className="text-[11.5px] text-[#0B2B24]/50">Jumlah feedback dan rata-rata rating</p>
              <ul className="mt-4 flex flex-col divide-y divide-[#0B2B24]/6">
                {Object.entries(KATEGORI).map(([k, label]) => {
                  const d = ringkasan.per_kategori?.[k] || { jumlah: 0, rata: null };
                  return (
                    <li key={k} className="flex items-center justify-between gap-3 py-2.5">
                      <span className="text-[13px] font-medium text-[#0B2B24]/80">{label}</span>
                      <span className="flex items-center gap-3 text-[12.5px] tabular-nums">
                        <span className="text-[#0B2B24]/55">{d.jumlah} feedback</span>
                        <span className="flex w-12 items-center justify-end gap-1 font-bold">
                          {d.rata == null ? '–' : d.rata.toFixed(1).replace('.', ',')}
                          <Star1 size={13} variant="Bold" color="#C08829" />
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#C08829]/8 px-3 py-2 text-[11.5px] text-[#0B2B24]/65">
                <EmojiNormal size={15} color="#C08829" className="shrink-0" />
                Netral (★3): <span className="font-bold text-[#0B2B24]">{ringkasan.netral}</span> orang
              </div>
            </section>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <KolomMasukan
              judul="Masukan Positif"
              sub="Komentar dari rating ★4–5"
              warna="#1F6B4F"
              Ikon={Like1}
              daftar={masukanBaik}
              kosong="Belum ada masukan positif pada filter ini."
              onHapus={hapusFeedback}
            />
            <KolomMasukan
              judul="Masukan Perlu Perbaikan"
              sub="Komentar dari rating ★1–3"
              warna="#9E3B32"
              Ikon={Dislike}
              daftar={masukanBuruk}
              kosong="Belum ada keluhan pada filter ini."
              onHapus={hapusFeedback}
            />
          </div>
        </div>
      )}
    </div>
  );
}