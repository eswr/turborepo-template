# Vinyl Player Animation Implementation Notes

This document contains technical notes for implementing the Jukebox vinyl player animations.

## Core Animations

### 1. Vinyl Rotation

The vinyl record should rotate continuously when playing, mimicking real vinyl playback.

**Key specifications:**

- 33.33 RPM for LP records
- 45 RPM for singles
- Smooth start/stop with momentum

**Implementation:**

```typescript
import { useVinylRotation } from '@jukebox/reanimated-motion';

// In component:
const { animatedStyle } = useVinylRotation(isPlaying, {
  rpm: 33.33,
  initialAngle: 0,
});

// Apply to vinyl view:
<Animated.View style={[styles.vinyl, animatedStyle]}>
  {/* Vinyl content */}
</Animated.View>
```

**Important details:**

- Use `Easing.linear` for constant rotation speed
- Calculate duration: `(60 / rpm) * 1000` ms per rotation
- Use `withRepeat(-1, false)` for infinite loop
- Preserve rotation angle when pausing (don't reset to 0)

### 2. Scratch Gesture

DJ-style scratch effect when user drags on the vinyl.

**Behavior:**

- Horizontal drag rotates vinyl forward/backward
- Affects audio playback rate and direction
- Springs back to normal rotation when released
- Provides haptic feedback

**Implementation:**

```typescript
import { useVinylScratch } from '@jukebox/reanimated-motion';

const { gesture, animatedStyle } = useVinylScratch({
  sensitivity: 0.5,      // Degrees per pixel
  maxDelta: 45,          // Max rotation change
  haptics: true,
  onScratch: (velocity) => {
    // Adjust audio playback
    audioRef.current?.setPlaybackRate(calculateRate(velocity));
  },
});

// Wrap with GestureDetector:
<GestureDetector gesture={gesture}>
  <Animated.View style={animatedStyle}>
    <Vinyl />
  </Animated.View>
</GestureDetector>
```

### 3. Wobble Effect

Subtle 3D wobble that adds realism to the spinning vinyl.

**Specifications:**

- X and Y rotation oscillate independently
- Phase offset between axes for natural feel
- Intensity should be subtle (1-3 degrees max)
- Faster wobble for more energetic tracks

**Implementation:**

```typescript
import { useVinylWobble } from "@jukebox/reanimated-motion";

const { animatedStyle } = useVinylWobble({
  intensity: 0.5, // 0-1 scale
  speed: 3000, // ms per cycle
  enabled: isPlaying,
});
```

## Visual Details

### Vinyl Appearance

```
┌─────────────────────┐
│         ○○○○        │  <- Grooves (concentric circles)
│       ○○○○○○        │
│     ○○┌─────┐○○     │
│    ○○ │Label│ ○○    │  <- Center label (album art)
│     ○○└─────┘○○     │
│       ○○○○○○        │
│         ○○○○        │
└─────────────────────┘
```

**Sizing:**

- Total diameter: 200px (default, configurable)
- Label diameter: ~35% of total
- Grooves: 8-10 concentric rings between label and edge
- Center hole: ~10% of label diameter

**Colors:**

- Vinyl base: `#1a1a1a` (near black)
- Grooves: `rgba(255, 255, 255, 0.05)` (subtle shine)
- Label: Album art or `#333` fallback
- Center hole: `#1a1a1a`

### Reflection/Shine

Add subtle shine effect to simulate light reflection:

```typescript
// Using linear gradient overlay
const shineStyle = {
  position: "absolute",
  width: "100%",
  height: "100%",
  background:
    "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%)",
  borderRadius: "50%",
};
```

## Audio Integration

### Scratch Effect on Audio

When scratching, audio should:

1. Change playback rate based on scratch velocity
2. Reverse direction if scratching backward
3. Smoothly return to normal when released

```typescript
function calculateScratchParams(velocity: number) {
  const normalizedVelocity = velocity / 1000;
  return {
    playbackRate: Math.abs(normalizedVelocity) * 2,
    direction: velocity > 0 ? "forward" : "backward",
  };
}
```

### Play/Pause Transitions

**Play:**

1. Start rotation with spin-up animation (800ms)
2. Begin wobble effect
3. Resume audio from last position

**Pause:**

1. Decelerate rotation over 1200ms
2. Stop wobble
3. Pause audio
4. Keep vinyl at current angle (don't reset)

## Performance Considerations

### UI Thread Animations

All vinyl animations MUST run on the UI thread:

```typescript
// Good - runs on UI thread
const rotation = useSharedValue(0);
const animatedStyle = useAnimatedStyle(() => ({
  transform: [{ rotateZ: `${rotation.value}deg` }],
}));

// Bad - involves JS thread
const [angle, setAngle] = useState(0);
useEffect(() => {
  const interval = setInterval(() => {
    setAngle((a) => a + 1); // JS thread!
  }, 16);
}, []);
```

### Gesture Handler Performance

- Use `Gesture.Pan()` from gesture-handler v2
- Avoid `runOnJS` in gesture callbacks unless necessary
- Batch haptic feedback calls

### Memory Considerations

- Use `cancelAnimation()` when component unmounts
- Clean up gesture handlers properly
- Don't create new animated styles in render

## Accessibility

### Reduced Motion

Respect user's reduced motion preference:

```typescript
import { useReducedMotion } from "react-native-reanimated";

const reducedMotion = useReducedMotion();

const { animatedStyle } = useVinylRotation(isPlaying && !reducedMotion, {
  rpm: 33.33,
});
```

### Screen Reader

```typescript
<Animated.View
  accessible={true}
  accessibilityLabel={isPlaying ? "Playing vinyl record" : "Paused vinyl record"}
  accessibilityRole="image"
  accessibilityState={{ busy: isPlaying }}
>
```

## Testing

### E2E Test IDs

```typescript
<Vinyl
  testID="vinyl-player"
  // Sub-elements:
  // vinyl-player-disc
  // vinyl-player-label
  // vinyl-player-center-hole
/>
```

### Animation Testing

```typescript
// Detox can't directly test animations, but can verify:
it("should show vinyl rotating when playing", async () => {
  await element(by.id("play-button")).tap();
  await expect(element(by.id("vinyl-player"))).toBeVisible();
  // Verify play state through UI indicators
});
```

## Common Issues

### "Animation not smooth"

1. Verify `'worklet'` directive is present
2. Check no JS thread callbacks in animation
3. Ensure `useAnimatedStyle` is used
4. Check for re-renders during animation

### "Gesture not responding"

1. Verify `GestureHandlerRootView` wraps app
2. Check gesture is attached via `GestureDetector`
3. Ensure gesture area is touchable (not blocked)
4. Check `hitSlop` if touch area is small

### "Vinyl jumps when pausing"

1. Don't reset rotation to 0 on pause
2. Use `cancelAnimation()` before stopping
3. Store current angle and resume from there

### "Wobble causes jank"

1. Use perspective transform: `{ perspective: 1000 }`
2. Reduce wobble intensity
3. Ensure transform-origin is centered
