begin;

-- JSONB query perf
create index if not exists items_meta_gin_idx on public.items using gin (meta);

-- Example constraint: unique item title per org per test run
create unique index if not exists items_unique_title_per_org_test
on public.items(org_id, title, test_run_id);

commit;
