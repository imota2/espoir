-- espoir: tabelas privadas e políticas RLS.
-- Execute este arquivo no SQL Editor do projeto Supabase antes de usar contas.

create extension if not exists pgcrypto;

create table if not exists public.diary_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default '',
  content text not null default '',
  category text not null default 'free',
  entry_date date not null default current_date,
  favorite boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  slug text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, slug)
);

create index if not exists diary_entries_user_date_idx
  on public.diary_entries (user_id, entry_date desc);

create index if not exists favorites_user_idx
  on public.favorites (user_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists diary_entries_set_updated_at on public.diary_entries;
create trigger diary_entries_set_updated_at
  before update on public.diary_entries
  for each row execute function public.set_updated_at();

alter table public.diary_entries enable row level security;
alter table public.favorites enable row level security;

drop policy if exists "Own diary entries: select" on public.diary_entries;
create policy "Own diary entries: select"
  on public.diary_entries for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Own diary entries: insert" on public.diary_entries;
create policy "Own diary entries: insert"
  on public.diary_entries for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Own diary entries: update" on public.diary_entries;
create policy "Own diary entries: update"
  on public.diary_entries for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Own diary entries: delete" on public.diary_entries;
create policy "Own diary entries: delete"
  on public.diary_entries for delete to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Own favorites: select" on public.favorites;
create policy "Own favorites: select"
  on public.favorites for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Own favorites: insert" on public.favorites;
create policy "Own favorites: insert"
  on public.favorites for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Own favorites: delete" on public.favorites;
create policy "Own favorites: delete"
  on public.favorites for delete to authenticated
  using (auth.uid() = user_id);
