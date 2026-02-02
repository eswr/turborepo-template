/**
 * Vinyl Rotation Loop
 * Continuous rotation animation for vinyl records
 */

import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  cancelAnimation,
  Easing,
  runOnJS,
} from "react-native-reanimated";
import { useEffect, useCallback } from "react";
import { jukeboxDurations } from "../shared/durations";
import { jukeboxEasings } from "../shared/easings";

export interface VinylRotationConfig {
  /** RPM: 33.33 (LP) or 45 (Single) */
  rpm?: 33.33 | 45;
  /** Initial rotation angle */
  initialAngle?: number;
}

export interface VinylRotationReturn {
  /** Current rotation angle (shared value) */
  rotation: { value: number };
  /** Animated style to apply to the vinyl */
  animatedStyle: { transform: { rotateZ: string }[] };
  /** Start the rotation */
  start: () => void;
  /** Stop the rotation */
  stop: () => void;
  /** Check if currently rotating */
  isRotating: boolean;
}

/**
 * Calculate rotation duration for one full rotation based on RPM
 */
function calculateRotationDuration(rpm: number): number {
  // One rotation = 360 degrees
  // Duration = (60 / rpm) * 1000 ms
  return (60 / rpm) * 1000;
}

/**
 * Hook for vinyl rotation animation
 */
export function useVinylRotation(
  isPlaying: boolean,
  config: VinylRotationConfig = {},
): VinylRotationReturn {
  const { rpm = 33.33, initialAngle = 0 } = config;

  const rotation = useSharedValue(initialAngle);
  const isRotating = useSharedValue(false);

  const rotationDuration = calculateRotationDuration(rpm);

  const start = useCallback(() => {
    "worklet";
    isRotating.value = true;

    // Calculate remaining rotation to complete current revolution
    const currentAngle = rotation.value % 360;
    const remainingAngle = 360 - currentAngle;
    const remainingDuration = (remainingAngle / 360) * rotationDuration;

    // First complete the current rotation, then loop
    rotation.value = withTiming(
      rotation.value + remainingAngle,
      {
        duration: remainingDuration,
        easing: Easing.linear,
      },
      (finished) => {
        if (finished && isRotating.value) {
          // Continue with infinite loop
          rotation.value = withRepeat(
            withTiming(rotation.value + 360, {
              duration: rotationDuration,
              easing: Easing.linear,
            }),
            -1, // Infinite
            false, // Don't reverse
          );
        }
      },
    );
  }, [rotation, rotationDuration, isRotating]);

  const stop = useCallback(() => {
    "worklet";
    isRotating.value = false;

    // Smoothly decelerate to a stop
    const currentRotation = rotation.value;
    cancelAnimation(rotation);

    // Add a small "coast" animation
    rotation.value = withTiming(
      currentRotation + 30, // Coast 30 more degrees
      {
        duration: jukeboxDurations.vinylSpinDown,
        easing: jukeboxEasings.vinylStop,
      },
    );
  }, [rotation, isRotating]);

  // React to isPlaying changes
  useEffect(() => {
    if (isPlaying) {
      start();
    } else {
      stop();
    }
  }, [isPlaying, start, stop]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotateZ: `${rotation.value}deg` }],
    };
  });

  return {
    rotation,
    animatedStyle,
    start,
    stop,
    isRotating: isRotating.value,
  };
}

/**
 * Create a standalone rotation animation (for use without hook)
 */
export function createVinylRotation(rpm: 33.33 | 45 = 33.33) {
  const duration = calculateRotationDuration(rpm);

  return {
    /** Animation for starting rotation */
    startAnimation: (currentValue: number) =>
      withRepeat(
        withTiming(currentValue + 360, {
          duration,
          easing: Easing.linear,
        }),
        -1,
        false,
      ),

    /** Animation for stopping rotation */
    stopAnimation: (currentValue: number) =>
      withTiming(currentValue + 30, {
        duration: jukeboxDurations.vinylSpinDown,
        easing: jukeboxEasings.vinylStop,
      }),

    /** Duration for one full rotation */
    rotationDuration: duration,
  };
}
