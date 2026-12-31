// GET /api/admin/penilaian — semua penilaian hasil tindak lanjut (rating per tiket, B11)
// Otomatis hanya untuk admin (middleware.js melindungi /api/admin/*)
export const dynamic = 'force-dynamic';

import { supabase } from '@/lib/supabase-server';
import { ok, gagalDariDb } from '@/lib/api-respons';
import { satu } from '@/lib/tiket-server';

const BATAS_DATA = 1000;

export async function GET() {
  const [daftar, selesai] = await Promise.all([
    supabase
      .from('tiket_rating')
      .select('rating, komentar, created_at, tiket(nomor_tiket, jenis, kategori, nama)')
      .order('created_at', { ascending: false })
      .limit(BATAS_DATA),
    supabase.from('tiket').select('id', { count: 'exact', head: true }).eq('status', 'selesai'),
  ]);

  const galat = daftar.error || selesai.error;
  if (galat) return gagalDariDb(galat, 'PENILAIAN LIST');

  return ok({
    data: (daftar.data || []).map(({ tiket, ...r }) => ({ ...satu(tiket), ...r })),
    tiket_selesai: selesai.count ?? 0,
  });
}
