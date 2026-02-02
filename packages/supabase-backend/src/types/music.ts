// TypeScript interfaces for Jukebox music streaming backend
// Generated from Supabase schema for frontend integration

export interface User {
  id: string;
  email: string;
  email_confirmed_at?: string;
  phone?: string;
  phone_confirmed_at?: string;
  created_at: string;
  last_sign_in_at?: string;
}

export interface Profile {
  id: string;
  user_id: string;
  org_id: string;
  role: "member" | "admin";
  display_name?: string;
  test_run_id: string;
  created_at: string;
  updated_at: string;
}

export interface Org {
  id: string;
  name: string;
  test_run_id: string;
  created_at: string;
  updated_at: string;
}

// Music Core Entities
export interface Artist {
  id: string;
  org_id: string;
  name: string;
  bio?: string;
  image_url?: string;
  verified: boolean;
  genres: string[];
  social_links: Record<string, any>;
  meta: Record<string, any>;
  test_run_id: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface Album {
  id: string;
  org_id: string;
  artist_id: string;
  title: string;
  description?: string;
  release_date?: string;
  cover_art_url?: string;
  label?: string;
  total_tracks: number;
  duration_seconds?: number;
  genres: string[];
  meta: Record<string, any>;
  test_run_id: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface VinylConfig {
  rotation_speed: number;
  scratch_sensitivity: number;
  start_position: number;
  visual_effects: string[];
}

export interface NeonEffects {
  enabled: boolean;
  primary_color: string;
  secondary_color: string;
  effect_type: "pulse" | "wave" | "glow" | "strobe" | "rainbow";
  intensity: number;
  sync_with_beat: boolean;
}

export interface Track {
  id: string;
  org_id: string;
  album_id: string;
  artist_id: string;
  title: string;
  description?: string;
  file_url?: string;
  waveform_data?: Record<string, any>;
  duration_seconds: number;
  bpm?: number;
  key_signature?: string;
  track_number: number;
  isrc_code?: string;
  lyrics_text?: string;
  explicit: boolean;
  status: "processing" | "ready" | "error" | "removed";
  play_count: number;
  like_count: number;
  share_count: number;
  genres: string[];
  audio_metadata: Record<string, any>;
  vinyl_config: VinylConfig;
  neon_effects: NeonEffects;
  test_run_id: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

// Playlists
export interface Playlist {
  id: string;
  org_id: string;
  name: string;
  description?: string;
  cover_image_url?: string;
  type: "public" | "private" | "collaborative";
  is_collaborative: boolean;
  track_count: number;
  total_duration?: number;
  follower_count: number;
  tags: string[];
  meta: Record<string, any>;
  test_run_id: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface PlaylistTrack {
  id: string;
  org_id: string;
  playlist_id: string;
  track_id: string;
  position: number;
  added_at: string;
  added_by: string;
}

// User Activity
export interface ListeningHistory {
  id: string;
  org_id: string;
  user_id: string;
  track_id: string;
  started_at: string;
  ended_at?: string;
  duration_played_seconds: number;
  completion_percentage: number;
  source: string;
  device_info: Record<string, any>;
  test_run_id: string;
}

export interface UserLike {
  id: string;
  org_id: string;
  user_id: string;
  track_id?: string;
  album_id?: string;
  playlist_id?: string;
  created_at: string;
}

export interface UserFollow {
  id: string;
  org_id: string;
  follower_id: string;
  following_id: string;
  created_at: string;
}

// Real-time Features
export interface ListeningParty {
  id: string;
  org_id: string;
  name: string;
  description?: string;
  host_id: string;
  current_track_id?: string;
  status: "active" | "ended" | "scheduled";
  max_participants: number;
  participant_count: number;
  is_public: boolean;
  scheduled_for?: string;
  current_timestamp: string;
  vinyl_config: Record<string, any>;
  neon_effects: Record<string, any>;
  test_run_id: string;
  created_at: string;
  updated_at: string;
}

export interface ListeningPartyParticipant {
  id: string;
  org_id: string;
  party_id: string;
  user_id: string;
  joined_at: string;
  is_host: boolean;
  player_state: PlayerState;
}

export interface VinylState {
  is_rotating: boolean;
  rotation_angle: number;
  rotation_speed: number;
  is_scratching: boolean;
  scratch_position: number;
  scratch_velocity: number;
  touch_x: number;
  touch_y: number;
}

export interface NeonState {
  enabled: boolean;
  effect_type: string;
  intensity: number;
  primary_color: string;
  secondary_color: string;
  beat_sync_offset: number;
}

export interface PlayerState {
  state: "playing" | "paused" | "stopped" | "loading" | "scratching";
  position: number;
  is_scratching: boolean;
  scratch_position: number;
  rotation_angle: number;
}

export interface PlayerSession {
  id: string;
  org_id: string;
  user_id: string;
  track_id?: string;
  party_id?: string;
  state: "playing" | "paused" | "stopped" | "loading" | "scratching";
  position_seconds: number;
  volume: number;
  is_muted: boolean;
  is_shuffling: boolean;
  repeat_mode: string;
  playback_speed: number;
  vinyl_state: VinylState;
  neon_state: NeonState;
  device_info: Record<string, any>;
  last_activity: string;
  test_run_id: string;
}

// Social Features
export interface Comment {
  id: string;
  org_id: string;
  user_id: string;
  track_id?: string;
  album_id?: string;
  playlist_id?: string;
  parent_id?: string;
  content: string;
  like_count: number;
  reply_count: number;
  is_edited: boolean;
  test_run_id: string;
  created_at: string;
  updated_at: string;
}

export interface Share {
  id: string;
  org_id: string;
  user_id: string;
  track_id?: string;
  album_id?: string;
  playlist_id?: string;
  platform: string;
  share_url: string;
  metadata: Record<string, any>;
  test_run_id: string;
  created_at: string;
}

// Analytics & Discovery
export interface SearchHistory {
  id: string;
  org_id: string;
  user_id: string;
  query: string;
  filters: Record<string, any>;
  result_count?: number;
  clicked_track_id?: string;
  test_run_id: string;
  created_at: string;
}

export interface UserRecommendation {
  id: string;
  org_id: string;
  user_id: string;
  track_id: string;
  recommendation_score: number;
  reason?: string;
  recommendation_type: string;
  metadata: Record<string, any>;
  is_clicked: boolean;
  is_dismissed: boolean;
  expires_at: string;
  test_run_id: string;
  created_at: string;
}

export interface AnalyticsEvent {
  id: string;
  org_id: string;
  user_id?: string;
  event_type: string;
  track_id?: string;
  party_id?: string;
  event_data: Record<string, any>;
  device_info: Record<string, any>;
  test_run_id: string;
  created_at: string;
}

export interface MusicSearch {
  id: string;
  org_id: string;
  search_type: string;
  entity_id: string;
  title: string;
  content: string;
  search_vector: any;
  weight: number;
  test_run_id: string;
  created_at: string;
  updated_at: string;
}

// API Response Types
export interface TrackWithConfigs {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration_seconds: number;
  bpm?: number;
  genres: string[];
  play_count: number;
  like_count: number;
  explicit: boolean;
  file_url?: string;
  waveform_data?: Record<string, any>;
  vinyl_config: VinylConfig;
  neon_effects: NeonEffects;
  is_liked: boolean;
}

export interface UserStats {
  total_plays: number;
  unique_tracks: number;
  total_listening_time: number;
  total_likes: number;
  created_playlists: number;
  following_count: number;
  followers_count: number;
  top_genres: string[];
}

export interface TrendingTrack {
  track_id: string;
  track_title: string;
  artist_name: string;
  album_title: string;
  duration_seconds: number;
  play_count: number;
  like_count: number;
  avg_completion_rate: number;
  genres: string[];
}

export interface SearchResults {
  id: string;
  type: "track" | "album" | "artist" | "playlist" | "user";
  title: string;
  artist_name?: string;
  album_title?: string;
  duration_seconds?: number;
  play_count?: number;
  like_count?: number;
  genres?: string[];
  explicit?: boolean;
  relevance_score: number;
}

export interface Recommendation {
  track_id: string;
  track_title: string;
  artist_name: string;
  album_title: string;
  duration_seconds: number;
  bpm?: number;
  genres: string[];
  recommendation_score: number;
  reason: string;
}

// Real-time Event Types
export interface PlayerStateEvent {
  track_id: string;
  state: string;
  position: number;
  vinyl_state: VinylState;
  neon_state: NeonState;
  timestamp: string;
  user_id: string;
}

export interface PartyEvent {
  event_type: string;
  party_id: string;
  user_id: string;
  data: Record<string, any>;
  timestamp: string;
}

export interface CommentEvent {
  comment_id: string;
  user_id: string;
  content: string;
  timestamp: string;
}

export interface SocialEvent {
  type: string;
  actor_id: string;
  target_id: string;
}

// Storage Types
export interface AudioFile {
  bucket: "audio-files";
  path: string;
  size: number;
  content_type: string;
  url?: string;
}

export interface AlbumArt {
  bucket: "album-art";
  path: string;
  size: number;
  content_type: string;
  url?: string;
}

export interface ArtistImage {
  bucket: "artist-images";
  path: string;
  size: number;
  content_type: string;
  url?: string;
}

export interface UserAvatar {
  bucket: "user-avatars";
  path: string;
  size: number;
  content_type: string;
  url?: string;
}

export interface PlaylistCover {
  bucket: "playlist-covers";
  path: string;
  size: number;
  content_type: string;
  url?: string;
}

export interface WaveformData {
  bucket: "waveform-data";
  path: string;
  size: number;
  content_type: string;
  url?: string;
}

// RPC Function Parameters
export interface UploadTrackParams {
  title: string;
  artist_name: string;
  album_title?: string;
  description?: string;
  duration_seconds: number;
  file_url: string;
  genres?: string[];
  bpm?: number;
  key_signature?: string;
  explicit?: boolean;
  vinyl_config?: Partial<VinylConfig>;
  neon_effects?: Partial<NeonEffects>;
}

export interface SearchMusicParams {
  query?: string;
  genres?: string[];
  min_duration?: number;
  max_duration?: number;
  min_bpm?: number;
  max_bpm?: number;
  explicit_only?: boolean;
  sort_by?: "relevance" | "play_count" | "created_at" | "duration";
  limit?: number;
  offset?: number;
}

export interface JoinListeningPartyParams {
  party_id: string;
  auto_play?: boolean;
}

export interface UpdateVinylConfigParams {
  track_id: string;
  rotation_speed?: number;
  scratch_sensitivity?: number;
  start_position?: number;
  visual_effects?: string[];
}

export interface UpdateNeonEffectsParams {
  track_id: string;
  enabled?: boolean;
  primary_color?: string;
  secondary_color?: string;
  effect_type?: "pulse" | "wave" | "glow" | "strobe" | "rainbow";
  intensity?: number;
  sync_with_beat?: boolean;
}
