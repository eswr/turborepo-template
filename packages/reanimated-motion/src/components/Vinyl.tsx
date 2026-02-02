/**
 * Vinyl Component
 * Animated vinyl record with rotation and scratch support
 */

import React from "react";
import { View, Image, StyleSheet, ImageSourcePropType } from "react-native";
import Animated from "react-native-reanimated";
import { GestureDetector } from "react-native-gesture-handler";
import { useVinylRotation } from "../animations/vinyl/rotation-loop";
import {
  useVinylScratch,
  scratchPresets,
} from "../animations/vinyl/scratch-gesture";
import { useVinylWobble, wobblePresets } from "../animations/vinyl/wobble";

export interface VinylProps {
  /** Album art image source */
  source?: ImageSourcePropType;
  /** Size of the vinyl in pixels */
  size?: number;
  /** Whether the vinyl is currently playing */
  isPlaying?: boolean;
  /** RPM: 33.33 (LP) or 45 (Single) */
  rpm?: 33.33 | 45;
  /** Enable scratch gesture */
  scratchEnabled?: boolean;
  /** Scratch preset or custom config */
  scratchPreset?: keyof typeof scratchPresets;
  /** Enable wobble effect */
  wobbleEnabled?: boolean;
  /** Wobble preset or custom config */
  wobblePreset?: keyof typeof wobblePresets;
  /** Callback when scratch occurs */
  onScratch?: (velocity: number) => void;
  /** Callback when scratch ends */
  onScratchEnd?: () => void;
  /** Custom vinyl style */
  style?: object;
  /** Test ID for E2E testing */
  testID?: string;
}

/**
 * Animated vinyl record component
 */
export function Vinyl({
  source,
  size = 200,
  isPlaying = false,
  rpm = 33.33,
  scratchEnabled = false,
  scratchPreset = "standard",
  wobbleEnabled = true,
  wobblePreset = "standard",
  onScratch,
  onScratchEnd,
  style,
  testID,
}: VinylProps) {
  // Rotation animation
  const { animatedStyle: rotationStyle } = useVinylRotation(isPlaying, { rpm });

  // Scratch gesture
  const scratchConfig = {
    ...scratchPresets[scratchPreset],
    onScratch,
    onScratchEnd,
  };
  const { gesture, animatedStyle: scratchStyle } =
    useVinylScratch(scratchConfig);

  // Wobble animation
  const wobbleConfig = {
    ...wobblePresets[wobblePreset],
    enabled: wobbleEnabled && isPlaying,
  };
  const { animatedStyle: wobbleStyle } = useVinylWobble(wobbleConfig);

  const vinylSize = size;
  const labelSize = size * 0.35;
  const grooveWidth = (size - labelSize) / 2;

  const content = (
    <Animated.View
      testID={testID}
      style={[
        styles.container,
        { width: vinylSize, height: vinylSize, borderRadius: vinylSize / 2 },
        wobbleStyle,
        rotationStyle,
        scratchEnabled && scratchStyle,
        style,
      ]}
    >
      {/* Vinyl disc */}
      <View
        style={[
          styles.disc,
          { width: vinylSize, height: vinylSize, borderRadius: vinylSize / 2 },
        ]}
      >
        {/* Grooves */}
        {Array.from({ length: 8 }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.groove,
              {
                width: vinylSize - ((i * grooveWidth) / 8) * 2,
                height: vinylSize - ((i * grooveWidth) / 8) * 2,
                borderRadius: (vinylSize - ((i * grooveWidth) / 8) * 2) / 2,
              },
            ]}
          />
        ))}

        {/* Label */}
        <View
          style={[
            styles.label,
            {
              width: labelSize,
              height: labelSize,
              borderRadius: labelSize / 2,
            },
          ]}
        >
          {source && (
            <Image
              source={source}
              style={[
                styles.labelImage,
                {
                  width: labelSize,
                  height: labelSize,
                  borderRadius: labelSize / 2,
                },
              ]}
              resizeMode="cover"
            />
          )}
          {/* Center hole */}
          <View
            style={[
              styles.centerHole,
              {
                width: labelSize * 0.1,
                height: labelSize * 0.1,
                borderRadius: labelSize * 0.05,
              },
            ]}
          />
        </View>
      </View>
    </Animated.View>
  );

  if (scratchEnabled) {
    return <GestureDetector gesture={gesture}>{content}</GestureDetector>;
  }

  return content;
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  disc: {
    backgroundColor: "#1a1a1a",
    justifyContent: "center",
    alignItems: "center",
    // Subtle shine effect
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  groove: {
    position: "absolute",
    borderWidth: 0.5,
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  label: {
    backgroundColor: "#333",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  labelImage: {
    position: "absolute",
  },
  centerHole: {
    backgroundColor: "#1a1a1a",
  },
});

export default Vinyl;
