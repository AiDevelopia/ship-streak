-- Task #9: Supabase tables for builders and logs.
--
-- These tables mirror src/lib/types.ts (Builder and Log). Column names are
-- snake_case in the database and are mapped to camelCase in src/lib/data.ts.
--
-- Apply this in the Supabase Dashboard -> SQL Editor, or with the Supabase CLI.
--
-- Row level security:
--   * Anyone (anon or authenticated) can read builders and logs.
--   * Only the owner can write their own rows: a builder may insert/update/delete
--     only builders and logs whose `handle` matches their own handle.
--
-- Writes require Supabase Auth. The signed-in user's JWT must expose the builder
-- handle as the custom claim `handle` (e.g. set it in `auth.users.raw_user_meta_data`
-- and copy it into a custom claim, or issue it from your auth provider). Without
-- that claim the write policies never match, so only reads work.

create table if not exists public.builders (
  handle text primary key,
  name text not null,
  time_zone text not null,
  rest_days integer[] not null default '{}',
  holidays text[] not null default '{}',
  role text not null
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

-- Anyone can read every builder.
create policy builders_public_read
  on public.builders for select
  to public
  using (true);

-- Only the builder themself can write their own builder row.
create policy builders_own_write
  on public.builders for all
  to authenticated
  using (handle = auth.jwt()->>'handle')
  with check (handle = auth.jwt()->>'handle');

-- Anyone can read every log.
create policy logs_public_read
  on public.logs for select
  to public
  using (true);

-- Only the owner can write their own logs.
create policy logs_own_write
  on public.logs for all
  to authenticated
  using (handle = auth.jwt()->>'handle')
  with check (handle = auth.jwt()->>'handle');
