// API client for Jukebox music streaming backend
// High-level interface for all music operations

import { SupabaseClient } from "@supabase/supabase-js";
import type {
  TrackWithConfigs,
  SearchResults,
  Recommendation,
  TrendingTrack,
  UserStats,
  UploadTrackParams,
  SearchMusicParams,
  JoinListeningPartyParams,
  UpdateVinylConfigParams,
  UpdateNeonEffectsParams,
  ListeningParty,
  Playlist,
  Comment,
  UserLike,
} from "../types/music";

export class JukeboxMusicAPI {
  private supabase: SupabaseClient;

  constructor(supabase: SupabaseClient) {
    this.supabase = supabase;
  }

  // Track Management
  async uploadTrack(params: UploadTrackParams): Promise<any> {
    const { data, error } = await this.supabase.rpc("upload_track", params);
    if (error) throw error;
    return data;
  }

  async getTrackWithConfigs(trackId: string): Promise<TrackWithConfigs | null> {
    const { data, error } = await this.supabase.rpc("get_track_with_configs", {
      p_track_id: trackId,
    });
    if (error) throw error;
    return data;
  }

  async updateVinylConfig(params: UpdateVinylConfigParams): Promise<boolean> {
    const { data, error } = await this.supabase.rpc(
      "update_vinyl_config",
      params,
    );
    if (error) throw error;
    return data;
  }

  async updateNeonEffects(params: UpdateNeonEffectsParams): Promise<boolean> {
    const { data, error } = await this.supabase.rpc(
      "update_neon_effects",
      params,
    );
    if (error) throw error;
    return data;
  }

  // Search and Discovery
  async searchMusic(params: SearchMusicParams = {}): Promise<SearchResults[]> {
    const { data, error } = await this.supabase.rpc("search_music", params);
    if (error) throw error;
    return data;
  }

  async getRecommendations(limit: number = 20): Promise<Recommendation[]> {
    const { data, error } = await this.supabase.rpc("get_recommendations", {
      p_limit: limit,
    });
    if (error) throw error;
    return data;
  }

  async getTrendingTracks(
    days: number = 7,
    limit: number = 20,
  ): Promise<TrendingTrack[]> {
    const { data, error } = await this.supabase.rpc("get_trending_tracks", {
      p_days: days,
      p_limit: limit,
    });
    if (error) throw error;
    return data;
  }

  // Playlists
  async getPlaylists(userId?: string): Promise<Playlist[]> {
    const query = this.supabase.from("playlists").select(`
        *,
        playlist_tracks (
          id,
          track_id,
          position,
          tracks (
            id,
            title,
            artist:artists(name),
            duration_seconds,
            file_url
          )
        )
      `);

    if (userId) {
      query.eq("created_by", userId);
    } else {
      query.or("type.eq.public,is_collaborative.eq.true");
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  }

  async createPlaylist(
    playlist: Omit<
      Playlist,
      | "id"
      | "created_at"
      | "updated_at"
      | "track_count"
      | "follower_count"
      | "test_run_id"
    >,
  ): Promise<Playlist> {
    const { data, error } = await this.supabase
      .from("playlists")
      .insert(playlist)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async addTrackToPlaylist(playlistId: string, trackId: string): Promise<void> {
    const { data, error } = await this.supabase.rpc("add_track_to_playlist", {
      p_playlist_id: playlistId,
      p_track_id: trackId,
    });
    if (error) throw error;
  }

  async removeTrackFromPlaylist(
    playlistId: string,
    trackId: string,
  ): Promise<void> {
    const { error } = await this.supabase
      .from("playlist_tracks")
      .delete()
      .eq("playlist_id", playlistId)
      .eq("track_id", trackId);

    if (error) throw error;
  }

  // Listening Parties
  async getListeningParties(): Promise<ListeningParty[]> {
    const { data, error } = await this.supabase
      .from("listening_parties")
      .select(
        `
        *,
        host:profiles!listening_parties_host_id_fkey (
          display_name,
          user_id
        ),
        current_track:tracks (
          id,
          title,
          artist:artists(name)
        )
      `,
      )
      .eq("status", "active")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  }

  async createListeningParty(
    party: Omit<
      ListeningParty,
      "id" | "created_at" | "updated_at" | "participant_count" | "test_run_id"
    >,
  ): Promise<ListeningParty> {
    const { data, error } = await this.supabase
      .from("listening_parties")
      .insert(party)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async joinListeningParty(params: JoinListeningPartyParams): Promise<any> {
    const { data, error } = await this.supabase.rpc(
      "join_listening_party",
      params,
    );
    if (error) throw error;
    return data;
  }

  async leaveListeningParty(partyId: string): Promise<boolean> {
    const { data, error } = await this.supabase.rpc("leave_listening_party", {
      p_party_id: partyId,
    });
    if (error) throw error;
    return data;
  }

  // Social Features
  async likeTrack(trackId: string): Promise<void> {
    const { error } = await this.supabase.from("user_likes").insert({
      track_id: trackId,
      org_id: await this.getCurrentOrgId(),
    });

    if (error) throw error;
  }

  async unlikeTrack(trackId: string): Promise<void> {
    const { error } = await this.supabase
      .from("user_likes")
      .delete()
      .eq("track_id", trackId)
      .eq("user_id", (await this.supabase.auth.getUser()).data.user?.id);

    if (error) throw error;
  }

  async followUser(userId: string): Promise<void> {
    const { error } = await this.supabase.from("user_follows").insert({
      following_id: userId,
      org_id: await this.getCurrentOrgId(),
    });

    if (error) throw error;
  }

  async unfollowUser(userId: string): Promise<void> {
    const { error } = await this.supabase
      .from("user_follows")
      .delete()
      .eq("following_id", userId)
      .eq("follower_id", (await this.supabase.auth.getUser()).data.user?.id);

    if (error) throw error;
  }

  async getComments(
    entityType: "track" | "album" | "playlist",
    entityId: string,
  ): Promise<Comment[]> {
    const { data, error } = await this.supabase
      .from("comments")
      .select(
        `
        *,
        user:profiles!comments_user_id_fkey (
          display_name,
          user_id
        )
      `,
      )
      .eq(`${entityType}_id`, entityId)
      .is("parent_id", null)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  }

  async addComment(
    entityType: "track" | "album" | "playlist",
    entityId: string,
    content: string,
    parentId?: string,
  ): Promise<Comment> {
    const { data, error } = await this.supabase
      .from("comments")
      .insert({
        [`${entityType}_id`]: entityId,
        content,
        parent_id: parentId,
        org_id: await this.getCurrentOrgId(),
      })
      .select(
        `
        *,
        user:profiles!comments_user_id_fkey (
          display_name,
          user_id
        )
      `,
      )
      .single();

    if (error) throw error;
    return data;
  }

  // User Analytics
  async getUserStats(userId?: string): Promise<UserStats> {
    const { data, error } = await this.supabase.rpc("get_user_stats", {
      p_user_id: userId,
    });
    if (error) throw error;
    return data;
  }

  async getListeningHistory(limit: number = 50): Promise<any[]> {
    const { data, error } = await this.supabase
      .from("listening_history")
      .select(
        `
        *,
        track:tracks (
          id,
          title,
          artist:artists(name),
          album:albums(title),
          duration_seconds
        )
      `,
      )
      .eq("user_id", (await this.supabase.auth.getUser()).data.user?.id)
      .order("started_at", { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data;
  }

  // Player State Management
  async updatePlayerState(state: {
    track_id?: string;
    state: "playing" | "paused" | "stopped" | "loading" | "scratching";
    position: number;
    vinyl_state?: any;
    neon_state?: any;
    party_id?: string;
  }): Promise<any> {
    const { data, error } = await this.supabase.rpc("update_vinyl_state", {
      p_user_id: (await this.supabase.auth.getUser()).data.user?.id,
      p_track_id: state.track_id,
      p_party_id: state.party_id,
      p_state: state.state,
      p_position: state.position,
      p_vinyl_state: state.vinyl_state,
      p_neon_state: state.neon_state,
    });
    if (error) throw error;
    return data;
  }

  async getPlayerState(partyId?: string): Promise<any> {
    const userId = (await this.supabase.auth.getUser()).data.user?.id;

    let query = this.supabase
      .from("player_sessions")
      .select(
        `
        *,
        track:tracks (
          id,
          title,
          artist:artists(name),
          duration_seconds,
          vinyl_config,
          neon_effects
        )
      `,
      )
      .eq("user_id", userId);

    if (partyId) {
      query = query.eq("party_id", partyId);
    } else {
      query = query.is("party_id", null);
    }

    const { data, error } = await query.single();
    if (error && error.code !== "PGRST116") throw error;
    return data;
  }

  // Analytics Events
  async trackVinylEvent(
    trackId: string,
    eventType: string,
    position: number,
    velocity?: number,
    partyId?: string,
  ): Promise<boolean> {
    const { data, error } = await this.supabase.rpc("track_vinyl_event", {
      p_track_id: trackId,
      p_event_type: eventType,
      p_position: position,
      p_velocity: velocity,
      p_party_id: partyId,
    });
    if (error) throw error;
    return data;
  }

  async trackNeonEvent(
    trackId: string,
    effectType: string,
    intensity: number,
    partyId?: string,
  ): Promise<boolean> {
    const { data, error } = await this.supabase.rpc("track_neon_event", {
      p_track_id: trackId,
      p_effect_type: effectType,
      p_intensity: intensity,
      p_party_id: partyId,
    });
    if (error) throw error;
    return data;
  }

  // Storage Helpers
  async getAudioUrl(trackId: string): Promise<string | null> {
    const { data, error } = await this.supabase.rpc("get_audio_url", {
      p_track_id: trackId,
    });
    if (error) throw error;
    return data;
  }

  async getAlbumArtUrl(albumId: string): Promise<string | null> {
    const { data, error } = await this.supabase.rpc("get_album_art_url", {
      p_album_id: albumId,
    });
    if (error) throw error;
    return data;
  }

  async generateAudioUrl(
    trackId: string,
    expiresIn: number = 3600,
  ): Promise<string> {
    const { data, error } = await this.supabase.rpc("generate_audio_url", {
      p_track_id: trackId,
      p_expires_in: expiresIn,
    });
    if (error) throw error;
    return data;
  }

  // File Upload
  async uploadAudioFile(file: File, trackId: string): Promise<string> {
    const fileExt = file.name.split(".").pop();
    const filePath = `${await this.getCurrentOrgId()}/${trackId}.${fileExt}`;

    const { data, error } = await this.supabase.storage
      .from("audio-files")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: true,
      });

    if (error) throw error;
    return data.path;
  }

  async uploadAlbumArt(file: File, albumId: string): Promise<string> {
    const fileExt = file.name.split(".").pop();
    const filePath = `${await this.getCurrentOrgId()}/${albumId}.${fileExt}`;

    const { data, error } = await this.supabase.storage
      .from("album-art")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: true,
      });

    if (error) throw error;
    return data.path;
  }

  async uploadUserAvatar(file: File, userId: string): Promise<string> {
    const fileExt = file.name.split(".").pop();
    const filePath = `${userId}.${fileExt}`;

    const { data, error } = await this.supabase.storage
      .from("user-avatars")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: true,
      });

    if (error) throw error;
    return data.path;
  }

  // Helper functions
  private async getCurrentOrgId(): Promise<string> {
    const { data, error } = await this.supabase.rpc("current_org_id");
    if (error) throw error;
    return data;
  }

  // Batch operations
  async batchLikeTracks(trackIds: string[]): Promise<void> {
    const userId = (await this.supabase.auth.getUser()).data.user?.id;
    const orgId = await this.getCurrentOrgId();

    const likes = trackIds.map((trackId) => ({
      user_id: userId,
      track_id: trackId,
      org_id: orgId,
    }));

    const { error } = await this.supabase.from("user_likes").insert(likes);

    if (error) throw error;
  }

  async batchAddTracksToPlaylist(
    playlistId: string,
    trackIds: string[],
  ): Promise<void> {
    const userId = (await this.supabase.auth.getUser()).data.user?.id;
    const orgId = await this.getCurrentOrgId();

    // Get current max position
    const { data: playlist } = await this.supabase
      .from("playlists")
      .select("track_count")
      .eq("id", playlistId)
      .single();

    const tracks = trackIds.map((trackId, index) => ({
      playlist_id: playlistId,
      track_id: trackId,
      position: (playlist?.track_count || 0) + index + 1,
      added_by: userId,
      org_id: orgId,
    }));

    const { error } = await this.supabase
      .from("playlist_tracks")
      .insert(tracks);

    if (error) throw error;
  }
}

export default JukeboxMusicAPI;
