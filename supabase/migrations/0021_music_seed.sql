-- Seed data for testing the music streaming system
-- Sample artists, albums, tracks, playlists, and users

-- Enable UUID generation
set timezone to 'UTC';

-- Sample artists
insert into public.artists (id, org_id, name, bio, verified, genres, social_links, created_by, test_run_id) values
('550e8400-e29b-41d4-a716-446655440001', (select id from public.orgs limit 1), 'Neon Dreams', 'Cyberpunk synthwave artist from the future', true, ARRAY['synthwave', 'cyberpunk', 'electronic'], '{"twitter": "@neondreams", "instagram": "@neondreams_music"}', (select id from auth.users limit 1), 'seed'),
('550e8400-e29b-41d4-a716-446655440002', (select id from public.orgs limit 1), 'Vinyl Ghost', 'Lo-fi hip hop with vintage vinyl aesthetics', false, ARRAY['lo-fi', 'hip-hop', 'chill'], '{"bandcamp": "vinylghost.bandcamp.com"}', (select id from auth.users limit 1), 'seed'),
('550e8400-e29b-41d4-a716-446655440003', (select id from public.orgs limit 1), 'Digital Sunset', 'Electronic music for neon-lit nights', true, ARRAY['electronic', 'ambient', 'downtempo'], '{"soundcloud": "digital-sunset"}', (select id from auth.users limit 1), 'seed'),
('550e8400-e29b-41d4-a716-446655440004', (select id from public.orgs limit 1), 'Retro Wave Collective', 'A group of artists celebrating 80s nostalgia', false, ARRAY['synthwave', 'retro', 'electronic'], '{"website": "retrowavecollective.com"}', (select id from auth.users limit 1), 'seed');

-- Sample albums
insert into public.albums (id, org_id, artist_id, title, description, release_date, total_tracks, genres, created_by, test_run_id) values
('660e8400-e29b-41d4-a716-446655440001', (select id from public.orgs limit 1), '550e8400-e29b-41d4-a716-446655440001', 'Neon Nights', 'A journey through cyberpunk cityscapes', '2024-01-15', 8, ARRAY['synthwave', 'cyberpunk'], (select id from auth.users limit 1), 'seed'),
('660e8400-e29b-41d4-a716-446655440002', (select id from public.orgs limit 1), '550e8400-e29b-41d4-a716-446655440001', 'Digital Dreams', 'Electronic soundscapes for the modern age', '2024-03-22', 10, ARRAY['electronic', 'ambient'], (select id from auth.users limit 1), 'seed'),
('660e8400-e29b-41d4-a716-446655440003', (select id from public.orgs limit 1), '550e8400-e29b-41d4-a716-446655440002', 'Vinyl Sessions', 'Lo-fi beats to study/relax to', '2024-02-10', 12, ARRAY['lo-fi', 'hip-hop', 'chill'], (select id from auth.users limit 1), 'seed'),
('660e8400-e29b-41d4-a716-446655440004', (select id from public.orgs limit 1), '550e8400-e29b-41d4-a716-446655440003', 'Sunset Boulevard', 'Chilled electronic for evening drives', '2024-04-05', 9, ARRAY['electronic', 'downtempo'], (select id from auth.users limit 1), 'seed');

-- Sample tracks with vinyl and neon configurations
insert into public.tracks (
  id, org_id, album_id, artist_id, title, duration_seconds, bpm, track_number, 
  genres, status, play_count, like_count, 
  vinyl_config, neon_effects, created_by, test_run_id
) values
-- Neon Dreams tracks
('770e8400-e29b-41d4-a716-446655440001', (select id from public.orgs limit 1), '660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'Cyber Highway', 245, 128, 1, ARRAY['synthwave', 'cyberpunk'], 'ready', 1250, 89, 
 '{"rotation_speed": 45.0, "scratch_sensitivity": 0.9, "start_position": 0.0, "visual_effects": ["glow", "pulse"]}', 
 '{"enabled": true, "primary_color": "#00ffff", "secondary_color": "#ff00ff", "effect_type": "pulse", "intensity": 0.8, "sync_with_beat": true}', (select id from auth.users limit 1), 'seed'),

('770e8400-e29b-41d4-a716-446655440002', (select id from public.orgs limit 1), '660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'Neon Rain', 198, 120, 2, ARRAY['synthwave', 'ambient'], 'ready', 980, 67,
 '{"rotation_speed": 33.33, "scratch_sensitivity": 0.7, "start_position": 0.0, "visual_effects": ["glow"]}',
 '{"enabled": true, "primary_color": "#00ffff", "secondary_color": "#0080ff", "effect_type": "wave", "intensity": 0.6, "sync_with_beat": true}', (select id from auth.users limit 1), 'seed'),

('770e8400-e29b-41d4-a716-446655440003', (select id from public.orgs limit 1), '660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'Chrome Hearts', 312, 140, 3, ARRAY['synthwave', 'cyberpunk'], 'ready', 1567, 112,
 '{"rotation_speed": 45.0, "scratch_sensitivity": 1.0, "start_position": 0.0, "visual_effects": ["strobe", "pulse"]}',
 '{"enabled": true, "primary_color": "#ff00ff", "secondary_color": "#ffff00", "effect_type": "strobe", "intensity": 0.9, "sync_with_beat": true}', (select id from auth.users limit 1), 'seed'),

-- Vinyl Ghost tracks
('770e8400-e29b-41d4-a716-446655440004', (select id from public.orgs limit 1), '660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440002', 'Study Session 1', 267, 85, 1, ARRAY['lo-fi', 'chill'], 'ready', 2100, 145,
 '{"rotation_speed": 33.33, "scratch_sensitivity": 0.5, "start_position": 0.0, "visual_effects": ["glow"]}',
 '{"enabled": false, "primary_color": "#808080", "secondary_color": "#c0c0c0", "effect_type": "glow", "intensity": 0.3, "sync_with_beat": false}', (select id from auth.users limit 1), 'seed'),

('770e8400-e29b-41d4-a716-446655440005', (select id from public.orgs limit 1), '660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440002', 'Midnight Jazz', 298, 90, 2, ARRAY['lo-fi', 'jazz'], 'ready', 1820, 98,
 '{"rotation_speed": 33.33, "scratch_sensitivity": 0.6, "start_position": 0.0, "visual_effects": ["rainbow"]}',
 '{"enabled": true, "primary_color": "#800080", "secondary_color": "#ff8000", "effect_type": "rainbow", "intensity": 0.5, "sync_with_beat": true}', (select id from auth.users limit 1), 'seed'),

-- Digital Sunset tracks
('770e8400-e29b-41d4-a716-446655440006', (select id from public.orgs limit 1), '660e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440003', 'Evening Drive', 425, 110, 1, ARRAY['electronic', 'downtempo'], 'ready', 890, 56,
 '{"rotation_speed": 33.33, "scratch_sensitivity": 0.7, "start_position": 0.0, "visual_effects": ["wave"]}',
 '{"enabled": true, "primary_color": "#ff8000", "secondary_color": "#0080ff", "effect_type": "wave", "intensity": 0.7, "sync_with_beat": true}', (select id from auth.users limit 1), 'seed'),

('770e8400-e29b-41d4-a716-446655440007', (select id from public.orgs limit 1), '660e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440003', 'Ocean Breeze', 367, 95, 2, ARRAY['ambient', 'electronic'], 'ready', 1234, 87,
 '{"rotation_speed": 33.33, "scratch_sensitivity": 0.4, "start_position": 0.0, "visual_effects": ["glow"]}',
 '{"enabled": true, "primary_color": "#00ffff", "secondary_color": "#8080ff", "effect_type": "glow", "intensity": 0.4, "sync_with_beat": false}', (select id from auth.users limit 1), 'seed');

-- Sample playlists
insert into public.playlists (id, org_id, name, description, type, track_count, tags, created_by, test_run_id) values
('880e8400-e29b-41d4-a716-446655440001', (select id from public.orgs limit 1), 'Cyberpunk Essentials', 'The best synthwave and cyberpunk tracks for neon-lit nights', 'public', 8, ARRAY['synthwave', 'cyberpunk', 'neon'], (select id from auth.users limit 1), 'seed'),
('880e8400-e29b-41d4-a716-446655440002', (select id from public.orgs limit 1), 'Study & Chill', 'Lo-fi beats perfect for studying and relaxation', 'public', 12, ARRAY['lo-fi', 'study', 'chill'], (select id from auth.users limit 1), 'seed'),
('880e8400-e29b-41d4-a716-446655440003', (select id from public.orgs limit 1), 'Vinyl Favorites', 'My personal favorite tracks for the vinyl player', 'private', 15, ARRAY['personal', 'favorites'], (select id from auth.users limit 1), 'seed'),
('880e8400-e29b-41d4-a716-446655440004', (select id from public.orgs limit 1), 'Neon Party Mix', 'High energy tracks for your next neon-themed party', 'public', 20, ARRAY['party', 'electronic', 'energy'], (select id from auth.users limit 1), 'seed');

-- Playlist tracks (many-to-many relationships)
insert into public.playlist_tracks (id, org_id, playlist_id, track_id, position, added_by) values
('990e8400-e29b-41d4-a716-446655440001', (select id from public.orgs limit 1), '880e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440001', 1, (select id from auth.users limit 1)),
('990e8400-e29b-41d4-a716-446655440002', (select id from public.orgs limit 1), '880e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440003', 2, (select id from auth.users limit 1)),
('990e8400-e29b-41d4-a716-446655440003', (select id from public.orgs limit 1), '880e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440004', 1, (select id from auth.users limit 1)),
('990e8400-e29b-41d4-a716-446655440004', (select id from public.orgs limit 1), '880e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440005', 2, (select id from auth.users limit 1));

-- Sample listening history
insert into public.listening_history (id, org_id, user_id, track_id, started_at, ended_at, duration_played_seconds, completion_percentage, source, test_run_id) values
('aa0e8400-e29b-41d4-a716-446655440001', (select id from public.orgs limit 1), (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440001', now() - interval '2 hours', now() - interval '1 hour 55 minutes', 240, 98.0, 'playlist', 'seed'),
('aa0e8400-e29b-41d4-a716-446655440002', (select id from public.orgs limit 1), (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440002', now() - interval '3 hours', now() - interval '2 hours 35 minutes', 180, 90.9, 'manual', 'seed'),
('aa0e8400-e29b-41d4-a716-446655440003', (select id from public.orgs limit 1), (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440004', now() - interval '1 day', now() - interval '23 hours', 267, 100.0, 'recommendation', 'seed');

-- Sample user likes
insert into public.user_likes (id, org_id, user_id, track_id) values
('bb0e8400-e29b-41d4-a716-446655440001', (select id from public.orgs limit 1), (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440001'),
('bb0e8400-e29b-41d4-a716-446655440002', (select id from public.orgs limit 1), (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440003'),
('bb0e8400-e29b-41d4-a716-446655440003', (select id from public.orgs limit 1), (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440006');

-- Sample comments
insert into public.comments (id, org_id, user_id, track_id, content, like_count) values
('cc0e8400-e29b-41d4-a716-446655440001', (select id from public.orgs limit 1), (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440001', 'This track takes me straight to a cyberpunk Tokyo night! The vinyl scratches are perfect 🎵', 12),
('cc0e8400-e29b-41d4-a716-446655440002', (select id from public.orgs limit 1), (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440002', 'Perfect study music. The neon effects sync beautifully with the beat.', 8),
('cc0e8400-e29b-41d4-a716-446655440003', (select id from public.orgs limit 1), (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440003', 'That bass drop at 2:15 is incredible on vinyl! 🎚️', 15);

-- Sample listening parties
insert into public.listening_parties (id, org_id, name, description, host_id, current_track_id, status, max_participants, participant_count, is_public, test_run_id) values
('dd0e8400-e29b-41d4-a716-446655440001', (select id from public.orgs limit 1), 'Cyberpunk Listening Session', 'Join us for a synthwave journey through neon cityscapes', (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440001', 'active', 10, 3, true, 'seed'),
('dd0e8400-e29b-41d4-a716-446655440002', (select id from public.orgs limit 1), 'Study Together', 'Lo-fi beats for focused study time', (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440004', 'active', 5, 2, false, 'seed');

-- Listening party participants
insert into public.listening_party_participants (id, org_id, party_id, user_id, is_host) values
('ee0e8400-e29b-41d4-a716-446655440001', (select id from public.orgs limit 1), 'dd0e8400-e29b-41d4-a716-446655440001', (select id from auth.users limit 1), true),
('ee0e8400-e29b-41d4-a716-446655440002', (select id from public.orgs limit 1), 'dd0e8400-e29b-41d4-a716-446655440001', (select id from auth.users limit 1), false),
('ee0e8400-e29b-41d4-a716-446655440003', (select id from public.orgs limit 1), 'dd0e8400-e29b-41d4-a716-446655440002', (select id from auth.users limit 1), true);

-- Sample player sessions
insert into public.player_sessions (id, org_id, user_id, track_id, state, position_seconds, vinyl_state, neon_state, test_run_id) values
('ff0e8400-e29b-41d4-a716-446655440001', (select id from public.orgs limit 1), (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440001', 'playing', 125.5, 
 '{"is_rotating": true, "rotation_angle": 45.2, "rotation_speed": 45.0, "is_scratching": false, "scratch_position": 0.0, "touch_x": 0.5, "touch_y": 0.5}',
 '{"enabled": true, "effect_type": "pulse", "intensity": 0.8, "primary_color": "#00ffff", "secondary_color": "#ff00ff", "beat_sync_offset": 0.1}', 'seed');

-- Sample user recommendations
insert into public.user_recommendations (id, org_id, user_id, track_id, recommendation_score, reason, recommendation_type, expires_at, test_run_id) values
('gg0e8400-e29b-41d4-a716-446655440001', (select id from public.orgs limit 1), (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440005', 0.92, 'because you liked Cyber Highway', 'collaborative_filtering', now() + interval '7 days', 'seed'),
('gg0e8400-e29b-41d4-a716-446655440002', (select id from public.orgs limit 1), (select id from auth.users limit 1), '770e8400-e29b-41d4-a716-446655440007', 0.85, 'trending in your community', 'trending', now() + interval '7 days', 'seed');

-- Sample analytics events
insert into public.analytics_events (id, org_id, user_id, event_type, track_id, event_data, test_run_id) values
('hh0e8400-e29b-41d4-a716-446655440001', (select id from public.orgs limit 1), (select id from auth.users limit 1), 'track_play', '770e8400-e29b-41d4-a716-446655440001', '{"source": "playlist", "device": "mobile"}', 'seed'),
('hh0e8400-e29b-41d4-a716-446655440002', (select id from public.orgs limit 1), (select id from auth.users limit 1), 'vinyl_scratch', '770e8400-e29b-41d4-a716-446655440001', '{"position": 65.3, "velocity": 0.8}', 'seed'),
('hh0e8400-e29b-41d4-a716-446655440003', (select id from public.orgs limit 1), (select id from auth.users limit 1), 'neon_effect_change', '770e8400-e29b-41d4-a716-446655440001', '{"effect_type": "pulse", "intensity": 0.8}', 'seed');

-- Populate music search vector
insert into public.music_search (id, org_id, search_type, entity_id, title, content, search_vector, test_run_id)
select 
  gen_random_uuid(),
  t.org_id,
  'track',
  t.id,
  t.title,
  t.title || ' ' || a.name || ' ' || al.title || ' ' || array_to_string(t.genres, ' '),
  to_tsvector('english', t.title || ' ' || a.name || ' ' || al.title || ' ' || array_to_string(t.genres, ' ')),
  'seed'
from public.tracks t
join public.artists a on t.artist_id = a.id
join public.albums al on t.album_id = al.id
where t.status = 'ready';

insert into public.music_search (id, org_id, search_type, entity_id, title, content, search_vector, test_run_id)
select 
  gen_random_uuid(),
  a.org_id,
  'artist',
  a.id,
  a.name,
  a.name || ' ' || coalesce(a.bio, '') || ' ' || array_to_string(a.genres, ' '),
  to_tsvector('english', a.name || ' ' || coalesce(a.bio, '') || ' ' || array_to_string(a.genres, ' ')),
  'seed'
from public.artists a;

insert into public.music_search (id, org_id, search_type, entity_id, title, content, search_vector, test_run_id)
select 
  gen_random_uuid(),
  al.org_id,
  'album',
  al.id,
  al.title,
  al.title || ' ' || a.name || ' ' || array_to_string(al.genres, ' '),
  to_tsvector('english', al.title || ' ' || a.name || ' ' || array_to_string(al.genres, ' ')),
  'seed'
from public.albums al
join public.artists a on al.artist_id = a.id;

commit;