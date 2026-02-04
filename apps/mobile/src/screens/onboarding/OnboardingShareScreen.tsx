import React from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import {
  colors,
  InviteOptionRow,
  OnboardingHeader,
  ProgressDots,
  Typography,
} from "@jukebox/ui";

const imgRecordGlow =
  "https://www.figma.com/api/mcp/asset/251314db-0acf-46e0-a5d9-948b0900f87c";
const imgRecordTexture =
  "https://www.figma.com/api/mcp/asset/893f49f7-d259-4dfa-8dd7-8ef26b4b3de6";
const imgRecordSubtractOuter =
  "https://www.figma.com/api/mcp/asset/4fc774c1-a3f3-49cc-a4ef-fc842183e960";
const imgRecordSubtract =
  "https://www.figma.com/api/mcp/asset/861d7a8d-d24a-4874-8cea-15f1920f664c";
const imgRecordGroup =
  "https://www.figma.com/api/mcp/asset/64622d94-8174-4154-975a-e1a950738943";
const imgSinCurve =
  "https://www.figma.com/api/mcp/asset/cdc9d382-97de-47a9-a57e-7a97b3c8d989";
const imgBack =
  "https://www.figma.com/api/mcp/asset/a93244ab-73d7-4bfa-98df-deebb3903a83";
const imgShareIcon =
  "https://www.figma.com/api/mcp/asset/2faf1682-23e4-42d0-820d-462f8bbad1c8";
const imgLink =
  "https://www.figma.com/api/mcp/asset/fe7d6484-3697-4bc9-8211-0a61461a6215";
const imgTextIcon =
  "https://www.figma.com/api/mcp/asset/b4043a8e-fbd9-4582-bace-e52be680f031";
const imgContactsBg =
  "https://www.figma.com/api/mcp/asset/47622cc2-d025-4bef-ba7a-c3f99ebc035a";
const imgContactsIcon =
  "https://www.figma.com/api/mcp/asset/74a39a3c-e836-4d97-9ed0-11d83bd44a7f";
const imgChevron =
  "https://www.figma.com/api/mcp/asset/14809e5d-b546-4ac3-841d-045f50b11bcd";

export const OnboardingShareScreen: React.FC<{ navigation?: any }> = ({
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
            title="Share with 5 friends"
            subtitle="and invite them to join the party"
            onBack={() => navigation?.goBack?.()}
            backIcon={imgBack}
            accessory={
              <Typography
                variant="h5"
                color="text.secondary"
                style={styles.progressText}
              >
                1/5
              </Typography>
            }
          />
        </View>

        <View style={styles.options}>
          <InviteOptionRow
            label="share invite link"
            icon={imgShareIcon}
            iconBg={colors.secondary.cyan[500]}
            trailingIcon={imgLink}
            onPress={() => navigation?.navigate?.("OnboardingViewJukebox")}
          />
          <InviteOptionRow
            label="invite via text"
            icon={imgTextIcon}
            iconBg={colors.secondary.green[500]}
            trailingIcon={imgChevron}
          />
          <InviteOptionRow
            label="invite from contacts"
            icon={imgContactsIcon}
            iconBg={colors.primary[500]}
            trailingIcon={imgChevron}
          />
        </View>

        <Pressable
          style={styles.skip}
          onPress={() => navigation?.navigate?.("OnboardingViewJukebox")}
        >
          <Typography variant="h5" color="text.secondary" style={styles.skipText}>
            skip for now
          </Typography>
        </Pressable>

        <View style={styles.dots}>
          <ProgressDots count={5} activeIndex={0} />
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
  progressText: {
    marginLeft: "auto",
    color: colors.secondary.green[500],
    fontSize: 13,
  },
  options: {
    marginTop: 26,
    gap: 12,
  },
  skip: {
    marginTop: 20,
  },
  skipText: {
    color: colors.extended.purple,
    fontSize: 13,
  },
  dots: {
    marginTop: 42,
    alignItems: "center",
  },
});

export default OnboardingShareScreen;
