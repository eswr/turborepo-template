import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { colors, radii, spacing } from "../tokens";
import { Typography } from "./Typography";

export interface SegmentedControlOption<T extends string> {
  value: T;
  label: string;
}

export interface SegmentedControlProps<T extends string> {
  options: SegmentedControlOption<T>[];
  value: T;
  onChange: (value: T) => void;
  testID?: string;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  testID,
}: SegmentedControlProps<T>) {
  return (
    <View style={styles.container} testID={testID}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            style={({ pressed }) => [
              styles.item,
              active && styles.itemActive,
              pressed && styles.itemPressed,
            ]}
          >
            <Typography
              variant="h3"
              fontFamily="Inter-SemiBold"
              fontWeight="600"
              fontSize={15.8}
              lineHeight={1}
              color="text.primary"
            >
              {option.label}
            </Typography>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    borderRadius: radii["2xl"],
    padding: spacing[1],
    gap: spacing[2],
  },
  item: {
    flex: 1,
    height: 32,
    borderRadius: radii.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  itemActive: {
    backgroundColor: colors.primary[500],
  },
  itemPressed: {
    opacity: 0.85,
  },
});

export default SegmentedControl;
