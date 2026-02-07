import React from "react";
import { Image, ImageSourcePropType, StyleProp, ViewStyle } from "react-native";
import { HStack, Text } from "../../components";
import { colors } from "../../tokens";

export interface OutlineButtonProps {
  label: string;
  withIcon?: boolean;
  icon?: ImageSourcePropType;
  onTap?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const OutlineButton = ({
  label,
  withIcon,
  icon,
  onTap,
  style,
}: OutlineButtonProps) => {
  return (
    <HStack
      style={[
        {
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.1)",
          paddingHorizontal: 20,
          paddingVertical: 8,
          borderRadius: 12,
          alignItems: "center",
          columnGap: 5,
          backgroundColor: "transparent",
        },
        onTap
          ? {
              backgroundColor: "rgba(255,255,255,0.05)",
              borderColor: "rgba(255,255,255,0.3)",
            }
          : null,
        style,
      ]}
    >
      {withIcon && icon ? (
        <Image source={icon} style={{ width: 8, height: 8 }} />
      ) : null}
      <Text
        style={{
          color: colors.text.primary,
          fontSize: 11,
          fontFamily: onTap ? "MonaSans-SemiBold" : "Inter-Medium",
          lineHeight: 15.4,
        }}
      >
        {label}
      </Text>
    </HStack>
  );
};

export default OutlineButton;
