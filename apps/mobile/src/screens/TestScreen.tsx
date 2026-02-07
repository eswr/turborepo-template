import React from "react";
import { View, StyleSheet } from "react-native";
import { SidebarMenu } from "@jukebox/ui";

export const TestScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <SidebarMenu />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default TestScreen;
