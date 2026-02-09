import React from "react";
import { StyleSheet, View } from "react-native";
import { TypefaceTextAsDesigned } from "./asDesigned/TypefaceTextAsDesigned";

const TYPEFACE_SCALE = 0.221;
const TYPEFACE_WIDTH = 777;
const TYPEFACE_HEIGHT = 100;

/** Figma: TYPEFACE (node 105:183) */
export const TypefaceText = () => {
  return (
    <View style={styles.logoWrapper}>
      <View style={styles.logoScale}>
        <TypefaceTextAsDesigned />
      </View>
    </View>
  );
};

export default TypefaceText;

const styles = StyleSheet.create({
  logoWrapper: {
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

