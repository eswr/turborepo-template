/**
 * Reanimated Motion
 *
 * Performance-optimized animation recipes for React Native.
 * Includes Jukebox-specific animations: vinyl rotation, neon effects,
 * and gesture-driven interactions.
 *
 * @example
 * ```typescript
 * import { Vinyl, useNeonPulse, usePressAnimation } from '@jukebox/reanimated-motion';
 *
 * // Animated vinyl record
 * <Vinyl
 *   source={albumArt}
 *   isPlaying={isPlaying}
 *   scratchEnabled
 *   onScratch={handleScratch}
 * />
 *
 * // Neon pulse effect
 * const { glowStyle } = useNeonPulse({ color: '#00FFFF', speed: 'medium' });
 *
 * // Press animation
 * const { animatedStyle, handlePressIn, handlePressOut } = usePressAnimation();
 * ```
 */

// Types
export * from "./types";

// Animation presets
export * from "./animations/shared";
export * from "./animations/vinyl";
export * from "./animations/neon";
export * from "./animations/interactions";
export * from "./animations/transitions";

// Hooks
export * from "./hooks";

// Components
export * from "./components";
