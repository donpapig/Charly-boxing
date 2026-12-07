-- Charly Boxing Marrakech — Supabase CRM Schema
-- Run in Supabase SQL Editor when ready to activate cloud lead storage.

create extension if not exists "pgcrypto";

create table if not exists public.cb_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  goal text not null,
  package text not null,
  location text not null,
  note text default '',
  language text default 'fr',
  status text not null default 'new' check (status in ('new', 'contacted', 'booked', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists cb_leads_created_at_idx on public.cb_leads (created_at desc);

alter table public.cb_leads enable row level security;

drop policy if exists "Allow public lead inserts" on public.cb_leads;
create policy "Allow public lead inserts"
  on public.cb_leads
  for insert
  to anon, authenticated
  with check (true);
