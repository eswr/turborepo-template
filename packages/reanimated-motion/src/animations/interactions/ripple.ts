/**
 * Ripple Effect Animation
 * Material Design-style touch ripple
 */

import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
  Easing,
} from "react-native-reanimated";
import { useCallback, useState } from "react";
import { durations } from "../shared/durations";

export interface RippleConfig {
  /** Ripple color */
  color?: string;
  /** Ripple duration in ms */
  duration?: number;
  /** Maximum scale of ripple */
  maxScale?: number;
  /** Final opacity of ripple */
  finalOpacity?: number;
  /** Container dimensions for ripple calculation */
  containerSize?: { width: number; height: number };
}

export interface RippleState {
  x: number;
  y: number;
  key: number;
}

export interface RippleReturn {
  /** Current ripples */
  ripples: RippleState[];
  /** Trigger a ripple at position */
  triggerRipple: (x: number, y: number) => void;
  /** Remove a ripple by key */
  removeRipple: (key: number) => void;
  /** Get animated style for a ripple */
  getRippleStyle: (ripple: RippleState) => {
    scale: { value: number };
    opacity: { value: number };
    animatedStyle: Record<string, unknown>;
  };
}

/**
 * Hook for managing ripple effects
 */
export function useRipple(config: RippleConfig = {}): RippleReturn {
  const {
    color = "rgba(255, 255, 255, 0.3)",
    duration = durations.medium,
    maxScale = 2,
    finalOpacity = 0,
  } = config;

  const [ripples, setRipples] = useState<RippleState[]>([]);
  let rippleKey = 0;

  const triggerRipple = useCallback(
    (x: number, y: number) => {
      const newRipple: RippleState = {
        x,
        y,
        key: ++rippleKey,
      };

      setRipples((prev) => [...prev, newRipple]);

      // Auto-remove after animation
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.key !== newRipple.key));
      }, duration + 100);
    },
    [duration],
  );

  const removeRipple = useCallback((key: number) => {
    setRipples((prev) => prev.filter((r) => r.key !== key));
  }, []);

  const getRippleStyle = useCallback(
    (ripple: RippleState) => {
      const scale = useSharedValue(0);
      const opacity = useSharedValue(0.5);

      // Start animation
      scale.value = withTiming(maxScale, {
        duration,
        easing: Easing.out(Easing.cubic),
      });

      opacity.value = withTiming(finalOpacity, {
        duration,
        easing: Easing.out(Easing.cubic),
      });

      const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
        opacity: opacity.value,
        position: "absolute",
        left: ripple.x,
        top: ripple.y,
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: color,
        marginLeft: -25,
        marginTop: -25,
      }));

      return {
        scale,
        opacity,
        animatedStyle,
      };
    },
    [color, duration, maxScale, finalOpacity],
  );

  return {
    ripples,
    triggerRipple,
    removeRipple,
    getRippleStyle,
  };
}

/**
 * Single ripple animation hook (simpler API)
 */
export function useSingleRipple(config: RippleConfig = {}) {
  const {
    duration = durations.medium,
    maxScale = 2,
    finalOpacity = 0,
  } = config;

  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const positionX = useSharedValue(0);
  const positionY = useSharedValue(0);
  const isActive = useSharedValue(false);

  const trigger = useCallback(
    (x: number, y: number) => {
      "worklet";
      positionX.value = x;
      positionY.value = y;
      isActive.value = true;

      // Reset values
      scale.value = 0;
      opacity.value = 0.5;

      // Animate
      scale.value = withTiming(maxScale, {
        duration,
        easing: Easing.out(Easing.cubic),
      });

      opacity.value = withTiming(
        finalOpacity,
        {
          duration,
          easing: Easing.out(Easing.cubic),
        },
        (finished) => {
          if (finished) {
            isActive.value = false;
          }
        },
      );
    },
    [
      scale,
      opacity,
      positionX,
      positionY,
      isActive,
      duration,
      maxScale,
      finalOpacity,
    ],
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
    position: "absolute",
    left: positionX.value - 25,
    top: positionY.value - 25,
    width: 50,
    height: 50,
    borderRadius: 25,
    display: isActive.value ? "flex" : "none",
  }));

  return {
    trigger,
    animatedStyle,
    isActive,
  };
}

/**
 * Ripple presets
 */
export const ripplePresets = {
  /** Light ripple on dark background */
  light: {
    color: "rgba(255, 255, 255, 0.3)",
    duration: 400,
    maxScale: 2,
  },

  /** Dark ripple on light background */
  dark: {
    color: "rgba(0, 0, 0, 0.1)",
    duration: 400,
    maxScale: 2,
  },

  /** Colored ripple */
  primary: {
    color: "rgba(0, 122, 255, 0.2)",
    duration: 400,
    maxScale: 2.5,
  },

  /** Quick, small ripple */
  quick: {
    color: "rgba(255, 255, 255, 0.4)",
    duration: 250,
    maxScale: 1.5,
  },

  /** Large, slow ripple */
  expansive: {
    color: "rgba(255, 255, 255, 0.2)",
    duration: 600,
    maxScale: 3,
  },
} as const;
