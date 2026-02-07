import React from "react";
import { ScrollView } from "react-native";
import { Stack, Text } from "../../components";
import { colors } from "../../tokens";

export interface ShowcaseScreenProps {
  title: string;
  children: React.ReactNode;
}

export const ShowcaseScreen = ({ title, children }: ShowcaseScreenProps) => {
  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        backgroundColor: colors.background.primary,
        paddingHorizontal: 24,
        paddingVertical: 48,
        alignItems: "center",
      }}
    >
      <Text
        style={{
          color: colors.text.primary,
          fontSize: 40,
          fontFamily: "MonaSans-Bold",
          lineHeight: 40,
          textAlign: "center",
          marginBottom: 60,
        }}
      >
        {title}
      </Text>
      <Stack style={{ width: "100%", alignItems: "center" }}>
        {children}
      </Stack>
    </ScrollView>
  );
};

export default ShowcaseScreen;
