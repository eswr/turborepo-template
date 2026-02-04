do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0013';
   end if;
end $$;
 
-- Enable REPLICA IDENTITY FULL for messages table
-- Required for Supabase Realtime to work with Row Level Security (RLS) policies
-- Without this, realtime subscriptions cannot receive row data through RLS filters

alter table public.messages replica identity full;