do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0008';
   end if;
end $$;
 
begin;

-- Optional: postgres_fdw wiring for local experiments
create extension if not exists postgres_fdw;

-- Intentionally left as a template; do not commit real credentials.
-- See docs/runbook.md.

commit;
