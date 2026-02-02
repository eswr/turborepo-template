/**
 * Duration Constants
 * Standard duration values for animations
 */

/**
 * Standard duration presets in milliseconds
 */
export const durations = {
  /** Instant - for state changes */
  instant: 0,

  /** Ultra fast - for micro-interactions */
  ultraFast: 50,

  /** Fast - for quick feedback */
  fast: 100,

  /** Quick - for small UI changes */
  quick: 150,

  /** Normal - default animation speed */
  normal: 200,

  /** Medium - for moderate transitions */
  medium: 300,

  /** Slow - for prominent animations */
  slow: 400,

  /** Slower - for emphasized animations */
  slower: 500,

  /** Leisurely - for relaxed animations */
  leisurely: 700,

  /** Gentle - for subtle, long animations */
  gentle: 1000,
} as const;

/**
 * Jukebox-specific durations
 */
export const jukeboxDurations = {
  /** Vinyl spin up time */
  vinylSpinUp: 800,

  /** Vinyl spin down time */
  vinylSpinDown: 1200,

  /** Neon pulse cycle */
  neonPulseSlow: 2000,
  neonPulseMedium: 1200,
  neonPulseFast: 600,

  /** Neon flicker */
  neonFlicker: 80,

  /** Button press */
  buttonPress: 100,
  buttonRelease: 200,

  /** Screen transition */
  screenTransition: 350,

  /** Modal animation */
  modalPresent: 400,
  modalDismiss: 300,

  /** List stagger delay */
  listStaggerDelay: 50,

  /** Toast animation */
  toastEnter: 300,
  toastExit: 200,

  /** Loading animation cycle */
  loadingCycle: 1500,
} as const;

/**
 * Calculate stagger delays for a list
 */
export function calculateStaggerDelays(
  itemCount: number,
  baseDelay: number = jukeboxDurations.listStaggerDelay,
  maxDelay: number = 500,
): number[] {
  const delays: number[] = [];

  for (let i = 0; i < itemCount; i++) {
    delays.push(Math.min(i * baseDelay, maxDelay));
  }

  return delays;
}

/**
 * Get appropriate duration based on distance
 * Longer animations for longer distances
 */
export function durationForDistance(
  distance: number,
  minDuration: number = durations.fast,
  maxDuration: number = durations.slow,
): number {
  // Normalize distance to a 0-1 range (assuming max distance of 500px)
  const normalized = Math.min(distance / 500, 1);
  return minDuration + normalized * (maxDuration - minDuration);
}

export type DurationName = keyof typeof durations;
export type JukeboxDurationName = keyof typeof jukeboxDurations;
