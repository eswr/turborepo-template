-- Storage buckets and policies for music streaming
-- Audio files, album artwork, user-generated content

-- Create storage buckets
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values 
  ('audio-files', 'audio-files', false, 100*1024*1024, ARRAY['audio/mpeg', 'audio/wav', 'audio/flac', 'audio/aac', 'audio/ogg']),
  ('album-art', 'album-art', true, 10*1024*1024, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('artist-images', 'artist-images', true, 10*1024*1024, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('user-avatars', 'user-avatars', true, 5*1024*1024, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('playlist-covers', 'playlist-covers', true, 5*1024*1024, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('waveform-data', 'waveform-data', true, 1*1024*1024, ARRAY['application/json'])
on conflict (id) do nothing;

-- Storage policies

-- Audio files (private, only accessible via signed URLs)
create policy "Audio files can be uploaded by authenticated users"
on storage.objects
for insert with check (
  bucket_id = 'audio-files' and 
  auth.role() = 'authenticated' and
  (storage.foldername(name))[1] = app.current_org_id()::text
);

create policy "Audio files can be viewed by org members"
on storage.objects
for select using (
  bucket_id = 'audio-files' and
  (storage.foldername(name))[1] = app.current_org_id()::text
);

create policy "Audio files can be updated by org admins"
on storage.objects
for update using (
  bucket_id = 'audio-files' and
  (storage.foldername(name))[1] = app.current_org_id()::text and
  app.is_org_admin((storage.foldername(name))[1]::uuid)
);

create policy "Audio files can be deleted by org admins"
on storage.objects
for delete using (
  bucket_id = 'audio-files' and
  (storage.foldername(name))[1] = app.current_org_id()::text and
  app.is_org_admin((storage.foldername(name))[1]::uuid)
);

-- Album artwork (publicly readable)
create policy "Album art can be uploaded by org members"
on storage.objects
for insert with check (
  bucket_id = 'album-art' and 
  auth.role() = 'authenticated' and
  (storage.foldername(name))[1] = app.current_org_id()::text
);

create policy "Album art is publicly viewable"
on storage.objects
for select using (
  bucket_id = 'album-art'
);

create policy "Album art can be updated by org members"
on storage.objects
for update using (
  bucket_id = 'album-art' and
  (storage.foldername(name))[1] = app.current_org_id()::text
);

create policy "Album art can be deleted by org admins"
on storage.objects
for delete using (
  bucket_id = 'album-art' and
  app.is_org_admin((storage.foldername(name))[1]::uuid)
);

-- Artist images (publicly readable)
create policy "Artist images can be uploaded by org members"
on storage.objects
for insert with check (
  bucket_id = 'artist-images' and 
  auth.role() = 'authenticated' and
  (storage.foldername(name))[1] = app.current_org_id()::text
);

create policy "Artist images are publicly viewable"
on storage.objects
for select using (
  bucket_id = 'artist-images'
);

create policy "Artist images can be updated by org members"
on storage.objects
for update using (
  bucket_id = 'artist-images' and
  (storage.foldername(name))[1] = app.current_org_id()::text
);

create policy "Artist images can be deleted by org admins"
on storage.objects
for delete using (
  bucket_id = 'artist-images' and
  app.is_org_admin((storage.foldername(name))[1]::uuid)
);

-- User avatars
create policy "Users can upload their own avatar"
on storage.objects
for insert with check (
  bucket_id = 'user-avatars' and 
  auth.role() = 'authenticated' and
  (storage.foldername(name))[1] = auth.uid()::text
);

create policy "User avatars are publicly viewable"
on storage.objects
for select using (
  bucket_id = 'user-avatars'
);

create policy "Users can update their own avatar"
on storage.objects
for update using (
  bucket_id = 'user-avatars' and
  (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Users can delete their own avatar"
on storage.objects
for delete using (
  bucket_id = 'user-avatars' and
  (storage.foldername(name))[1] = auth.uid()::text
);

-- Playlist covers
create policy "Playlist covers can be uploaded by playlist owners"
on storage.objects
for insert with check (
  bucket_id = 'playlist-covers' and 
  auth.role() = 'authenticated' and
  (storage.foldername(name))[1] = app.current_org_id()::text
);

create policy "Playlist covers are publicly viewable"
on storage.objects
for select using (
  bucket_id = 'playlist-covers'
);

create policy "Playlist covers can be updated by playlist owners"
on storage.objects
for update using (
  bucket_id = 'playlist-covers' and
  (storage.foldername(name))[1] = app.current_org_id()::text and
  exists(
    select 1 from public.playlists p 
    where p.org_id = app.current_org_id() 
    and p.created_by = auth.uid()
    and (storage.filename(name))[1] = p.id::text
  )
);

create policy "Playlist covers can be deleted by playlist owners"
on storage.objects
for delete using (
  bucket_id = 'playlist-covers' and
  exists(
    select 1 from public.playlists p 
    where p.org_id = app.current_org_id() 
    and p.created_by = auth.uid()
    and (storage.filename(name))[1] = p.id::text
  )
);

-- Waveform data (publicly readable)
create policy "Waveform data can be uploaded by org members"
on storage.objects
for insert with check (
  bucket_id = 'waveform-data' and 
  auth.role() = 'authenticated' and
  (storage.foldername(name))[1] = app.current_org_id()::text
);

create policy "Waveform data is publicly viewable"
on storage.objects
for select using (
  bucket_id = 'waveform-data'
);

create policy "Waveform data can be updated by org members"
on storage.objects
for update using (
  bucket_id = 'waveform-data' and
  (storage.foldername(name))[1] = app.current_org_id()::text
);

create policy "Waveform data can be deleted by org admins"
on storage.objects
for delete using (
  bucket_id = 'waveform-data' and
  app.is_org_admin((storage.foldername(name))[1]::uuid)
);

-- Helper functions for storage URLs
create or replace function public.get_audio_url(p_track_id uuid)
returns text language sql as $$
  select storage.url from storage.objects 
  where bucket_id = 'audio-files' 
  and name = app.current_org_id()::text || '/' || p_track_id::text;
$$;

create or replace function public.get_album_art_url(p_album_id uuid)
returns text language sql as $$
  select storage.url from storage.objects 
  where bucket_id = 'album-art' 
  and name = app.current_org_id()::text || '/' || p_album_id::text;
$$;

create or replace function public.get_artist_image_url(p_artist_id uuid)
returns text language sql as $$
  select storage.url from storage.objects 
  where bucket_id = 'artist-images' 
  and name = app.current_org_id()::text || '/' || p_artist_id::text;
$$;

create or replace function public.get_user_avatar_url(p_user_id uuid)
returns text language sql as $$
  select storage.url from storage.objects 
  where bucket_id = 'user-avatars' 
  and name = p_user_id::text;
$$;

create or replace function public.get_playlist_cover_url(p_playlist_id uuid)
returns text language sql as $$
  select storage.url from storage.objects 
  where bucket_id = 'playlist-covers' 
  and name = app.current_org_id()::text || '/' || p_playlist_id::text;
$$;

create or replace function public.get_waveform_url(p_track_id uuid)
returns text language sql as $$
  select storage.url from storage.objects 
  where bucket_id = 'waveform-data' 
  and name = app.current_org_id()::text || '/' || p_track_id::text;
$$;

-- Functions for generating signed URLs
create or replace function public.generate_audio_url(p_track_id uuid, p_expires_in int default 3600)
returns text language sql as $$
  select storage.get_presigned_url(
    'audio-files',
    app.current_org_id()::text || '/' || p_track_id::text,
    p_expires_in
  );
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
      where t.org_id = (storage.foldername(name))[1]::uuid
      and t.id::text = (storage.filename(name))[1]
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
      where a.org_id = (storage.foldername(name))[1]::uuid
      and a.id::text = (storage.filename(name))[1]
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
      where a.org_id = (storage.foldername(name))[1]::uuid
      and a.id::text = (storage.filename(name))[1]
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
      where p.org_id = (storage.foldername(name))[1]::uuid
      and p.id::text = (storage.filename(name))[1]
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
      where u.id::text = (storage.foldername(name))[1]
    )
  loop
    v_reason := 'user deleted';
    return next;
  end loop;
end;
$$;

commit;