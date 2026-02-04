do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0016';
   end if;
end $$;
 
-- Database functions, triggers, and indexes for music streaming
-- Performance optimization and business logic

-- Update vinyl rotation and scratch data
create or replace function public.update_play_count()
returns trigger language plpgsql as $$
begin
  update public.tracks 
  set play_count = play_count + 1,
  updated_at = now()
  where id = new.track_id;
  
  -- Also update artist and album play counts
  update public.albums 
  set updated_at = now()
  where id = (select album_id from public.tracks where id = new.track_id);
  
  return new;
end;
$$;

-- Trigger for updating play counts
create trigger update_track_play_count
after insert on public.listening_history
for each row execute function public.update_play_count();

-- Update like counts
create or replace function public.update_like_counts()
returns trigger language plpgsql as $$
begin
  if tg_op = 'INSERT' then
    if new.track_id is not null then
      update public.tracks set like_count = like_count + 1 where id = new.track_id;
    end if;
    if new.album_id is not null then
      update public.albums set updated_at = now() where id = new.album_id;
    end if;
    if new.playlist_id is not null then
      update public.playlists set follower_count = follower_count + 1 where id = new.playlist_id;
    end if;
    return new;
  elsif tg_op = 'DELETE' then
    if old.track_id is not null then
      update public.tracks set like_count = greatest(like_count - 1, 0) where id = old.track_id;
    end if;
    if old.album_id is not null then
      update public.albums set updated_at = now() where id = old.album_id;
    end if;
    if old.playlist_id is not null then
      update public.playlists set follower_count = greatest(follower_count - 1, 0) where id = old.playlist_id;
    end if;
    return old;
  end if;
  return null;
end;
$$;

-- Trigger for updating like counts
create trigger update_entity_like_counts
after insert or delete on public.user_likes
for each row execute function public.update_like_counts();

-- Update playlist track count and duration
create or replace function public.update_playlist_metadata()
returns trigger language plpgsql as $$
declare
  v_track_count int;
  v_total_duration int;
begin
  if tg_op = 'INSERT' or tg_op = 'DELETE' then
    -- Update track count
    select count(*), coalesce(sum(t.duration_seconds), 0)
    into v_track_count, v_total_duration
    from public.playlist_tracks pt
    join public.tracks t on pt.track_id = t.id
    where pt.playlist_id = coalesce(new.playlist_id, old.playlist_id);
    
    update public.playlists 
    set 
      track_count = v_track_count,
      total_duration = v_total_duration,
      updated_at = now()
    where id = coalesce(new.playlist_id, old.playlist_id);
  end if;
  
  return coalesce(new, old);
end;
$$;

-- Trigger for updating playlist metadata
create trigger update_playlist_stats
after insert or delete on public.playlist_tracks
for each row execute function public.update_playlist_metadata();

-- Update comment reply counts
create or replace function public.update_comment_reply_count()
returns trigger language plpgsql as $$
begin
  if new.parent_id is not null then
    update public.comments 
    set reply_count = reply_count + 1 
    where id = new.parent_id;
  end if;
  return new;
end;
$$;

-- Trigger for updating reply counts
create trigger update_comment_replies
after insert on public.comments
for each row execute function public.update_comment_reply_count();

-- Update music search vector
create or replace function public.update_music_search_vector()
returns trigger language plpgsql as $$
declare
  v_content text;
  v_entity_type text;
begin
  case tg_op
    when 'INSERT' then
      case new.table_name
        when 'tracks' then
          v_entity_type := 'track';
          v_content := coalesce(new.title, '') || ' ' || 
                       coalesce((select a.name from public.artists a where a.id = new.artist_id), '') || ' ' ||
                       coalesce((select al.title from public.albums al where al.id = new.album_id), '') || ' ' ||
                       array_to_string(new.genres, ' ');
          
          insert into public.music_search (
            org_id, search_type, entity_id, title, content, search_vector, test_run_id
          ) values (
            new.org_id, v_entity_type, new.id, new.title, v_content,
            to_tsvector('english', v_content), new.test_run_id
          );
          
        when 'albums' then
          v_entity_type := 'album';
          v_content := coalesce(new.title, '') || ' ' || 
                       coalesce((select a.name from public.artists a where a.id = new.artist_id), '') || ' ' ||
                       array_to_string(new.genres, ' ');
          
          insert into public.music_search (
            org_id, search_type, entity_id, title, content, search_vector, test_run_id
          ) values (
            new.org_id, v_entity_type, new.id, new.title, v_content,
            to_tsvector('english', v_content), new.test_run_id
          );
          
        when 'artists' then
          v_entity_type := 'artist';
          v_content := coalesce(new.name, '') || ' ' || 
                       coalesce(new.bio, '') || ' ' ||
                       array_to_string(new.genres, ' ');
          
          insert into public.music_search (
            org_id, search_type, entity_id, title, content, search_vector, test_run_id
          ) values (
            new.org_id, v_entity_type, new.id, new.name, v_content,
            to_tsvector('english', v_content), new.test_run_id
          );
      end case;
      
    when 'UPDATE' then
      case new.table_name
        when 'tracks' then
          v_entity_type := 'track';
          v_content := coalesce(new.title, '') || ' ' || 
                       coalesce((select a.name from public.artists a where a.id = new.artist_id), '') || ' ' ||
                       coalesce((select al.title from public.albums al where al.id = new.album_id), '') || ' ' ||
                       array_to_string(new.genres, ' ');
          
          update public.music_search 
          set 
            title = new.title,
            content = v_content,
            search_vector = to_tsvector('english', v_content),
            updated_at = now()
          where search_type = v_entity_type and entity_id = new.id;
          
        when 'albums' then
          v_entity_type := 'album';
          v_content := coalesce(new.title, '') || ' ' || 
                       coalesce((select a.name from public.artists a where a.id = new.artist_id), '') || ' ' ||
                       array_to_string(new.genres, ' ');
          
          update public.music_search 
          set 
            title = new.title,
            content = v_content,
            search_vector = to_tsvector('english', v_content),
            updated_at = now()
          where search_type = v_entity_type and entity_id = new.id;
          
        when 'artists' then
          v_entity_type := 'artist';
          v_content := coalesce(new.name, '') || ' ' || 
                       coalesce(new.bio, '') || ' ' ||
                       array_to_string(new.genres, ' ');
          
          update public.music_search 
          set 
            title = new.name,
            content = v_content,
            search_vector = to_tsvector('english', v_content),
            updated_at = now()
          where search_type = v_entity_type and entity_id = new.id;
      end case;
      
    when 'DELETE' then
      case old.table_name
        when 'tracks' then
          delete from public.music_search where search_type = 'track' and entity_id = old.id;
        when 'albums' then
          delete from public.music_search where search_type = 'album' and entity_id = old.id;
        when 'artists' then
          delete from public.music_search where search_type = 'artist' and entity_id = old.id;
      end case;
  end case;
  
  return coalesce(new, old);
end;
$$;

-- Vinyl player state management function
create or replace function public.update_vinyl_state(
  p_user_id uuid,
  p_track_id uuid default null,
  p_party_id uuid default null,
  p_state public.player_state default 'stopped',
  p_position numeric default 0.0,
  p_vinyl_state jsonb default '{}',
  p_neon_state jsonb default '{}'
)
returns jsonb language plpgsql as $$
declare
  v_session public.player_sessions%rowtype;
begin
  -- Upsert player session
  insert into public.player_sessions (
    org_id, user_id, track_id, party_id, state, position_seconds, 
    vinyl_state, neon_state, last_activity, test_run_id
  ) values (
    app.current_org_id(), p_user_id, p_track_id, p_party_id, p_state, p_position,
    p_vinyl_state, p_neon_state, now(), 'jukebox'
  )
  on conflict (user_id, coalesce(party_id::text, ''::text)) 
  where party_id is null and user_id = p_user_id
  or party_id is not null and party_id = p_party_id
  do update set
    track_id = coalesce(p_track_id, public.player_sessions.track_id),
    state = p_state,
    position_seconds = p_position,
    vinyl_state = p_vinyl_state,
    neon_state = p_neon_state,
    last_activity = now()
  returning * into v_session;
  
  -- Update listening party participants if in a party
  if p_party_id is not null then
    update public.listening_party_participants
    set player_state = jsonb_build_object(
      'state', p_state,
      'position', p_position,
      'is_scratching', (p_vinyl_state->>'is_scratching')::boolean,
      'scratch_position', (p_vinyl_state->>'scratch_position')::numeric,
      'rotation_angle', (p_vinyl_state->>'rotation_angle')::numeric
    )
    where party_id = p_party_id and user_id = p_user_id;
  end if;
  
  return row_to_json(v_session);
end;
$$;

-- Recommendation engine helper
create or replace function public.generate_recommendations(p_user_id uuid, p_limit int default 20)
returns table (
  track_id uuid,
  track_title text,
  artist_name text,
  album_title text,
  recommendation_score numeric,
  reason text
) language sql as $$
with user_liked_tracks as (
  select track_id from public.user_likes where user_id = p_user_id
),
user_liked_genres as (
  select unnest(genres) as genre
  from public.tracks t
  where t.id in (select track_id from user_liked_tracks)
),
user_liked_artists as (
  select distinct artist_id 
  from public.tracks t
  where t.id in (select track_id from user_liked_tracks)
),
similar_tracks as (
  select 
    t.id,
    t.title,
    a.name as artist_name,
    al.title as album_title,
    -- Content-based score: genre similarity
    (case 
      when exists(select 1 from user_liked_genres g where g.genre = any(t.genres)) then 0.8
      else 0.2
    end +
    -- Artist similarity
    (case 
      when t.artist_id in (select artist_id from user_liked_artists) then 0.9
      when exists(select 1 from public.tracks t2 where t2.artist_id = t.artist_id and t2.id in (select track_id from user_liked_tracks)) then 0.6
      else 0.1
    end) +
    -- Popularity score
    least(t.play_count / 1000.0, 0.3)) / 3.0 as score,
    'because you like similar music' as reason
  from public.tracks t
  join public.artists a on t.artist_id = a.id
  join public.albums al on t.album_id = al.id
  where 
    t.org_id = app.current_org_id()
    and t.status = 'ready'
    and t.id not in (select track_id from user_liked_tracks)
    and t.id not in (select track_id from public.user_recommendations where user_id = p_user_id)
),
trending_tracks as (
  select 
    t.id,
    t.title,
    a.name as artist_name,
    al.title as album_title,
    (lh.completion_rate / 100.0 * 0.7 + t.play_count / 10000.0 * 0.3) as score,
    'trending in your community' as reason
  from public.tracks t
  join public.artists a on t.artist_id = a.id
  join public.albums al on t.album_id = al.id
  join (
    select 
      track_id,
      avg(completion_percentage) as completion_rate
    from public.listening_history
    where started_at > now() - interval '7 days'
    and org_id = app.current_org_id()
    group by track_id
    having avg(completion_percentage) > 70
  ) lh on t.id = lh.track_id
  where t.org_id = app.current_org_id()
  and t.status = 'ready'
  and t.id not in (select track_id from user_liked_tracks)
  and t.id not in (select track_id from public.user_recommendations where user_id = p_user_id)
)
select * from (
  select * from similar_tracks 
  union all 
  select * from trending_tracks
) combined
order by score desc
limit p_limit;
$$;

-- Cleanup old recommendations
create or replace function public.cleanup_expired_recommendations()
returns void language sql as $$
  delete from public.user_recommendations where expires_at < now();
$$;

-- Cleanup old player sessions (inactive for more than 24 hours)
create or replace function public.cleanup_old_sessions()
returns void language sql as $$
  delete from public.player_sessions 
  where last_activity < now() - interval '24 hours';
$$;

-- Performance optimization indexes
create index if not exists tracks_vinyl_config_idx on public.tracks using gin (vinyl_config);
create index if not exists tracks_neon_effects_idx on public.tracks using gin (neon_effects);
create index if not exists player_sessions_vinyl_state_idx on public.player_sessions using gin (vinyl_state);
create index if not exists player_sessions_neon_state_idx on public.player_sessions using gin (neon_state);
create index if not exists listening_history_completion_idx on public.listening_history(completion_percentage desc);
create index if not exists analytics_events_event_data_idx on public.analytics_events using gin (event_data);

-- Composite indexes for common queries
create index if not exists tracks_status_play_count_idx on public.tracks(status, play_count desc);
create index if not exists tracks_genres_play_count_idx on public.tracks using gin (genres) where play_count > 100;
create index if not exists listening_history_user_track_idx on public.listening_history(user_id, track_id, started_at desc);
create index if not exists user_likes_user_created_idx on public.user_likes(user_id, created_at desc);

-- Scheduled cleanup jobs (requires pg_cron extension)
-- Uncomment if pg_cron is available:
-- select cron.schedule('cleanup-recommendations', '0 2 * * *', 'select public.cleanup_expired_recommendations();');
-- select cron.schedule('cleanup-sessions', '0 3 * * *', 'select public.cleanup_old_sessions();');

commit;