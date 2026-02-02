/**
 * Entrance Animations
 * Animations for elements entering the screen
 */

import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { useEffect } from "react";
import { durations, jukeboxDurations } from "../shared/durations";
import { jukeboxEasings } from "../shared/easings";
import { springs } from "../shared/springs";
import type { TransitionConfig } from "../../types/animations";

export interface EntranceConfig {
  /** Type of entrance animation */
  type?:
    | "fade"
    | "slideUp"
    | "slideDown"
    | "slideLeft"
    | "slideRight"
    | "scale"
    | "zoom";
  /** Duration in ms */
  duration?: number;
  /** Delay before starting */
  delay?: number;
  /** Use spring animation */
  useSpring?: boolean;
  /** Initial offset for slide animations */
  offset?: number;
  /** Auto-trigger on mount */
  autoTrigger?: boolean;
}

export interface EntranceReturn {
  /** Trigger entrance animation */
  enter: () => void;
  /** Reset to initial state */
  reset: () => void;
  /** Whether animation has completed */
  hasEntered: { value: boolean };
  /** Animated style */
  animatedStyle: Record<string, unknown>;
}

/**
 * Hook for entrance animations
 */
export function useEntranceAnimation(
  config: EntranceConfig = {},
): EntranceReturn {
  const {
    type = "fade",
    duration = durations.medium,
    delay = 0,
    useSpring: useSpringAnimation = false,
    offset = 50,
    autoTrigger = true,
  } = config;

  const opacity = useSharedValue(0);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const hasEntered = useSharedValue(false);

  // Set initial values based on type
  const setInitialValues = () => {
    "worklet";
    opacity.value = type === "scale" || type === "zoom" ? 1 : 0;

    switch (type) {
      case "slideUp":
        translateY.value = offset;
        break;
      case "slideDown":
        translateY.value = -offset;
        break;
      case "slideLeft":
        translateX.value = offset;
        break;
      case "slideRight":
        translateX.value = -offset;
        break;
      case "scale":
        scale.value = 0.8;
        break;
      case "zoom":
        scale.value = 0;
        break;
    }
  };

  const enter = () => {
    "worklet";
    const animation = useSpringAnimation
      ? (value: number) => withSpring(value, springs.default)
      : (value: number) =>
          withTiming(value, {
            duration,
            easing: jukeboxEasings.screenEnter,
          });

    const delayedAnimation = (value: number) =>
      delay > 0 ? withDelay(delay, animation(value)) : animation(value);

    opacity.value = delayedAnimation(1);
    translateX.value = delayedAnimation(0);
    translateY.value = delayedAnimation(0);
    scale.value = delayedAnimation(1);

    hasEntered.value = true;
  };

  const reset = () => {
    "worklet";
    hasEntered.value = false;
    setInitialValues();
  };

  useEffect(() => {
    setInitialValues();
    if (autoTrigger) {
      // Small delay to ensure initial values are set
      setTimeout(enter, 10);
    }
  }, [autoTrigger, type, offset]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return {
    enter,
    reset,
    hasEntered,
    animatedStyle,
  };
}

/**
 * Hook for staggered list entrance
 */
export function useStaggeredEntrance(
  itemCount: number,
  config: {
    staggerDelay?: number;
    duration?: number;
    type?: "fade" | "slideUp" | "scale";
  } = {},
) {
  const {
    staggerDelay = jukeboxDurations.listStaggerDelay,
    duration = durations.medium,
    type = "slideUp",
  } = config;

  const getItemStyle = (index: number) => {
    const opacity = useSharedValue(0);
    const translateY = useSharedValue(type === "slideUp" ? 20 : 0);
    const scale = useSharedValue(type === "scale" ? 0.9 : 1);

    useEffect(() => {
      const delay = index * staggerDelay;

      opacity.value = withDelay(
        delay,
        withTiming(1, { duration, easing: jukeboxEasings.listItemEnter }),
      );

      if (type === "slideUp") {
        translateY.value = withDelay(
          delay,
          withTiming(0, { duration, easing: jukeboxEasings.listItemEnter }),
        );
      }

      if (type === "scale") {
        scale.value = withDelay(
          delay,
          withTiming(1, { duration, easing: jukeboxEasings.listItemEnter }),
        );
      }
    }, [index]);

    return useAnimatedStyle(() => ({
      opacity: opacity.value,
      transform: [{ translateY: translateY.value }, { scale: scale.value }],
    }));
  };

  return { getItemStyle };
}

/**
 * Entrance presets
 */
export const entrancePresets = {
  /** Quick fade in */
  fade: {
    type: "fade" as const,
    duration: durations.fast,
  },

  /** Slide up from bottom */
  slideUp: {
    type: "slideUp" as const,
    duration: durations.medium,
    offset: 50,
  },

  /** Slide down from top */
  slideDown: {
    type: "slideDown" as const,
    duration: durations.medium,
    offset: 50,
  },

  /** Scale in */
  scale: {
    type: "scale" as const,
    duration: durations.medium,
    useSpring: true,
  },

  /** Zoom from nothing */
  zoom: {
    type: "zoom" as const,
    duration: durations.slow,
    useSpring: true,
  },

  /** Modal entrance */
  modal: {
    type: "slideUp" as const,
    duration: jukeboxDurations.modalPresent,
    offset: 100,
    useSpring: true,
  },
} as const;
