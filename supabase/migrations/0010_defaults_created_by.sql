do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0010';
   end if;
end $$;
 
begin;

create or replace function app.tg_default_created_by()
returns trigger
language plpgsql
as $$
begin
  if new.created_by is null then
    new.created_by := auth.uid();
  end if;
  return new;
end $$;

-- apply to tables that should default created_by to current auth user

drop trigger if exists items_default_created_by on public.items;
create trigger items_default_created_by
before insert on public.items
for each row execute function app.tg_default_created_by();

drop trigger if exists messages_default_created_by on public.messages;
create trigger messages_default_created_by
before insert on public.messages
for each row execute function app.tg_default_created_by();

drop trigger if exists docs_default_created_by on public.docs;
create trigger docs_default_created_by
before insert on public.docs
for each row execute function app.tg_default_created_by();

drop trigger if exists places_default_created_by on public.places;
create trigger places_default_created_by
before insert on public.places
for each row execute function app.tg_default_created_by();

commit;
