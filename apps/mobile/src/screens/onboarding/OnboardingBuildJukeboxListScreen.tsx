import React, { useState } from "react";
import { View, StyleSheet, Image, ScrollView, Pressable } from "react-native";
import {
  colors,
  MusicCard,
  OnboardingHeader,
  SegmentedControl,
  Typography,
} from "@jukebox/ui";

const imgRecordGlow =
  "https://www.figma.com/api/mcp/asset/c1cea0e5-af83-430f-b8e7-6ad552354000";
const imgRecordTexture =
  "https://www.figma.com/api/mcp/asset/e323de0f-3692-4af5-8b35-f036724f41af";
const imgRecordSubtractOuter =
  "https://www.figma.com/api/mcp/asset/2f0b2e1e-10a2-4496-979e-8fd3275503b3";
const imgRecordSubtract =
  "https://www.figma.com/api/mcp/asset/053f64cd-a659-4cdf-8238-c195e0667823";
const imgRecordGroup =
  "https://www.figma.com/api/mcp/asset/b873adb8-f4db-4892-8cd8-12008c1fbb61";
const imgSinCurve =
  "https://www.figma.com/api/mcp/asset/84f10d38-cb2e-4b0c-91b8-0e7cd7de2112";
const imgBack =
  "https://www.figma.com/api/mcp/asset/4f84ab25-4eaa-4ee4-aaf3-da2810d42e84";
const imgProgress =
  "https://www.figma.com/api/mcp/asset/759fea3d-4862-4d85-b99c-2093f6230750";
const imgAlbum1 =
  "https://www.figma.com/api/mcp/asset/c3a96fd4-9860-4cba-8d18-dfd3757484fa";
const imgAlbum2 =
  "https://www.figma.com/api/mcp/asset/95d8ddd4-edd4-4a1a-bd34-87791c241f91";
const imgAlbum3 =
  "https://www.figma.com/api/mcp/asset/3c1b3311-d782-4a04-a60b-d7c1c09ee913";
const imgAlbum4 =
  "https://www.figma.com/api/mcp/asset/f455e2a2-e9a7-4aff-8922-f5fddfff2988";
const imgAlbum5 =
  "https://www.figma.com/api/mcp/asset/2668f519-03af-45a3-8cb2-af103bb3257a";
const imgAlbum6 =
  "https://www.figma.com/api/mcp/asset/70baec62-6643-40d1-8595-c301b3e8d94e";
const imgAlbum7 =
  "https://www.figma.com/api/mcp/asset/4629a575-baf3-4704-a566-174595c89688";
const imgPlus =
  "https://www.figma.com/api/mcp/asset/06e67c1e-7dac-4229-9895-d310ede322f5";
const imgPlusAlt =
  "https://www.figma.com/api/mcp/asset/caf54207-9673-475f-b778-ea2b863ec7a1";
const imgClose =
  "https://www.figma.com/api/mcp/asset/1f906940-9e09-42cb-8793-ed5aeb4507c9";
const imgPlusAlt2 =
  "https://www.figma.com/api/mcp/asset/b0e45fee-8c14-47c7-b08f-078d96fadc22";
const imgCloseAlt =
  "https://www.figma.com/api/mcp/asset/93e49cf9-a872-4e5a-a58f-8e43cb2af78d";

export const OnboardingBuildJukeboxListScreen: React.FC<{ navigation?: any }> = ({
  navigation,
}) => {
  const [filter, setFilter] = useState<"albums" | "songs">("albums");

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

        <View style={styles.sheet}>
          <View style={styles.sheetHeader}>
            <OnboardingHeader
              title="Build your Jukebox"
              subtitle="you can always change it later"
              onBack={() => navigation?.goBack?.()}
              backIcon={imgBack}
            />
          </View>

          <View style={styles.segmentWrap}>
            <SegmentedControl
              options={[
                { label: "Albums", value: "albums" },
                { label: "Songs", value: "songs" },
              ]}
              value={filter}
              onChange={setFilter}
            />
          </View>

          <ScrollView
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          >
            <MusicCard
              artwork={imgAlbum1}
              title="I Wanna Be Yours"
              meta="Arctic Monkeys • AM • 2023"
              actionIcon={imgPlus}
            />
            <MusicCard
              artwork={imgAlbum2}
              title="505"
              meta="Arctic Monkeys • Favourite Worst Nightmare • 2007"
              actionIcon={imgPlusAlt}
            />
            <MusicCard
              artwork={imgAlbum3}
              title="Cornerstone"
              meta="Arctic Monkeys • Humbug • 2009"
              actionIcon={imgClose}
              selected
            />
            <MusicCard
              artwork={imgAlbum4}
              title="On the Run From the MI5"
              meta="Arctic Monkeys • Bigger Boys & Stolen Swee... • 2006"
              actionIcon={imgPlusAlt2}
            />
            <MusicCard
              artwork={imgAlbum5}
              title="Black Treacle"
              meta="Arctic Monkeys • Suck It and See • 2011"
              actionIcon={imgPlus}
            />
            <MusicCard
              artwork={imgAlbum2}
              title="D Is for Dangerous"
              meta="Arctic Monkeys • Favourite Worst Nightmare • 2007"
              actionIcon={imgPlus}
            />
            <MusicCard
              artwork={imgAlbum6}
              title="Joining The Dots"
              meta="Arctic Monkeys • My Propeller • 2010"
              actionIcon={imgCloseAlt}
              selected
            />
            <MusicCard
              artwork={imgAlbum7}
              title="Body Paint"
              meta="Arctic Monkeys • The Car • 2022"
              actionIcon={imgPlus}
            />
          </ScrollView>

          <Pressable
            style={styles.progressWrap}
            onPress={() => navigation?.navigate?.("OnboardingShare")}
          >
            <Image source={{ uri: imgProgress }} style={styles.progress} />
            <Typography
              variant="h5"
              color="text.secondary"
              style={styles.progressText}
            >
              2/5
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
  sheet: {
    marginTop: 168,
    backgroundColor: colors.background.primary,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    paddingHorizontal: 24,
    paddingTop: 10,
    flex: 1,
  },
  sheetHeader: {
    marginTop: 16,
  },
  segmentWrap: {
    marginTop: 20,
    alignItems: "center",
  },
  list: {
    paddingTop: 18,
    paddingBottom: 120,
    gap: 14,
  },
  progressWrap: {
    position: "absolute",
    left: -7,
    right: 0,
    bottom: 70,
    height: 142,
    justifyContent: "center",
    alignItems: "center",
  },
  progress: {
    width: 467,
    height: 142,
    resizeMode: "contain",
  },
  progressText: {
    textAlign: "center",
    color: colors.secondary.green[500],
  },
});

export default OnboardingBuildJukeboxListScreen;
