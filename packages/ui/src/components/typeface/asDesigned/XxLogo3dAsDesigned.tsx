import React from "react";
import { StyleSheet, Text, View } from "react-native";

/** Figma: 3D logo (node 44:4575) */
export const XxLogo3dAsDesigned = () => {
  return (
    <View style={styles.container}>
      <View style={[styles.layer, styles.layerCyan]}>
        <Text style={[styles.glyph, styles.glyphLeft, styles.cyan]}>X</Text>
        <Text style={[styles.glyph, styles.glyphRight, styles.cyan]}>X</Text>
      </View>
      <View style={[styles.layer, styles.layerPink]}>
        <Text style={[styles.glyph, styles.glyphLeft, styles.pink]}>X</Text>
        <Text style={[styles.glyph, styles.glyphRight, styles.pink]}>X</Text>
      </View>
    </View>
  );
};

export default XxLogo3dAsDesigned;

const styles = StyleSheet.create({
  container: {
    width: 187.804,
    height: 215,
  },
  layer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 172.481,
    height: 215,
  },
  layerCyan: {
    left: 0,
  },
  layerPink: {
    left: 15.322,
  },
  cyan: {
    color: "#25dbff",
  },
  pink: {
    color: "#ff2567",
  },
  glyph: {
    position: "absolute",
    top: 0,
    fontSize: 177.518,
    fontFamily: "Inter-Regular",
    letterSpacing: 142.0146,
    lineHeight: 215,
  },
  glyphLeft: {
    left: 0,
  },
  glyphRight: {
    left: 58.481,
  },
});
