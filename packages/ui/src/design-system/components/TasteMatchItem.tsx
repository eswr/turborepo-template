import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { HStack, VStack, Text } from "../../components";
import { colors } from "../../tokens";

export interface TasteMatchItemProps {
  colors: string[];
  title: string;
  subtitle: string;
  align?: "center" | "flex-start";
}

export const TasteMatchItem = ({
  colors: gradientColors,
  title,
  subtitle,
  align = "center",
}: TasteMatchItemProps) => {
  return (
    <HStack style={{ columnGap: 10, alignItems: "center" }}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={{ width: 30, height: 30, borderRadius: 8 }}
      />
      <VStack style={{ width: 117, rowGap: 2, alignItems: align }}>
        <Text
          style={{
            color: colors.text.primary,
            fontSize: 11,
            fontFamily: "MonaSans-SemiBold",
            lineHeight: 11,
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            color: colors.text.primary,
            fontSize: 11,
            fontFamily: "MonaSans-SemiBold",
            lineHeight: 11,
          }}
        >
          {subtitle}
        </Text>
      </VStack>
    </HStack>
  );
};

export default TasteMatchItem;
