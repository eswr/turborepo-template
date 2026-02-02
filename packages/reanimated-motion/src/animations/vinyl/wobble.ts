/**
 * Vinyl Wobble Animation
 * Subtle wobble effect for vinyl records
 */

import {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withSpring,
  Easing,
} from "react-native-reanimated";
import { useEffect } from "react";
import { jukeboxSprings } from "../shared/springs";

export interface WobbleConfig {
  /** Wobble intensity (0-1) */
  intensity?: number;
  /** Wobble speed in ms per cycle */
  speed?: number;
  /** Enable wobble */
  enabled?: boolean;
}

export interface WobbleReturn {
  /** X rotation offset */
  wobbleX: { value: number };
  /** Y rotation offset */
  wobbleY: { value: number };
  /** Animated style with wobble transforms */
  animatedStyle: {
    transform: (
      | { rotateX: string }
      | { rotateY: string }
      | { perspective: number }
    )[];
  };
  /** Start wobble */
  start: () => void;
  /** Stop wobble */
  stop: () => void;
}

/**
 * Hook for vinyl wobble effect
 */
export function useVinylWobble(config: WobbleConfig = {}): WobbleReturn {
  const { intensity = 0.5, speed = 3000, enabled = true } = config;

  const wobbleX = useSharedValue(0);
  const wobbleY = useSharedValue(0);

  // Calculate wobble range based on intensity (0-3 degrees)
  const wobbleRange = intensity * 3;

  const start = () => {
    "worklet";
    // X wobble - slightly offset from Y for natural feel
    wobbleX.value = withRepeat(
      withSequence(
        withTiming(wobbleRange, {
          duration: speed / 2,
          easing: Easing.inOut(Easing.sin),
        }),
        withTiming(-wobbleRange, {
          duration: speed / 2,
          easing: Easing.inOut(Easing.sin),
        }),
      ),
      -1,
      true,
    );

    // Y wobble - phase shifted
    wobbleY.value = withRepeat(
      withSequence(
        withTiming(-wobbleRange * 0.7, {
          duration: (speed / 2) * 1.1, // Slightly different speed
          easing: Easing.inOut(Easing.sin),
        }),
        withTiming(wobbleRange * 0.7, {
          duration: (speed / 2) * 1.1,
          easing: Easing.inOut(Easing.sin),
        }),
      ),
      -1,
      true,
    );
  };

  const stop = () => {
    "worklet";
    wobbleX.value = withSpring(0, jukeboxSprings.vinylWobble);
    wobbleY.value = withSpring(0, jukeboxSprings.vinylWobble);
  };

  useEffect(() => {
    if (enabled) {
      start();
    } else {
      stop();
    }
  }, [enabled, intensity, speed]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { rotateX: `${wobbleX.value}deg` },
        { rotateY: `${wobbleY.value}deg` },
        { perspective: 1000 },
      ],
    };
  });

  return {
    wobbleX,
    wobbleY,
    animatedStyle,
    start,
    stop,
  };
}

/**
 * Create wobble animation values (for use without hook)
 */
export function createWobbleAnimation(
  intensity: number = 0.5,
  speed: number = 3000,
) {
  const wobbleRange = intensity * 3;

  return {
    xAnimation: withRepeat(
      withSequence(
        withTiming(wobbleRange, {
          duration: speed / 2,
          easing: Easing.inOut(Easing.sin),
        }),
        withTiming(-wobbleRange, {
          duration: speed / 2,
          easing: Easing.inOut(Easing.sin),
        }),
      ),
      -1,
      true,
    ),
    yAnimation: withRepeat(
      withSequence(
        withTiming(-wobbleRange * 0.7, {
          duration: (speed / 2) * 1.1,
          easing: Easing.inOut(Easing.sin),
        }),
        withTiming(wobbleRange * 0.7, {
          duration: (speed / 2) * 1.1,
          easing: Easing.inOut(Easing.sin),
        }),
      ),
      -1,
      true,
    ),
  };
}

/**
 * Wobble presets for different scenarios
 */
export const wobblePresets = {
  /** Subtle wobble for background vinyl */
  subtle: {
    intensity: 0.3,
    speed: 4000,
  },

  /** Standard wobble for playing vinyl */
  standard: {
    intensity: 0.5,
    speed: 3000,
  },

  /** Pronounced wobble for emphasis */
  pronounced: {
    intensity: 0.8,
    speed: 2500,
  },

  /** Fast wobble for energetic tracks */
  energetic: {
    intensity: 0.6,
    speed: 2000,
  },
} as const;
