/**
 * Component Template
 *
 * Use this template when creating new components for the Jukebox mobile app.
 * Demonstrates best practices for:
 * - Design token usage
 * - Animation integration
 * - State handling
 * - E2E testing support
 * - Accessibility
 */

import React, { useCallback, useMemo } from "react";
import { View, StyleSheet, Pressable, AccessibilityProps } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";

// Import design system
import { Typography } from "@jukebox/ui";
// import { colors, spacing, radii } from '@jukebox/ui/tokens';

// Import animations
import { usePressAnimation, pressPresets } from "@jukebox/reanimated-motion";

// =============================================================================
// TYPES
// =============================================================================

export interface ComponentTemplateProps extends AccessibilityProps {
  /** Primary text content */
  title: string;
  /** Optional subtitle */
  subtitle?: string;
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Visual variant */
  variant?: "primary" | "secondary" | "outline";
  /** Disabled state */
  disabled?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Press handler */
  onPress?: () => void;
  /** E2E test identifier */
  testID?: string;
}

// =============================================================================
// CONSTANTS
// =============================================================================

const SIZE_CONFIGS = {
  sm: {
    height: 32,
    paddingHorizontal: 12, // spacing.3
    fontSize: "sm" as const,
  },
  md: {
    height: 44,
    paddingHorizontal: 16, // spacing.4
    fontSize: "md" as const,
  },
  lg: {
    height: 56,
    paddingHorizontal: 24, // spacing.6
    fontSize: "lg" as const,
  },
};

// =============================================================================
// COMPONENT
// =============================================================================

export function ComponentTemplate({
  title,
  subtitle,
  size = "md",
  variant = "primary",
  disabled = false,
  loading = false,
  onPress,
  testID,
  ...accessibilityProps
}: ComponentTemplateProps) {
  // ---------------------------------------------------------------------------
  // ANIMATIONS
  // ---------------------------------------------------------------------------

  const {
    animatedStyle: pressAnimatedStyle,
    handlePressIn,
    handlePressOut,
  } = usePressAnimation({
    ...pressPresets.standard,
    // Disable animation when disabled
    pressedScale: disabled ? 1 : 0.95,
  });

  // ---------------------------------------------------------------------------
  // COMPUTED VALUES
  // ---------------------------------------------------------------------------

  const sizeConfig = SIZE_CONFIGS[size];

  const containerStyle = useMemo(
    () => [
      styles.container,
      styles[`variant_${variant}`],
      {
        height: sizeConfig.height,
        paddingHorizontal: sizeConfig.paddingHorizontal,
      },
      disabled && styles.disabled,
    ],
    [variant, sizeConfig, disabled],
  );

  // ---------------------------------------------------------------------------
  // HANDLERS
  // ---------------------------------------------------------------------------

  const handlePress = useCallback(() => {
    if (!disabled && !loading && onPress) {
      onPress();
    }
  }, [disabled, loading, onPress]);

  // ---------------------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------------------

  return (
    <Animated.View style={pressAnimatedStyle}>
      <Pressable
        testID={testID}
        style={containerStyle}
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        // Accessibility
        accessible={true}
        accessibilityRole="button"
        accessibilityState={{
          disabled: disabled || loading,
          busy: loading,
        }}
        {...accessibilityProps}
      >
        {/* Loading indicator */}
        {loading && (
          <View testID={`${testID}-loading`} style={styles.loader}>
            {/* Add your loading spinner here */}
          </View>
        )}

        {/* Content */}
        <View style={styles.content}>
          <Typography variant={sizeConfig.fontSize} testID={`${testID}-title`}>
            {title}
          </Typography>

          {subtitle && (
            <Typography
              variant="caption"
              color="$text.secondary"
              testID={`${testID}-subtitle`}
            >
              {subtitle}
            </Typography>
          )}
        </View>
      </Pressable>
    </Animated.View>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8, // radii.md
    overflow: "hidden",
  },

  // Variants - use design tokens in production
  variant_primary: {
    backgroundColor: "#FF2567", // colors.brand.primary
  },
  variant_secondary: {
    backgroundColor: "#25DBFF", // colors.brand.tertiary
  },
  variant_outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#FF2567", // colors.brand.primary
  },

  // States
  disabled: {
    opacity: 0.5,
  },

  // Layout
  content: {
    alignItems: "center",
  },

  loader: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
});

// =============================================================================
// EXPORTS
// =============================================================================

export default ComponentTemplate;

// =============================================================================
// USAGE EXAMPLE
// =============================================================================

/*
import { ComponentTemplate } from './ComponentTemplate';

function MyScreen() {
  return (
    <ComponentTemplate
      testID="my-button"
      title="Press Me"
      subtitle="Optional subtitle"
      size="md"
      variant="primary"
      onPress={() => console.log('Pressed!')}
      accessibilityLabel="Press this button to do something"
      accessibilityHint="Double tap to activate"
    />
  );
}
*/

// =============================================================================
// E2E TEST EXAMPLE
// =============================================================================

/*
// In e2e/component.e2e.ts

import { element, by, expect } from 'detox';

describe('ComponentTemplate', () => {
  it('should handle press', async () => {
    await element(by.id('my-button')).tap();
    // Assert expected behavior
  });

  it('should show loading state', async () => {
    await expect(element(by.id('my-button-loading'))).toBeVisible();
  });

  it('should be disabled when disabled prop is true', async () => {
    await expect(element(by.id('my-button'))).toHaveAccessibilityState({ disabled: true });
  });
});
*/
