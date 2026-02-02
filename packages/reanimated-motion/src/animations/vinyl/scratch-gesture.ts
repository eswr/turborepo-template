/**
 * Vinyl Scratch Gesture
 * Gesture-driven scratch effect for vinyl
 */

import {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { useCallback } from "react";
import { jukeboxSprings } from "../shared/springs";

export interface ScratchGestureConfig {
  /** Sensitivity of scratch (degrees per pixel) */
  sensitivity?: number;
  /** Enable haptic feedback */
  haptics?: boolean;
  /** Callback when scratch occurs */
  onScratch?: (velocity: number) => void;
  /** Callback when scratch ends */
  onScratchEnd?: () => void;
  /** Maximum rotation change per frame */
  maxDelta?: number;
}

export interface ScratchGestureReturn {
  /** Gesture to attach to GestureDetector */
  gesture: ReturnType<typeof Gesture.Pan>;
  /** Rotation offset from scratch */
  scratchOffset: { value: number };
  /** Whether currently scratching */
  isScratching: { value: boolean };
  /** Animated style for scratch rotation */
  animatedStyle: { transform: { rotateZ: string }[] };
}

/**
 * Hook for vinyl scratch gesture
 */
export function useVinylScratch(
  config: ScratchGestureConfig = {},
): ScratchGestureReturn {
  const {
    sensitivity = 0.5,
    haptics = true,
    onScratch,
    onScratchEnd,
    maxDelta = 45,
  } = config;

  const scratchOffset = useSharedValue(0);
  const isScratching = useSharedValue(false);
  const lastTranslation = useSharedValue(0);

  const triggerHaptic = useCallback(() => {
    // Haptic feedback would be triggered here
    // Using expo-haptics or react-native-haptic-feedback
  }, []);

  const handleScratch = useCallback(
    (velocity: number) => {
      onScratch?.(velocity);
    },
    [onScratch],
  );

  const handleScratchEnd = useCallback(() => {
    onScratchEnd?.();
  }, [onScratchEnd]);

  const gesture = Gesture.Pan()
    .onStart(() => {
      isScratching.value = true;
      lastTranslation.value = 0;

      if (haptics) {
        runOnJS(triggerHaptic)();
      }
    })
    .onUpdate((event) => {
      // Calculate rotation based on horizontal movement
      const delta = (event.translationX - lastTranslation.value) * sensitivity;
      const clampedDelta = Math.max(-maxDelta, Math.min(maxDelta, delta));

      scratchOffset.value += clampedDelta;
      lastTranslation.value = event.translationX;

      // Trigger scratch callback with velocity
      if (Math.abs(event.velocityX) > 50) {
        runOnJS(handleScratch)(event.velocityX);
      }
    })
    .onEnd((event) => {
      isScratching.value = false;

      // Spring back to neutral
      scratchOffset.value = withSpring(0, jukeboxSprings.gestureRelease);

      runOnJS(handleScratchEnd)();
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotateZ: `${scratchOffset.value}deg` }],
    };
  });

  return {
    gesture,
    scratchOffset,
    isScratching,
    animatedStyle,
  };
}

/**
 * Calculate scratch audio effect parameters
 */
export function calculateScratchParams(velocity: number): {
  playbackRate: number;
  direction: "forward" | "backward";
} {
  const normalizedVelocity = velocity / 1000; // Normalize to reasonable range
  const playbackRate = Math.abs(normalizedVelocity) * 2;
  const direction = velocity > 0 ? "forward" : "backward";

  return {
    playbackRate: Math.max(0.1, Math.min(3, playbackRate)),
    direction,
  };
}

/**
 * Create scratch gesture configuration for common scenarios
 */
export const scratchPresets = {
  /** Standard DJ scratch feel */
  standard: {
    sensitivity: 0.5,
    maxDelta: 45,
    haptics: true,
  },

  /** Light, subtle scratch */
  light: {
    sensitivity: 0.3,
    maxDelta: 30,
    haptics: false,
  },

  /** Heavy, dramatic scratch */
  heavy: {
    sensitivity: 0.8,
    maxDelta: 90,
    haptics: true,
  },

  /** Precision scratch for fine control */
  precision: {
    sensitivity: 0.2,
    maxDelta: 20,
    haptics: true,
  },
} as const;
