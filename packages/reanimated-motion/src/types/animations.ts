/**
 * Animation Types
 * Type definitions for animation configurations
 */

import type { SharedValue } from "react-native-reanimated";

export interface SpringConfig {
  damping: number;
  mass: number;
  stiffness: number;
  overshootClamping?: boolean;
  restDisplacementThreshold?: number;
  restSpeedThreshold?: number;
}

export interface TimingConfig {
  duration: number;
  easing?: (t: number) => number;
}

export interface AnimationConfig {
  type: "spring" | "timing";
  spring?: SpringConfig;
  timing?: TimingConfig;
}

export interface VinylAnimationConfig {
  /** Rotation speed in RPM (33.33 or 45) */
  rpm: 33.33 | 45;
  /** Size of the vinyl in pixels */
  size: number;
  /** Whether the vinyl is currently playing */
  isPlaying: boolean;
  /** Enable scratch gesture */
  scratchEnabled?: boolean;
  /** Wobble effect intensity (0-1) */
  wobbleIntensity?: number;
}

export interface NeonAnimationConfig {
  /** Glow color */
  color: string;
  /** Pulse speed: 'slow' | 'medium' | 'fast' */
  pulseSpeed: "slow" | "medium" | "fast";
  /** Glow intensity (0-1) */
  intensity: number;
  /** Enable flicker effect */
  flicker?: boolean;
}

export interface PressAnimationConfig {
  /** Scale when pressed (default: 0.95) */
  pressedScale: number;
  /** Duration of press animation in ms */
  duration: number;
  /** Use haptic feedback */
  haptics?: boolean;
}

export interface TransitionConfig {
  /** Type of transition */
  type:
    | "fade"
    | "slide"
    | "scale"
    | "slideUp"
    | "slideDown"
    | "slideLeft"
    | "slideRight";
  /** Duration in ms */
  duration: number;
  /** Delay before starting */
  delay?: number;
  /** Animation config override */
  animation?: AnimationConfig;
}

export interface StaggerConfig {
  /** Delay between each item in ms */
  staggerDelay: number;
  /** Base duration for each item */
  duration: number;
  /** Animation type */
  type: "fade" | "slide" | "scale";
}

export type EasingFunction = (t: number) => number;

export interface AnimatedValue<T> {
  value: SharedValue<T>;
  set: (newValue: T) => void;
  animate: (toValue: T, config?: AnimationConfig) => void;
}

export interface GestureState {
  isActive: boolean;
  startX: number;
  startY: number;
  translationX: number;
  translationY: number;
  velocityX: number;
  velocityY: number;
}
