do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0022';
   end if;
end $$;
 
-- Database migration order for Jukebox music streaming
-- Run these in sequence to implement the complete backend

/*
MIGRATION EXECUTION ORDER:
1. 0014_music_schema.sql      - Core music tables (tracks, albums, artists, etc.)
2. 0015_music_rls.sql         - Row Level Security policies for all music tables
3. 0016_music_functions.sql   - Database functions, triggers, and performance indexes
4. 0017_music_rpc.sql         - RPC functions for API endpoints
5. 0018_music_storage.sql     - Storage buckets and policies for media files
6. 0019_music_realtime.sql    - Real-time configurations and triggers
7. 0020_music_performance.sql  - Performance optimization and analytics
8. 0021_music_seed.sql        - Sample data for testing

EXPECTED EXECUTION TIME:
- Schema: ~30 seconds
- RLS policies: ~15 seconds  
- Functions/triggers: ~45 seconds
- RPC functions: ~20 seconds
- Storage setup: ~10 seconds
- Real-time config: ~25 seconds
- Performance optimization: ~35 seconds
- Seed data: ~40 seconds

Total: ~3-4 minutes for full migration
*/

-- Verify migration completion
create or replace function public.verify_music_migration()
returns table (
  table_name text,
  row_count bigint,
  status text
) language sql as $$
select 
  'artists' as table_name, count(*) as row_count, 'OK' as status
from public.artists
union all
select 
  'albums', count(*), 'OK'
from public.albums  
union all
select 
  'tracks', count(*), 'OK'
from public.tracks
union all
select 
  'playlists', count(*), 'OK'
from public.playlists
union all
select 
  'listening_history', count(*), 'OK'
from public.listening_history
union all
select 
  'user_likes', count(*), 'OK'
from public.user_likes
union all
select 
  'listening_parties', count(*), 'OK'
from public.listening_parties
union all
select 
  'player_sessions', count(*), 'OK'
from public.player_sessions;
$$;

-- Post-migration setup checklist
create or replace function public.post_migration_checklist()
returns jsonb language sql as $$
select jsonb_build_object(
  'tables_created', (
    select count(*) 
    from information_schema.tables 
    where table_schema = 'public' 
    and table_name in (
      'artists', 'albums', 'tracks', 'playlists', 'playlist_tracks',
      'listening_history', 'user_likes', 'user_follows', 'listening_parties',
      'listening_party_participants', 'player_sessions', 'comments',
      'shares', 'search_history', 'user_recommendations', 'analytics_events',
      'music_search'
    )
  ),
  'rls_policies_enabled', (
    select count(*) 
    from pg_policies
    where schemaname = 'public'
  ),
  'indexes_created', (
    select count(*) 
    from pg_indexes 
    where schemaname = 'public' 
    and indexname like '%_idx'
  ),
  'functions_created', (
    select count(*) 
    from information_schema.routines 
    where routine_schema = 'public' 
    and routine_type = 'FUNCTION'
  ),
  'triggers_created', (
    select count(*) 
    from information_schema.triggers 
    where trigger_schema = 'public'
  ),
  'storage_buckets', (
    select count(*) 
    from storage.buckets 
    where name in ('audio-files', 'album-art', 'artist-images', 'user-avatars', 'playlist-covers', 'waveform-data')
  ),
  'materialized_views', (
    select count(*) 
    from pg_matviews 
    where schemaname = 'public'
  )
);
$$;

commit;
