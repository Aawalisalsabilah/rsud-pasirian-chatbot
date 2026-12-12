'use client';

import { useState } from 'react';

const KATEGORI = [
  { value: 'pelayanan', label: 'Pelayanan' },
  { value: 'website_chatbot', label: 'Website & Chatbot' },
  { value: 'fasilitas', label: 'Fasilitas' },
  { value: 'umum', label: 'Lainnya' },
];

const LABEL_RATING = ['', 'Sangat kurang', 'Kurang', 'Cukup', 'Baik', 'Sangat baik'];
const MAKS_KOMENTAR = 500;
const STAR_PATH = 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8Z';

export default function FeedbackForm() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [kategori, setKategori] = useState('pelayanan');
  const [komentar, setKomentar] = useState('');
  const [nama, setNama] = useState('');
  const [status, setStatus] = useState('idle');
  const [pesanError, setPesanError] = useState('');

  const aktif = hover || rating;

  async function kirim(e) {
    e.preventDefault();
    if (!rating) {
      setPesanError('Silakan pilih jumlah bintang terlebih dahulu.');
      return;
    }
    setStatus('loading');
    setPesanError('');
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, kategori, komentar, nama }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Gagal mengirim feedback.');
      setStatus('sukses');
    } catch (err) {
      setStatus('idle');
      setPesanError(err.message || 'Gagal mengirim feedback. Silakan coba lagi.');
    }
  }

  function ulangi() {
    setRating(0);
    setHover(0);
    setKategori('pelayanan');
    setKomentar('');
    setNama('');
    setStatus('idle');
  }

  if (status === 'sukses') {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center bg-[#FBF9F4] border border-[#0B2B24]/6 rounded-3xl px-6 sm:px-10 py-12 sm:py-14">
        <div className="w-14 h-14 rounded-full bg-[#1F6B4F]/10 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="#1F6B4F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h3 className="font-fraunces font-semibold text-2xl sm:text-[1.75rem] tracking-tight mt-5 text-[#0B2B24]">
          Terima kasih atas masukan Anda
        </h3>
        <p className="text-[#0B2B24]/60 text-[14.5px] mt-3 leading-relaxed max-w-sm">
          Feedback Anda membantu RSUD Pasirian terus memperbaiki pelayanan dan informasi di website ini.
        </p>
        <button
          type="button"
          onClick={ulangi}
          className="mt-7 inline-flex items-center gap-2 border border-[#0B2B24]/15 hover:border-[#C08829]/50 hover:bg-[#C08829]/5 text-[#0B2B24] font-fraunces font-bold px-5 py-3 rounded-full transition"
        >
          Kirim feedback lain
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={kirim}
      className="h-full bg-[#FBF9F4] border border-[#0B2B24]/6 rounded-3xl px-6 sm:px-10 py-10 sm:py-12"
    >
      <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C08829]">Rating & Feedback</span>
      <h3 className="font-fraunces font-semibold text-3xl sm:text-[2.25rem] tracking-tight mt-2 text-[#0B2B24]">
        Bagaimana pengalaman Anda?
      </h3>
      <p className="text-[#0B2B24]/60 text-[14.5px] mt-3 leading-relaxed">
        Beri nilai dan masukan untuk pelayanan RSUD Pasirian maupun website ini.
      </p>

      <div className="mt-6">
        <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              aria-label={`${n} bintang`}
              onClick={() => { setRating(n); setPesanError(''); }}
              onMouseEnter={() => setHover(n)}
              className="p-0.5 rounded-md transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C08829]/50"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-8 h-8"
                fill={n <= aktif ? '#C08829' : 'none'}
                stroke={n <= aktif ? '#C08829' : '#0B2B24'}
                strokeOpacity={n <= aktif ? 1 : 0.25}
                strokeWidth="1.5"
              >
                <path d={STAR_PATH} />
              </svg>
            </button>
          ))}
          <span className="ml-3 text-[13.5px] font-medium text-[#0B2B24]/70 min-w-[90px]">
            {aktif ? LABEL_RATING[aktif] : 'Pilih bintang'}
          </span>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-[13px] font-semibold text-[#0B2B24] mb-2">Tentang apa?</p>
        <div className="flex flex-wrap gap-2">
          {KATEGORI.map((k) => {
            const dipilih = kategori === k.value;
            return (
              <button
                key={k.value}
                type="button"
                onClick={() => setKategori(k.value)}
                className={`px-4 py-2 rounded-full text-[13px] font-medium border transition ${
                  dipilih
                    ? 'bg-[#0B2B24] border-[#0B2B24] text-white'
                    : 'bg-white border-[#0B2B24]/12 text-[#0B2B24]/75 hover:border-[#C08829]/50 hover:bg-[#C08829]/5'
                }`}
              >
                {k.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="feedback-komentar" className="text-[13px] font-semibold text-[#0B2B24]">
          Masukan <span className="font-normal text-[#0B2B24]/45">(opsional)</span>
        </label>
        <textarea
          id="feedback-komentar"
          value={komentar}
          onChange={(e) => setKomentar(e.target.value.slice(0, MAKS_KOMENTAR))}
          rows={4}
          placeholder="Ceritakan pengalaman atau saran Anda…"
          className="mt-2 w-full resize-none rounded-2xl border border-[#0B2B24]/12 bg-white px-4 py-3 text-[14px] text-[#0B2B24] placeholder:text-[#0B2B24]/35 focus:outline-none focus:border-[#C08829]/60 focus:ring-2 focus:ring-[#C08829]/15 transition"
        />
        <p className="text-right text-[11.5px] text-[#0B2B24]/40 mt-1">{komentar.length}/{MAKS_KOMENTAR}</p>
      </div>

      <div className="mt-2">
        <label htmlFor="feedback-nama" className="text-[13px] font-semibold text-[#0B2B24]">
          Nama <span className="font-normal text-[#0B2B24]/45">(opsional)</span>
        </label>
        <input
          id="feedback-nama"
          type="text"
          value={nama}
          maxLength={60}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Boleh dikosongkan"
          className="mt-2 w-full rounded-full border border-[#0B2B24]/12 bg-white px-4 py-3 text-[14px] text-[#0B2B24] placeholder:text-[#0B2B24]/35 focus:outline-none focus:border-[#C08829]/60 focus:ring-2 focus:ring-[#C08829]/15 transition"
        />
      </div>

      {pesanError && (
        <p className="mt-4 text-[13px] text-[#9E3B32] bg-[#9E3B32]/8 border border-[#9E3B32]/15 rounded-xl px-4 py-2.5">
          {pesanError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0B2B24] hover:bg-[#153b31] disabled:opacity-60 disabled:cursor-not-allowed text-white font-fraunces font-bold px-6 py-3 rounded-full transition"
      >
        {status === 'loading' ? 'Mengirim…' : 'Kirim Feedback'}
      </button>
    </form>
  );
}