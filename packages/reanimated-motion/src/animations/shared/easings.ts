/**
 * Easing Functions
 * Custom easing functions for animations
 */

import { Easing } from "react-native-reanimated";

/**
 * Standard easing presets
 */
export const easings = {
  // Linear
  linear: Easing.linear,

  // Ease
  ease: Easing.ease,
  easeIn: Easing.in(Easing.ease),
  easeOut: Easing.out(Easing.ease),
  easeInOut: Easing.inOut(Easing.ease),

  // Quad
  quadIn: Easing.in(Easing.quad),
  quadOut: Easing.out(Easing.quad),
  quadInOut: Easing.inOut(Easing.quad),

  // Cubic
  cubicIn: Easing.in(Easing.cubic),
  cubicOut: Easing.out(Easing.cubic),
  cubicInOut: Easing.inOut(Easing.cubic),

  // Quart
  quartIn: Easing.in(Easing.poly(4)),
  quartOut: Easing.out(Easing.poly(4)),
  quartInOut: Easing.inOut(Easing.poly(4)),

  // Quint
  quintIn: Easing.in(Easing.poly(5)),
  quintOut: Easing.out(Easing.poly(5)),
  quintInOut: Easing.inOut(Easing.poly(5)),

  // Sine
  sineIn: Easing.in(Easing.sin),
  sineOut: Easing.out(Easing.sin),
  sineInOut: Easing.inOut(Easing.sin),

  // Expo
  expoIn: Easing.in(Easing.exp),
  expoOut: Easing.out(Easing.exp),
  expoInOut: Easing.inOut(Easing.exp),

  // Circ
  circIn: Easing.in(Easing.circle),
  circOut: Easing.out(Easing.circle),
  circInOut: Easing.inOut(Easing.circle),

  // Back
  backIn: Easing.in(Easing.back(1.7)),
  backOut: Easing.out(Easing.back(1.7)),
  backInOut: Easing.inOut(Easing.back(1.7)),

  // Elastic
  elasticIn: Easing.in(Easing.elastic(1)),
  elasticOut: Easing.out(Easing.elastic(1)),
  elasticInOut: Easing.inOut(Easing.elastic(1)),

  // Bounce
  bounceIn: Easing.in(Easing.bounce),
  bounceOut: Easing.out(Easing.bounce),
  bounceInOut: Easing.inOut(Easing.bounce),
} as const;

/**
 * Jukebox-specific easings
 */
export const jukeboxEasings = {
  /** Smooth vinyl rotation feel */
  vinylStart: Easing.bezier(0.4, 0.0, 0.2, 1),
  vinylStop: Easing.bezier(0.0, 0.0, 0.2, 1),

  /** Neon flicker */
  neonFlicker: Easing.bezier(0.25, 0.1, 0.25, 1),

  /** Button press */
  buttonPress: Easing.bezier(0.25, 0.46, 0.45, 0.94),
  buttonRelease: Easing.bezier(0.165, 0.84, 0.44, 1),

  /** Screen transitions */
  screenEnter: Easing.bezier(0.0, 0.0, 0.2, 1),
  screenExit: Easing.bezier(0.4, 0.0, 1, 1),

  /** List animations */
  listItemEnter: Easing.bezier(0.4, 0.0, 0.2, 1),

  /** Micro-interactions */
  microBounce: Easing.bezier(0.68, -0.55, 0.265, 1.55),
} as const;

/**
 * Create a custom bezier easing
 */
export function createBezierEasing(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
) {
  return Easing.bezier(x1, y1, x2, y2);
}

export type EasingName = keyof typeof easings;
export type JukeboxEasingName = keyof typeof jukeboxEasings;
