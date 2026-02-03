import React, { useState } from "react";
import { View, StyleSheet, Image, Pressable, TextInput } from "react-native";
import {
  colors,
  OutlineInput,
  OnboardingHeader,
  Typography,
} from "@jukebox/ui";

const imgRecordGlow =
  "https://www.figma.com/api/mcp/asset/d82fcb12-05ab-40be-a36c-fcf4620e6b91";
const imgRecordTexture =
  "https://www.figma.com/api/mcp/asset/61c70ae9-c56e-4458-8211-969c24a1d09a";
const imgRecordSubtractOuter =
  "https://www.figma.com/api/mcp/asset/58c35481-727e-416c-8e81-a3ad053c1c6a";
const imgRecordSubtract =
  "https://www.figma.com/api/mcp/asset/6eabaee4-2220-4be9-a1b8-cf75d2fee654";
const imgRecordGroup =
  "https://www.figma.com/api/mcp/asset/6e940b07-0726-4d5c-9545-696c5ffffaa8";
const imgSinCurve =
  "https://www.figma.com/api/mcp/asset/6f03eb50-1590-4e8b-b18b-f0d8e5f2827d";
const imgBack =
  "https://www.figma.com/api/mcp/asset/a7ed9666-95c4-48b2-b607-65dce895bce2";
const imgProfileRing =
  "https://www.figma.com/api/mcp/asset/10f99778-e6f4-4295-92b7-70cf3b032dcf";
const imgProfileIcon =
  "https://www.figma.com/api/mcp/asset/fbe8a1d4-003f-46fe-9a64-7146a375357f";
const imgArrow =
  "https://www.figma.com/api/mcp/asset/51046f28-23b3-403e-9a78-032cd61c97b2";

export const OnboardingCompleteProfileScreen: React.FC<{ navigation?: any }> = ({
  navigation,
}) => {
  const [firstName, setFirstName] = useState("Xander");
  const [lastName, setLastName] = useState("Hastings");
  const [bio, setBio] = useState(
    "Just a crack head who likes to design and code.",
  );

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
            title="Complete your profile"
            subtitle="let em know what wave you’re on"
            onBack={() => navigation?.goBack?.()}
            backIcon={imgBack}
          />
          <Image source={{ uri: imgProfileRing }} style={styles.profileRing} />
          <Image source={{ uri: imgProfileIcon }} style={styles.profileIcon} />
        </View>

        <View style={styles.form}>
          <OutlineInput
            label="first name"
            value={firstName}
            onChangeText={setFirstName}
          />
          <OutlineInput
            label="last name"
            value={lastName}
            onChangeText={setLastName}
          />
          <View style={styles.bioWrap}>
            <Typography variant="h5" color="text.tertiary" style={styles.bioLabel}>
              bio
            </Typography>
            <TextInput
              value={bio}
              onChangeText={setBio}
              multiline
              style={styles.bioInput}
            />
          </View>
        </View>

        <Pressable
          style={styles.nextButton}
          onPress={() => navigation?.navigate?.("OnboardingListen")}
        >
          <Image source={{ uri: imgArrow }} style={styles.nextIcon} />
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
  profileRing: {
    position: "absolute",
    right: 16,
    top: 16,
    width: 83,
    height: 83,
  },
  profileIcon: {
    position: "absolute",
    right: 46,
    top: 46,
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  form: {
    marginTop: 26,
    gap: 18,
  },
  bioWrap: {
    width: "100%",
  },
  bioLabel: {
    fontSize: 12,
    marginBottom: 6,
  },
  bioInput: {
    height: 100,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: colors.text.primary,
    fontSize: 12,
  },
  nextButton: {
    position: "absolute",
    right: 36,
    bottom: 145,
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.primary[500],
    alignItems: "center",
    justifyContent: "center",
  },
  nextIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
  },
});

export default OnboardingCompleteProfileScreen;
