import React from "react";
import { View, StyleSheet } from "react-native";
// import { SidebarMenu } from "@jukebox/ui";
import { AppHeader } from "@jukebox/ui";

export const TestScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <AppHeader />
      {/* <SidebarMenu /> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default TestScreen;
