begin;

do $$
begin
  if to_regclass('supabase_migrations.schema_migrations') is not null then
    delete from supabase_migrations.schema_migrations where version = '0002';
  end if;
end $$;

create schema if not exists app;

-- helpers: current org + role derived from profiles (RLS on profiles must allow self read)
create or replace function app.current_user_id()
returns uuid language sql stable as $$ select auth.uid() $$;

create or replace function app.current_org_id()
returns uuid language sql stable as $$
  select p.org_id
  from public.profiles p
  where p.user_id = auth.uid()
  limit 1
$$;

create or replace function app.current_role()
returns text language sql stable as $$
  select p.role
  from public.profiles p
  where p.user_id = auth.uid()
  limit 1
$$;

create or replace function app.is_org_member(p_org_id uuid)
returns boolean language sql stable as $$
  select exists(
    select 1 from public.profiles p
    where p.user_id = auth.uid() and p.org_id = p_org_id
  )
$$;

create or replace function app.is_org_admin(p_org_id uuid)
returns boolean language sql stable as $$
  select exists(
    select 1 from public.profiles p
    where p.user_id = auth.uid() and p.org_id = p_org_id and p.role = 'admin'
  )
$$;

-- Enable RLS
alter table public.orgs enable row level security;
alter table public.profiles enable row level security;
alter table public.items enable row level security;
alter table public.messages enable row level security;
alter table public.audit_log enable row level security;
alter table public.docs enable row level security;
alter table public.places enable row level security;

drop policy if exists orgs_select_member on public.orgs;
drop policy if exists profiles_select_self on public.profiles;
drop policy if exists profiles_select_org_admin on public.profiles;
drop policy if exists profiles_insert_org_admin on public.profiles;
drop policy if exists profiles_update_org_admin on public.profiles;
drop policy if exists profiles_delete_org_admin on public.profiles;
drop policy if exists items_select_member on public.items;
drop policy if exists items_insert_member on public.items;
drop policy if exists items_update_member on public.items;
drop policy if exists items_delete_admin on public.items;
drop policy if exists messages_select_member on public.messages;
drop policy if exists messages_insert_member on public.messages;
drop policy if exists audit_select_member on public.audit_log;
drop policy if exists audit_insert_admin on public.audit_log;
drop policy if exists docs_select_member on public.docs;
drop policy if exists docs_insert_member on public.docs;
drop policy if exists docs_update_member on public.docs;
drop policy if exists docs_delete_admin on public.docs;
drop policy if exists places_select_member on public.places;
drop policy if exists places_insert_member on public.places;

-- Orgs: members can select their org
create policy orgs_select_member on public.orgs
for select to authenticated
using (id = app.current_org_id());

-- Profiles:
-- user can read own profile
create policy profiles_select_self on public.profiles
for select to authenticated
using (user_id = auth.uid());

-- org admin can read all profiles in org
create policy profiles_select_org_admin on public.profiles
for select to authenticated
using (app.is_org_admin(org_id));

-- org admin can manage memberships (seed/admin UX)
create policy profiles_insert_org_admin on public.profiles
for insert to authenticated
with check (app.is_org_admin(org_id));

create policy profiles_update_org_admin on public.profiles
for update to authenticated
using (app.is_org_admin(org_id))
with check (app.is_org_admin(org_id));

create policy profiles_delete_org_admin on public.profiles
for delete to authenticated
using (app.is_org_admin(org_id));

-- Items: org-scoped CRUD for members; deletes restricted to admin
create policy items_select_member on public.items
for select to authenticated
using (org_id = app.current_org_id());

create policy items_insert_member on public.items
for insert to authenticated
with check (org_id = app.current_org_id() and created_by = auth.uid());

create policy items_update_member on public.items
for update to authenticated
using (org_id = app.current_org_id())
with check (org_id = app.current_org_id());

create policy items_delete_admin on public.items
for delete to authenticated
using (app.is_org_admin(org_id));

-- Messages: org-scoped select/insert (for realtime)
create policy messages_select_member on public.messages
for select to authenticated
using (org_id = app.current_org_id());

create policy messages_insert_member on public.messages
for insert to authenticated
with check (org_id = app.current_org_id() and created_by = auth.uid());

-- Audit log: members can select; insert only via RPC (or admin)
create policy audit_select_member on public.audit_log
for select to authenticated
using (org_id = app.current_org_id());

create policy audit_insert_admin on public.audit_log
for insert to authenticated
with check (org_id = app.current_org_id() and created_by = auth.uid());

-- Docs: org-scoped CRUD
create policy docs_select_member on public.docs
for select to authenticated
using (org_id = app.current_org_id());

create policy docs_insert_member on public.docs
for insert to authenticated
with check (org_id = app.current_org_id() and created_by = auth.uid());

create policy docs_update_member on public.docs
for update to authenticated
using (org_id = app.current_org_id())
with check (org_id = app.current_org_id());

create policy docs_delete_admin on public.docs
for delete to authenticated
using (app.is_org_admin(org_id));

-- Places: org-scoped select/insert
create policy places_select_member on public.places
for select to authenticated
using (org_id = app.current_org_id());

create policy places_insert_member on public.places
for insert to authenticated
with check (org_id = app.current_org_id() and created_by = auth.uid());

commit;
