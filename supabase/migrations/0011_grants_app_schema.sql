do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0011';
   end if;
end $$;
 
begin;

-- Authenticated/anon need USAGE on schema app to call helper functions.

grant usage on schema app to anon, authenticated, service_role;

-- Allow calling helper functions used by RLS and RPC
-- (granting execute on all functions in schema app is okay for local, but keep explicit)

grant execute on function app.current_user_id() to anon, authenticated, service_role;
grant execute on function app.current_org_id() to anon, authenticated, service_role;
grant execute on function app.current_role() to anon, authenticated, service_role;
grant execute on function app.is_org_member(uuid) to anon, authenticated, service_role;
grant execute on function app.is_org_admin(uuid) to anon, authenticated, service_role;

grant execute on function app.tg_default_org_id() to postgres;
grant execute on function app.tg_default_created_by() to postgres;

grant execute on function app.tg_set_updated_at() to postgres;
grant execute on function app.tg_docs_fts() to postgres;
grant execute on function app.tg_notify_items_changed() to postgres;

commit;
