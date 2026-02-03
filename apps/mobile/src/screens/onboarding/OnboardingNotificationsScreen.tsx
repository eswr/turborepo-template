import React from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import { colors, OnboardingHeader, Typography } from "@jukebox/ui";

const imgRecordGlow =
  "https://www.figma.com/api/mcp/asset/e103ffcf-3d8a-4314-ad54-64060649f6c2";
const imgRecordTexture =
  "https://www.figma.com/api/mcp/asset/3cfd3d46-18d7-43e3-b244-e47830b17d02";
const imgRecordSubtractOuter =
  "https://www.figma.com/api/mcp/asset/44d54941-b6ae-42b0-920f-7c03564777d6";
const imgRecordSubtract =
  "https://www.figma.com/api/mcp/asset/2987aac4-29e6-4c7f-84d2-d80af8936d74";
const imgRecordGroup =
  "https://www.figma.com/api/mcp/asset/4984b58b-2ad1-4d0b-b289-44c305f3e784";
const imgSinCurve =
  "https://www.figma.com/api/mcp/asset/3d290a5e-8c08-4b3a-b51c-a65fbaefbd2d";
const imgBack =
  "https://www.figma.com/api/mcp/asset/73989e36-d8f1-478f-b471-d1726174cc6c";
const imgBell =
  "https://www.figma.com/api/mcp/asset/0b5586a7-d064-4c09-8836-f68e2941e268";

export const OnboardingNotificationsScreen: React.FC<{ navigation?: any }> = ({
  navigation,
}) => {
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
            title="Enable Notifications"
            subtitle="don’t miss a beat on what’s new"
            onBack={() => navigation?.goBack?.()}
            backIcon={imgBack}
          />
        </View>

        <View style={styles.bellWrap}>
          <Image source={{ uri: imgBell }} style={styles.bellIcon} />
        </View>

        <Pressable
          style={styles.ctaButton}
          onPress={() => navigation?.navigate?.("OnboardingCompleteProfile")}
        >
          <Typography variant="h3" color="text.primary" style={styles.ctaText}>
            enable notifications
          </Typography>
        </Pressable>

        <Pressable
          style={styles.skip}
          onPress={() => navigation?.navigate?.("OnboardingCompleteProfile")}
        >
          <Typography variant="h5" color="text.secondary" style={styles.skipText}>
            skip for now
          </Typography>
        </Pressable>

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
  bellWrap: {
    marginTop: 28,
    alignItems: "center",
  },
  bellIcon: {
    width: 110,
    height: 110,
    resizeMode: "contain",
  },
  ctaButton: {
    marginTop: 32,
    backgroundColor: colors.primary[500],
    borderRadius: 18,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: {
    fontSize: 19,
    fontWeight: "600",
  },
  skip: {
    marginTop: 18,
  },
  skipText: {
    color: colors.primary[500],
    fontSize: 13,
  },
});

export default OnboardingNotificationsScreen;
