-- Transfer tablosu (Supabase). SQL Editor'de calistirin.
create table if not exists public.transfers (
  id text primary key,
  player text not null,
  club text not null default '',
  kind text not null default '',
  fee text not null default '',
  date_text text not null default '',
  no text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.transfers enable row level security;

drop policy if exists "transfers public read" on public.transfers;
create policy "transfers public read"
  on public.transfers for select using (true);
