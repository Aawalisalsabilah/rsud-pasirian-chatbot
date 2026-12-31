'use client';

import { useState } from 'react';
import { Like1, Dislike } from 'iconsax-react';

const PILIHAN = [
  { membantu: true, label: 'Membantu', Ikon: Like1 },
  { membantu: false, label: 'Tidak membantu', Ikon: Dislike },
];

export default function UmpanBalik({ pertanyaan, jawaban, gapId, onTercatat }) {
  const [status, setStatus] = useState('idle'); // idle | loading | membantu | tidak | galat

  async function kirim(membantu) {
    setStatus('loading');
    try {
      const res = await fetch('/api/chat/umpan-balik', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pertanyaan, jawaban, membantu, gap_id: gapId }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { data } = await res.json();
      setStatus(membantu ? 'membantu' : 'tidak');
      onTercatat(data.gap_id);
    } catch (e) {
      console.error('[UMPAN BALIK]', e.message);
      setStatus('galat');
    }
  }

  if (status === 'membantu' || status === 'tidak') {
    return (
      <p role="status" className="text-xs md:text-[13px] text-[#0B2B24]/65">
        {status === 'membantu'
          ? 'Terima kasih atas penilaian Anda.'
          : 'Terima kasih. Jawaban ini akan ditinjau petugas kami.'}
      </p>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs md:text-[13px] text-[#0B2B24]/65">Apakah jawaban ini membantu?</span>
      {PILIHAN.map(({ membantu, label, Ikon }) => (
        <button
          key={label}
          type="button"
          onClick={() => kirim(membantu)}
          disabled={status === 'loading'}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#0B2B24]/15 px-3 py-1.5 text-xs font-semibold text-[#0B2B24]/75 transition hover:border-[#C08829]/60 hover:bg-[#C08829]/8 disabled:opacity-50"
        >
          <Ikon size={15} color="currentColor" aria-hidden="true" />
          {label}
        </button>
      ))}
      {status === 'galat' && (
        <span role="alert" className="text-xs text-[#9E3B32]">Penilaian belum terkirim. Silakan coba lagi.</span>
      )}
    </div>
  );
}
