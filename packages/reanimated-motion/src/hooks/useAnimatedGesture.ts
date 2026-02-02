/**
 * Animated Gesture Hook
 * Combines gesture handling with Reanimated
 */

import {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import { Gesture } from "react-native-gesture-handler";
import { useCallback } from "react";
import { jukeboxSprings } from "../animations/shared/springs";
import type { GestureState } from "../types/animations";

export interface AnimatedGestureConfig {
  /** Enable horizontal panning */
  horizontal?: boolean;
  /** Enable vertical panning */
  vertical?: boolean;
  /** Maximum pan distance */
  maxDistance?: number;
  /** Resistance factor at boundaries */
  resistance?: number;
  /** Callback on gesture start */
  onStart?: () => void;
  /** Callback on gesture update */
  onUpdate?: (state: GestureState) => void;
  /** Callback on gesture end */
  onEnd?: (state: GestureState) => void;
  /** Velocity threshold for swipe detection */
  swipeVelocity?: number;
  /** Callback when swipe detected */
  onSwipe?: (direction: "left" | "right" | "up" | "down") => void;
}

export interface AnimatedGestureReturn {
  /** Pan gesture handler */
  gesture: ReturnType<typeof Gesture.Pan>;
  /** Current X translation */
  translateX: { value: number };
  /** Current Y translation */
  translateY: { value: number };
  /** Current gesture state */
  gestureState: { value: GestureState };
  /** Animated style with transforms */
  animatedStyle: {
    transform: ({ translateX: number } | { translateY: number })[];
  };
  /** Reset position */
  reset: () => void;
}

/**
 * Hook for gesture-driven animations
 */
export function useAnimatedGesture(
  config: AnimatedGestureConfig = {},
): AnimatedGestureReturn {
  const {
    horizontal = true,
    vertical = true,
    maxDistance = Infinity,
    resistance = 0.5,
    onStart,
    onUpdate,
    onEnd,
    swipeVelocity = 500,
    onSwipe,
  } = config;

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const gestureState = useSharedValue<GestureState>({
    isActive: false,
    startX: 0,
    startY: 0,
    translationX: 0,
    translationY: 0,
    velocityX: 0,
    velocityY: 0,
  });

  const applyResistance = (value: number, max: number): number => {
    "worklet";
    if (Math.abs(value) <= max) return value;

    const overflow = Math.abs(value) - max;
    const resistedOverflow = overflow * resistance;
    return Math.sign(value) * (max + resistedOverflow);
  };

  const handleStart = useCallback(() => {
    if (onStart) {
      runOnJS(onStart)();
    }
  }, [onStart]);

  const handleUpdate = useCallback(
    (state: GestureState) => {
      if (onUpdate) {
        runOnJS(onUpdate)(state);
      }
    },
    [onUpdate],
  );

  const handleEnd = useCallback(
    (state: GestureState) => {
      if (onEnd) {
        runOnJS(onEnd)(state);
      }
    },
    [onEnd],
  );

  const handleSwipe = useCallback(
    (direction: "left" | "right" | "up" | "down") => {
      if (onSwipe) {
        runOnJS(onSwipe)(direction);
      }
    },
    [onSwipe],
  );

  const gesture = Gesture.Pan()
    .onStart((event) => {
      gestureState.value = {
        isActive: true,
        startX: translateX.value,
        startY: translateY.value,
        translationX: 0,
        translationY: 0,
        velocityX: 0,
        velocityY: 0,
      };

      runOnJS(handleStart)();
    })
    .onUpdate((event) => {
      const newState: GestureState = {
        isActive: true,
        startX: gestureState.value.startX,
        startY: gestureState.value.startY,
        translationX: event.translationX,
        translationY: event.translationY,
        velocityX: event.velocityX,
        velocityY: event.velocityY,
      };
      gestureState.value = newState;

      if (horizontal) {
        const targetX = gestureState.value.startX + event.translationX;
        translateX.value = applyResistance(targetX, maxDistance);
      }

      if (vertical) {
        const targetY = gestureState.value.startY + event.translationY;
        translateY.value = applyResistance(targetY, maxDistance);
      }

      runOnJS(handleUpdate)(newState);
    })
    .onEnd((event) => {
      const endState: GestureState = {
        isActive: false,
        startX: gestureState.value.startX,
        startY: gestureState.value.startY,
        translationX: event.translationX,
        translationY: event.translationY,
        velocityX: event.velocityX,
        velocityY: event.velocityY,
      };
      gestureState.value = endState;

      // Detect swipe direction
      if (
        Math.abs(event.velocityX) > swipeVelocity ||
        Math.abs(event.velocityY) > swipeVelocity
      ) {
        if (Math.abs(event.velocityX) > Math.abs(event.velocityY)) {
          // Horizontal swipe
          runOnJS(handleSwipe)(event.velocityX > 0 ? "right" : "left");
        } else {
          // Vertical swipe
          runOnJS(handleSwipe)(event.velocityY > 0 ? "down" : "up");
        }
      }

      // Spring back to origin unless overridden
      translateX.value = withSpring(0, jukeboxSprings.gestureRelease);
      translateY.value = withSpring(0, jukeboxSprings.gestureRelease);

      runOnJS(handleEnd)(endState);
    });

  const reset = useCallback(() => {
    "worklet";
    translateX.value = withSpring(0, jukeboxSprings.gestureRelease);
    translateY.value = withSpring(0, jukeboxSprings.gestureRelease);
  }, [translateX, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return {
    gesture,
    translateX,
    translateY,
    gestureState,
    animatedStyle,
    reset,
  };
}

/**
 * Simplified drag hook
 */
export function useDrag(
  config: {
    onDragEnd?: (x: number, y: number) => void;
    bounds?: { minX?: number; maxX?: number; minY?: number; maxY?: number };
  } = {},
) {
  const { onDragEnd, bounds } = config;

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);

  const gesture = Gesture.Pan()
    .onStart(() => {
      offsetX.value = translateX.value;
      offsetY.value = translateY.value;
    })
    .onUpdate((event) => {
      let newX = offsetX.value + event.translationX;
      let newY = offsetY.value + event.translationY;

      // Apply bounds
      if (bounds) {
        if (bounds.minX !== undefined) newX = Math.max(bounds.minX, newX);
        if (bounds.maxX !== undefined) newX = Math.min(bounds.maxX, newX);
        if (bounds.minY !== undefined) newY = Math.max(bounds.minY, newY);
        if (bounds.maxY !== undefined) newY = Math.min(bounds.maxY, newY);
      }

      translateX.value = newX;
      translateY.value = newY;
    })
    .onEnd(() => {
      if (onDragEnd) {
        runOnJS(onDragEnd)(translateX.value, translateY.value);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return {
    gesture,
    animatedStyle,
    translateX,
    translateY,
  };
}
