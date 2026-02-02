-- Enable REPLICA IDENTITY FULL for messages table
-- Required for Supabase Realtime to work with Row Level Security (RLS) policies
-- Without this, realtime subscriptions cannot receive row data through RLS filters

alter table public.messages replica identity full;