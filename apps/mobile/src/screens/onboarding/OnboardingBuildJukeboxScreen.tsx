import React from "react";
import { View, StyleSheet, Image, Pressable, ScrollView } from "react-native";
import {
  colors,
  MusicCard,
  OnboardingHeader,
  PillButton,
  Typography,
} from "@jukebox/ui";

const imgRecordGlow =
  "https://www.figma.com/api/mcp/asset/ff909359-8bc9-46e2-9165-9d3c464fae74";
const imgRecordTexture =
  "https://www.figma.com/api/mcp/asset/79b377d9-0df5-4f16-93dd-1edc7b559b8e";
const imgRecordSubtractOuter =
  "https://www.figma.com/api/mcp/asset/d91fe6dd-adfc-481f-a39c-f5f6c60670ff";
const imgRecordSubtract =
  "https://www.figma.com/api/mcp/asset/69c1a10a-5c90-4818-b052-3110e9a96017";
const imgRecordGroup =
  "https://www.figma.com/api/mcp/asset/7119f17e-cbdd-4f16-abf8-231c1e110a6e";
const imgSinCurve =
  "https://www.figma.com/api/mcp/asset/2aa99700-c28c-421e-adf1-a29586a50cc1";
const imgBack =
  "https://www.figma.com/api/mcp/asset/f504925b-481e-41bb-8599-346c0f06c678";
const imgClose =
  "https://www.figma.com/api/mcp/asset/0f461ae9-bf42-4571-b943-e75727c285c5";
const imgAdd =
  "https://www.figma.com/api/mcp/asset/f34810e2-c340-4f2f-9a2f-ebc4e8464766";
const imgAlbum1 =
  "https://www.figma.com/api/mcp/asset/201fac0b-c135-45a5-90cb-1efb80cd22a6";
const imgAlbum2 =
  "https://www.figma.com/api/mcp/asset/6004917a-1341-4cca-8b8b-45e1be6d98b5";

export const OnboardingBuildJukeboxScreen: React.FC<{ navigation?: any }> = ({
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
            title="Build your Jukebox (top 5)"
            subtitle="you can always change it later"
            onBack={() => navigation?.goBack?.()}
            backIcon={imgBack}
          />
        </View>

        <ScrollView
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        >
          <MusicCard
            artwork={imgAlbum1}
            title="Joining The Dots"
            meta="Arctic Monkeys • My Propeller • 2010"
            actionIcon={imgClose}
          />
          <MusicCard
            artwork={imgAlbum2}
            title="Cornerstone"
            meta="Arctic Monkeys • Humbug • 2009"
            actionIcon={imgClose}
          />
        </ScrollView>

        <View style={styles.addWrap}>
          <PillButton
            label="Add music"
            variant="outline"
            iconLeft={imgAdd}
            onPress={() => navigation?.navigate?.("OnboardingBuildJukeboxList")}
          />
          <Typography variant="h5" color="text.secondary" style={styles.progress}>
            2/5
          </Typography>
        </View>

        <Pressable style={styles.disabledCta}>
          <Typography variant="h3" color="text.primary" style={styles.disabledText}>
            view your jukebox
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
  list: {
    gap: 14,
    paddingTop: 24,
    paddingBottom: 12,
  },
  addWrap: {
    alignItems: "center",
    marginTop: 8,
    gap: 10,
  },
  progress: {
    color: colors.secondary.green[500],
    fontSize: 13,
  },
  disabledCta: {
    marginTop: 30,
    height: 52,
    borderRadius: 18,
    backgroundColor: colors.primary[500],
    opacity: 0.5,
    alignItems: "center",
    justifyContent: "center",
  },
  disabledText: {
    fontSize: 19,
    fontWeight: "600",
  },
});

export default OnboardingBuildJukeboxScreen;
