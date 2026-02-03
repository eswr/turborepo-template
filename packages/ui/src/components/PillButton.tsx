import React from "react";
import { Pressable, StyleSheet, View, Image } from "react-native";
import { colors, radii, spacing } from "../tokens";
import { Typography } from "./Typography";

export type PillButtonVariant = "primary" | "outline" | "ghost" | "neutral";

export interface PillButtonProps {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  variant?: PillButtonVariant;
  iconLeft?: string;
  iconRight?: string;
  testID?: string;
}

export const PillButton: React.FC<PillButtonProps> = ({
  label,
  onPress,
  disabled,
  variant = "primary",
  iconLeft,
  iconRight,
  testID,
}) => {
  return (
    <Pressable
      accessibilityRole="button"
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {iconLeft ? (
        <Image source={{ uri: iconLeft }} style={styles.icon} />
      ) : null}
      <Typography
        variant="h5"
        color={
          variant === "primary" || variant === "neutral"
            ? "text.primary"
            : "text.primary"
        }
        style={styles.label}
      >
        {label}
      </Typography>
      {iconRight ? (
        <Image source={{ uri: iconRight }} style={styles.icon} />
      ) : null}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    height: 32,
    paddingHorizontal: spacing[5],
    borderRadius: radii.xl,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: spacing[2],
  },
  primary: {
    backgroundColor: colors.primary[500],
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  ghost: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  neutral: {
    backgroundColor: colors.background.tertiary,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
  },
  icon: {
    width: 12,
    height: 12,
    resizeMode: "contain",
  },
});

export default PillButton;
