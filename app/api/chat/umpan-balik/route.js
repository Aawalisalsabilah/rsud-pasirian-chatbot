// POST /api/chat/umpan-balik — pengguna menilai jawaban chatbot (👍 / 👎)
// 👎 juga dicatat sebagai information gap "tidak_memadai" supaya ditinjau admin (B06).
// Kontrak: docs/kontrak-api-tiket.md bagian 4
export const dynamic = 'force-dynamic';

import { supabase } from '@/lib/supabase-server';
import { ok, gagal, gagalDariDb, bacaJson, POLA_UUID } from '@/lib/api-respons';
import { umpanBalikRateLimit, getClientIp } from '@/lib/rate-limit';
import { catatGap } from '@/lib/information-gap';

const teks = (nilai, maks) => (typeof nilai === 'string' ? nilai.trim().slice(0, maks) : '');

export async function POST(request) {
  try {
    const { success } = await umpanBalikRateLimit.limit(getClientIp(request));
    if (!success) return gagal('Terlalu banyak penilaian. Silakan coba lagi nanti.', 429);
  } catch (e) {
    console.error('[UMPAN BALIK RATE LIMIT ERROR - FAIL OPEN]', e.message);
  }

  const body = await bacaJson(request);
  const pertanyaan = teks(body?.pertanyaan, 1000);
  const jawaban = teks(body?.jawaban, 4000);
  if (!pertanyaan || !jawaban || typeof body.membantu !== 'boolean') return gagal('Data penilaian tidak valid.', 400);
  if (body.gap_id != null && !POLA_UUID.test(String(body.gap_id))) return gagal('Referensi information gap tidak valid.', 400);

  // Kalau chatbot sudah mencatat pertanyaan ini sebagai gap, jangan dihitung dua kali.
  let gapId = body.gap_id || null;
  if (!body.membantu && !gapId) gapId = await catatGap(pertanyaan, 'tidak_memadai');

  const baris = { pertanyaan, jawaban, membantu: body.membantu, information_gap_id: gapId };
  let { error } = await supabase.from('umpan_balik_chatbot').insert(baris);
  // gap sudah dihapus -> simpan tanpa referensi
  if (error?.code === '23503') {
    gapId = null;
    ({ error } = await supabase.from('umpan_balik_chatbot').insert({ ...baris, information_gap_id: null }));
  }
  if (error) {
    // Penilaian 👎 tetap sampai ke admin lewat information gap, jadi pengguna tidak perlu mengulang.
    if (body.membantu || !gapId) return gagalDariDb(error, 'UMPAN BALIK INSERT');
    console.error('[UMPAN BALIK INSERT ERROR]', error.code, error.message);
  }
  return ok({ data: { gap_id: gapId } }, 201);
}
