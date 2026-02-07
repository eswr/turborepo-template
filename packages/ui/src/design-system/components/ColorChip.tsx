import React from "react";
import { Stack, VStack, Text } from "../../components";
import { colors } from "../../tokens";

export interface ColorChipProps {
  hex: string;
  label: string;
  swatch: string;
  borderColor?: string;
  width?: number;
  labelFontFamily?: string;
}

export const ColorChip = ({
  hex,
  label,
  swatch,
  borderColor,
  width = 50,
  labelFontFamily = "MonaSans-Bold",
}: ColorChipProps) => {
  return (
    <VStack style={{ width, alignItems: "center", rowGap: 5 }}>
      <Stack
        style={{
          width: 30,
          height: 30,
          borderRadius: 8,
          backgroundColor: swatch,
          borderWidth: borderColor ? 1 : 0,
          borderColor: borderColor || "transparent",
        }}
      />
      <Text
        style={{
          color: colors.text.primary,
          fontSize: 11,
          fontFamily: "Inter-Regular",
          lineHeight: 15.4,
          textAlign: "center",
        }}
      >
        {hex}
      </Text>
      <Text
        style={{
          color: colors.text.primary,
          fontSize: 9,
          fontFamily: labelFontFamily,
          lineHeight: 12.6,
          textAlign: "center",
          textTransform: "uppercase",
        }}
      >
        {label}
      </Text>
    </VStack>
  );
};

export default ColorChip;
