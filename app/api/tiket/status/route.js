// POST /api/tiket/status — pengguna mengecek status laporannya
// Nomor tiket DAN nomor WA harus cocok. Memakai POST supaya nomor WA tidak tercatat di URL / log.
// Kontrak: docs/kontrak-api-tiket.md bagian 1
export const dynamic = 'force-dynamic';

import { supabase } from '@/lib/supabase-server';
import { ok, gagal, gagalDariDb, bacaJson } from '@/lib/api-respons';
import { cekTiketRateLimit, getClientIp } from '@/lib/rate-limit';
import { POLA_NOMOR_TIKET } from '@/lib/tiket-constants';

export async function POST(request) {
  // Berbeda dari form laporan: kalau Redis bermasalah permintaan DITOLAK,
  // karena batas ini yang mencegah nomor tiket ditebak satu per satu.
  try {
    const { success } = await cekTiketRateLimit.limit(getClientIp(request));
    if (!success) return gagal('Terlalu banyak percobaan. Silakan coba lagi sekitar 15 menit lagi.', 429);
  } catch (e) {
    console.error('[CEK TIKET RATE LIMIT ERROR]', e.message);
    return gagal('Layanan cek status sedang bermasalah. Silakan coba beberapa saat lagi.', 503);
  }

  const body = await bacaJson(request);
  const nomor = typeof body?.nomor_tiket === 'string' ? body.nomor_tiket.trim().toUpperCase() : '';
  if (!POLA_NOMOR_TIKET.test(nomor)) return gagal('Format nomor tiket tidak sesuai. Contoh: TKT-20261027-4821.', 400);
  if (typeof body.no_wa !== 'string' || !/^628\d{8,11}$/.test(body.no_wa)) {
    return gagal('Nomor WhatsApp tidak valid. Gunakan format 628xxxxxxxxxx.', 400);
  }

  const { data, error } = await supabase
    .from('tiket')
    .select('nomor_tiket, jenis, kategori, status, ringkasan_penyelesaian, created_at, updated_at, selesai_at')
    .eq('nomor_tiket', nomor)
    .eq('no_wa', body.no_wa)
    .maybeSingle();

  if (error) return gagalDariDb(error, 'CEK TIKET');
  // Pesan sengaja sama untuk nomor tiket salah maupun nomor WA salah.
  if (!data) return gagal('Tiket tidak ditemukan. Periksa lagi nomor tiket dan nomor WhatsApp Anda.', 404);
  return ok({ data });
}
