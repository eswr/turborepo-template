-- RPC functions for music streaming API
-- Business logic endpoints for frontend consumption

-- Upload and process new track
create or replace function public.upload_track(
  p_title text,
  p_artist_name text,
  p_album_title text default null,
  p_description text default null,
  p_duration_seconds int,
  p_file_url text,
  p_genres text[] default '{}',
  p_bpm int default null,
  p_key_signature text default null,
  p_explicit boolean default false,
  p_vinyl_config jsonb default null,
  p_neon_effects jsonb default null
)
returns jsonb language plpgsql security definer as $$
declare
  v_artist_id uuid;
  v_album_id uuid;
  v_track_id uuid;
  v_org_id uuid := app.current_org_id();
begin
  -- Create or get artist
  insert into public.artists (org_id, name, genres, created_by, test_run_id)
  values (v_org_id, p_artist_name, p_genres, auth.uid(), 'upload')
  on conflict (org_id, name) do update set
    genres = array_cat(public.artists.genres, p_genres),
    updated_at = now()
  returning id into v_artist_id;
  
  -- Create or get album
  if p_album_title is not null then
    insert into public.albums (org_id, artist_id, title, genres, created_by, test_run_id)
    values (v_org_id, v_artist_id, p_album_title, p_genres, auth.uid(), 'upload')
    on conflict (org_id, title) do update set
      updated_at = now()
    returning id into v_album_id;
  else
    -- Create default album
    insert into public.albums (org_id, artist_id, title, genres, created_by, test_run_id)
    values (v_org_id, v_artist_id, 'Singles & Extras', p_genres, auth.uid(), 'upload')
    returning id into v_album_id;
  end if;
  
  -- Create track
  insert into public.tracks (
    org_id, album_id, artist_id, title, description, file_url,
    duration_seconds, bpm, key_signature, explicit, genres,
    vinyl_config, neon_effects, created_by, test_run_id
  ) values (
    v_org_id, v_album_id, v_artist_id, p_title, p_description, p_file_url,
    p_duration_seconds, p_bpm, p_key_signature, p_explicit, p_genres,
    coalesce(p_vinyl_config, '{"rotation_speed": 33.33, "scratch_sensitivity": 0.8}'),
    coalesce(p_neon_effects, '{"enabled": false, "primary_color": "#00ffff", "secondary_color": "#ff00ff"}'),
    auth.uid(), 'upload'
  ) returning id into v_track_id;
  
  return jsonb_build_object(
    'track_id', v_track_id,
    'artist_id', v_artist_id,
    'album_id', v_album_id,
    'status', 'processing'
  );
end;
$$;

-- Search music with advanced filtering
create or replace function public.search_music(
  p_query text default '',
  p_genres text[] default '{}',
  p_min_duration int default null,
  p_max_duration int default null,
  p_min_bpm int default null,
  p_max_bpm int default null,
  p_explicit_only boolean default false,
  p_sort_by text default 'relevance', -- relevance, play_count, created_at, duration
  p_limit int default 20,
  p_offset int default 0
)
returns table (
  id uuid,
  type text,
  title text,
  artist_name text,
  album_title text,
  duration_seconds int,
  play_count int,
  like_count int,
  genres text[],
  explicit boolean,
  relevance_score numeric
) language sql as $$
with search_results as (
  select 
    ms.entity_id,
    ms.search_type,
    ms.title,
    ts_rank(ms.search_vector, plainto_tsquery('english', p_query)) as relevance
  from public.music_search ms
  where 
    ms.org_id = app.current_org_id()
    and (p_query = '' or ms.search_vector @@ plainto_tsquery('english', p_query))
),
track_details as (
  select 
    sr.entity_id as id,
    sr.search_type as type,
    sr.title,
    a.name as artist_name,
    al.title as album_title,
    t.duration_seconds,
    t.play_count,
    t.like_count,
    t.genres,
    t.explicit,
    sr.relevance as relevance_score
  from search_results sr
  join public.tracks t on sr.entity_id = t.id and sr.search_type = 'track'
  join public.artists a on t.artist_id = a.id
  join public.albums al on t.album_id = al.id
  where 
    t.status = 'ready'
    and (cardinality(p_genres) = 0 or t.genres && p_genres)
    and (p_min_duration is null or t.duration_seconds >= p_min_duration)
    and (p_max_duration is null or t.duration_seconds <= p_max_duration)
    and (p_min_bpm is null or t.bpm >= p_min_bpm)
    and (p_max_bpm is null or t.bpm <= p_max_bpm)
    and (not p_explicit_only or t.explicit = true)
),
album_details as (
  select 
    sr.entity_id as id,
    sr.search_type as type,
    sr.title,
    a.name as artist_name,
    sr.title as album_title,
    al.total_duration as duration_seconds,
    0 as play_count,
    0 as like_count,
    al.genres,
    false as explicit,
    sr.relevance as relevance_score
  from search_results sr
  join public.albums al on sr.entity_id = al.id and sr.search_type = 'album'
  join public.artists a on al.artist_id = a.id
  where 
    (cardinality(p_genres) = 0 or al.genres && p_genres)
),
artist_details as (
  select 
    sr.entity_id as id,
    sr.search_type as type,
    sr.title,
    sr.title as artist_name,
    null as album_title,
    0 as duration_seconds,
    0 as play_count,
    0 as like_count,
    a.genres,
    false as explicit,
    sr.relevance as relevance_score
  from search_results sr
  join public.artists a on sr.entity_id = a.id and sr.search_type = 'artist'
  where 
    (cardinality(p_genres) = 0 or a.genres && p_genres)
),
combined_results as (
  select * from track_details
  union all
  select * from album_details
  union all
  select * from artist_details
)
select * from combined_results
order by 
  case 
    when p_sort_by = 'relevance' then relevance_score
    when p_sort_by = 'play_count' then play_count::numeric
    when p_sort_by = 'created_at' then 0 -- placeholder
    else relevance_score
  end desc,
  case when p_sort_by = 'duration' then duration_seconds else 0 end
limit p_limit offset p_offset;
$$;

-- Get personalized recommendations
create or replace function public.get_recommendations(p_limit int default 20)
returns table (
  track_id uuid,
  track_title text,
  artist_name text,
  album_title text,
  duration_seconds int,
  bpm int,
  genres text[],
  recommendation_score numeric,
  reason text
) language sql as $$
select 
  gt.id as track_id,
  gt.title as track_title,
  a.name as artist_name,
  al.title as album_title,
  gt.duration_seconds,
  gt.bpm,
  gt.genres,
  ur.recommendation_score,
  ur.reason
from public.user_recommendations ur
join public.tracks gt on ur.track_id = gt.id
join public.artists a on gt.artist_id = a.id
join public.albums al on gt.album_id = al.id
where 
  ur.user_id = auth.uid()
  and not ur.is_dismissed
  and gt.status = 'ready'
order by ur.recommendation_score desc, ur.created_at desc
limit p_limit;
$$;

-- Get trending tracks
create or replace function public.get_trending_tracks(p_days int default 7, p_limit int default 20)
returns table (
  track_id uuid,
  track_title text,
  artist_name text,
  album_title text,
  duration_seconds int,
  play_count int,
  like_count int,
  avg_completion_rate numeric,
  genres text[]
) language sql as $$
select 
  t.id as track_id,
  t.title as track_title,
  a.name as artist_name,
  al.title as album_title,
  t.duration_seconds,
  t.play_count,
  t.like_count,
  coalesce(lh.avg_completion, 0) as avg_completion_rate,
  t.genres
from public.tracks t
join public.artists a on t.artist_id = a.id
join public.albums al on t.album_id = al.id
left join (
  select 
    track_id,
    avg(completion_percentage) as avg_completion,
    count(*) as play_sessions
  from public.listening_history
  where started_at > now() - interval '1 day' * p_days
  group by track_id
  having count(*) >= 3
) lh on t.id = lh.track_id
where 
  t.org_id = app.current_org_id()
  and t.status = 'ready'
  and t.play_count > 0
order by 
  (coalesce(lh.avg_completion, 0) * 0.6 + 
   least(t.play_count / 1000.0, 1.0) * 0.4) desc,
   t.like_count desc
limit p_limit;
$$;

-- Create or join listening party
create or replace function public.join_listening_party(
  p_party_id uuid,
  p_auto_play boolean default false
)
returns jsonb language plpgsql security definer as $$
declare
  v_party public.listening_parties%rowtype;
  v_participant_count int;
begin
  -- Check if party exists and is active
  select * into v_party 
  from public.listening_parties 
  where id = p_party_id and status = 'active';
  
  if not found then
    raise exception 'Listening party not found or not active';
  end if;
  
  -- Check capacity
  select count(*) into v_participant_count
  from public.listening_party_participants
  where party_id = p_party_id;
  
  if v_participant_count >= v_party.max_participants then
    raise exception 'Listening party is full';
  end if;
  
  -- Add participant
  insert into public.listening_party_participants (
    org_id, party_id, user_id, is_host
  ) values (
    v_party.org_id, p_party_id, auth.uid(), false
  )
  on conflict (party_id, user_id) do nothing;
  
  -- Update participant count
  update public.listening_parties 
  set participant_count = participant_count + 1,
      updated_at = now()
  where id = p_party_id;
  
  return jsonb_build_object(
    'party_id', p_party_id,
    'participant_count', v_participant_count + 1,
    'current_track_id', v_party.current_track_id,
    'host_id', v_party.host_id
  );
end;
$$;

-- Leave listening party
create or replace function public.leave_listening_party(p_party_id uuid)
returns boolean language plpgsql security definer as $$
declare
  v_was_host boolean := false;
begin
  -- Check if user is host
  select host_id = auth.uid() into v_was_host
  from public.listening_parties
  where id = p_party_id;
  
  -- Remove participant
  delete from public.listening_party_participants
  where party_id = p_party_id and user_id = auth.uid();
  
  -- Update participant count
  update public.listening_parties 
  set participant_count = greatest(participant_count - 1, 0),
      updated_at = now()
  where id = p_party_id;
  
  -- End party if host left and no other participants
  if v_was_host then
    update public.listening_parties 
    set status = 'ended',
        updated_at = now()
    where id = p_party_id and participant_count = 0;
  end if;
  
  -- Clean up player session
  delete from public.player_sessions
  where user_id = auth.uid() and party_id = p_party_id;
  
  return true;
end;
$$;

-- Get user's music statistics
create or replace function public.get_user_stats(p_user_id uuid default null)
returns jsonb language sql as $$
with user_id as (
  select coalesce(p_user_id, auth.uid()) as uid
),
stats as (
  select 
    uid,
    (select count(*) from public.listening_history where user_id = uid) as total_plays,
    (select count(distinct track_id) from public.listening_history where user_id = uid) as unique_tracks,
    (select sum(duration_played_seconds) from public.listening_history where user_id = uid) as total_listening_time,
    (select count(*) from public.user_likes where user_id = uid) as total_likes,
    (select count(*) from public.playlists where created_by = uid) as created_playlists,
    (select count(*) from public.user_follows where follower_id = uid) as following_count,
    (select count(*) from public.user_follows where following_id = uid) as followers_count,
    (select array_agg(genre) from (
      select unnest(genres) as genre
      from public.tracks t
      where t.id in (
        select track_id from public.listening_history 
        where user_id = uid 
        group by track_id 
        order by count(*) desc 
        limit 10
      )
      group by genre
      order by count(*) desc
      limit 5
    ) top_genres) as top_genres
  from user_id
)
select jsonb_build_object(
  'total_plays', total_plays,
  'unique_tracks', unique_tracks,
  'total_listening_time', total_listening_time,
  'total_likes', total_likes,
  'created_playlists', created_playlists,
  'following_count', following_count,
  'followers_count', followers_count,
  'top_genres', top_genres
) from stats;
$$;

-- Update vinyl player configuration
create or replace function public.update_vinyl_config(
  p_track_id uuid,
  p_rotation_speed numeric default 33.33,
  p_scratch_sensitivity numeric default 0.8,
  p_start_position numeric default 0.0,
  p_visual_effects jsonb default '[]'
)
returns boolean language plpgsql security definer as $$
begin
  update public.tracks
  set vinyl_config = jsonb_build_object(
    'rotation_speed', p_rotation_speed,
    'scratch_sensitivity', p_scratch_sensitivity,
    'start_position', p_start_position,
    'visual_effects', p_visual_effects,
    'updated_at', now()
  ),
  updated_at = now()
  where 
    id = p_track_id 
    and org_id = app.current_org_id();
  
  return found;
end;
$$;

-- Update neon effects for track
create or replace function public.update_neon_effects(
  p_track_id uuid,
  p_enabled boolean default false,
  p_primary_color text default '#00ffff',
  p_secondary_color text default '#ff00ff',
  p_effect_type public.neon_effect_type default 'glow',
  p_intensity numeric default 0.7,
  p_sync_with_beat boolean default true
)
returns boolean language plpgsql security definer as $$
begin
  update public.tracks
  set neon_effects = jsonb_build_object(
    'enabled', p_enabled,
    'primary_color', p_primary_color,
    'secondary_color', p_secondary_color,
    'effect_type', p_effect_type,
    'intensity', p_intensity,
    'sync_with_beat', p_sync_with_beat,
    'updated_at', now()
  ),
  updated_at = now()
  where 
    id = p_track_id 
    and org_id = app.current_org_id();
  
  return found;
end;
$$;

-- Get track with vinyl and neon configurations
create or replace function public.get_track_with_configs(p_track_id uuid)
returns jsonb language sql as $$
select jsonb_build_object(
  'id', t.id,
  'title', t.title,
  'artist', a.name,
  'album', al.title,
  'duration_seconds', t.duration_seconds,
  'bpm', t.bpm,
  'genres', t.genres,
  'play_count', t.play_count,
  'like_count', t.like_count,
  'explicit', t.explicit,
  'file_url', t.file_url,
  'waveform_data', t.waveform_data,
  'vinyl_config', t.vinyl_config,
  'neon_effects', t.neon_effects,
  'is_liked', exists(select 1 from public.user_likes ul where ul.user_id = auth.uid() and ul.track_id = t.id)
)
from public.tracks t
join public.artists a on t.artist_id = a.id
join public.albums al on t.album_id = al.id
where 
  t.id = p_track_id 
  and t.org_id = app.current_org_id()
  and t.status = 'ready';
$$;

commit;