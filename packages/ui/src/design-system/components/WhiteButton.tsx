import React from "react";
import { StyleProp, ViewStyle } from "react-native";
import { Stack, Text } from "../../components";

export interface WhiteButtonProps {
  label: string;
  onTap?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const WhiteButton = ({ label, onTap, style }: WhiteButtonProps) => {
  return (
    <Stack
      style={[
        {
          backgroundColor: "#ffffff",
          paddingHorizontal: 18,
          paddingVertical: 8,
          borderRadius: 10,
          alignItems: "center",
          justifyContent: "center",
        },
        onTap ? { backgroundColor: "rgba(255,255,255,0.85)" } : null,
        style,
      ]}
    >
      <Text
        style={{
          color: "#2f2f3d",
          fontSize: 11,
          fontFamily: "Inter-Medium",
          lineHeight: 15.4,
          textAlign: "center",
        }}
      >
        {label}
      </Text>
    </Stack>
  );
};

export default WhiteButton;
