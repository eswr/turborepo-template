do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0014';
   end if;
end $$;
 
-- Music streaming schema for Jukebox vinyl record player app
-- Build upon existing auth, orgs, profiles structure

-- Music-related enums
do $$
begin
  if not exists (select 1 from pg_type where typname = 'track_status') then
    create type public.track_status as enum ('processing','ready','error','removed');
  end if;
  
  if not exists (select 1 from pg_type where typname = 'playlist_type') then
    create type public.playlist_type as enum ('public','private','collaborative');
  end if;
  
  if not exists (select 1 from pg_type where typname = 'listening_party_status') then
    create type public.listening_party_status as enum ('active','ended','scheduled');
  end if;
  
  if not exists (select 1 from pg_type where typname = 'player_state') then
    create type public.player_state as enum ('playing','paused','stopped','loading','scratching');
  end if;
  
  if not exists (select 1 from pg_type where typname = 'neon_effect_type') then
    create type public.neon_effect_type as enum ('pulse','wave','glow','strobe','rainbow');
  end if;
end $$;

-- Reset conflicting music tables from prior schemas
drop table if exists public.track_tags cascade;
drop table if exists public.track_genres cascade;
drop table if exists public.music_search cascade;
drop table if exists public.analytics_events cascade;
drop table if exists public.user_recommendations cascade;
drop table if exists public.search_history cascade;
drop table if exists public.shares cascade;
drop table if exists public.comments cascade;
drop table if exists public.player_sessions cascade;
drop table if exists public.listening_party_participants cascade;
drop table if exists public.listening_parties cascade;
drop table if exists public.user_follows cascade;
drop table if exists public.user_likes cascade;
drop table if exists public.listening_history cascade;
drop table if exists public.playlist_tracks cascade;
drop table if exists public.playlists cascade;
drop table if exists public.tracks cascade;
drop table if exists public.albums cascade;
drop table if exists public.artists cascade;

-- Artists table
create table if not exists public.artists (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  name text not null,
  bio text,
  image_url text,
  verified boolean not null default false,
  genres text[] not null default '{}',
  social_links jsonb not null default '{}'::jsonb,
  meta jsonb not null default '{}'::jsonb,
  test_run_id text not null,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (org_id, name)
);
create index if not exists artists_org_id_idx on public.artists(org_id);
create index if not exists artists_genres_idx on public.artists using gin (genres);

-- Albums table
create table if not exists public.albums (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  artist_id uuid not null references public.artists(id) on delete cascade,
  title text not null,
  description text,
  release_date date,
  cover_art_url text,
  label text,
  total_tracks int not null default 0,
  duration_seconds int,
  genres text[] not null default '{}',
  meta jsonb not null default '{}'::jsonb,
  test_run_id text not null,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists albums_org_id_idx on public.albums(org_id);
create index if not exists albums_artist_id_idx on public.albums(artist_id);
create index if not exists albums_release_date_idx on public.albums(release_date desc);
create index if not exists albums_genres_idx on public.albums using gin (genres);

-- Tracks table (core music entity)
create table if not exists public.tracks (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  album_id uuid not null references public.albums(id) on delete cascade,
  artist_id uuid not null references public.artists(id) on delete cascade,
  title text not null,
  description text,
  file_url text, -- Storage bucket URL
  waveform_data jsonb, -- For visualization
  duration_seconds int not null,
  bpm int,
  key_signature text,
  track_number int not null,
  isrc_code text unique,
  lyrics_text text,
  explicit boolean not null default false,
  status public.track_status not null default 'processing',
  play_count int not null default 0,
  like_count int not null default 0,
  share_count int not null default 0,
  genres text[] not null default '{}',
  audio_metadata jsonb not null default '{}'::jsonb, -- bitrate, sample rate, etc
  vinyl_config jsonb not null default '{
    "rotation_speed": 33.33,
    "scratch_sensitivity": 0.8,
    "start_position": 0.0,
    "visual_effects": []
  }'::jsonb,
  neon_effects jsonb not null default '{
    "enabled": false,
    "primary_color": "#00ffff",
    "secondary_color": "#ff00ff",
    "effect_type": "glow",
    "intensity": 0.7,
    "sync_with_beat": true
  }'::jsonb,
  test_run_id text not null,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists tracks_org_id_idx on public.tracks(org_id);
create index if not exists tracks_album_id_idx on public.tracks(album_id);
create index if not exists tracks_artist_id_idx on public.tracks(artist_id);
create index if not exists tracks_status_idx on public.tracks(status);
create index if not exists tracks_play_count_idx on public.tracks(play_count desc);
create index if not exists tracks_release_date_idx on public.tracks(created_at desc);
create index if not exists tracks_genres_idx on public.tracks using gin (genres);
create index if not exists tracks_audio_metadata_idx on public.tracks using gin (audio_metadata);

-- Playlists table
create table if not exists public.playlists (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  name text not null,
  description text,
  cover_image_url text,
  type public.playlist_type not null default 'private',
  is_collaborative boolean not null default false,
  track_count int not null default 0,
  total_duration int,
  follower_count int not null default 0,
  tags text[] not null default '{}',
  meta jsonb not null default '{}'::jsonb,
  test_run_id text not null,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists playlists_org_id_idx on public.playlists(org_id);
create index if not exists playlists_type_idx on public.playlists(type);
create index if not exists playlists_follower_count_idx on public.playlists(follower_count desc);
create index if not exists playlists_tags_idx on public.playlists using gin (tags);

-- Playlist tracks (many-to-many with order)
create table if not exists public.playlist_tracks (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  playlist_id uuid not null references public.playlists(id) on delete cascade,
  track_id uuid not null references public.tracks(id) on delete cascade,
  position int not null,
  added_at timestamptz not null default now(),
  added_by uuid not null references auth.users(id) on delete restrict,
  unique (playlist_id, position),
  unique (playlist_id, track_id)
);
create index if not exists playlist_tracks_playlist_id_idx on public.playlist_tracks(playlist_id);
create index if not exists playlist_tracks_track_id_idx on public.playlist_tracks(track_id);
create index if not exists playlist_tracks_position_idx on public.playlist_tracks(playlist_id, position);

-- User listening history
create table if not exists public.listening_history (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  track_id uuid not null references public.tracks(id) on delete cascade,
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  duration_played_seconds int not null default 0,
  completion_percentage numeric(5,2) not null default 0.00,
  source text not null default 'manual', -- manual, playlist, radio, recommendation
  device_info jsonb not null default '{}'::jsonb,
  test_run_id text not null
);
create index if not exists listening_history_user_id_idx on public.listening_history(user_id);
create index if not exists listening_history_track_id_idx on public.listening_history(track_id);
create index if not exists listening_history_started_at_idx on public.listening_history(started_at desc);
create index if not exists listening_history_completion_idx on public.listening_history(completion_percentage desc);

-- User likes (tracks and albums)
create table if not exists public.user_likes (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  track_id uuid references public.tracks(id) on delete cascade,
  album_id uuid references public.albums(id) on delete cascade,
  playlist_id uuid references public.playlists(id) on delete cascade,
  created_at timestamptz not null default now(),
  check ((track_id is not null)::int + (album_id is not null)::int + (playlist_id is not null)::int = 1),
  unique (user_id, track_id),
  unique (user_id, album_id),
  unique (user_id, playlist_id)
);
create index if not exists user_likes_user_id_idx on public.user_likes(user_id);
create index if not exists user_likes_track_id_idx on public.user_likes(track_id);
create index if not exists user_likes_album_id_idx on public.user_likes(album_id);
create index if not exists user_likes_playlist_id_idx on public.user_likes(playlist_id);

-- Social follows
create table if not exists public.user_follows (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  follower_id uuid not null references auth.users(id) on delete cascade,
  following_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (follower_id, following_id),
  check (follower_id != following_id)
);
create index if not exists user_follows_follower_idx on public.user_follows(follower_id);
create index if not exists user_follows_following_idx on public.user_follows(following_id);

-- Listening parties (real-time collaborative listening)
create table if not exists public.listening_parties (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  name text not null,
  description text,
  host_id uuid not null references auth.users(id) on delete cascade,
  current_track_id uuid references public.tracks(id) on delete set null,
  status public.listening_party_status not null default 'active',
  max_participants int not null default 50,
  participant_count int not null default 1,
  is_public boolean not null default false,
  scheduled_for timestamptz,
  current_track_timestamp timestamptz not null default now(),
  vinyl_config jsonb not null default '{}'::jsonb,
  neon_effects jsonb not null default '{}'::jsonb,
  test_run_id text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists listening_parties_org_id_idx on public.listening_parties(org_id);
create index if not exists listening_parties_host_id_idx on public.listening_parties(host_id);
create index if not exists listening_parties_status_idx on public.listening_parties(status);
create index if not exists listening_parties_public_idx on public.listening_parties(is_public, status);

-- Listening party participants
create table if not exists public.listening_party_participants (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  party_id uuid not null references public.listening_parties(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  is_host boolean not null default false,
  player_state jsonb not null default '{
    "state": "stopped",
    "position": 0.0,
    "is_scratching": false,
    "scratch_position": 0.0,
    "rotation_angle": 0.0
  }'::jsonb,
  unique (party_id, user_id)
);
create index if not exists listening_party_participants_party_id_idx on public.listening_party_participants(party_id);
create index if not exists listening_party_participants_user_id_idx on public.listening_party_participants(user_id);

-- Real-time vinyl player state
create table if not exists public.player_sessions (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  track_id uuid references public.tracks(id) on delete cascade,
  party_id uuid references public.listening_parties(id) on delete cascade,
  state public.player_state not null default 'stopped',
  position_seconds numeric(10,2) not null default 0.0,
  volume numeric(3,2) not null default 1.0,
  is_muted boolean not null default false,
  is_shuffling boolean not null default false,
  repeat_mode text not null default 'none', -- none, one, all
  playback_speed numeric(3,2) not null default 1.0,
  vinyl_state jsonb not null default '{
    "is_rotating": false,
    "rotation_angle": 0.0,
    "rotation_speed": 33.33,
    "is_scratching": false,
    "scratch_position": 0.0,
    "scratch_velocity": 0.0,
    "touch_x": 0.0,
    "touch_y": 0.0
  }'::jsonb,
  neon_state jsonb not null default '{
    "enabled": false,
    "effect_type": "glow",
    "intensity": 0.7,
    "primary_color": "#00ffff",
    "secondary_color": "#ff00ff",
    "beat_sync_offset": 0.0
  }'::jsonb,
  device_info jsonb not null default '{}'::jsonb,
  last_activity timestamptz not null default now(),
  test_run_id text not null,
  unique (user_id, party_id)
);
create index if not exists player_sessions_user_id_idx on public.player_sessions(user_id);
create index if not exists player_sessions_track_id_idx on public.player_sessions(track_id);
create index if not exists player_sessions_party_id_idx on public.player_sessions(party_id);
create index if not exists player_sessions_last_activity_idx on public.player_sessions(last_activity desc);

-- Comments (for tracks, albums, playlists)
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  track_id uuid references public.tracks(id) on delete cascade,
  album_id uuid references public.albums(id) on delete cascade,
  playlist_id uuid references public.playlists(id) on delete cascade,
  parent_id uuid references public.comments(id) on delete cascade,
  content text not null,
  like_count int not null default 0,
  reply_count int not null default 0,
  is_edited boolean not null default false,
  test_run_id text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((track_id is not null)::int + (album_id is not null)::int + (playlist_id is not null)::int = 1)
);
create index if not exists comments_user_id_idx on public.comments(user_id);
create index if not exists comments_track_id_idx on public.comments(track_id);
create index if not exists comments_album_id_idx on public.comments(album_id);
create index if not exists comments_playlist_id_idx on public.comments(playlist_id);
create index if not exists comments_parent_id_idx on public.comments(parent_id);
create index if not exists comments_created_at_idx on public.comments(created_at desc);

-- Shares (for tracking social sharing)
create table if not exists public.shares (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  track_id uuid references public.tracks(id) on delete cascade,
  album_id uuid references public.albums(id) on delete cascade,
  playlist_id uuid references public.playlists(id) on delete cascade,
  platform text not null, -- twitter, facebook, instagram, copy_link, etc
  share_url text not null,
  metadata jsonb not null default '{}'::jsonb,
  test_run_id text not null,
  created_at timestamptz not null default now(),
  check ((track_id is not null)::int + (album_id is not null)::int + (playlist_id is not null)::int = 1)
);
create index if not exists shares_user_id_idx on public.shares(user_id);
create index if not exists shares_track_id_idx on public.shares(track_id);
create index if not exists shares_platform_idx on public.shares(platform);
create index if not exists shares_created_at_idx on public.shares(created_at desc);

-- Search history for recommendations
create table if not exists public.search_history (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  query text not null,
  filters jsonb not null default '{}'::jsonb,
  result_count int,
  clicked_track_id uuid references public.tracks(id) on delete set null,
  test_run_id text not null,
  created_at timestamptz not null default now()
);
create index if not exists search_history_user_id_idx on public.search_history(user_id);
create index if not exists search_history_created_at_idx on public.search_history(created_at desc);

-- Music recommendations engine data
create table if not exists public.user_recommendations (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  track_id uuid not null references public.tracks(id) on delete cascade,
  recommendation_score numeric(5,4) not null, -- 0.0000 to 1.0000
  reason text, -- "because you liked X", "trending in your area", etc
  recommendation_type text not null, -- collaborative_filtering, content_based, trending, similar_users
  metadata jsonb not null default '{}'::jsonb,
  is_clicked boolean not null default false,
  is_dismissed boolean not null default false,
  expires_at timestamptz not null default (now() + interval '7 days'),
  test_run_id text not null,
  created_at timestamptz not null default now(),
  unique (user_id, track_id)
);
create index if not exists user_recommendations_user_id_idx on public.user_recommendations(user_id);
create index if not exists user_recommendations_score_idx on public.user_recommendations(recommendation_score desc);
create index if not exists user_recommendations_expires_at_idx on public.user_recommendations(expires_at);

-- Analytics and metrics
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  event_type text not null, -- track_play, track_complete, vinyl_scratch, neon_effect_change, etc
  track_id uuid references public.tracks(id) on delete set null,
  party_id uuid references public.listening_parties(id) on delete set null,
  event_data jsonb not null default '{}'::jsonb,
  device_info jsonb not null default '{}'::jsonb,
  test_run_id text not null,
  created_at timestamptz not null default now()
);
create index if not exists analytics_events_user_id_idx on public.analytics_events(user_id);
create index if not exists analytics_events_event_type_idx on public.analytics_events(event_type);
create index if not exists analytics_events_track_id_idx on public.analytics_events(track_id);
create index if not exists analytics_events_created_at_idx on public.analytics_events(created_at desc);

-- Full-text search for music content
create table if not exists public.music_search (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id) on delete cascade,
  search_type text not null, -- track, album, artist, playlist, user
  entity_id uuid not null,
  title text not null,
  content text not null, -- Combined searchable content
  search_vector tsvector,
  weight numeric(3,2) not null default 1.0,
  test_run_id text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (org_id, search_type, entity_id)
);
create index if not exists music_search_org_id_idx on public.music_search(org_id);
create index if not exists music_search_type_idx on public.music_search(search_type);
create index if not exists music_search_vector_idx on public.music_search using gin (search_vector);

-- Add partial unique constraint for solo sessions
create unique index if not exists player_sessions_solo_user_idx 
on public.player_sessions(user_id) 
where party_id is null;

commit;
