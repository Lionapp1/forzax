-- Bildirim abonelikleri (Web Push). SQL Editor'de calistirin.
create table if not exists public.subscriptions (
  endpoint text primary key,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);

alter table public.subscriptions enable row level security;

-- Anon yalnizca kendi aboneligini ekleyip silebilir (endpoint zaten gizli bir URL'dir).
drop policy if exists "subscriptions anon insert" on public.subscriptions;
create policy "subscriptions anon insert"
  on public.subscriptions for insert to anon with check (true);

drop policy if exists "subscriptions anon delete" on public.subscriptions;
create policy "subscriptions anon delete"
  on public.subscriptions for delete to anon using (true);

-- Okuma yalnizca service_role ile (RLS bypass); fetcher gonderimde kullanir.
