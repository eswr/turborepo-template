/**
 * Spring Configurations
 * Pre-tuned spring presets for different animation feels
 */

import type { SpringConfig } from "../../types/animations";

/**
 * Standard spring presets
 */
export const springs: Record<string, SpringConfig> = {
  /** Default balanced spring */
  default: {
    damping: 15,
    mass: 1,
    stiffness: 150,
  },

  /** Gentle, slow spring */
  gentle: {
    damping: 20,
    mass: 1,
    stiffness: 100,
  },

  /** Wobbly, bouncy spring */
  wobbly: {
    damping: 10,
    mass: 1,
    stiffness: 180,
  },

  /** Stiff, snappy spring */
  stiff: {
    damping: 20,
    mass: 0.8,
    stiffness: 300,
  },

  /** Slow, heavy spring */
  slow: {
    damping: 25,
    mass: 1.5,
    stiffness: 100,
  },

  /** Very bouncy spring */
  bouncy: {
    damping: 8,
    mass: 1,
    stiffness: 200,
  },

  /** No bounce, critically damped */
  noBounce: {
    damping: 26,
    mass: 1,
    stiffness: 170,
    overshootClamping: true,
  },
} as const;

/**
 * Jukebox-specific springs
 */
export const jukeboxSprings: Record<string, SpringConfig> = {
  /** Vinyl rotation feel - smooth start/stop */
  vinyl: {
    damping: 30,
    mass: 2,
    stiffness: 80,
  },

  /** Vinyl wobble - subtle oscillation */
  vinylWobble: {
    damping: 6,
    mass: 0.5,
    stiffness: 120,
  },

  /** Button press - quick, responsive */
  buttonPress: {
    damping: 15,
    mass: 0.8,
    stiffness: 400,
    overshootClamping: true,
  },

  /** Button release - bouncy feedback */
  buttonRelease: {
    damping: 12,
    mass: 0.9,
    stiffness: 350,
  },

  /** Card flip animation */
  cardFlip: {
    damping: 18,
    mass: 1,
    stiffness: 200,
  },

  /** Pull to refresh */
  pullToRefresh: {
    damping: 20,
    mass: 1.2,
    stiffness: 150,
  },

  /** Modal presentation */
  modalPresent: {
    damping: 25,
    mass: 1,
    stiffness: 250,
  },

  /** Modal dismiss */
  modalDismiss: {
    damping: 20,
    mass: 1,
    stiffness: 300,
    overshootClamping: true,
  },

  /** Gesture release - natural feel */
  gestureRelease: {
    damping: 15,
    mass: 1,
    stiffness: 200,
  },

  /** Neon pulse */
  neonPulse: {
    damping: 10,
    mass: 0.8,
    stiffness: 100,
  },

  /** List item enter */
  listItemEnter: {
    damping: 18,
    mass: 1,
    stiffness: 250,
  },
} as const;

/**
 * Create a custom spring configuration
 */
export function createSpring(
  stiffness: number,
  damping: number,
  mass: number = 1,
): SpringConfig {
  return {
    stiffness,
    damping,
    mass,
  };
}

/**
 * Calculate critical damping for a given stiffness and mass
 * Useful for creating springs with no overshoot
 */
export function criticalDamping(stiffness: number, mass: number = 1): number {
  return 2 * Math.sqrt(stiffness * mass);
}

export type SpringName = keyof typeof springs;
export type JukeboxSpringName = keyof typeof jukeboxSprings;
