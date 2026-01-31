begin;

-- Optional: postgres_fdw wiring for local experiments
create extension if not exists postgres_fdw;

-- Intentionally left as a template; do not commit real credentials.
-- See docs/runbook.md.

commit;
