begin;

do $$
begin
  if to_regclass('supabase_migrations.schema_migrations') is not null then
    delete from supabase_migrations.schema_migrations where version = '0001';
  end if;
end $$;

create extension if not exists pgcrypto;
create extension if not exists citext;
create extension if not exists postgis;
-- optional but common:
-- create extension if not exists postgis_topology;
-- create extension if not exists fuzzystrmatch;
-- create extension if not exists postgis_tiger_geocoder;

-- core enums
do $$
begin
  if not exists (select 1 from pg_type where typname = 'item_status') then
    create type public.item_status as enum ('open','closed','archived');
  end if;
end $$;

-- orgs
create table if not exists public.orgs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  test_run_id text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (test_run_id, name)
);

-- profiles: links auth.users -> org + role
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  org_id uuid not null references public.orgs(id) on delete cascade,
  role text not null check (role in ('member','admin')),
  display_name text null,
  test_run_id text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id),
  unique (test_run_id, org_id, user_id)
);
create index if not exists profiles_org_id_idx on public.profiles(org_id);

-- items: arrays + jsonb + constraints
create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  title text not null,
  qty int not null check (qty > 0),
  status public.item_status not null default 'open',
  tags text[] not null default '{}',
  meta jsonb not null default '{}'::jsonb,
  test_run_id text not null,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists items_org_id_created_at_idx on public.items(org_id, created_at desc);
create index if not exists items_meta_gin_idx on public.items using gin (meta);

-- messages: for realtime
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  body text not null,
  test_run_id text not null,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);
create index if not exists messages_org_id_created_at_idx on public.messages(org_id, created_at desc);

-- audit log: used for atomicity verification
create table if not exists public.audit_log (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  action text not null,
  entity text not null,
  entity_id uuid null,
  details jsonb not null default '{}'::jsonb,
  test_run_id text not null,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);
create index if not exists audit_log_org_id_created_at_idx on public.audit_log(org_id, created_at desc);

-- docs: FTS
create table if not exists public.docs (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  title text not null,
  body text not null,
  search_tsv tsvector null,
  test_run_id text not null,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists docs_org_id_created_at_idx on public.docs(org_id, created_at desc);

-- places: PostGIS geography
create table if not exists public.places (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  name text not null,
  lat double precision not null,
  lon double precision not null,
  geog geography(point, 4326) generated always as (ST_SetSRID(ST_MakePoint(lon, lat), 4326)::geography) stored,
  test_run_id text not null,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists places_org_id_created_at_idx on public.places(org_id, created_at desc);

commit;
