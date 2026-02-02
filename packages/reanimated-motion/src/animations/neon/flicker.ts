/**
 * Neon Flicker Animation
 * Random flicker effect for realistic neon signs
 */

import {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  withDelay,
  withRepeat,
  runOnJS,
} from "react-native-reanimated";
import { useEffect, useCallback } from "react";
import { jukeboxDurations } from "../shared/durations";

export interface FlickerConfig {
  /** Base color */
  color: string;
  /** Flicker frequency (times per second) */
  frequency?: number;
  /** Randomness factor (0-1) */
  randomness?: number;
  /** Minimum opacity during flicker */
  minOpacity?: number;
  /** Enable flicker */
  enabled?: boolean;
}

export interface FlickerReturn {
  /** Current flicker value */
  flickerValue: { value: number };
  /** Animated style */
  animatedStyle: { opacity: number };
  /** Start flickering */
  start: () => void;
  /** Stop flickering */
  stop: () => void;
  /** Trigger a single flicker */
  triggerFlicker: () => void;
}

/**
 * Generate random flicker sequence
 */
function generateFlickerSequence(minOpacity: number, flickerDuration: number) {
  "worklet";
  const flickerCount = Math.floor(Math.random() * 3) + 1;
  const sequence: ReturnType<typeof withTiming>[] = [];

  for (let i = 0; i < flickerCount; i++) {
    // Quick dim
    sequence.push(
      withTiming(minOpacity + Math.random() * 0.2, {
        duration: flickerDuration * (0.5 + Math.random() * 0.5),
      }),
    );
    // Quick bright
    sequence.push(
      withTiming(0.9 + Math.random() * 0.1, {
        duration: flickerDuration * (0.3 + Math.random() * 0.3),
      }),
    );
  }

  // Return to full brightness
  sequence.push(withTiming(1, { duration: flickerDuration }));

  return sequence;
}

/**
 * Hook for neon flicker animation
 */
export function useNeonFlicker(config: FlickerConfig): FlickerReturn {
  const {
    color,
    frequency = 0.5,
    randomness = 0.7,
    minOpacity = 0.3,
    enabled = true,
  } = config;

  const flickerValue = useSharedValue(1);
  const isFlickering = useSharedValue(false);

  const flickerDuration = jukeboxDurations.neonFlicker;
  const intervalBase = 1000 / frequency;

  const triggerFlicker = useCallback(() => {
    "worklet";
    if (isFlickering.value) return;

    isFlickering.value = true;

    // Random flicker pattern
    const pattern = Math.random();

    if (pattern < 0.3) {
      // Quick double flicker
      flickerValue.value = withSequence(
        withTiming(minOpacity, { duration: flickerDuration }),
        withTiming(1, { duration: flickerDuration }),
        withTiming(minOpacity + 0.2, { duration: flickerDuration }),
        withTiming(1, { duration: flickerDuration * 2 }),
      );
    } else if (pattern < 0.6) {
      // Single quick flicker
      flickerValue.value = withSequence(
        withTiming(minOpacity, { duration: flickerDuration * 0.5 }),
        withTiming(1, { duration: flickerDuration }),
      );
    } else {
      // Long dim and recover
      flickerValue.value = withSequence(
        withTiming(minOpacity + 0.1, { duration: flickerDuration * 2 }),
        withTiming(0.7, { duration: flickerDuration }),
        withTiming(minOpacity + 0.3, { duration: flickerDuration }),
        withTiming(1, { duration: flickerDuration * 3 }),
      );
    }

    // Reset flag after animation
    setTimeout(() => {
      isFlickering.value = false;
    }, flickerDuration * 6);
  }, [flickerValue, isFlickering, minOpacity, flickerDuration]);

  const start = useCallback(() => {
    // Start random flicker loop
    const scheduleFlicker = () => {
      if (!enabled) return;

      const delay =
        intervalBase * (1 - randomness + Math.random() * randomness * 2);

      setTimeout(() => {
        if (Math.random() < 0.7) {
          // 70% chance to flicker
          triggerFlicker();
        }
        scheduleFlicker();
      }, delay);
    };

    scheduleFlicker();
  }, [enabled, intervalBase, randomness, triggerFlicker]);

  const stop = useCallback(() => {
    flickerValue.value = withTiming(1, { duration: 100 });
  }, [flickerValue]);

  useEffect(() => {
    if (enabled) {
      start();
    } else {
      stop();
    }
  }, [enabled]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: flickerValue.value,
  }));

  return {
    flickerValue,
    animatedStyle,
    start,
    stop,
    triggerFlicker,
  };
}

/**
 * Flicker pattern presets
 */
export const flickerPresets = {
  /** Subtle, occasional flicker */
  subtle: {
    frequency: 0.2,
    randomness: 0.9,
    minOpacity: 0.5,
  },

  /** Standard neon flicker */
  standard: {
    frequency: 0.5,
    randomness: 0.7,
    minOpacity: 0.3,
  },

  /** Damaged/old neon look */
  damaged: {
    frequency: 1.5,
    randomness: 0.8,
    minOpacity: 0.1,
  },

  /** Rapid, nervous flicker */
  nervous: {
    frequency: 2,
    randomness: 0.5,
    minOpacity: 0.4,
  },
} as const;
