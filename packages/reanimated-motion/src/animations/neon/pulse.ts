/**
 * Neon Pulse Animation
 * Pulsing glow effect for neon-style elements
 */

import {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
  interpolate,
  interpolateColor,
} from "react-native-reanimated";
import { useEffect } from "react";
import { jukeboxDurations } from "../shared/durations";

export type PulseSpeed = "slow" | "medium" | "fast";

export interface NeonPulseConfig {
  /** Base color of the neon */
  color: string;
  /** Pulse speed */
  speed?: PulseSpeed;
  /** Glow intensity (0-1) */
  intensity?: number;
  /** Enable pulse */
  enabled?: boolean;
}

export interface NeonPulseReturn {
  /** Current pulse value (0-1) */
  pulseValue: { value: number };
  /** Animated style with opacity/glow */
  animatedStyle: {
    opacity: number;
    shadowOpacity?: number;
  };
  /** Animated glow style for shadow */
  glowStyle: {
    shadowColor: string;
    shadowOffset: { width: number; height: number };
    shadowOpacity: number;
    shadowRadius: number;
  };
  /** Start pulsing */
  start: () => void;
  /** Stop pulsing */
  stop: () => void;
}

const PULSE_DURATIONS: Record<PulseSpeed, number> = {
  slow: jukeboxDurations.neonPulseSlow,
  medium: jukeboxDurations.neonPulseMedium,
  fast: jukeboxDurations.neonPulseFast,
};

/**
 * Hook for neon pulse animation
 */
export function useNeonPulse(config: NeonPulseConfig): NeonPulseReturn {
  const { color, speed = "medium", intensity = 0.8, enabled = true } = config;

  const pulseValue = useSharedValue(0);
  const duration = PULSE_DURATIONS[speed];

  const start = () => {
    "worklet";
    pulseValue.value = withRepeat(
      withSequence(
        withTiming(1, {
          duration: duration / 2,
          easing: Easing.inOut(Easing.sin),
        }),
        withTiming(0, {
          duration: duration / 2,
          easing: Easing.inOut(Easing.sin),
        }),
      ),
      -1,
      false,
    );
  };

  const stop = () => {
    "worklet";
    pulseValue.value = withTiming(0, { duration: 200 });
  };

  useEffect(() => {
    if (enabled) {
      start();
    } else {
      stop();
    }
  }, [enabled, speed]);

  const animatedStyle = useAnimatedStyle(() => {
    const baseOpacity = 0.6;
    const maxOpacity = 1;
    const opacity = interpolate(
      pulseValue.value,
      [0, 1],
      [baseOpacity, maxOpacity],
    );

    return {
      opacity: opacity * intensity,
    };
  });

  const glowStyle = useAnimatedStyle(() => {
    const minRadius = 5;
    const maxRadius = 20;
    const shadowRadius = interpolate(
      pulseValue.value,
      [0, 1],
      [minRadius, maxRadius],
    );

    const minOpacity = 0.3;
    const maxOpacity = 0.8;
    const shadowOpacity = interpolate(
      pulseValue.value,
      [0, 1],
      [minOpacity, maxOpacity],
    );

    return {
      shadowColor: color,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: shadowOpacity * intensity,
      shadowRadius,
    };
  });

  return {
    pulseValue,
    animatedStyle,
    glowStyle,
    start,
    stop,
  };
}

/**
 * Create pulse animation values (for use without hook)
 */
export function createPulseAnimation(speed: PulseSpeed = "medium") {
  const duration = PULSE_DURATIONS[speed];

  return withRepeat(
    withSequence(
      withTiming(1, {
        duration: duration / 2,
        easing: Easing.inOut(Easing.sin),
      }),
      withTiming(0, {
        duration: duration / 2,
        easing: Easing.inOut(Easing.sin),
      }),
    ),
    -1,
    false,
  );
}

/**
 * Neon color presets
 */
export const neonColors = {
  cyan: "#00FFFF",
  magenta: "#FF00FF",
  yellow: "#FFFF00",
  green: "#00FF00",
  pink: "#FF1493",
  orange: "#FF4500",
  blue: "#0080FF",
  purple: "#8000FF",
  red: "#FF0040",
  white: "#FFFFFF",
} as const;

export type NeonColor = keyof typeof neonColors;
