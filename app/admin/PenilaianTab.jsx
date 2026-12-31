'use client';

// Tab "Penilaian Tindak Lanjut": rating yang diisi pengguna dari link WhatsApp setelah tiket selesai.
// Berbeda dengan FeedbackTab, yang berisi penilaian website dari form di beranda.
import { useEffect, useState } from 'react';
import { Star1, Like1, Dislike, TicketStar, Refresh2, Danger, ArrowRight2 } from 'iconsax-react';
import { ambilPenilaian } from '@/lib/tiket-api';
import { JENIS_TIKET, KATEGORI_TIKET } from '@/lib/tiket-constants';
import { Bintang, KartuRingkasan, SebaranRating, formatTanggal, persen, selectBase } from './FeedbackTab';

const PER_HALAMAN = 10;

export default function PenilaianTab({ onBukaTiket }) {
  const [versi, setVersi] = useState(0);
  const [hasil, setHasil] = useState({ versi: -1, daftar: [], tiketSelesai: 0, galat: '' });
  const [bintang, setBintang] = useState('');
  const [kategori, setKategori] = useState('');
  const [tampil, setTampil] = useState(PER_HALAMAN);

  useEffect(() => {
    let batal = false;
    ambilPenilaian()
      .then((d) => !batal && setHasil({ versi, ...d, galat: '' }))
      .catch((e) => !batal && setHasil((h) => ({ ...h, versi, galat: e.message })));
    return () => { batal = true; };
  }, [versi]);

  const memuat = hasil.versi !== versi;
  const { daftar, tiketSelesai, galat } = hasil;
  const total = daftar.length;
  const perBintang = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  daftar.forEach((d) => { perBintang[d.rating] += 1; });
  const puas = perBintang[4] + perBintang[5];
  const tidakPuas = perBintang[1] + perBintang[2];
  const rata = total ? daftar.reduce((a, d) => a + d.rating, 0) / total : null;
  const tersaring = daftar.filter((d) => (!bintang || d.rating === Number(bintang)) && (!kategori || d.kategori === kategori));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-(family-name:--font-fraunces) text-[22px] font-semibold leading-tight">Penilaian Tindak Lanjut</h2>
          <p className="mt-1 text-[13px] text-[#0B2B24]/55">Penilaian pengguna setelah tiketnya selesai, diisi dari link di WhatsApp.</p>
        </div>
        <button
          onClick={() => setVersi((v) => v + 1)}
          disabled={memuat}
          aria-label="Muat ulang"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0B2B24]/12 bg-white text-[#0B2B24]/60 transition hover:text-[#0B2B24] disabled:opacity-50"
        >
          <Refresh2 size={17} color="currentColor" className={memuat ? 'animate-spin' : ''} />
        </button>
      </div>

      {galat ? (
        <div role="alert" className="flex items-start gap-3 rounded-2xl border border-[#9E3B32]/20 bg-[#9E3B32]/6 px-5 py-4 text-[13px] text-[#9E3B32]">
          <Danger size={18} color="currentColor" className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">{galat}</p>
            <button onClick={() => setVersi((v) => v + 1)} className="mt-1 font-semibold underline underline-offset-2">Coba lagi</button>
          </div>
        </div>
      ) : (
        <div className={`flex flex-col gap-6 transition-opacity ${memuat ? 'opacity-60' : ''}`} aria-busy={memuat}>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <KartuRingkasan label="Rata-rata rating" nilai={rata == null ? '–' : rata.toFixed(1).replace('.', ',')} sub="dari skala 5 bintang" warna="#C08829" Ikon={Star1} />
            <KartuRingkasan label="Tiket dinilai" nilai={total} sub={`dari ${tiketSelesai} tiket selesai`} warna="#0B2B24" Ikon={TicketStar} />
            <KartuRingkasan label="Puas (★4–5)" nilai={puas} sub={`${persen(puas, total)}% dari penilaian`} warna="#1F6B4F" Ikon={Like1} />
            <KartuRingkasan label="Tidak puas (★1–2)" nilai={tidakPuas} sub={`${persen(tidakPuas, total)}% dari penilaian`} warna="#9E3B32" Ikon={Dislike} />
          </div>

          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-5">
            <SebaranRating perBintang={perBintang} total={total} sub="Jumlah tiket untuk setiap bintang" satuan="tiket" className="lg:col-span-2" />

            <section className="rounded-2xl border border-[#0B2B24]/8 bg-white lg:col-span-3">
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0B2B24]/8 px-5 py-4">
                <h3 className="font-(family-name:--font-fraunces) text-[16px] font-semibold">{tersaring.length} Penilaian</h3>
                <div className="flex flex-wrap gap-2">
                  <select value={bintang} onChange={(e) => { setBintang(e.target.value); setTampil(PER_HALAMAN); }} className={selectBase} aria-label="Filter bintang">
                    <option value="">Semua bintang</option>
                    {[5, 4, 3, 2, 1].map((b) => <option key={b} value={b}>{b} bintang</option>)}
                  </select>
                  <select value={kategori} onChange={(e) => { setKategori(e.target.value); setTampil(PER_HALAMAN); }} className={selectBase} aria-label="Filter kategori">
                    <option value="">Semua kategori</option>
                    {KATEGORI_TIKET.map((k) => <option key={k.value} value={k.value}>{k.value}</option>)}
                  </select>
                </div>
              </header>

              {tersaring.length === 0 ? (
                <p className="px-5 py-10 text-center text-[13px] text-[#0B2B24]/45">
                  {memuat ? 'Memuat penilaian…' : total ? 'Tidak ada penilaian pada filter ini.' : 'Belum ada tiket yang dinilai pengguna.'}
                </p>
              ) : (
                <ul className="divide-y divide-[#0B2B24]/8">
                  {tersaring.slice(0, tampil).map((d) => (
                    <li key={d.nomor_tiket} className="px-5 py-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Bintang nilai={d.rating} size={16} />
                          <p className="mt-1 text-[13.5px] font-semibold">{d.nama || <span className="font-normal italic text-[#0B2B24]/50">Tanpa nama</span>}</p>
                          <p className="mt-0.5 text-[12px] text-[#0B2B24]/55">
                            {d.nomor_tiket} · {JENIS_TIKET[d.jenis]?.label || d.jenis} · {d.kategori}
                          </p>
                          <p className="text-[12px] text-[#0B2B24]/55">Dinilai {formatTanggal(d.created_at)}</p>
                        </div>
                        <button
                          onClick={() => onBukaTiket(d.nomor_tiket)}
                          aria-label={`Lihat tiket ${d.nomor_tiket}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#0B2B24]/12 px-3 py-1.5 text-[12.5px] font-semibold text-[#0B2B24]/80 transition hover:border-[#C08829]/50 hover:text-[#0B2B24]"
                        >
                          Lihat tiket <ArrowRight2 size={13} color="currentColor" />
                        </button>
                      </div>
                      {d.komentar && (
                        <p className="mt-2.5 whitespace-pre-line break-words rounded-xl bg-[#FBF9F4] px-4 py-3 text-[13.5px] leading-relaxed text-[#0B2B24]/85">{d.komentar}</p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              {tersaring.length > tampil && (
                <div className="border-t border-[#0B2B24]/8 p-4">
                  <button
                    onClick={() => setTampil((t) => t + PER_HALAMAN)}
                    className="w-full rounded-xl border border-[#0B2B24]/12 py-2.5 text-[13px] font-semibold text-[#0B2B24]/75 transition hover:border-[#C08829]/50 hover:text-[#0B2B24]"
                  >
                    Tampilkan lebih banyak ({tersaring.length - tampil} lagi)
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
