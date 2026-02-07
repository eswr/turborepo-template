import React from "react";
import { Image, ImageSourcePropType, StyleProp, ViewStyle } from "react-native";
import { HStack, Text } from "../../components";
import { colors } from "../../tokens";

export interface SocialChipProps {
  icon: ImageSourcePropType;
  label: string;
  active?: boolean;
  accentBorder?: string;
  style?: StyleProp<ViewStyle>;
}

export const SocialChip = ({
  icon,
  label,
  active,
  accentBorder,
  style,
}: SocialChipProps) => {
  return (
    <HStack
      style={[
        {
          alignItems: "center",
          columnGap: 5,
          paddingVertical: 4,
          paddingLeft: 4,
          paddingRight: 8,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: accentBorder || "rgba(255,255,255,0.1)",
        },
        style,
      ]}
    >
      <Image source={icon} style={{ width: 22, height: 22 }} />
      <Text
        style={{
          color: active ? colors.text.primary : "#7a7e82",
          fontSize: 13,
          fontFamily: "MonaSans-Medium",
          lineHeight: 13,
        }}
      >
        {label}
      </Text>
    </HStack>
  );
};

export default SocialChip;
