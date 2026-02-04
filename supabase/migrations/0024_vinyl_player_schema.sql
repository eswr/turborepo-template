do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0024';
   end if;
end $$;
 
-- Vinyl player and neon effects schema for Jukebox
-- Manages vinyl rotation, scratching, and cyberpunk visual effects

begin;

-- Vinyl player sessions for real-time state tracking
create table if not exists public.vinyl_player_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  track_id uuid references public.tracks(id) on delete cascade,
  is_playing boolean default false,
  rotation_angle float default 0, -- Current vinyl angle (0-360 degrees)
  rpm integer default 33, -- 33.33 or 45 RPM vinyl speeds
  scratch_position float default 0, -- For scratch effects (0-1 scale)
  scratch_velocity float default 0, -- Scratch effect intensity/speed
  scratch_direction float default 0, -- Scratch movement direction (-1 to 1)
  volume_level float default 1.0, -- Player volume level
  crossfader_level float default 0.5, -- Crossfader position
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Neon effects configurations for cyberpunk aesthetics
create table if not exists public.neon_effects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  track_id uuid references public.tracks(id) on delete cascade,
  effect_type text check (effect_type in ('pulse', 'wave', 'glow', 'strobe', 'rainbow', 'flash')),
  color text check (color in ('cyan', 'green', 'yellow', 'magenta', 'purple', 'pink', 'orange', 'white')),
  intensity float default 0.5, -- Effect intensity (0-1 scale)
  tempo_synced boolean default false, -- Sync effect with track BPM
  frequency float, -- Effect frequency for audio-reactive effects
  phase_offset float default 0, -- Phase offset for wave effects
  enabled boolean default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Vinyl animation frames for smooth rotation
create table if not exists public.vinyl_animation_frames (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.vinyl_player_sessions(id) on delete cascade,
  frame_index integer not null,
  rotation_angle float not null,
  timestamp_ms integer not null, -- Precise timing for smooth animation
  created_at timestamptz not null default now()
);

-- Scratch patterns for realistic vinyl interaction
create table if not exists public.scratch_patterns (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.vinyl_player_sessions(id) on delete cascade,
  pattern_name text not null check (pattern_name in ('circle', 'line', 'zigzag', 'crossfade')),
  start_position float not null,
  end_position float not null,
  velocity float not null,
  duration_ms integer not null,
  created_at timestamptz not null default now()
);

-- Beat synchronization data for effect timing
create table if not exists public.beat_sync (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.vinyl_player_sessions(id) on delete cascade,
  track_beat_position integer not null, -- Current beat in track
  effect_phase float not null, -- Current phase in effect cycle
  sync_offset_ms integer not null, -- Timing offset correction
  created_at timestamptz not null default now()
);

-- Performance optimized view for active vinyl sessions
create or replace view public.active_vinyl_sessions as
select 
  vps.*,
  t.title as track_title,
  t.duration_ms,
  t.bpm,
  a.name as artist_name
from public.vinyl_player_sessions vps
join public.tracks t on vps.track_id = t.id
join public.albums al on t.album_id = al.id
join public.artists a on al.artist_id = a.id
where vps.is_playing = true
order by vps.updated_at desc;

-- Indexes for performance
create index if not exists idx_vinyl_sessions_user on public.vinyl_player_sessions using btree(user_id);
create index if not exists idx_vinyl_sessions_playing on public.vinyl_player_sessions using btree(is_playing);
create index if not exists idx_vinyl_sessions_updated on public.vinyl_player_sessions using btree(updated_at desc);
create index if not exists idx_neon_effects_user_track on public.neon_effects using btree(user_id, track_id);
create index if not exists idx_neon_effects_type on public.neon_effects using btree(effect_type);
create index if not exists idx_animation_frames_session on public.vinyl_animation_frames using btree(session_id, frame_index);
create index if not exists idx_scratch_patterns_session on public.scratch_patterns using btree(session_id);
create index if not exists idx_beat_sync_session on public.beat_sync using btree(session_id, track_beat_position);

-- Functions for vinyl physics calculations
create or replace function public.calculate_rpm_speed(angle_diff float, time_diff_ms integer)
returns float as $$
begin
  -- Convert angular change to RPM speed
  return abs(angle_diff) / (360.0 * time_diff_ms / 60000.0) * 60.0;
end;
$$ language plpgsql security definer;

create or replace function public.get_vinyl_rotation_data(session_id uuid, since_angle float default 0)
returns table(frame_index int, rotation_angle float, timestamp_ms int, rpm_speed float) as $$
begin
  return query
  select 
      vaf.frame_index,
      vaf.rotation_angle,
      vaf.timestamp_ms,
      public.calculate_rpm_speed(vaf.rotation_angle - lag(vaf.rotation_angle, 1) over (order by vaf.timestamp_ms), 
                               lag(vaf.timestamp_ms, 1) over (order by vaf.timestamp_ms))
  from public.vinyl_animation_frames vaf
  where vaf.session_id = get_vinyl_rotation_data.session_id
    and vaf.rotation_angle > since_angle
  order by vaf.frame_index;
end;
$$ language plpgsql security definer;

comment on table public.vinyl_player_sessions is 'Real-time vinyl player state for multiplayer sync';
comment on table public.neon_effects is 'Cyberpunk neon visual effects synchronized with music';
comment on table public.vinyl_animation_frames is 'Smooth vinyl rotation animation data';
comment on table public.scratch_patterns is 'Realistic vinyl scratching interaction patterns';
comment on table public.beat_sync is 'Beat timing data for audio-reactive effects';

commit;
