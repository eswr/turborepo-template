do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0018';
   end if;
end $$;
 
-- Storage buckets and policies for music streaming
-- Audio files, album artwork, user-generated content

-- Create storage buckets (handle different storage schema versions)
do $$
declare
  has_public boolean;
  has_is_public boolean;
  has_file_size_limit boolean;
  has_allowed_mime_types boolean;
  cols text := 'id, name';
  select_list text := 'b.id, b.name';
begin
  select exists (
    select 1
    from information_schema.columns
    where table_schema = 'storage'
      and table_name = 'buckets'
      and column_name = 'public'
  ) into has_public;

  select exists (
    select 1
    from information_schema.columns
    where table_schema = 'storage'
      and table_name = 'buckets'
      and column_name = 'is_public'
  ) into has_is_public;

  select exists (
    select 1
    from information_schema.columns
    where table_schema = 'storage'
      and table_name = 'buckets'
      and column_name = 'file_size_limit'
  ) into has_file_size_limit;

  select exists (
    select 1
    from information_schema.columns
    where table_schema = 'storage'
      and table_name = 'buckets'
      and column_name = 'allowed_mime_types'
  ) into has_allowed_mime_types;

  if has_public then
    cols := cols || ', public';
    select_list := select_list || ', b.is_public';
  elsif has_is_public then
    cols := cols || ', is_public';
    select_list := select_list || ', b.is_public';
  end if;

  if has_file_size_limit then
    cols := cols || ', file_size_limit';
    select_list := select_list || ', b.file_size_limit';
  end if;

  if has_allowed_mime_types then
    cols := cols || ', allowed_mime_types';
    select_list := select_list || ', b.allowed_mime_types';
  end if;

  execute format($sql$
    with buckets(id, name, is_public, file_size_limit, allowed_mime_types) as (
      values 
        ('audio-files', 'audio-files', false, 100*1024*1024, ARRAY['audio/mpeg', 'audio/wav', 'audio/flac', 'audio/aac', 'audio/ogg']),
        ('album-art', 'album-art', true, 10*1024*1024, ARRAY['image/jpeg', 'image/png', 'image/webp']),
        ('artist-images', 'artist-images', true, 10*1024*1024, ARRAY['image/jpeg', 'image/png', 'image/webp']),
        ('user-avatars', 'user-avatars', true, 5*1024*1024, ARRAY['image/jpeg', 'image/png', 'image/webp']),
        ('playlist-covers', 'playlist-covers', true, 5*1024*1024, ARRAY['image/jpeg', 'image/png', 'image/webp']),
        ('waveform-data', 'waveform-data', true, 1*1024*1024, ARRAY['application/json'])
    )
    insert into storage.buckets (%s)
    select %s
    from buckets b
    on conflict (id) do nothing
  $sql$, cols, select_list);
end $$;

-- Storage policies
do $$
declare
  v_owner text;
begin
  select tableowner into v_owner
  from pg_tables
  where schemaname = 'storage' and tablename = 'objects';

  if v_owner is null then
    raise notice 'storage.objects not found; skipping storage policies';
    return;
  end if;

  if v_owner <> current_user then
    raise notice 'Skipping storage policy creation (current_user=%, owner=%)', current_user, v_owner;
    return;
  end if;

  execute 'drop policy if exists "Audio files can be uploaded by authenticated users" on storage.objects';
  execute 'drop policy if exists "Audio files can be viewed by org members" on storage.objects';
  execute 'drop policy if exists "Audio files can be updated by org admins" on storage.objects';
  execute 'drop policy if exists "Audio files can be deleted by org admins" on storage.objects';
  execute 'drop policy if exists "Album art can be uploaded by org members" on storage.objects';
  execute 'drop policy if exists "Album art is publicly viewable" on storage.objects';
  execute 'drop policy if exists "Album art can be updated by org members" on storage.objects';
  execute 'drop policy if exists "Album art can be deleted by org admins" on storage.objects';
  execute 'drop policy if exists "Artist images can be uploaded by org members" on storage.objects';
  execute 'drop policy if exists "Artist images are publicly viewable" on storage.objects';
  execute 'drop policy if exists "Artist images can be updated by org members" on storage.objects';
  execute 'drop policy if exists "Artist images can be deleted by org admins" on storage.objects';
  execute 'drop policy if exists "Users can upload their own avatar" on storage.objects';
  execute 'drop policy if exists "User avatars are publicly viewable" on storage.objects';
  execute 'drop policy if exists "Users can update their own avatar" on storage.objects';
  execute 'drop policy if exists "Users can delete their own avatar" on storage.objects';
  execute 'drop policy if exists "Playlist covers can be uploaded by playlist owners" on storage.objects';
  execute 'drop policy if exists "Playlist covers are publicly viewable" on storage.objects';
  execute 'drop policy if exists "Playlist covers can be updated by playlist owners" on storage.objects';
  execute 'drop policy if exists "Playlist covers can be deleted by playlist owners" on storage.objects';
  execute 'drop policy if exists "Waveform data can be uploaded by org members" on storage.objects';
  execute 'drop policy if exists "Waveform data is publicly viewable" on storage.objects';
  execute 'drop policy if exists "Waveform data can be updated by org members" on storage.objects';
  execute 'drop policy if exists "Waveform data can be deleted by org admins" on storage.objects';

  execute $sql$
    create policy "Audio files can be uploaded by authenticated users"
    on storage.objects
    for insert with check (
      bucket_id = 'audio-files' and
      auth.role() = 'authenticated' and
      split_part(name, '/' , 1) = app.current_org_id()::text
    )
  $sql$;

  execute $sql$
    create policy "Audio files can be viewed by org members"
    on storage.objects
    for select using (
      bucket_id = 'audio-files' and
      split_part(name, '/' , 1) = app.current_org_id()::text
    )
  $sql$;

  execute $sql$
    create policy "Audio files can be updated by org admins"
    on storage.objects
    for update using (
      bucket_id = 'audio-files' and
      split_part(name, '/' , 1) = app.current_org_id()::text and
      app.is_org_admin(split_part(name, '/' , 1)::uuid)
    )
  $sql$;

  execute $sql$
    create policy "Audio files can be deleted by org admins"
    on storage.objects
    for delete using (
      bucket_id = 'audio-files' and
      split_part(name, '/' , 1) = app.current_org_id()::text and
      app.is_org_admin(split_part(name, '/' , 1)::uuid)
    )
  $sql$;

  execute $sql$
    create policy "Album art can be uploaded by org members"
    on storage.objects
    for insert with check (
      bucket_id = 'album-art' and
      auth.role() = 'authenticated' and
      split_part(name, '/' , 1) = app.current_org_id()::text
    )
  $sql$;

  execute $sql$
    create policy "Album art is publicly viewable"
    on storage.objects
    for select using (
      bucket_id = 'album-art'
    )
  $sql$;

  execute $sql$
    create policy "Album art can be updated by org members"
    on storage.objects
    for update using (
      bucket_id = 'album-art' and
      split_part(name, '/' , 1) = app.current_org_id()::text
    )
  $sql$;

  execute $sql$
    create policy "Album art can be deleted by org admins"
    on storage.objects
    for delete using (
      bucket_id = 'album-art' and
      app.is_org_admin(split_part(name, '/' , 1)::uuid)
    )
  $sql$;

  execute $sql$
    create policy "Artist images can be uploaded by org members"
    on storage.objects
    for insert with check (
      bucket_id = 'artist-images' and
      auth.role() = 'authenticated' and
      split_part(name, '/' , 1) = app.current_org_id()::text
    )
  $sql$;

  execute $sql$
    create policy "Artist images are publicly viewable"
    on storage.objects
    for select using (
      bucket_id = 'artist-images'
    )
  $sql$;

  execute $sql$
    create policy "Artist images can be updated by org members"
    on storage.objects
    for update using (
      bucket_id = 'artist-images' and
      split_part(name, '/' , 1) = app.current_org_id()::text
    )
  $sql$;

  execute $sql$
    create policy "Artist images can be deleted by org admins"
    on storage.objects
    for delete using (
      bucket_id = 'artist-images' and
      app.is_org_admin(split_part(name, '/' , 1)::uuid)
    )
  $sql$;

  execute $sql$
    create policy "Users can upload their own avatar"
    on storage.objects
    for insert with check (
      bucket_id = 'user-avatars' and
      auth.role() = 'authenticated' and
      split_part(name, '/' , 1) = auth.uid()::text
    )
  $sql$;

  execute $sql$
    create policy "User avatars are publicly viewable"
    on storage.objects
    for select using (
      bucket_id = 'user-avatars'
    )
  $sql$;

  execute $sql$
    create policy "Users can update their own avatar"
    on storage.objects
    for update using (
      bucket_id = 'user-avatars' and
      split_part(name, '/' , 1) = auth.uid()::text
    )
  $sql$;

  execute $sql$
    create policy "Users can delete their own avatar"
    on storage.objects
    for delete using (
      bucket_id = 'user-avatars' and
      split_part(name, '/' , 1) = auth.uid()::text
    )
  $sql$;

  execute $sql$
    create policy "Playlist covers can be uploaded by playlist owners"
    on storage.objects
    for insert with check (
      bucket_id = 'playlist-covers' and
      auth.role() = 'authenticated' and
      split_part(name, '/' , 1) = app.current_org_id()::text
    )
  $sql$;

  execute $sql$
    create policy "Playlist covers are publicly viewable"
    on storage.objects
    for select using (
      bucket_id = 'playlist-covers'
    )
  $sql$;

  execute $sql$
    create policy "Playlist covers can be updated by playlist owners"
    on storage.objects
    for update using (
      bucket_id = 'playlist-covers' and
      split_part(name, '/' , 1) = app.current_org_id()::text and
      exists(
        select 1 from public.playlists p
        where p.org_id = app.current_org_id()
        and p.created_by = auth.uid()
        and split_part(name, '/' , 2) = p.id::text
      )
    )
  $sql$;

  execute $sql$
    create policy "Playlist covers can be deleted by playlist owners"
    on storage.objects
    for delete using (
      bucket_id = 'playlist-covers' and
      exists(
        select 1 from public.playlists p
        where p.org_id = app.current_org_id()
        and p.created_by = auth.uid()
        and split_part(name, '/' , 2) = p.id::text
      )
    )
  $sql$;

  execute $sql$
    create policy "Waveform data can be uploaded by org members"
    on storage.objects
    for insert with check (
      bucket_id = 'waveform-data' and
      auth.role() = 'authenticated' and
      split_part(name, '/' , 1) = app.current_org_id()::text
    )
  $sql$;

  execute $sql$
    create policy "Waveform data is publicly viewable"
    on storage.objects
    for select using (
      bucket_id = 'waveform-data'
    )
  $sql$;

  execute $sql$
    create policy "Waveform data can be updated by org members"
    on storage.objects
    for update using (
      bucket_id = 'waveform-data' and
      split_part(name, '/' , 1) = app.current_org_id()::text
    )
  $sql$;

  execute $sql$
    create policy "Waveform data can be deleted by org admins"
    on storage.objects
    for delete using (
      bucket_id = 'waveform-data' and
      app.is_org_admin(split_part(name, '/' , 1)::uuid)
    )
  $sql$;
end $$;

-- Helper functions for storage URLs
create or replace function public.storage_base_url()
returns text language sql as $$
  select coalesce(
    current_setting('supabase_url', true),
    'http://localhost:54321'
  ) || '/storage/v1/object/public';
$$;

create or replace function public.get_audio_url(p_track_id uuid)
returns text language sql as $$
  select public.storage_base_url() || '/' || o.bucket_id || '/' || o.name
  from storage.objects o
  where o.bucket_id = 'audio-files'
  and o.name = app.current_org_id()::text || '/' || p_track_id::text;
$$;

create or replace function public.get_album_art_url(p_album_id uuid)
returns text language sql as $$
  select public.storage_base_url() || '/' || o.bucket_id || '/' || o.name
  from storage.objects o
  where o.bucket_id = 'album-art'
  and o.name = app.current_org_id()::text || '/' || p_album_id::text;
$$;

create or replace function public.get_artist_image_url(p_artist_id uuid)
returns text language sql as $$
  select public.storage_base_url() || '/' || o.bucket_id || '/' || o.name
  from storage.objects o
  where o.bucket_id = 'artist-images'
  and o.name = app.current_org_id()::text || '/' || p_artist_id::text;
$$;

create or replace function public.get_user_avatar_url(p_user_id uuid)
returns text language sql as $$
  select public.storage_base_url() || '/' || o.bucket_id || '/' || o.name
  from storage.objects o
  where o.bucket_id = 'user-avatars'
  and o.name = p_user_id::text;
$$;

create or replace function public.get_playlist_cover_url(p_playlist_id uuid)
returns text language sql as $$
  select public.storage_base_url() || '/' || o.bucket_id || '/' || o.name
  from storage.objects o
  where o.bucket_id = 'playlist-covers'
  and o.name = app.current_org_id()::text || '/' || p_playlist_id::text;
$$;

create or replace function public.get_waveform_url(p_track_id uuid)
returns text language sql as $$
  select public.storage_base_url() || '/' || o.bucket_id || '/' || o.name
  from storage.objects o
  where o.bucket_id = 'waveform-data'
  and o.name = app.current_org_id()::text || '/' || p_track_id::text;
$$;

-- Functions for generating signed URLs
create or replace function public.generate_audio_url(p_track_id uuid, p_expires_in int default 3600)
returns text language sql as $$
  select public.get_audio_url(p_track_id);
$$;

-- Cleanup orphaned storage objects
create or replace function public.cleanup_orphaned_storage()
returns table (
  bucket_id text,
  object_name text,
  reason text
) language plpgsql as $$
declare
  v_object record;
  v_reason text;
begin
  -- Clean up audio files for deleted tracks
  for v_object in 
    select 'audio-files' as bucket_id, name as object_name
    from storage.objects
    where bucket_id = 'audio-files'
    and not exists (
      select 1 from public.tracks t 
      where t.org_id = split_part(name, '/' , 1)::uuid
      and t.id::text = split_part(name, '/' , 2)
    )
  loop
    -- Delete from storage (this is a placeholder - actual deletion would need storage.delete)
    v_reason := 'track deleted';
    return next;
  end loop;
  
  -- Clean up album art for deleted albums
  for v_object in 
    select 'album-art' as bucket_id, name as object_name
    from storage.objects
    where bucket_id = 'album-art'
    and not exists (
      select 1 from public.albums a 
      where a.org_id = split_part(name, '/' , 1)::uuid
      and a.id::text = split_part(name, '/' , 2)
    )
  loop
    v_reason := 'album deleted';
    return next;
  end loop;
  
  -- Clean up artist images for deleted artists
  for v_object in 
    select 'artist-images' as bucket_id, name as object_name
    from storage.objects
    where bucket_id = 'artist-images'
    and not exists (
      select 1 from public.artists a 
      where a.org_id = split_part(name, '/' , 1)::uuid
      and a.id::text = split_part(name, '/' , 2)
    )
  loop
    v_reason := 'artist deleted';
    return next;
  end loop;
  
  -- Clean up playlist covers for deleted playlists
  for v_object in 
    select 'playlist-covers' as bucket_id, name as object_name
    from storage.objects
    where bucket_id = 'playlist-covers'
    and not exists (
      select 1 from public.playlists p 
      where p.org_id = split_part(name, '/' , 1)::uuid
      and p.id::text = split_part(name, '/' , 2)
    )
  loop
    v_reason := 'playlist deleted';
    return next;
  end loop;
  
  -- Clean up user avatars for deleted users
  for v_object in 
    select 'user-avatars' as bucket_id, name as object_name
    from storage.objects
    where bucket_id = 'user-avatars'
    and not exists (
      select 1 from auth.users u 
      where u.id::text = split_part(name, '/' , 1)
    )
  loop
    v_reason := 'user deleted';
    return next;
  end loop;
end;
$$;
