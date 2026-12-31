'use client';

// Form laporan / cek tiket yang tampil sebagai balasan di dalam percakapan,
// supaya pengguna tidak keluar dari halaman chatbot.
import { useEffect, useRef } from 'react';
import FormTindakLanjut from '../tindak-lanjut/FormTindakLanjut';
import CekTiketForm from '../cek-tiket/CekTiketForm';

export default function FormDiChat({ jenis, gapId, pertanyaan, nomor, onTutup }) {
  const ref = useRef(null);
  const gulir = () => ref.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  useEffect(gulir, []);

  return (
    <div ref={ref} className="scroll-mt-8">
      {jenis === 'cek' ? (
        <CekTiketForm nomorAwal={nomor} diChat />
      ) : (
        <FormTindakLanjut
          gapId={gapId}
          deskripsiAwal={pertanyaan}
          diChat
          onTerkirim={() => requestAnimationFrame(gulir)}
          onTutup={onTutup}
        />
      )}
    </div>
  );
}
