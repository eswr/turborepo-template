do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0005';
   end if;
end $$;
 
begin;

-- JSONB query perf
create index if not exists items_meta_gin_idx on public.items using gin (meta);

-- Example constraint: unique item title per org per test run
create unique index if not exists items_unique_title_per_org_test
on public.items(org_id, title, test_run_id);

commit;
