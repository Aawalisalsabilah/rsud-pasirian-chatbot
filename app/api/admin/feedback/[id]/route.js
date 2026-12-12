export const dynamic = 'force-dynamic';

import { supabase } from '@/lib/supabase-server';
import { ok, gagal, gagalDariDb, POLA_UUID } from '@/lib/api-respons';

export async function DELETE(request, { params }) {
  const { id } = await params;
  if (!POLA_UUID.test(id)) return gagal('Feedback tidak ditemukan.', 404);

  const { data, error } = await supabase.from('feedback_website').delete().eq('id', id).select('id').maybeSingle();
  if (error) return gagalDariDb(error, 'FEEDBACK DELETE');
  if (!data) return gagal('Feedback tidak ditemukan.', 404);
  return ok({ data: { ok: true } });
}