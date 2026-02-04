do $$
 begin
   if to_regclass('supabase_migrations.schema_migrations') is not null then
     delete from supabase_migrations.schema_migrations where version = '0015';
   end if;
end $$;
 
-- RLS policies for music streaming features
-- Extends existing policies for new music tables

-- Enable RLS on all music tables
alter table public.artists enable row level security;
alter table public.albums enable row level security;
alter table public.tracks enable row level security;
alter table public.playlists enable row level security;
alter table public.playlist_tracks enable row level security;
alter table public.listening_history enable row level security;
alter table public.user_likes enable row level security;
alter table public.user_follows enable row level security;
alter table public.listening_parties enable row level security;
alter table public.listening_party_participants enable row level security;
alter table public.player_sessions enable row level security;
alter table public.comments enable row level security;
alter table public.shares enable row level security;
alter table public.search_history enable row level security;
alter table public.user_recommendations enable row level security;
alter table public.analytics_events enable row level security;
alter table public.music_search enable row level security;

-- Artists policies
create policy artists_select_member on public.artists
for select to authenticated
using (org_id = app.current_org_id());

create policy artists_insert_admin on public.artists
for insert to authenticated
with check (app.is_org_admin(org_id));

create policy artists_update_admin on public.artists
for update to authenticated
using (app.is_org_admin(org_id))
with check (app.is_org_admin(org_id));

-- Albums policies
create policy albums_select_member on public.albums
for select to authenticated
using (org_id = app.current_org_id());

create policy albums_insert_admin on public.albums
for insert to authenticated
with check (app.is_org_admin(org_id));

create policy albums_update_admin on public.albums
for update to authenticated
using (app.is_org_admin(org_id))
with check (app.is_org_admin(org_id));

-- Tracks policies (read-only for members, admin can manage)
create policy tracks_select_member on public.tracks
for select to authenticated
using (org_id = app.current_org_id() and status = 'ready');

create policy tracks_select_admin on public.tracks
for select to authenticated
using (app.is_org_admin(org_id));

create policy tracks_insert_admin on public.tracks
for insert to authenticated
with check (app.is_org_admin(org_id) and created_by = auth.uid());

create policy tracks_update_admin on public.tracks
for update to authenticated
using (app.is_org_admin(org_id))
with check (app.is_org_admin(org_id));

-- Playlists policies (users can manage their own playlists)
create policy playlists_select_member on public.playlists
for select to authenticated
using (org_id = app.current_org_id() and (
  type = 'public' or 
  created_by = auth.uid() or
  is_collaborative = true
));

create policy playlists_insert_member on public.playlists
for insert to authenticated
with check (org_id = app.current_org_id() and created_by = auth.uid());

create policy playlists_update_owner on public.playlists
for update to authenticated
using (created_by = auth.uid() or app.is_org_admin(org_id))
with check (created_by = auth.uid() or app.is_org_admin(org_id));

create policy playlists_delete_owner on public.playlists
for delete to authenticated
using (created_by = auth.uid() or app.is_org_admin(org_id));

-- Playlist tracks policies
create policy playlist_tracks_select_member on public.playlist_tracks
for select to authenticated
using (org_id = app.current_org_id() and exists(
  select 1 from public.playlists p 
  where p.id = playlist_tracks.playlist_id 
  and (p.type = 'public' or p.created_by = auth.uid() or p.is_collaborative = true)
));

create policy playlist_tracks_insert_collaborator on public.playlist_tracks
for insert to authenticated
with check (org_id = app.current_org_id() and exists(
  select 1 from public.playlists p 
  where p.id = playlist_tracks.playlist_id 
  and (p.created_by = auth.uid() or p.is_collaborative = true)
) and added_by = auth.uid());

create policy playlist_tracks_delete_collaborator on public.playlist_tracks
for delete to authenticated
using (org_id = app.current_org_id() and exists(
  select 1 from public.playlists p 
  where p.id = playlist_tracks.playlist_id 
  and p.created_by = auth.uid()
));

-- Listening history policies (users can only see their own history)
create policy listening_history_select_self on public.listening_history
for select to authenticated
using (user_id = auth.uid());

create policy listening_history_insert_self on public.listening_history
for insert to authenticated
with check (user_id = auth.uid());

create policy listening_history_update_self on public.listening_history
for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

-- User likes policies
create policy user_likes_select_self on public.user_likes
for select to authenticated
using (user_id = auth.uid());

create policy user_likes_insert_self on public.user_likes
for insert to authenticated
with check (user_id = auth.uid());

create policy user_likes_delete_self on public.user_likes
for delete to authenticated
using (user_id = auth.uid());

-- User follows policies (public follow relationships)
create policy user_follows_select_member on public.user_follows
for select to authenticated
using (org_id = app.current_org_id() and (
  follower_id = auth.uid() or 
  following_id = auth.uid()
));

create policy user_follows_insert_self on public.user_follows
for insert to authenticated
with check (org_id = app.current_org_id() and follower_id = auth.uid());

create policy user_follows_delete_self on public.user_follows
for delete to authenticated
using (follower_id = auth.uid());

-- Listening parties policies
create policy listening_parties_select_member on public.listening_parties
for select to authenticated
using (org_id = app.current_org_id() and (
  is_public = true or 
  host_id = auth.uid() or
  exists(
    select 1 from public.listening_party_participants lpp 
    where lpp.party_id = listening_parties.id and lpp.user_id = auth.uid()
  )
));

create policy listening_parties_insert_member on public.listening_parties
for insert to authenticated
with check (org_id = app.current_org_id() and host_id = auth.uid());

create policy listening_parties_update_host on public.listening_parties
for update to authenticated
using (host_id = auth.uid())
with check (host_id = auth.uid());

create policy listening_parties_delete_host on public.listening_parties
for delete to authenticated
using (host_id = auth.uid());

-- Listening party participants policies
create policy listening_party_participants_select_member on public.listening_party_participants
for select to authenticated
using (org_id = app.current_org_id() and (
  user_id = auth.uid() or
  exists(
    select 1 from public.listening_parties lp 
    where lp.id = listening_party_participants.party_id 
    and (lp.is_public = true or lp.host_id = auth.uid() or lp.id in (
      select lpp2.party_id from public.listening_party_participants lpp2 
      where lpp2.user_id = auth.uid()
    ))
  )
));

create policy listening_party_participants_insert_self on public.listening_party_participants
for insert to authenticated
with check (org_id = app.current_org_id() and user_id = auth.uid());

create policy listening_party_participants_update_self on public.listening_party_participants
for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy listening_party_participants_delete_self on public.listening_party_participants
for delete to authenticated
using (user_id = auth.uid() or exists(
  select 1 from public.listening_parties lp 
  where lp.id = listening_party_participants.party_id and lp.host_id = auth.uid()
));

-- Player sessions policies (users can only see/modify their own sessions)
create policy player_sessions_select_self on public.player_sessions
for select to authenticated
using (user_id = auth.uid());

create policy player_sessions_upsert_self on public.player_sessions
for insert to authenticated
with check (user_id = auth.uid());

create policy player_sessions_update_self on public.player_sessions
for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy player_sessions_delete_self on public.player_sessions
for delete to authenticated
using (user_id = auth.uid());

-- Comments policies
create policy comments_select_member on public.comments
for select to authenticated
using (org_id = app.current_org_id());

create policy comments_insert_member on public.comments
for insert to authenticated
with check (org_id = app.current_org_id() and user_id = auth.uid());

create policy comments_update_self on public.comments
for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy comments_delete_self on public.comments
for delete to authenticated
using (user_id = auth.uid() or app.is_org_admin(org_id));

-- Shares policies
create policy shares_select_self on public.shares
for select to authenticated
using (user_id = auth.uid());

create policy shares_insert_self on public.shares
for insert to authenticated
with check (user_id = auth.uid());

-- Search history policies
create policy search_history_select_self on public.search_history
for select to authenticated
using (user_id = auth.uid());

create policy search_history_insert_self on public.search_history
for insert to authenticated
with check (user_id = auth.uid());

-- User recommendations policies (users can only see their own recommendations)
create policy user_recommendations_select_self on public.user_recommendations
for select to authenticated
using (user_id = auth.uid());

-- Analytics events policies (users can only see their own events, admins can see all)
create policy analytics_events_select_self on public.analytics_events
for select to authenticated
using (user_id = auth.uid());

create policy analytics_events_select_admin on public.analytics_events
for select to authenticated
using (app.is_org_admin(org_id));

create policy analytics_events_insert_anonymous on public.analytics_events
for insert to authenticated
with check (org_id = app.current_org_id()); -- Can be null for anonymous tracking

-- Music search policies (read-only for all authenticated users)
create policy music_search_select_member on public.music_search
for select to authenticated
using (org_id = app.current_org_id());

commit;