/**
 * Press Micro-Interaction
 * Subtle press feedback animations
 */

import {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
  runOnJS,
} from "react-native-reanimated";
import { useCallback } from "react";
import { jukeboxSprings } from "../shared/springs";
import { jukeboxDurations } from "../shared/durations";
import type { PressAnimationConfig } from "../../types/animations";

export interface PressConfig extends Partial<PressAnimationConfig> {
  /** Scale when pressed */
  pressedScale?: number;
  /** Opacity when pressed */
  pressedOpacity?: number;
  /** Use spring animation (vs timing) */
  useSpring?: boolean;
  /** Callback on press start */
  onPressIn?: () => void;
  /** Callback on press end */
  onPressOut?: () => void;
}

export interface PressReturn {
  /** Whether currently pressed */
  isPressed: { value: boolean };
  /** Animated scale value */
  scale: { value: number };
  /** Animated opacity value */
  opacity: { value: number };
  /** Combined animated style */
  animatedStyle: {
    transform: { scale: number }[];
    opacity: number;
  };
  /** Handle press in */
  handlePressIn: () => void;
  /** Handle press out */
  handlePressOut: () => void;
}

/**
 * Hook for press micro-interaction
 */
export function usePressAnimation(config: PressConfig = {}): PressReturn {
  const {
    pressedScale = 0.95,
    pressedOpacity = 0.9,
    useSpring: useSpringAnimation = true,
    onPressIn,
    onPressOut,
  } = config;

  const isPressed = useSharedValue(false);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const handlePressIn = useCallback(() => {
    "worklet";
    isPressed.value = true;

    if (useSpringAnimation) {
      scale.value = withSpring(pressedScale, jukeboxSprings.buttonPress);
    } else {
      scale.value = withTiming(pressedScale, {
        duration: jukeboxDurations.buttonPress,
      });
    }

    opacity.value = withTiming(pressedOpacity, {
      duration: jukeboxDurations.buttonPress,
    });

    if (onPressIn) {
      runOnJS(onPressIn)();
    }
  }, [
    scale,
    opacity,
    isPressed,
    pressedScale,
    pressedOpacity,
    useSpringAnimation,
    onPressIn,
  ]);

  const handlePressOut = useCallback(() => {
    "worklet";
    isPressed.value = false;

    if (useSpringAnimation) {
      scale.value = withSpring(1, jukeboxSprings.buttonRelease);
    } else {
      scale.value = withTiming(1, {
        duration: jukeboxDurations.buttonRelease,
      });
    }

    opacity.value = withTiming(1, {
      duration: jukeboxDurations.buttonRelease,
    });

    if (onPressOut) {
      runOnJS(onPressOut)();
    }
  }, [scale, opacity, isPressed, useSpringAnimation, onPressOut]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return {
    isPressed,
    scale,
    opacity,
    animatedStyle,
    handlePressIn,
    handlePressOut,
  };
}

/**
 * Create a bounce effect on press
 */
export function useBouncePress(config: { bounceScale?: number } = {}) {
  const { bounceScale = 1.1 } = config;
  const scale = useSharedValue(1);

  const bounce = useCallback(() => {
    "worklet";
    scale.value = withSequence(
      withSpring(bounceScale, jukeboxSprings.buttonPress),
      withSpring(1, jukeboxSprings.buttonRelease),
    );
  }, [scale, bounceScale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return {
    scale,
    bounce,
    animatedStyle,
  };
}

/**
 * Press animation presets
 */
export const pressPresets = {
  /** Subtle, minimal press */
  subtle: {
    pressedScale: 0.98,
    pressedOpacity: 0.95,
    useSpring: true,
  },

  /** Standard press */
  standard: {
    pressedScale: 0.95,
    pressedOpacity: 0.9,
    useSpring: true,
  },

  /** Deep, dramatic press */
  deep: {
    pressedScale: 0.9,
    pressedOpacity: 0.8,
    useSpring: true,
  },

  /** Bouncy press */
  bouncy: {
    pressedScale: 0.92,
    pressedOpacity: 1,
    useSpring: true,
  },

  /** Flat, no spring */
  flat: {
    pressedScale: 0.95,
    pressedOpacity: 0.85,
    useSpring: false,
  },
} as const;
