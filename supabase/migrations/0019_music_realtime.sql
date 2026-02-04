do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0019';
   end if;
end $$;
 
-- Real-time configurations for music streaming
-- WebSocket channels, subscriptions, and live updates

-- Real-time channel configurations
-- These are not SQL tables but represent the real-time architecture

/*
=== REALTIME SUBSCRIPTION CHANNELS ===

1. PLAYER_STATE_UPDATES
   Channel: "player_state:{user_id}"
   Payload: {
     "track_id": "uuid",
     "state": "playing|paused|stopped|scratching",
     "position": 123.45,
     "vinyl_state": {
       "is_rotating": true,
       "rotation_angle": 45.2,
       "is_scratching": false,
       "scratch_position": 0.0,
       "touch_x": 0.5,
       "touch_y": 0.5
     },
     "neon_state": {
       "enabled": true,
       "effect_type": "glow",
       "intensity": 0.8,
       "colors": ["#00ffff", "#ff00ff"]
     }
   }

2. LISTENING_PARTY_{party_id}
   Channel: "party:{party_id}"
   Payload: {
     "event_type": "user_joined|user_left|track_changed|host_controls",
     "user_id": "uuid",
     "data": { ... }
   }

3. LIVE_COMMENTS_{entity_type}_{entity_id}
   Channel: "comments:{entity_type}:{entity_id}"
   Payload: {
     "comment_id": "uuid",
     "user_id": "uuid",
     "content": "text",
     "timestamp": "ISO8601"
   }

4. MUSIC_DISCOVERY
   Channel: "discover:{user_id}"
   Payload: {
     "type": "new_track|trending_update|recommendation",
     "track_id": "uuid",
     "reason": "string"
   }

5. SOCIAL_UPDATES_{user_id}
   Channel: "social:{user_id}"
   Payload: {
     "type": "new_follower|track_liked|playlist_shared",
     "actor_id": "uuid",
     "target_id": "uuid"
   }
*/

-- Function to trigger real-time player state updates
create or replace function public.broadcast_player_state(
  p_user_id uuid,
  p_track_id uuid,
  p_state public.player_state,
  p_position numeric,
  p_vinyl_state jsonb,
  p_neon_state jsonb
)
returns boolean language plpgsql as $$
declare
  v_payload jsonb;
begin
  v_payload := jsonb_build_object(
    'track_id', p_track_id,
    'state', p_state,
    'position', p_position,
    'vinyl_state', p_vinyl_state,
    'neon_state', p_neon_state,
    'timestamp', now(),
    'user_id', p_user_id
  );
  
  -- This would trigger a real-time broadcast
  -- Implementation depends on your real-time infrastructure
  -- For Supabase Realtime, this would be handled automatically via RLS
  
  return true;
end;
$$;

-- Function to broadcast listening party events
create or replace function public.broadcast_party_event(
  p_party_id uuid,
  p_event_type text,
  p_user_id uuid,
  p_data jsonb default '{}'
)
returns boolean language plpgsql as $$
declare
  v_payload jsonb;
begin
  v_payload := jsonb_build_object(
    'event_type', p_event_type,
    'party_id', p_party_id,
    'user_id', p_user_id,
    'data', p_data,
    'timestamp', now()
  );
  
  return true;
end;
$$;

-- Triggers to automatically broadcast real-time updates

-- Player state changes
create or replace function public.notify_player_state_change()
returns trigger language plpgsql as $$
begin
  -- Broadcast to user's player state channel
  perform public.broadcast_player_state(
    new.user_id,
    new.track_id,
    new.state,
    new.position_seconds,
    new.vinyl_state,
    new.neon_state
  );
  
  -- If in a party, broadcast to party channel
  if new.party_id is not null then
    perform public.broadcast_party_event(
      new.party_id,
      'player_state_change',
      new.user_id,
      jsonb_build_object(
        'state', new.state,
        'position', new.position_seconds,
        'track_id', new.track_id
      )
    );
  end if;
  
  return new;
end;
$$;

create trigger player_state_realtime
after update on public.player_sessions
for each row execute function public.notify_player_state_change();

-- Listening party changes
create or replace function public.notify_party_change()
returns trigger language plpgsql as $$
begin
  case tg_op
    when 'INSERT' then
      perform public.broadcast_party_event(
        new.party_id,
        'user_joined',
        new.user_id,
        jsonb_build_object('is_host', new.is_host)
      );
      
    when 'DELETE' then
      perform public.broadcast_party_event(
        old.party_id,
        'user_left',
        old.user_id,
        jsonb_build_object('is_host', old.is_host)
      );
  end case;
  
  return coalesce(new, old);
end;
$$;

create trigger party_participants_realtime
after insert or delete on public.listening_party_participants
for each row execute function public.notify_party_change();

-- Comment notifications
create or replace function public.notify_new_comment()
returns trigger language plpgsql as $$
declare
  v_entity_type text;
  v_entity_id uuid;
  v_channel text;
begin
  -- Determine entity type and ID
  if new.track_id is not null then
    v_entity_type := 'track';
    v_entity_id := new.track_id;
  elsif new.album_id is not null then
    v_entity_type := 'album';
    v_entity_id := new.album_id;
  elsif new.playlist_id is not null then
    v_entity_type := 'playlist';
    v_entity_id := new.playlist_id;
  end if;
  
  -- Broadcast to comment channel
  v_channel := 'comments:' || v_entity_type || ':' || v_entity_id::text;
  
  -- This would trigger real-time broadcast
  -- Implementation depends on your real-time infrastructure
  
  return new;
end;
$$;

create trigger comments_realtime
after insert on public.comments
for each row execute function public.notify_new_comment();

-- Like notifications
create or replace function public.notify_like()
returns trigger language plpgsql as $$
declare
  v_target_user_id uuid;
begin
  case
    when new.track_id is not null then
      select created_by into v_target_user_id
      from public.tracks where id = new.track_id;
    when new.album_id is not null then
      select created_by into v_target_user_id
      from public.albums where id = new.album_id;
    when new.playlist_id is not null then
      select created_by into v_target_user_id
      from public.playlists where id = new.playlist_id;
  end case;
  
  if v_target_user_id is not null and v_target_user_id != new.user_id then
    -- Broadcast to target user's social channel
    -- Channel: "social:{target_user_id}"
    -- Implementation depends on real-time infrastructure
  end if;
  
  return new;
end;
$$;

create trigger likes_realtime
after insert on public.user_likes
for each row execute function public.notify_like();

-- Follow notifications
create or replace function public.notify_follow()
returns trigger language plpgsql as $$
begin
  -- Broadcast to followed user's social channel
  -- Channel: "social:{following_id}"
  -- Implementation depends on real-time infrastructure
  
  return new;
end;
$$;

create trigger follows_realtime
after insert on public.user_follows
for each row execute function public.notify_follow();

-- Real-time analytics events
create or replace function public.track_analytics_event(
  p_event_type text,
  p_track_id uuid default null,
  p_party_id uuid default null,
  p_event_data jsonb default '{}'
)
returns boolean language plpgsql as $$
begin
  insert into public.analytics_events (
    org_id, user_id, event_type, track_id, party_id, event_data, test_run_id
  ) values (
    app.current_org_id(), 
    auth.uid(), 
    p_event_type, 
    p_track_id, 
    p_party_id, 
    p_event_data,
    'jukebox'
  );
  
  return true;
end;
$$;

-- Specialized tracking functions for vinyl player events
create or replace function public.track_vinyl_event(
  p_track_id uuid,
  p_event_type text, -- scratch_start, scratch_end, rotation_speed_change
  p_position numeric,
  p_velocity numeric default null,
  p_party_id uuid default null
)
returns boolean language sql as $$
  select public.track_analytics_event(
    'vinyl_' || p_event_type,
    p_track_id,
    p_party_id,
    jsonb_build_object(
      'position', p_position,
      'velocity', p_velocity,
      'device', 'vinyl_player'
    )
  );
$$;

create or replace function public.track_neon_event(
  p_track_id uuid,
  p_effect_type public.neon_effect_type,
  p_intensity numeric,
  p_party_id uuid default null
)
returns boolean language sql as $$
  select public.track_analytics_event(
    'neon_effect_change',
    p_track_id,
    p_party_id,
    jsonb_build_object(
      'effect_type', p_effect_type,
      'intensity', p_intensity,
      'device', 'neon_system'
    )
  );
$$;

-- Real-time view for active listening parties
create or replace view public.active_listening_parties as
select 
  lp.id,
  lp.name,
  lp.host_id,
  p.display_name as host_name,
  lp.current_track_id,
  t.title as current_track_title,
  a.name as artist_name,
  lp.participant_count,
  lp.is_public,
  lp.current_track_timestamp,
  json_agg(
    json_build_object(
      'user_id', lpp.user_id,
      'display_name', p2.display_name,
      'is_host', lpp.is_host,
      'player_state', lpp.player_state
    )
  ) as participants
from public.listening_parties lp
join public.profiles p on lp.host_id = p.user_id
left join public.tracks t on lp.current_track_id = t.id
left join public.artists a on t.artist_id = a.id
left join public.listening_party_participants lpp on lp.id = lpp.party_id
left join public.profiles p2 on lpp.user_id = p2.user_id
where lp.status = 'active'
group by lp.id, lp.name, lp.host_id, p.display_name, lp.current_track_id, t.title, a.name, lp.participant_count, lp.is_public, lp.current_track_timestamp;

-- Real-time view for user activity feed
create or replace view public.user_activity_feed as
select 
  lh.user_id,
  'track_play' as activity_type,
  lh.track_id as target_id,
  t.title as track_title,
  a.name as artist_name,
  lh.started_at as timestamp,
  json_build_object(
    'duration_played', lh.duration_played_seconds,
    'completion_percentage', lh.completion_percentage,
    'source', lh.source
  ) as metadata
from public.listening_history lh
join public.tracks t on lh.track_id = t.id
join public.artists a on t.artist_id = a.id

union all

select 
  ul.user_id,
  'track_like' as activity_type,
  ul.track_id as target_id,
  t.title as track_title,
  a.name as artist_name,
  ul.created_at as timestamp,
  json_build_object() as metadata
from public.user_likes ul
join public.tracks t on ul.track_id = t.id
join public.artists a on t.artist_id = a.id

union all

select 
  p.created_by as user_id,
  'playlist_created' as activity_type,
  p.id as target_id,
  p.name as track_title,
  null as artist_name,
  p.created_at as timestamp,
  json_build_object(
    'track_count', p.track_count,
    'is_public', p.type = 'public'
  ) as metadata
from public.playlists p

order by timestamp desc;

commit;
