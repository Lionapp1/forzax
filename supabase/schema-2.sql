-- Lig verisi tablolari (Supabase). SQL Editor'de calistirin (schema.sql'den sonra).
create table if not exists public.standings (
  pos int primary key,
  team text not null,
  p int not null default 0,
  w int not null default 0,
  d int not null default 0,
  l int not null default 0,
  gf int not null default 0,
  ga int not null default 0,
  gd int not null default 0,
  pts int not null default 0,
  zone text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.scorers (
  name text primary key,
  team text not null default '',
  goals int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.fixtures (
  id text primary key,
  match_date text not null default '',
  kickoff timestamptz,
  home text not null default '',
  away text not null default '',
  comp text not null default '',
  time_text text not null default '',
  place text not null default '',
  played boolean not null default false,
  score text,
  updated_at timestamptz not null default now()
);

create index if not exists fixtures_kickoff_idx on public.fixtures (kickoff);

alter table public.standings enable row level security;
alter table public.scorers enable row level security;
alter table public.fixtures enable row level security;

drop policy if exists "standings public read" on public.standings;
create policy "standings public read" on public.standings for select using (true);
drop policy if exists "scorers public read" on public.scorers;
create policy "scorers public read" on public.scorers for select using (true);
drop policy if exists "fixtures public read" on public.fixtures;
create policy "fixtures public read" on public.fixtures for select using (true);
