-- Portfolio storage schema for Supabase.
-- Run this once in the Supabase SQL Editor.

create table if not exists public.portfolio (
  id integer primary key,
  revision integer not null default 1,
  data jsonb not null,
  constraint portfolio_singleton check (id = 1)
);

create table if not exists public.sessions (
  id text primary key,
  expires bigint not null
);

create table if not exists public.login_attempts (
  time bigint not null
);

create index if not exists sessions_expires_idx
  on public.sessions (expires);

alter table public.portfolio enable row level security;
alter table public.sessions enable row level security;
alter table public.login_attempts enable row level security;

-- The application accesses these tables only from server-side code with the
-- Supabase secret key. No anonymous or authenticated client access is needed.
revoke all on table public.portfolio from anon, authenticated;
revoke all on table public.sessions from anon, authenticated;
revoke all on table public.login_attempts from anon, authenticated;

insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', false)
on conflict (id) do nothing;

-- Uploaded files are served through the application's authenticated media route.
-- No direct public Storage access is granted.
