import React from "react";
import { StyleSheet, Text, View } from "react-native";

/** Figma: XX Logo (node 44:4563) */
export const XxLogoAsDesigned = () => {
  return (
    <View style={styles.container}>
      <Text style={[styles.glyph, styles.glyphLeft]}>X</Text>
      <Text style={[styles.glyph, styles.glyphRight]}>X</Text>
    </View>
  );
};

export default XxLogoAsDesigned;

const styles = StyleSheet.create({
  container: {
    width: 169,
    height: 209,
  },
  glyph: {
    position: "absolute",
    top: 0,
    color: "#ffffff",
    fontSize: 173.024,
    fontFamily: "Inter-Regular",
    letterSpacing: 138.4189,
    lineHeight: 209,
  },
  glyphLeft: {
    left: 0,
  },
  glyphRight: {
    left: 57,
  },
});
