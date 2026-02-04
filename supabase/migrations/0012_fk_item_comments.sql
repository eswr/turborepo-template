do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0012';
   end if;
end $$;
 
begin;

-- Add an explicit FK target table for constraint testing
create table if not exists public.item_comments (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  item_id uuid not null references public.items(id) on delete cascade,
  body text not null,
  test_run_id text not null,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);

create index if not exists item_comments_org_id_created_at_idx
on public.item_comments(org_id, created_at desc);

-- RLS: same org scoping
alter table public.item_comments enable row level security;

drop policy if exists item_comments_select_member on public.item_comments;
drop policy if exists item_comments_insert_member on public.item_comments;

create policy item_comments_select_member on public.item_comments
for select to authenticated
using (org_id = app.current_org_id());

create policy item_comments_insert_member on public.item_comments
for insert to authenticated
with check (org_id = app.current_org_id() and created_by = auth.uid());

-- Helpful defaults (org_id, created_by)
drop trigger if exists item_comments_default_org_id on public.item_comments;
create trigger item_comments_default_org_id
before insert on public.item_comments
for each row execute function app.tg_default_org_id();

drop trigger if exists item_comments_default_created_by on public.item_comments;
create trigger item_comments_default_created_by
before insert on public.item_comments
for each row execute function app.tg_default_created_by();

commit;
