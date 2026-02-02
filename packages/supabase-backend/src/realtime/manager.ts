// Real-time subscription handlers for Jukebox music streaming
// WebSocket event management and client synchronization

import { RealtimeChannel, SupabaseClient } from "@supabase/supabase-js";
import type {
  PlayerStateEvent,
  PartyEvent,
  CommentEvent,
  SocialEvent,
} from "../types/music";

export class JukeboxRealtimeManager {
  private supabase: SupabaseClient;
  private channels: Map<string, RealtimeChannel> = new Map();
  private eventHandlers: Map<string, Function[]> = new Map();

  constructor(supabase: SupabaseClient) {
    this.supabase = supabase;
  }

  // Player state subscriptions
  subscribeToPlayerState(
    userId: string,
    onStateChange: (event: PlayerStateEvent) => void,
  ): RealtimeChannel {
    const channelName = `player_state:${userId}`;

    if (this.channels.has(channelName)) {
      return this.channels.get(channelName)!;
    }

    const channel = this.supabase
      .channel(channelName)
      .on("broadcast", { event: "player_state_change" }, (payload) => {
        onStateChange(payload.payload as PlayerStateEvent);
      })
      .subscribe();

    this.channels.set(channelName, channel);
    return channel;
  }

  // Listening party subscriptions
  subscribeToListeningParty(
    partyId: string,
    onPartyEvent: (event: PartyEvent) => void,
    onUserJoined: (userId: string) => void,
    onUserLeft: (userId: string) => void,
  ): RealtimeChannel {
    const channelName = `party:${partyId}`;

    if (this.channels.has(channelName)) {
      return this.channels.get(channelName)!;
    }

    const channel = this.supabase
      .channel(channelName)
      .on("broadcast", { event: "party_event" }, (payload) => {
        const event = payload.payload as PartyEvent;
        onPartyEvent(event);

        switch (event.event_type) {
          case "user_joined":
            onUserJoined(event.user_id);
            break;
          case "user_left":
            onUserLeft(event.user_id);
            break;
        }
      })
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "listening_party_participants",
          filter: `party_id=eq.${partyId}`,
        },
        (payload) => {
          if (payload.eventType === "INSERT") {
            onUserJoined(payload.new.user_id);
          } else if (payload.eventType === "DELETE") {
            onUserLeft(payload.old.user_id);
          }
        },
      )
      .subscribe();

    this.channels.set(channelName, channel);
    return channel;
  }

  // Comment subscriptions
  subscribeToComments(
    entityType: "track" | "album" | "playlist",
    entityId: string,
    onNewComment: (comment: CommentEvent) => void,
    onCommentUpdated?: (comment: CommentEvent) => void,
  ): RealtimeChannel {
    const channelName = `comments:${entityType}:${entityId}`;

    if (this.channels.has(channelName)) {
      return this.channels.get(channelName)!;
    }

    const channel = this.supabase
      .channel(channelName)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "comments",
          filter: `${entityType}_id=eq.${entityId}`,
        },
        (payload) => {
          onNewComment(payload.new as CommentEvent);
        },
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "comments",
          filter: `${entityType}_id=eq.${entityId}`,
        },
        (payload) => {
          if (onCommentUpdated) {
            onCommentUpdated(payload.new as CommentEvent);
          }
        },
      )
      .subscribe();

    this.channels.set(channelName, channel);
    return channel;
  }

  // Social updates (follows, likes, shares)
  subscribeToSocialUpdates(
    userId: string,
    onSocialEvent: (event: SocialEvent) => void,
  ): RealtimeChannel {
    const channelName = `social:${userId}`;

    if (this.channels.has(channelName)) {
      return this.channels.get(channelName)!;
    }

    const channel = this.supabase
      .channel(channelName)
      .on("broadcast", { event: "social_update" }, (payload) => {
        onSocialEvent(payload.payload as SocialEvent);
      })
      .subscribe();

    this.channels.set(channelName, channel);
    return channel;
  }

  // Music discovery updates
  subscribeToDiscovery(
    userId: string,
    onNewTrack: (trackId: string, reason: string) => void,
    onTrendingUpdate: () => void,
    onRecommendation: (trackId: string, score: number, reason: string) => void,
  ): RealtimeChannel {
    const channelName = `discover:${userId}`;

    if (this.channels.has(channelName)) {
      return this.channels.get(channelName)!;
    }

    const channel = this.supabase
      .channel(channelName)
      .on("broadcast", { event: "discovery_update" }, (payload) => {
        const { type, track_id, reason, score } = payload.payload;

        switch (type) {
          case "new_track":
            onNewTrack(track_id, reason);
            break;
          case "trending_update":
            onTrendingUpdate();
            break;
          case "recommendation":
            onRecommendation(track_id, score, reason);
            break;
        }
      })
      .subscribe();

    this.channels.set(channelName, channel);
    return channel;
  }

  // Vinyl player specific events
  subscribeToVinylEvents(
    userId: string,
    onScratchStart: (position: number, velocity: number) => void,
    onScratchEnd: (position: number) => void,
    onRotationSpeedChange: (speed: number) => void,
  ): RealtimeChannel {
    const channelName = `vinyl_events:${userId}`;

    if (this.channels.has(channelName)) {
      return this.channels.get(channelName)!;
    }

    const channel = this.supabase
      .channel(channelName)
      .on("broadcast", { event: "vinyl_event" }, (payload) => {
        const { event_type, position, velocity, speed } = payload.payload;

        switch (event_type) {
          case "scratch_start":
            onScratchStart(position, velocity);
            break;
          case "scratch_end":
            onScratchEnd(position);
            break;
          case "rotation_speed_change":
            onRotationSpeedChange(speed);
            break;
        }
      })
      .subscribe();

    this.channels.set(channelName, channel);
    return channel;
  }

  // Neon effect events
  subscribeToNeonEvents(
    userId: string,
    onEffectChange: (effectType: string, intensity: number) => void,
    onColorChange: (primaryColor: string, secondaryColor: string) => void,
    onBeatSync: (offset: number) => void,
  ): RealtimeChannel {
    const channelName = `neon_events:${userId}`;

    if (this.channels.has(channelName)) {
      return this.channels.get(channelName)!;
    }

    const channel = this.supabase
      .channel(channelName)
      .on("broadcast", { event: "neon_event" }, (payload) => {
        const {
          event_type,
          effect_type,
          intensity,
          primary_color,
          secondary_color,
          beat_sync_offset,
        } = payload.payload;

        switch (event_type) {
          case "effect_change":
            onEffectChange(effect_type, intensity);
            break;
          case "color_change":
            onColorChange(primary_color, secondary_color);
            break;
          case "beat_sync":
            onBeatSync(beat_sync_offset);
            break;
        }
      })
      .subscribe();

    this.channels.set(channelName, channel);
    return channel;
  }

  // Broadcast methods for sending events

  // Broadcast player state change
  broadcastPlayerStateChange(userId: string, state: any) {
    return this.supabase.channel(`player_state:${userId}`).send({
      type: "broadcast",
      event: "player_state_change",
      payload: state,
    });
  }

  // Broadcast party event
  broadcastPartyEvent(partyId: string, event: PartyEvent) {
    return this.supabase.channel(`party:${partyId}`).send({
      type: "broadcast",
      event: "party_event",
      payload: event,
    });
  }

  // Broadcast vinyl event
  broadcastVinylEvent(userId: string, eventType: string, data: any) {
    return this.supabase.channel(`vinyl_events:${userId}`).send({
      type: "broadcast",
      event: "vinyl_event",
      payload: { event_type: eventType, ...data },
    });
  }

  // Broadcast neon event
  broadcastNeonEvent(userId: string, eventType: string, data: any) {
    return this.supabase.channel(`neon_events:${userId}`).send({
      type: "broadcast",
      event: "neon_event",
      payload: { event_type: eventType, ...data },
    });
  }

  // Broadcast social event
  broadcastSocialEvent(userId: string, event: SocialEvent) {
    return this.supabase.channel(`social:${userId}`).send({
      type: "broadcast",
      event: "social_update",
      payload: event,
    });
  }

  // Unsubscribe from specific channel
  unsubscribe(channelName: string) {
    const channel = this.channels.get(channelName);
    if (channel) {
      this.supabase.removeChannel(channel);
      this.channels.delete(channelName);
    }
  }

  // Unsubscribe from all channels
  unsubscribeAll() {
    this.channels.forEach((channel) => {
      this.supabase.removeChannel(channel);
    });
    this.channels.clear();
  }

  // Get active channels count
  getActiveChannelsCount(): number {
    return this.channels.size;
  }

  // Check if channel is active
  isChannelActive(channelName: string): boolean {
    return this.channels.has(channelName);
  }

  // Reconnect specific channel
  reconnectChannel(channelName: string): RealtimeChannel | null {
    const channel = this.channels.get(channelName);
    if (channel) {
      channel.subscribe();
      return channel;
    }
    return null;
  }

  // Cleanup on component unmount
  cleanup() {
    this.unsubscribeAll();
    this.eventHandlers.clear();
  }
}

// Utility functions for event handlers

export function createVinylEventHandler(
  onScratch?: (position: number, velocity: number) => void,
  onRotation?: (angle: number, speed: number) => void,
  onTouch?: (x: number, y: number) => void,
) {
  return (event: PlayerStateEvent) => {
    const { vinyl_state } = event;

    if (vinyl_state.is_scratching && onScratch) {
      onScratch(vinyl_state.scratch_position, vinyl_state.scratch_velocity);
    }

    if (onRotation) {
      onRotation(vinyl_state.rotation_angle, vinyl_state.rotation_speed);
    }

    if (onTouch) {
      onTouch(vinyl_state.touch_x, vinyl_state.touch_y);
    }
  };
}

export function createNeonEventHandler(
  onEffectChange?: (type: string, intensity: number) => void,
  onColorChange?: (primary: string, secondary: string) => void,
  onBeatSync?: (offset: number) => void,
) {
  return (event: PlayerStateEvent) => {
    const { neon_state } = event;

    if (onEffectChange) {
      onEffectChange(neon_state.effect_type, neon_state.intensity);
    }

    if (onColorChange) {
      onColorChange(neon_state.primary_color, neon_state.secondary_color);
    }

    if (onBeatSync) {
      onBeatSync(neon_state.beat_sync_offset);
    }
  };
}

export function createPartyEventHandler(
  onUserJoined?: (userId: string) => void,
  onUserLeft?: (userId: string) => void,
  onTrackChanged?: (trackId: string, userId: string) => void,
  onHostControls?: (action: string, userId: string) => void,
) {
  return (event: PartyEvent) => {
    switch (event.event_type) {
      case "user_joined":
        if (onUserJoined) onUserJoined(event.user_id);
        break;
      case "user_left":
        if (onUserLeft) onUserLeft(event.user_id);
        break;
      case "track_changed":
        if (onTrackChanged) onTrackChanged(event.data.track_id, event.user_id);
        break;
      case "host_controls":
        if (onHostControls) onHostControls(event.data.action, event.user_id);
        break;
    }
  };
}

export default JukeboxRealtimeManager;
