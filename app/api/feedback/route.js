export const dynamic = 'force-dynamic';

import { supabase } from '@/lib/supabase-server';
import { ok, gagal, gagalDariDb, bacaJson } from '@/lib/api-respons';
import { feedbackRateLimit, getClientIp } from '@/lib/rate-limit';

const KATEGORI_VALID = ['umum', 'pelayanan', 'website_chatbot', 'fasilitas'];

function teksOpsional(nilai) {
  if (typeof nilai !== 'string') return null;
  const bersih = nilai.trim();
  return bersih ? bersih : null;
}

export async function POST(request) {
  const ip = getClientIp(request);
  try {
    const { success } = await feedbackRateLimit.limit(ip);
    if (!success) return gagal('Terlalu banyak kiriman. Silakan coba lagi nanti.', 429);
  } catch (e) {
    console.error('[FEEDBACK RATE LIMIT]', e?.message);
  }

  const body = await bacaJson(request);
  if (!body) return gagal('Data tidak valid.', 400);

  const rating = body.rating;
  const kategori = KATEGORI_VALID.includes(body.kategori) ? body.kategori : 'umum';
  const komentar = teksOpsional(body.komentar);
  const nama = teksOpsional(body.nama);

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return gagal('Pilih rating 1 sampai 5 bintang.', 400);
  if (komentar && komentar.length > 500) return gagal('Komentar maksimal 500 karakter.', 400);
  if (nama && nama.length > 60) return gagal('Nama maksimal 60 karakter.', 400);

  const { error } = await supabase.from('feedback_website').insert({ rating, kategori, komentar, nama });
  if (error) return gagalDariDb(error, 'FEEDBACK INSERT');

  return ok({ data: { ok: true } }, 201);
}