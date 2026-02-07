import React from "react";
import { Text } from "../../components";
import { colors } from "../../tokens";

export interface SectionTitleProps {
  children: React.ReactNode;
}

export const SectionTitle = ({ children }: SectionTitleProps) => {
  return (
    <Text
      style={{
        color: colors.text.primary,
        fontSize: 20,
        fontFamily: "MonaSans-Bold",
        lineHeight: 20,
        textAlign: "center",
        textTransform: "uppercase",
      }}
    >
      {children}
    </Text>
  );
};

export default SectionTitle;
