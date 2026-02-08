do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0017';
   end if;
end $$;
 
-- Real-time subscriptions configuration for Jukebox
-- Enables live vinyl player sync, social features, and collaborative listening

begin;

-- Enable replica identity for real-time tables
do $$
begin
  if to_regclass('public.vinyl_player_sessions') is not null then
    execute 'alter table public.vinyl_player_sessions replica identity full';
  end if;
  if to_regclass('public.neon_effects') is not null then
    execute 'alter table public.neon_effects replica identity full';
  end if;
  if to_regclass('public.listening_parties') is not null then
    execute 'alter table public.listening_parties replica identity full';
  end if;
  if to_regclass('public.party_participants') is not null then
    execute 'alter table public.party_participants replica identity full';
  end if;
  if to_regclass('public.activity_feed') is not null then
    execute 'alter table public.activity_feed replica identity full';
  end if;
end $$;

-- Add music tables to realtime publication
do $$
begin
  if to_regclass('public.artists') is not null then
    begin
      execute 'alter publication supabase_realtime add table public.artists';
    exception when duplicate_object then null;
    end;
  end if;
  
  if to_regclass('public.albums') is not null then
    begin
      execute 'alter publication supabase_realtime add table public.albums';
    exception when duplicate_object then null;
    end;
  end if;
  
  if to_regclass('public.tracks') is not null then
    begin
      execute 'alter publication supabase_realtime add table public.tracks';
    exception when duplicate_object then null;
    end;
  end if;
  
  if to_regclass('public.playlists') is not null then
    begin
      execute 'alter publication supabase_realtime add table public.playlists';
    exception when duplicate_object then null;
    end;
  end if;
  
  if to_regclass('public.listening_parties') is not null then
    begin
      execute 'alter publication supabase_realtime add table public.listening_parties';
    exception when duplicate_object then null;
    end;
  end if;
  
  if to_regclass('public.party_participants') is not null then
    begin
      execute 'alter publication supabase_realtime add table public.party_participants';
    exception when duplicate_object then null;
    end;
  end if;
  
  if to_regclass('public.track_likes') is not null then
    begin
      execute 'alter publication supabase_realtime add table public.track_likes';
    exception when duplicate_object then null;
    end;
  end if;
  
  if to_regclass('public.playlist_follows') is not null then
    begin
      execute 'alter publication supabase_realtime add table public.playlist_follows';
    exception when duplicate_object then null;
    end;
  end if;
  
  if to_regclass('public.user_follows') is not null then
    begin
      execute 'alter publication supabase_realtime add table public.user_follows';
    exception when duplicate_object then null;
    end;
  end if;
  
  if to_regclass('public.activity_feed') is not null then
    begin
      execute 'alter publication supabase_realtime add table public.activity_feed';
    exception when duplicate_object then null;
    end;
  end if;
end $$;

-- Real-time channel configuration functions
create or replace function public.vinyl_player_channel(user_id uuid)
returns text as $$
begin
  return 'vinyl_player:' || user_id::text;
end;
$$ language plpgsql security definer;

create or replace function public.party_channel(party_id uuid)
returns text as $$
begin
  return 'party:' || party_id::text;
end;
$$ language plpgsql security definer;

create or replace function public.user_activity_channel(user_id uuid)
returns text as $$
begin
  return 'user_activity:' || user_id::text;
end;
$$ language plpgsql security definer;

create or replace function public.playlist_updates_channel(playlist_id uuid)
returns text as $$
begin
  return 'playlist:' || playlist_id::text;
end;
$$ language plpgsql security definer;

create or replace function public.trending_channel()
returns text as $$
begin
  return 'trending_updates';
end;
$$ language plpgsql security definer;

-- Real-time event types for structured messaging
do $$
begin
  if not exists (select 1 from pg_type where typname = 'realtime_event_type') then
    create type public.realtime_event_type as enum (
      'vinyl_rotation',
      'neon_effect_change',
      'party_join',
      'party_leave',
      'track_play_start',
      'track_play_end',
      'playlist_created',
      'track_liked',
      'user_followed'
    );
  end if;
end $$;

-- Real-time message structure
create table if not exists public.realtime_messages (
  id uuid primary key default gen_random_uuid(),
  channel_name text not null,
  event_type public.realtime_event_type not null,
  data jsonb not null default '{}',
  user_id uuid references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Function to broadcast vinyl player state changes
create or replace function public.broadcast_vinyl_state_change(session_data jsonb)
returns void as $$
declare
  channel_name text;
begin
  -- Extract user_id from session data
  channel_name := 'vinyl_player:' || (session_data->>'user_id')::text;
  
  insert into public.realtime_messages (channel_name, event_type, data, user_id)
  values (
    channel_name,
    'vinyl_rotation',
    session_data,
    (session_data->>'user_id')::uuid
  );
end;
$$ language plpgsql security definer;

-- Function to broadcast neon effect changes
create or replace function public.broadcast_neon_effect_change(effect_data jsonb)
returns void as $$
declare
  channel_name text;
begin
  channel_name := 'neon_effects:' || (effect_data->>'user_id')::text;
  
  insert into public.realtime_messages (channel_name, event_type, data, user_id)
  values (
    channel_name,
    'neon_effect_change',
    effect_data,
    (effect_data->>'user_id')::uuid
  );
end;
$$ language plpgsql security definer;

-- Trigger for vinyl player state changes
create or replace function public.trigger_vinyl_state_change()
returns trigger as $$
begin
  -- Broadcast rotation changes
  if new.is_playing is distinct from old.is_playing then
    perform public.broadcast_vinyl_state_change(jsonb_build_object(
      'user_id', new.user_id,
      'track_id', new.track_id,
      'rotation_angle', new.rotation_angle,
      'rpm', new.rpm,
      'is_playing', new.is_playing,
      'timestamp', now()
    ));
  end if;
  
  -- Broadcast effect changes
  if new.scratch_position is distinct from old.scratch_position then
    perform public.broadcast_vinyl_state_change(jsonb_build_object(
      'user_id', new.user_id,
      'scratch_position', new.scratch_position,
      'scratch_velocity', new.scratch_velocity,
      'timestamp', now()
    ));
  end if;
  
  return new;
end;
$$ language plpgsql security definer;

do $$
begin
  if to_regclass('public.vinyl_player_sessions') is not null
    and not exists (
      select 1
      from pg_trigger
      where tgname = 'vinyl_state_change_trigger'
    ) then
    execute 'create trigger vinyl_state_change_trigger
      after update on public.vinyl_player_sessions
      for each row
      execute function public.trigger_vinyl_state_change()';
  end if;
end $$;

-- Indexes for real-time performance
create index if not exists idx_realtime_messages_channel on public.realtime_messages using btree(channel_name);
create index if not exists idx_realtime_messages_created on public.realtime_messages using btree(created_at desc);
create index if not exists idx_realtime_messages_type on public.realtime_messages using btree(event_type);

-- Cleanup old realtime messages (keep last 24 hours)
create or replace function public.cleanup_old_realtime_messages()
returns void as $$
begin
  delete from public.realtime_messages 
  where created_at < now() - interval '24 hours';
end;
$$ language plpgsql;

comment on table public.realtime_messages is 'Real-time message bus for live collaboration and synchronization';
comment on function public.vinyl_player_channel is 'Channel naming for vinyl player synchronization';
comment on function public.party_channel is 'Channel naming for listening party coordination';
comment on function public.user_activity_channel is 'Channel naming for user-specific activity updates';
comment on function public.playlist_updates_channel is 'Channel naming for playlist collaboration';

commit;
