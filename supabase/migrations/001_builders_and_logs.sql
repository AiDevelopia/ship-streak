-- Task #9: Supabase tables for builders and logs.
--
-- These tables mirror src/lib/types.ts (Builder and Log). Column names are
-- snake_case in the database and are mapped to camelCase in src/lib/data.ts.
--
-- Apply this in the Supabase Dashboard -> SQL Editor, or with the Supabase CLI.
--
-- Row level security:
--   * Anyone (anon or authenticated) can read builders and logs.
--   * Writes require Supabase Auth. Each builder row is linked to a Supabase
--     user id (user_id references auth.users). A trigger creates a builder
--     row automatically on first GitHub sign-in, pulling handle/name from the
--     provider's user_meta_data so a user cannot forge another builder's
--     handle. Users can update their own builder fields but never their
--     handle or user_id. Log writes are only allowed for the authenticated
--     user who owns the builder row matching logs.handle.

-- Add user_id column to existing builders tables (no-op if already present).
alter table if exists public.builders
  add column if not exists user_id uuid references auth.users(id) on delete cascade;
alter table if exists public.builders
  alter column user_id set not null;

create table if not exists public.builders (
  user_id uuid not null unique references auth.users(id) on delete cascade,
  handle text primary key,
  name text not null,
  time_zone text not null default 'UTC',
  rest_days integer[] not null default '{}',
  holidays text[] not null default '{}',
  role text not null default 'Builder'
);

create table if not exists public.logs (
  id uuid primary key default gen_random_uuid(),
  handle text not null references public.builders(handle) on delete cascade,
  date date not null,
  text text not null,
  link text,
  created_at timestamptz not null default now()
);

create index if not exists logs_handle_idx on public.logs(handle);
create index if not exists logs_date_idx on public.logs(date);

alter table public.builders enable row level security;
alter table public.logs enable row level security;

-- Idempotent: safe to re-run. Drops existing policies/functions/triggers
-- first so Postgres doesn't complain they already exist.

drop policy if exists builders_public_read on public.builders;
drop policy if exists builders_own_update on public.builders;
drop policy if exists logs_public_read on public.logs;
drop policy if exists logs_own_write on public.logs;

drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.create_builder();

-- Anyone can read every builder.
create policy builders_public_read
  on public.builders for select
  to public
  using (true);

-- Revoke all builder writes from public roles; only specific column updates
-- are granted back to authenticated users below.
revoke insert, update, delete on public.builders from anon, authenticated;
grant update (name, time_zone, rest_days, holidays, role) on public.builders to authenticated;

-- Authenticated users can update their own builder row, but never handle or
-- user_id (those columns are not in the grant list).
create policy builders_own_update
  on public.builders for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- Anyone can read every log.
create policy logs_public_read
  on public.logs for select
  to public
  using (true);

-- Only the builder who owns the matching builder row may write their own logs.
create policy logs_own_write
  on public.logs for all
  to authenticated
  using (exists (
    select 1 from public.builders b
    where b.handle = logs.handle
      and b.user_id = (select auth.uid())
  ))
  with check (exists (
    select 1 from public.builders b
    where b.handle = logs.handle
      and b.user_id = (select auth.uid())
  ));

-- Create a builder row automatically on first sign-in, but only for GitHub.
-- handle and name come from raw_user_meta_data (set by the provider), not from
-- user_metadata, so a user cannot forge another builder's handle.
create function public.create_builder() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.raw_app_meta_data->>'provider' = 'github' then
    insert into public.builders (user_id, handle, name)
    values (
      new.id,
      new.raw_user_meta_data->>'user_name',
      coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'user_name')
    );
  end if;
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.create_builder();

-- The same limits as the form, enforced by the database.
alter table public.logs drop constraint if exists logs_text_length;
alter table public.logs add constraint logs_text_length
  check (char_length(btrim(text)) between 1 and 280);
alter table public.logs drop constraint if exists logs_link_http;
alter table public.logs add constraint logs_link_http
  check (link is null or link ~* '^https?://');

-- Say who can reach the tables, so this works even when the project doesn't
-- open new tables by default. Row level security above still decides the rows.
grant select on public.builders, public.logs to anon, authenticated;
grant insert, update, delete on public.logs to authenticated;

-- Create builders for people who signed in before the trigger existed.
insert into public.builders (user_id, handle, name)
select id,
       raw_user_meta_data->>'user_name',
       coalesce(raw_user_meta_data->>'full_name', raw_user_meta_data->>'user_name')
from auth.users
where raw_app_meta_data->>'provider' = 'github'
  and raw_user_meta_data->>'user_name' is not null
on conflict do nothing;
