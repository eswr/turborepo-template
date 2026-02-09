import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

const logoIcon = require("../../../assests/icons/O_in_jukebox.svg");

/** Figma: TYPEFACE (node 105:183) */
export const TypefaceTextAsDesigned = () => {
  return (
    <View style={styles.container}>
      <View style={styles.textRow}>
        <Text style={styles.text}>
          <Text style={styles.text}>JUKEB</Text>
          <Text style={styles.hiddenGlyph}>O</Text>
          <Text style={styles.text}>X</Text>
        </Text>
      </View>
      <Image source={logoIcon} style={styles.logo} />
    </View>
  );
};

export default TypefaceTextAsDesigned;

const styles = StyleSheet.create({
  container: {
    width: 777,
    height: 100,
    position: "relative",
  },
  textRow: {
    position: "absolute",
    left: 0,
    top: 50,
    transform: [{ translateY: -50 }],
  },
  text: {
    color: "#ffffff",
    fontSize: 82.786,
    fontFamily: "Inter-Regular",
    letterSpacing: 66.2292,
    lineHeight: 100,
    textShadowColor: "#ff2567",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 90.909,
  },
  hiddenGlyph: {
    color: "rgba(255,255,255,0)",
    textShadowColor: "transparent",
  },
  logo: {
    position: "absolute",
    left: 587,
    top: 11,
    width: 78.696,
    height: 78.696,
  },
});
