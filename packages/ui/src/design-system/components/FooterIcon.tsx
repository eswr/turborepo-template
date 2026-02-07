import React from "react";
import { Image, ImageSourcePropType } from "react-native";
import { Stack, VStack, Text } from "../../components";
import { colors } from "../../tokens";

export interface FooterIconProps {
  label: string;
  icon: ImageSourcePropType;
  active?: boolean;
}

export const FooterIcon = ({ label, icon, active }: FooterIconProps) => {
  return (
    <VStack style={{ width: 80, alignItems: "center", rowGap: 6 }}>
      <Stack style={{ width: 38, height: 38 }}>
        <Image source={icon} style={{ width: 38, height: 38 }} />
      </Stack>
      <Text
        style={{
          color: active ? colors.text.primary : "#7a7e82",
          fontSize: 11,
          fontFamily: "Inter-Regular",
          lineHeight: 15.4,
          textAlign: "center",
        }}
      >
        {label}
      </Text>
    </VStack>
  );
};

export default FooterIcon;
