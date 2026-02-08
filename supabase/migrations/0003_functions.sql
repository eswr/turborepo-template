do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0003';
   end if;
end $$;
 
begin;

create schema if not exists app;

-- updated_at
create or replace function app.tg_set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- Default org_id from current user's profile (lets the app omit org_id)
create or replace function app.tg_default_org_id()
returns trigger language plpgsql as $$
declare
  oid uuid;
begin
  if new.org_id is not null then
    return new;
  end if;

  select p.org_id into oid
  from public.profiles p
  where p.user_id = auth.uid()
  limit 1;

  if oid is null then
    raise exception 'No profile/org for user' using errcode = '42501';
  end if;

  new.org_id := oid;
  return new;
end $$;

-- RPC: atomic create item + audit entry
create or replace function public.rpc_create_item_with_audit(
  p_title text,
  p_qty int,
  p_status public.item_status,
  p_tags text[],
  p_meta jsonb
)
returns uuid
language plpgsql
security invoker
as $$
declare
  new_id uuid;
  oid uuid;
begin
  oid := app.current_org_id();
  if oid is null then
    raise exception 'No org context' using errcode = '42501';
  end if;

  insert into public.items(org_id, title, qty, status, tags, meta, test_run_id, created_by)
  values (oid, p_title, p_qty, p_status, coalesce(p_tags,'{}'), coalesce(p_meta,'{}'::jsonb), current_setting('app.test_run_id', true), auth.uid())
  returning id into new_id;

  insert into public.audit_log(org_id, action, entity, entity_id, details, test_run_id, created_by)
  values (oid, 'create', 'items', new_id, jsonb_build_object('title', p_title), current_setting('app.test_run_id', true), auth.uid());

  return new_id;
end $$;

commit;
