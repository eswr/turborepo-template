do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0023';
   end if;
end $$;
 
-- Clean core music entities for Jukebox platform
-- Artists, Albums, and Tracks without org_id dependencies

begin;

-- Drop existing conflicting tables to recreate cleanly
drop table if exists public.artists cascade;
drop table if exists public.albums cascade;
drop table if exists public.tracks cascade;
drop table if exists public.track_genres cascade;
drop table if exists public.track_tags cascade;

-- Artists table: Core artist information without org dependency
create table if not exists public.artists (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  bio text,
  image_url text,
  genres text[] default '{}',
  followers_count integer default 0,
  verified boolean default false,
  created_by uuid references auth.users(id) on delete cascade default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Albums table: Artist collections with track counting
create table if not exists public.albums (
  id uuid primary key default gen_random_uuid(),
  artist_id uuid not null references public.artists(id) on delete cascade,
  title text not null,
  description text,
  cover_art_url text,
  release_date date,
  genre text,
  track_count integer default 0,
  play_count bigint default 0,
  is_public boolean default false,
  created_by uuid references auth.users(id) on delete cascade default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Tracks table: Core music tracks with playback metadata
create table if not exists public.tracks (
  id uuid primary key default gen_random_uuid(),
  album_id uuid references public.albums(id) on delete cascade,
  title text not null,
  description text,
  duration_ms integer, -- Duration in milliseconds for vinyl speed calculation
  bpm integer, -- Beats per minute for neon effects sync
  track_number integer,
  file_url text, -- Audio file storage reference
  waveform_data jsonb, -- Pre-computed waveform for visualization
  is_explicit boolean default false,
  play_count bigint default 0,
  like_count integer default 0,
  is_public boolean default false,
  created_by uuid references auth.users(id) on delete cascade default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Track genres relationship table
create table if not exists public.track_genres (
  track_id uuid not null references public.tracks(id) on delete cascade,
  genre text not null,
  primary key (track_id, genre)
);

-- Track tags for flexible categorization
create table if not exists public.track_tags (
  track_id uuid not null references public.tracks(id) on delete cascade,
  tag text not null,
  created_at timestamptz not null default now(),
  primary key (track_id, tag)
);

-- Indexes for performance optimization
create index if not exists idx_artists_name on public.artists using btree(name);
create index if not exists idx_artists_followers on public.artists using btree(followers_count desc);
create index if not exists idx_artists_created_by on public.artists using btree(created_by);
create index if not exists idx_albums_artist on public.albums using btree(artist_id);
create index if not exists idx_albums_created_by on public.albums using btree(created_by);
create index if not exists idx_albums_release_date on public.albums using btree(release_date desc);
create index if not exists idx_albums_public on public.albums using btree(is_public);
create index if not exists idx_tracks_album on public.tracks using btree(album_id);
create index if not exists idx_tracks_created_by on public.tracks using btree(created_by);
create index if not exists idx_tracks_title on public.tracks using btree(title);
create index if not exists idx_tracks_play_count on public.tracks using btree(play_count desc);
create index if not exists idx_tracks_created_at on public.tracks using btree(created_at desc);
create index if not exists idx_tracks_public on public.tracks using btree(is_public);
create index if not exists idx_track_genres_genre on public.track_genres using btree(genre);
create index if not exists idx_track_tags_tag on public.track_tags using btree(tag);

-- Functions for updating track counts
create or replace function public.increment_track_play_count(track_id uuid)
returns void as $$
begin
  update public.tracks 
  set play_count = play_count + 1
  where id = track_id;
end;
$$ language plpgsql security definer;

create or replace function public.increment_track_like_count(track_id uuid)
returns void as $$
begin
  update public.tracks 
  set like_count = like_count + 1
  where id = track_id;
end;
$$ language plpgsql security definer;

-- Trigger to update album track count
create or replace function public.update_album_track_count()
returns trigger as $$
begin
  update public.albums 
  set 
    track_count = (
      select count(*)
      from public.tracks
      where album_id = new.album_id
    ),
    updated_at = now()
  where id = new.album_id;
  return new;
end;
$$ language plpgsql security definer;

create trigger update_album_track_count_trigger
after insert or delete on public.tracks
for each row
execute function public.update_album_track_count();

-- Trigger to set updated_at timestamps
create or replace function public.set_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql security definer;

create trigger artists_set_updated_at
before update on public.artists
for each row
execute function public.set_updated_at_column();

create trigger albums_set_updated_at
before update on public.albums
for each row
execute function public.set_updated_at_column();

create trigger tracks_set_updated_at
before update on public.tracks
for each row
execute function public.set_updated_at_column();

comment on table public.artists is 'Core artist profiles with music metadata';
comment on table public.albums is 'Album collections with track aggregation';
comment on table public.tracks is 'Individual music tracks with playback and social metrics';

commit;