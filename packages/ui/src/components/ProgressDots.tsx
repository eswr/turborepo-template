import React from "react";
import { StyleSheet, View } from "react-native";
import { colors, spacing } from "../tokens";

export interface ProgressDotsProps {
  count: number;
  activeIndex: number;
}

export const ProgressDots: React.FC<ProgressDotsProps> = ({
  count,
  activeIndex,
}) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          style={[styles.dot, index === activeIndex && styles.dotActive]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing[2],
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  dotActive: {
    backgroundColor: colors.extended.purple,
  },
});

export default ProgressDots;
