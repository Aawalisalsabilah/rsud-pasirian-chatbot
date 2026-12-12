export const dynamic = 'force-dynamic';

import { supabase } from '@/lib/supabase-server';
import { ok, gagal, gagalDariDb } from '@/lib/api-respons';

const KATEGORI_VALID = ['umum', 'pelayanan', 'website_chatbot', 'fasilitas'];
const PERIODE_VALID = { '7': 7, '30': 30, '90': 90, semua: null };
const BATAS_DATA = 5000;

export async function GET(request) {
  const q = new URL(request.url).searchParams;
  const kategori = q.get('kategori') || '';
  const periode = q.get('periode') || 'semua';

  if (kategori && !KATEGORI_VALID.includes(kategori)) return gagal('Filter kategori tidak dikenal.');
  if (!(periode in PERIODE_VALID)) return gagal('Filter periode tidak dikenal.');

  let query = supabase
    .from('feedback_website')
    .select('id, rating, kategori, komentar, nama, created_at')
    .order('created_at', { ascending: false })
    .limit(BATAS_DATA);

  if (kategori) query = query.eq('kategori', kategori);
  const hari = PERIODE_VALID[periode];
  if (hari) query = query.gte('created_at', new Date(Date.now() - hari * 86400000).toISOString());

  const { data, error } = await query;
  if (error) return gagalDariDb(error, 'FEEDBACK LIST');

  const rows = data || [];
  const perBintang = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const perKategori = Object.fromEntries(KATEGORI_VALID.map((k) => [k, { jumlah: 0, total: 0 }]));
  for (const r of rows) {
    perBintang[r.rating] += 1;
    perKategori[r.kategori].jumlah += 1;
    perKategori[r.kategori].total += r.rating;
  }

  const total = rows.length;
  const jumlahNilai = rows.reduce((a, r) => a + r.rating, 0);

  return ok({
    data: rows,
    ringkasan: {
      total,
      rata_rating: total ? jumlahNilai / total : null,
      positif: perBintang[4] + perBintang[5],
      netral: perBintang[3],
      negatif: perBintang[1] + perBintang[2],
      per_bintang: perBintang,
      per_kategori: Object.fromEntries(
        Object.entries(perKategori).map(([k, v]) => [k, { jumlah: v.jumlah, rata: v.jumlah ? v.total / v.jumlah : null }])
      ),
    },
  });
}