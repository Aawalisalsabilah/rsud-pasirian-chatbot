'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { JENIS_TIKET, POLA_NOMOR_TIKET, STATUS_TIKET, STATUS_URUTAN, formatTanggalTiket } from '@/lib/tiket-constants';

const PENJELASAN = {
  baru: 'Laporan Anda sudah kami terima dan menunggu diperiksa petugas.',
  diproses: 'Petugas sedang menindaklanjuti laporan Anda.',
  selesai: 'Laporan Anda sudah selesai ditindaklanjuti.',
};

function normalisasiWa(v) {
  const digit = v.replace(/\D/g, '');
  return digit.startsWith('0') ? `62${digit.slice(1)}` : digit;
}

const KARTU = 'bg-white rounded-[28px] shadow-[0_30px_70px_rgba(11,43,36,0.12)] ring-1 ring-[#C08829]/15 p-6 sm:p-8';

function TahapStatus({ status }) {
  const posisi = STATUS_URUTAN.indexOf(status);
  return (
    <ol className="mt-6 grid grid-cols-3" aria-label="Tahap penanganan">
      {STATUS_URUTAN.map((s, i) => {
        const tercapai = i <= posisi;
        return (
          <li key={s} className="relative flex flex-col items-center text-center" aria-current={i === posisi ? 'step' : undefined}>
            {i > 0 && (
              <span className={`absolute top-3.5 right-1/2 w-full h-0.5 ${tercapai ? 'bg-[#1F6B4F]' : 'bg-[#0B2B24]/12'}`} aria-hidden="true" />
            )}
            <span
              className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold ${
                tercapai ? 'bg-[#1F6B4F] text-white' : 'bg-white border-2 border-[#0B2B24]/15 text-[#0B2B24]/45'
              }`}
            >
              {i + 1}
            </span>
            <span className={`mt-2 text-[12.5px] ${i === posisi ? 'font-bold' : 'font-medium text-[#0B2B24]/55'}`}>{STATUS_TIKET[s].label}</span>
          </li>
        );
      })}
    </ol>
  );
}

function HasilTiket({ tiket, onCekLain, diChat }) {
  const Judul = diChat ? 'h2' : 'h1';
  const SubJudul = diChat ? 'h3' : 'h2';
  const rincian = [
    ['Jenis', JENIS_TIKET[tiket.jenis]?.label || tiket.jenis],
    ['Kategori', tiket.kategori],
    ['Dikirim', formatTanggalTiket(tiket.created_at, true)],
    tiket.status === 'selesai'
      ? ['Selesai', formatTanggalTiket(tiket.selesai_at, true)]
      : ['Terakhir diperbarui', formatTanggalTiket(tiket.updated_at, true)],
  ];

  return (
    <section className={diChat ? '' : KARTU} aria-live="polite">
      <p className="text-[12.5px] text-[#0B2B24]/60">Status tiket</p>
      <Judul className={`font-fraunces font-semibold tracking-tight mt-1 break-all ${diChat ? 'text-lg' : 'text-2xl'}`}>{tiket.nomor_tiket}</Judul>

      <TahapStatus status={tiket.status} />
      <p className="mt-5 text-[13.5px] text-[#0B2B24]/75 leading-relaxed text-center">{PENJELASAN[tiket.status]}</p>

      <dl className="mt-6 divide-y divide-[#0B2B24]/8 border-y border-[#0B2B24]/8">
        {rincian.map(([label, isi]) => (
          <div key={label} className="flex justify-between gap-4 py-3 text-[13.5px]">
            <dt className="text-[#0B2B24]/60">{label}</dt>
            <dd className="font-semibold text-right">{isi}</dd>
          </div>
        ))}
      </dl>

      {tiket.status === 'selesai' && tiket.ringkasan_penyelesaian && (
        <div className="mt-6 rounded-2xl bg-[#1F6B4F]/6 border border-[#1F6B4F]/15 p-4">
          <SubJudul className="text-[13px] font-semibold text-[#1F6B4F]">Hasil tindak lanjut</SubJudul>
          <p className="mt-1.5 text-[13.5px] leading-relaxed whitespace-pre-line wrap-break-word">{tiket.ringkasan_penyelesaian}</p>
        </div>
      )}

      <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
        <button
          type="button"
          onClick={onCekLain}
          className="inline-flex items-center justify-center border border-[#0B2B24]/15 hover:border-[#C08829]/50 hover:bg-[#C08829]/5 font-fraunces font-bold px-5 py-3 rounded-full transition"
        >
          Cek tiket lain
        </button>
        {!diChat && (
          <Link href="/" className="inline-flex items-center justify-center bg-[#0B2B24] hover:bg-[#153b31] text-white font-fraunces font-bold px-5 py-3 rounded-full transition">
            Kembali ke beranda
          </Link>
        )}
      </div>
    </section>
  );
}

// Dipakai di halaman /cek-tiket dan di dalam percakapan chatbot (diChat).
export default function CekTiketForm({ nomorAwal, diChat = false }) {
  const uid = useId();
  const [nomor, setNomor] = useState(nomorAwal.toUpperCase());
  const [noWa, setNoWa] = useState('');
  const [dicoba, setDicoba] = useState(false);
  const [memuat, setMemuat] = useState(false);
  const [galat, setGalat] = useState('');
  const [tiket, setTiket] = useState(null);

  const errNomor = POLA_NOMOR_TIKET.test(nomor.trim()) ? '' : 'Tulis nomor tiket lengkap, contoh TKT-20261027-4821.';
  const errWa = /^628\d{8,11}$/.test(normalisasiWa(noWa)) ? '' : 'Gunakan nomor WhatsApp yang dipakai saat mengirim laporan, contoh 0857xxxxxxx.';

  async function cek(e) {
    e.preventDefault();
    setDicoba(true);
    if (errNomor || errWa || memuat) return;
    setMemuat(true);
    setGalat('');
    try {
      const res = await fetch('/api/tiket/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({ nomor_tiket: nomor.trim(), no_wa: normalisasiWa(noWa) }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.data) setTiket(json.data);
      else setGalat(json.error || 'Status belum bisa dicek. Silakan coba lagi.');
    } catch {
      setGalat('Tidak bisa terhubung ke server. Periksa koneksi internet Anda lalu coba lagi.');
    } finally {
      setMemuat(false);
    }
  }

  function cekLain() {
    setTiket(null);
    setNomor('');
    setNoWa('');
    setDicoba(false);
  }

  if (tiket) return <HasilTiket tiket={tiket} onCekLain={cekLain} diChat={diChat} />;

  const Judul = diChat ? 'h2' : 'h1';
  const kelasInput = (salah) =>
    `mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-[13.5px] outline-none focus:ring-2 transition bg-white ${
      salah ? 'border-[#9E3B32] focus:ring-[#9E3B32]/15' : 'border-[#0B2B24]/12 focus:border-[#C08829] focus:ring-[#C08829]/15'
    }`;
  const kolom = [
    { id: `${uid}-nomor-tiket`, label: 'Nomor tiket', err: errNomor, value: nomor, contoh: 'TKT-20261027-4821', maxLength: 17,
      ubah: (v) => setNomor(v.toUpperCase().replace(/[^A-Z0-9-]/g, '')), props: { type: 'text', autoComplete: 'off', autoCapitalize: 'characters' } },
    { id: `${uid}-no-wa`, label: 'Nomor WhatsApp', err: errWa, value: noWa, contoh: '0857xxxxxxx', maxLength: 20,
      ubah: (v) => setNoWa(v.replace(/[^0-9+\s-]/g, '')), props: { type: 'tel', inputMode: 'tel', autoComplete: 'tel' } },
  ];

  return (
    <section className={diChat ? '' : KARTU}>
      <Judul className={`font-fraunces font-semibold tracking-tight ${diChat ? 'text-lg' : 'text-2xl sm:text-[1.75rem]'}`}>Cek status tiket Anda</Judul>
      <p className="text-[13.5px] text-[#0B2B24]/60 mt-1.5 leading-relaxed">
        Masukkan nomor tiket dan nomor WhatsApp yang Anda pakai saat mengirim laporan.
      </p>

      <form onSubmit={cek} noValidate className="mt-6 space-y-5">
        {kolom.map((k) => {
          const salah = dicoba && !!k.err;
          return (
            <div key={k.id}>
              <label htmlFor={k.id} className="text-[12.5px] font-semibold text-[#0B2B24]/70">{k.label}</label>
              <input
                id={k.id}
                {...k.props}
                maxLength={k.maxLength}
                placeholder={`Contoh: ${k.contoh}`}
                value={k.value}
                onChange={(e) => k.ubah(e.target.value)}
                aria-invalid={salah}
                aria-describedby={salah ? `err-${k.id}` : undefined}
                className={kelasInput(salah)}
              />
              {salah && <p id={`err-${k.id}`} className="text-[12px] text-[#9E3B32] mt-1.5 leading-relaxed">{k.err}</p>}
            </div>
          );
        })}

        {galat && (
          <p role="alert" className="text-[13px] text-[#9E3B32] bg-[#9E3B32]/8 rounded-xl px-4 py-3 leading-relaxed">{galat}</p>
        )}

        <button
          type="submit"
          disabled={memuat}
          className="w-full flex items-center justify-center bg-linear-to-b from-[#DDB169] to-[#C08829] hover:from-[#e6bd7c] hover:to-[#ca9235] disabled:opacity-60 disabled:cursor-not-allowed font-fraunces font-bold py-3.5 rounded-full transition shadow-[0_8px_20px_rgba(192,136,41,0.35)]"
        >
          {memuat ? 'Mengecek...' : 'Cek status'}
        </button>
        <p className="text-[12.5px] text-[#0B2B24]/60 text-center">
          Belum pernah melapor?{' '}
          <Link href="/tindak-lanjut" className="font-semibold text-[#8A5A12] hover:underline">Ajukan permintaan atau pengaduan</Link>
        </p>
      </form>
    </section>
  );
}
