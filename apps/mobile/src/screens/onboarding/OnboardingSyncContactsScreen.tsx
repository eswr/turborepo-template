import React from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import {
  colors,
  OnboardingHeader,
  PillButton,
  Typography,
} from "@jukebox/ui";

const imgBack =
  "https://www.figma.com/api/mcp/asset/331df299-d498-4b93-8b91-fb52996add5e";
const imgChevron =
  "https://www.figma.com/api/mcp/asset/a7ea83f3-d66e-423a-b7c5-65e7db20afee";
const imgShield =
  "https://www.figma.com/api/mcp/asset/028e7ca1-b285-4589-8ce0-a359ed325b33";
const imgRecordGlow =
  "https://www.figma.com/api/mcp/asset/a5416d5a-4938-4e79-866a-18b17ae80583";
const imgRecordSubtract =
  "https://www.figma.com/api/mcp/asset/3ee39811-3281-4af8-a75a-cc6c492c15f3";
const imgRecordGroup =
  "https://www.figma.com/api/mcp/asset/3160f91a-49ed-42a0-a5a9-949c5f6b5051";
const imgRecordMask =
  "https://www.figma.com/api/mcp/asset/175f2e3d-5a23-4ad2-91b1-e45c061a44e0";
const imgRecordTexture =
  "https://www.figma.com/api/mcp/asset/b8401542-5fe8-40a8-acc7-b3edd431d358";
const imgSinCurve =
  "https://www.figma.com/api/mcp/asset/f98edf1c-fae3-44f3-b14e-65ae872ddacb";

export const OnboardingSyncContactsScreen: React.FC<{ navigation?: any }> = ({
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
          <Image source={{ uri: imgRecordMask }} style={styles.recordMask} />
          <Image source={{ uri: imgRecordTexture }} style={styles.recordTexture} />
        </View>

        <View style={styles.header}>
          <OnboardingHeader
            title="Sync your contacts"
            subtitle="see what the people you know are jammin’ to"
            onBack={() => navigation?.goBack?.()}
            backIcon={imgBack}
          />
        </View>

        <View style={styles.buttonWrap}>
          <PillButton label="allow access" variant="primary" />
        </View>
        <Pressable
          style={styles.skip}
          onPress={() => navigation?.navigate?.("OnboardingNotifications")}
        >
          <Typography variant="h5" color="text.secondary" style={styles.skipText}>
            skip for now
          </Typography>
        </Pressable>

        <View style={styles.shieldRow}>
          <Image source={{ uri: imgShield }} style={styles.shieldIcon} />
          <Typography variant="h5" color="text.secondary" style={styles.shieldText}>
            we never share this data
          </Typography>
        </View>

        <Pressable
          style={styles.next}
          onPress={() => navigation?.navigate?.("OnboardingNotifications")}
        >
          <Image source={{ uri: imgChevron }} style={styles.nextIcon} />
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
  recordMask: {
    position: "absolute",
    width: 309,
    height: 309,
    opacity: 0.4,
  },
  recordTexture: {
    position: "absolute",
    width: 309,
    height: 309,
    opacity: 0.3,
  },
  header: {
    marginTop: 340,
  },
  buttonWrap: {
    marginTop: 26,
    alignItems: "center",
  },
  skip: {
    marginTop: 12,
  },
  skipText: {
    color: colors.extended.purple,
  },
  shieldRow: {
    marginTop: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.1)",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 12,
    width: 250,
  },
  shieldIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
  },
  shieldText: {
    fontSize: 12,
  },
  next: {
    position: "absolute",
    right: 32,
    bottom: 120,
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  nextIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
  },
});

export default OnboardingSyncContactsScreen;
