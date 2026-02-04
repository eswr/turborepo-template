import React, { useState } from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import { colors, OnboardingHeader, Typography } from "@jukebox/ui";

const imgRecordGlow =
  "https://www.figma.com/api/mcp/asset/4494e254-5aec-469c-9328-75b4a5a48721";
const imgRecordTexture =
  "https://www.figma.com/api/mcp/asset/42ad5aa9-120e-4128-8110-f5f82b5d2b4c";
const imgRecordSubtractOuter =
  "https://www.figma.com/api/mcp/asset/029cb209-f2d2-4b86-b2a2-fde3a8ebba20";
const imgRecordSubtract =
  "https://www.figma.com/api/mcp/asset/2f3e1f51-5f42-42d9-9e1d-f10445ff305d";
const imgRecordGroup =
  "https://www.figma.com/api/mcp/asset/e6527316-2e81-4bd3-a559-83de4cac0a49";
const imgSinCurve =
  "https://www.figma.com/api/mcp/asset/b7f32fb0-45ea-4109-86f4-797cefec2197";
const imgBack =
  "https://www.figma.com/api/mcp/asset/8ecef6aa-0ba1-45cd-8f58-5dae9bfc012c";
const imgSpotify =
  "https://www.figma.com/api/mcp/asset/8301352f-a3fa-4700-b06b-8329baab59cf";
const imgApple =
  "https://www.figma.com/api/mcp/asset/b9b9760b-0231-462a-8092-b875c3d7aeba";

export const OnboardingListenScreen: React.FC<{ navigation?: any }> = ({
  navigation,
}) => {
  const [selected, setSelected] = useState<"spotify" | "apple">("apple");

  return (
    <View style={styles.screen}>
      <View style={styles.background}>
        <Image source={{ uri: imgSinCurve }} style={styles.sinCurve} />
        <View style={styles.recordGlow}>
          <Image source={{ uri: imgRecordGlow }} style={styles.recordGlowImage} />
        </View>
        <View style={styles.recordWrap}>
          <Image source={{ uri: imgRecordSubtract }} style={styles.recordBase} />
          <Image source={{ uri: imgRecordGroup }} style={styles.recordGroup} />
          <Image source={{ uri: imgRecordTexture }} style={styles.recordTexture} />
          <Image
            source={{ uri: imgRecordSubtractOuter }}
            style={styles.recordOuter}
          />
        </View>

        <View style={styles.header}>
          <OnboardingHeader
            title="How do you listen?"
            subtitle="this way we can make it easy for you to listen"
            onBack={() => navigation?.goBack?.()}
            backIcon={imgBack}
          />
        </View>

        <View style={styles.cards}>
          <Pressable
            style={[
              styles.card,
              selected === "spotify" && styles.cardSelected,
            ]}
            onPress={() => {
              setSelected("spotify");
              navigation?.navigate?.("OnboardingBuildJukebox");
            }}
          >
            <Image source={{ uri: imgSpotify }} style={styles.cardIcon} />
            <Typography variant="h5" color="text.primary" style={styles.cardLabel}>
              Spotify
            </Typography>
          </Pressable>
          <Pressable
            style={[styles.card, styles.cardApple, selected === "apple" && styles.cardSelected]}
            onPress={() => {
              setSelected("apple");
              navigation?.navigate?.("OnboardingBuildJukebox");
            }}
          >
            <Image source={{ uri: imgApple }} style={styles.cardIcon} />
            <Typography variant="h5" color="text.primary" style={styles.cardLabel}>
              Apple Music
            </Typography>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  background: {
    flex: 1,
    backgroundColor: colors.background.primary,
    borderRadius: 50,
    paddingHorizontal: 24,
    paddingTop: 55,
  },
  sinCurve: {
    position: "absolute",
    width: 600,
    height: 285,
    left: -72,
    top: 192,
    resizeMode: "contain",
  },
  recordGlow: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 327,
    left: 55,
    top: 58,
    overflow: "hidden",
  },
  recordGlowImage: {
    width: "100%",
    height: "100%",
  },
  recordWrap: {
    position: "absolute",
    width: 349,
    height: 349,
    left: 41,
    top: 43,
    alignItems: "center",
    justifyContent: "center",
  },
  recordBase: {
    position: "absolute",
    width: 318,
    height: 318,
  },
  recordGroup: {
    position: "absolute",
    width: 334,
    height: 159,
    resizeMode: "contain",
  },
  recordTexture: {
    position: "absolute",
    width: 309,
    height: 309,
    opacity: 0.3,
  },
  recordOuter: {
    position: "absolute",
    width: 320,
    height: 320,
  },
  header: {
    marginTop: 340,
  },
  cards: {
    marginTop: 26,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  card: {
    width: 182,
    height: 171,
    borderRadius: 30,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  cardApple: {
    backgroundColor: "#DE0E0E",
  },
  cardSelected: {
    borderColor: colors.text.primary,
    borderWidth: 2,
  },
  cardIcon: {
    width: 74,
    height: 74,
    resizeMode: "contain",
    marginBottom: 14,
  },
  cardLabel: {
    fontSize: 12,
  },
});

export default OnboardingListenScreen;
