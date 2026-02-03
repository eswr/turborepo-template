import React, { useState } from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import {
  colors,
  OutlineInput,
  OnboardingHeader,
  PillButton,
  Typography,
} from "@jukebox/ui";

const imgBack =
  "https://www.figma.com/api/mcp/asset/338e89a2-647f-49fa-bdde-1d4a7e230a11";
const imgChevron =
  "https://www.figma.com/api/mcp/asset/f4b454a0-d608-4643-b40b-e9ad748da5ed";
const imgRecordGlow =
  "https://www.figma.com/api/mcp/asset/6dc86e71-f62a-4a97-84ff-f6502f4d7d95";
const imgRecordSubtract =
  "https://www.figma.com/api/mcp/asset/e2273d2f-5111-4762-9f7a-ed94770cdd8b";
const imgRecordGroup =
  "https://www.figma.com/api/mcp/asset/21c41632-a723-45a6-a659-6132c11bf2d7";
const imgRecordMask =
  "https://www.figma.com/api/mcp/asset/b46a0339-540c-4f05-b8c5-4ed269d15b32";
const imgRecordTexture =
  "https://www.figma.com/api/mcp/asset/06fb776e-2540-4777-be57-d940afb29136";
const imgSinCurve =
  "https://www.figma.com/api/mcp/asset/fedf2116-66c0-487f-aca7-4f00cb468755";
const imgArrow =
  "https://www.figma.com/api/mcp/asset/f2fd9f58-2e75-440a-b62e-1ea45e169734";

export const OnboardingChooseUsernameScreen: React.FC<{ navigation?: any }> = ({
  navigation,
}) => {
  const [username, setUsername] = useState("");
  const [state, setState] = useState<"default" | "error" | "success">(
    "default",
  );
  const helperText =
    state === "error"
      ? "sorry that one’s taken :("
      : state === "success"
        ? "nice choice!"
        : undefined;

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
            title="Choose a username"
            subtitle="this is how people will find you"
            onBack={() => navigation?.goBack?.()}
            backIcon={imgBack}
          />
        </View>

        <View style={styles.inputBlock}>
          <OutlineInput
            value={username}
            onChangeText={(value) => {
              setUsername(value);
              if (value.length > 6) setState("success");
              else if (value.length > 0) setState("error");
              else setState("default");
            }}
            placeholder="@ username"
            helperText={helperText}
            state={state}
          />
        </View>

        <Pressable
          style={styles.cta}
          onPress={() => navigation?.navigate?.("OnboardingSyncContacts")}
        >
          <Image source={{ uri: imgArrow }} style={styles.ctaArrow} />
        </Pressable>

        <View style={styles.equalizer}>
          {Array.from({ length: 60 }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.equalizerBar,
                index % 3 === 0 && styles.equalizerBarTall,
                index % 4 === 0 && styles.equalizerBarMid,
                index % 5 === 0 && styles.equalizerBarAccent,
              ]}
            />
          ))}
        </View>

        <PillButton
          label="Next"
          onPress={() => navigation?.navigate?.("OnboardingSyncContacts")}
          variant="primary"
          iconRight={imgChevron}
        />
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
    width: 777,
    height: 462,
    left: -193,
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
  inputBlock: {
    marginTop: 24,
  },
  cta: {
    position: "absolute",
    right: 32,
    top: 496,
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaArrow: {
    width: 18,
    height: 18,
    resizeMode: "contain",
  },
  equalizer: {
    position: "absolute",
    bottom: 36,
    left: 9,
    height: 27,
    flexDirection: "row",
    gap: 4,
  },
  equalizerBar: {
    width: 2,
    height: 8,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  equalizerBarMid: {
    height: 16,
    backgroundColor: "rgba(255,37,103,0.3)",
  },
  equalizerBarTall: {
    height: 23,
    backgroundColor: "rgba(255,37,103,0.6)",
  },
  equalizerBarAccent: {
    height: 10,
    backgroundColor: "rgba(255,37,103,0.15)",
  },
});

export default OnboardingChooseUsernameScreen;
