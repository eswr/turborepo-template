/**
 * Animated Button Component
 * Button with press micro-interactions
 */

import React from "react";
import {
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
  PressableProps,
} from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import {
  usePressAnimation,
  pressPresets,
} from "../animations/interactions/press-micro";
import {
  useSingleRipple,
  ripplePresets,
} from "../animations/interactions/ripple";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface AnimatedButtonProps extends Omit<PressableProps, "style"> {
  /** Button content */
  children: React.ReactNode;
  /** Press animation preset */
  pressPreset?: keyof typeof pressPresets;
  /** Enable ripple effect */
  rippleEnabled?: boolean;
  /** Ripple preset */
  ripplePreset?: keyof typeof ripplePresets;
  /** Ripple color override */
  rippleColor?: string;
  /** Container style */
  style?: ViewStyle;
  /** Content container style */
  contentStyle?: ViewStyle;
  /** Test ID for E2E testing */
  testID?: string;
}

/**
 * Button with animated press feedback
 */
export function AnimatedButton({
  children,
  pressPreset = "standard",
  rippleEnabled = true,
  ripplePreset = "light",
  rippleColor,
  style,
  contentStyle,
  testID,
  onPress,
  onPressIn,
  onPressOut,
  ...rest
}: AnimatedButtonProps) {
  const presetConfig = pressPresets[pressPreset];
  const { animatedStyle, handlePressIn, handlePressOut } =
    usePressAnimation(presetConfig);

  const rippleConfig = {
    ...ripplePresets[ripplePreset],
    ...(rippleColor && { color: rippleColor }),
  };
  const { trigger: triggerRipple, animatedStyle: rippleAnimatedStyle } =
    useSingleRipple(rippleConfig);

  const handlePress = (event: any) => {
    if (rippleEnabled) {
      triggerRipple(event.nativeEvent.locationX, event.nativeEvent.locationY);
    }
    onPress?.(event);
  };

  const handlePressInCombined = (event: any) => {
    handlePressIn();
    onPressIn?.(event);
  };

  const handlePressOutCombined = (event: any) => {
    handlePressOut();
    onPressOut?.(event);
  };

  return (
    <AnimatedPressable
      testID={testID}
      style={[styles.container, style, animatedStyle]}
      onPress={handlePress}
      onPressIn={handlePressInCombined}
      onPressOut={handlePressOutCombined}
      {...rest}
    >
      {/* Ripple layer */}
      {rippleEnabled && (
        <Animated.View
          style={[
            styles.ripple,
            rippleAnimatedStyle,
            { backgroundColor: rippleConfig.color },
          ]}
          pointerEvents="none"
        />
      )}

      {/* Content */}
      <Animated.View style={[styles.content, contentStyle]}>
        {children}
      </Animated.View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    position: "relative",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  ripple: {
    position: "absolute",
    width: 50,
    height: 50,
    borderRadius: 25,
  },
});

export default AnimatedButton;
