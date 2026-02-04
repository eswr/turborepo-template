do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0009';
   end if;
end $$;
 
begin;

-- Make RPC usable when test_run_id is NOT NULL (our schema) by accepting it explicitly.
create or replace function public.rpc_create_item_with_audit(
  p_title text,
  p_qty int,
  p_status public.item_status,
  p_tags text[],
  p_meta jsonb,
  p_test_run_id text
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
  values (oid, p_title, p_qty, p_status, coalesce(p_tags,'{}'), coalesce(p_meta,'{}'::jsonb), p_test_run_id, auth.uid())
  returning id into new_id;

  insert into public.audit_log(org_id, action, entity, entity_id, details, test_run_id, created_by)
  values (oid, 'create', 'items', new_id, jsonb_build_object('title', p_title), p_test_run_id, auth.uid());

  return new_id;
end $$;

commit;
