-- =====================================================================
--  SKEMA UMPAN BALIK JAWABAN CHATBOT (tombol 👍 / 👎)
-- =====================================================================
--  Jalankan SETELAH schema-tiket.sql, cukup sekali oleh satu orang:
--    Supabase Dashboard -> SQL Editor -> New query -> tempel file ini -> Run
--  Aman dijalankan ulang. Tidak mengubah tabel yang sudah ada.
-- =====================================================================

create table if not exists public.umpan_balik_chatbot (
  id                 uuid primary key default gen_random_uuid(),
  pertanyaan         text not null check (char_length(trim(pertanyaan)) between 1 and 1000),
  jawaban            text not null check (char_length(trim(jawaban)) between 1 and 4000),
  membantu           boolean not null,                  -- true = 👍, false = 👎
  information_gap_id uuid references public.information_gap (id) on delete set null,
  created_at         timestamptz not null default now()
);

create index if not exists umpan_balik_chatbot_membantu_idx on public.umpan_balik_chatbot (membantu);

-- RLS aktif tanpa policy = hanya bisa diakses lewat API server (SUPABASE_SECRET_KEY).
alter table public.umpan_balik_chatbot enable row level security;

-- Supaya API Supabase langsung mengenali tabel baru.
notify pgrst, 'reload schema';
