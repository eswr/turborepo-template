do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0004';
   end if;
end $$;
 
begin;

-- updated_at triggers
drop trigger if exists orgs_set_updated_at on public.orgs;
create trigger orgs_set_updated_at before update on public.orgs
for each row execute function app.tg_set_updated_at();

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute function app.tg_set_updated_at();

drop trigger if exists items_set_updated_at on public.items;
create trigger items_set_updated_at before update on public.items
for each row execute function app.tg_set_updated_at();

drop trigger if exists docs_set_updated_at on public.docs;
create trigger docs_set_updated_at before update on public.docs
for each row execute function app.tg_set_updated_at();

drop trigger if exists places_set_updated_at on public.places;
create trigger places_set_updated_at before update on public.places
for each row execute function app.tg_set_updated_at();

-- default org_id from profile
drop trigger if exists items_default_org_id on public.items;
create trigger items_default_org_id before insert on public.items
for each row execute function app.tg_default_org_id();

drop trigger if exists messages_default_org_id on public.messages;
create trigger messages_default_org_id before insert on public.messages
for each row execute function app.tg_default_org_id();

drop trigger if exists docs_default_org_id on public.docs;
create trigger docs_default_org_id before insert on public.docs
for each row execute function app.tg_default_org_id();

drop trigger if exists places_default_org_id on public.places;
create trigger places_default_org_id before insert on public.places
for each row execute function app.tg_default_org_id();

-- FTS vector for docs
create or replace function app.tg_docs_fts()
returns trigger language plpgsql as $$
begin
  new.search_tsv :=
    setweight(to_tsvector('simple', coalesce(new.title,'')), 'A') ||
    setweight(to_tsvector('simple', coalesce(new.body,'')), 'B');
  return new;
end $$;

drop trigger if exists docs_set_search_tsv on public.docs;
create trigger docs_set_search_tsv
before insert or update of title, body on public.docs
for each row execute function app.tg_docs_fts();

-- LISTEN/NOTIFY for items
create or replace function app.tg_notify_items_changed()
returns trigger language plpgsql as $$
begin
  perform pg_notify('items_changed', row_to_json(new)::text);
  return new;
end $$;

drop trigger if exists items_notify_insert on public.items;
create trigger items_notify_insert
after insert on public.items
for each row execute function app.tg_notify_items_changed();

-- Realtime publication (Supabase local uses supabase_realtime)
-- Safe to re-run; ignore if already present.
do $$
begin
  begin
    execute 'alter publication supabase_realtime add table public.messages';
  exception when duplicate_object then
    null;
  end;
end $$;

commit;
