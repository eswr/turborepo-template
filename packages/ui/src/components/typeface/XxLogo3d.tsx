import React from "react";
import { StyleSheet, View } from "react-native";
import { XxLogo3dAsDesigned } from "./asDesigned/XxLogo3dAsDesigned";

const TYPEFACE_SCALE = 0.221;
const TYPEFACE_WIDTH = 777;
const TYPEFACE_HEIGHT = 100;

/** Figma: TYPEFACE (node 105:183) */
export const XxLogo3d = () => {
  return (
    <View style={styles.logoWrapper}>
      <View style={styles.logoScale}>
        <XxLogo3dAsDesigned />
      </View>
    </View>
  );
};

export default XxLogo3d;

const styles = StyleSheet.create({
  logoWrapper: {
    position: "absolute",
    left: 47,
    top: 68,
    width: TYPEFACE_WIDTH * TYPEFACE_SCALE,
    height: TYPEFACE_HEIGHT * TYPEFACE_SCALE,
    overflow: "visible",
  },
  logoScale: {
    width: TYPEFACE_WIDTH,
    height: TYPEFACE_HEIGHT,
    transform: [
      { translateX: -(TYPEFACE_WIDTH * (1 - TYPEFACE_SCALE)) / 2 },
      { translateY: -(TYPEFACE_HEIGHT * (1 - TYPEFACE_SCALE)) / 2 },
      { scale: TYPEFACE_SCALE },
    ],
  },
});


