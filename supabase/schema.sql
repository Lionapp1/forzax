-- ForzaX haber tablosu (Supabase). Supabase paneli > SQL Editor'de calistirin.
create table if not exists public.articles (
  id text primary key,
  cat text not null,
  badge text not null default '',
  badge_cls text not null default '',
  renk text not null default '',
  title text not null,
  dek text not null default '',
  date timestamptz not null,
  body jsonb not null default '[]'::jsonb,
  sources jsonb not null default '[]'::jsonb,
  source text not null default '',
  url text not null default '',
  live boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_date_idx on public.articles (date desc);
create index if not exists articles_cat_date_idx on public.articles (cat, date desc);

alter table public.articles enable row level security;

-- Herkes okuyabilir (anon key ile site okur); yazma yalnizca service_role (RLS bypass) ile.
drop policy if exists "articles public read" on public.articles;
create policy "articles public read"
  on public.articles for select
  using (true);
