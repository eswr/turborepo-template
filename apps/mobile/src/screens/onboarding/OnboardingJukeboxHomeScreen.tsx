import React from "react";
import { View, StyleSheet, Image, ScrollView } from "react-native";
import { colors, Typography } from "@jukebox/ui";

const imgConfetti =
  "https://www.figma.com/api/mcp/asset/d632dec4-f44a-43ce-9f4f-0dca4d638054";
const imgAdjust =
  "https://www.figma.com/api/mcp/asset/6faebbc6-9139-4f2e-b210-4317b5ad7558";
const imgNotifs =
  "https://www.figma.com/api/mcp/asset/9b631cae-8a13-4bfa-bef8-045bffcf4024";
const imgAdd15 =
  "https://www.figma.com/api/mcp/asset/665d2484-cc47-4412-a8eb-dade01126582";
const imgAvatar =
  "https://www.figma.com/api/mcp/asset/eefac5d3-5de7-425c-b7c6-b137452a7168";
const imgAlbum =
  "https://www.figma.com/api/mcp/asset/5d4e2b40-6f7f-467e-9bc3-b4fd052159ad";
const imgSpotify =
  "https://www.figma.com/api/mcp/asset/5736f4aa-99b5-4bfa-91d1-34ee880b758d";
const imgSocialIcon =
  "https://www.figma.com/api/mcp/asset/30aca5cd-428e-4386-bb00-549ea4ab76a5";
const imgUnion =
  "https://www.figma.com/api/mcp/asset/564bb0af-137c-4221-98b6-0fab1d87da01";
const imgRepeat =
  "https://www.figma.com/api/mcp/asset/7592d855-0019-4c79-8b58-a676332590e5";
const imgIconsaxOutlineHome2 =
  "https://www.figma.com/api/mcp/asset/4696ccb5-1eeb-4234-8b7e-56a954cb562e";
const imgAdd14 =
  "https://www.figma.com/api/mcp/asset/56a48c53-a499-4c1d-9ae4-e7643b7aaf07";
const imgPlus =
  "https://www.figma.com/api/mcp/asset/3c9f7d6e-aabb-45e6-9bdc-513397a69f21";
const imgCustomMic =
  "https://www.figma.com/api/mcp/asset/491645d5-70ca-4041-bf10-067dd902094c";
const imgHeadphone =
  "https://www.figma.com/api/mcp/asset/fe3b0551-77fc-4355-a54e-9deee406c2d5";

export const OnboardingJukeboxHomeScreen: React.FC = () => {
  return (
    <View style={styles.screen}>
      <Image source={{ uri: imgConfetti }} style={styles.confetti} />
      <Image source={{ uri: imgConfetti }} style={styles.confettiAlt} />

      <View style={styles.header}>
        <Image source={{ uri: imgAdjust }} style={styles.headerIcon} />
        <View style={styles.logoWrap}>
          <Typography variant="h4" color="text.primary" style={styles.logoText}>
            JUKEBOX
          </Typography>
          <Image source={{ uri: imgAdd15 }} style={styles.logoAdd} />
        </View>
        <Image source={{ uri: imgNotifs }} style={styles.headerNotif} />
      </View>

      <View style={styles.tabs}>
        <Typography variant="h5" color="text.primary" style={styles.tabActive}>
          Feed
        </Typography>
        <Typography variant="h5" color="text.secondary" style={styles.tab}>
          For You
        </Typography>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Image source={{ uri: imgAvatar }} style={styles.avatar} />
            <View style={styles.userInfo}>
              <Typography variant="h4" color="text.primary">
                Liz Taylor
              </Typography>
              <Typography variant="h5" color="text.secondary">
                @liz-taylor-1214
              </Typography>
            </View>
          </View>
          <View style={styles.songRow}>
            <View style={styles.songInfo}>
              <View style={styles.listenBadge}>
                <Image source={{ uri: imgSpotify }} style={styles.listenIcon} />
                <Typography variant="h5" color="text.secondary" style={styles.listenText}>
                  Listen
                </Typography>
              </View>
              <Typography variant="h3" color="text.primary" style={styles.songTitle}>
                Don’t Let Me Down
              </Typography>
              <Typography variant="h5" color="text.secondary">
                P.O.D · Song
              </Typography>
            </View>
            <Image source={{ uri: imgAlbum }} style={styles.album} />
          </View>
          <Typography variant="h5" color="text.secondary" style={styles.reviewLabel}>
            Review
          </Typography>
          <Typography variant="h5" color="text.primary" style={styles.reviewText}>
            I honestly think john is smiling in heaven on this one good job POD great cover
          </Typography>
          <View style={styles.socialRow}>
            <View style={styles.socialChip}>
              <Image source={{ uri: imgSocialIcon }} style={styles.socialIcon} />
              <Typography variant="h5" color="text.primary">
                1.8K
              </Typography>
            </View>
            <View style={styles.socialChip}>
              <Image source={{ uri: imgUnion }} style={styles.socialIcon} />
              <Typography variant="h5" color="text.primary">
                124
              </Typography>
            </View>
            <View style={styles.socialChip}>
              <Image source={{ uri: imgRepeat }} style={styles.socialIcon} />
              <Typography variant="h5" color="text.primary">
                38
              </Typography>
            </View>
            <Typography variant="h5" color="text.secondary" style={styles.timeText}>
              2 hours
            </Typography>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <Image source={{ uri: imgIconsaxOutlineHome2 }} style={styles.bottomIcon} />
        <Image source={{ uri: imgAdd14 }} style={styles.bottomIcon} />
        <View style={styles.bottomPlusWrap}>
          <Image source={{ uri: imgPlus }} style={styles.bottomPlus} />
        </View>
        <Image source={{ uri: imgCustomMic }} style={styles.bottomIcon} />
        <Image source={{ uri: imgHeadphone }} style={styles.bottomIcon} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  confetti: {
    position: "absolute",
    width: 670,
    height: 670,
    left: -80,
    top: 80,
    resizeMode: "contain",
    opacity: 0.9,
  },
  confettiAlt: {
    position: "absolute",
    width: 670,
    height: 670,
    left: -420,
    top: -120,
    resizeMode: "contain",
    opacity: 0.9,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  headerIcon: {
    width: 32,
    height: 32,
    resizeMode: "contain",
  },
  headerNotif: {
    width: 36,
    height: 36,
    resizeMode: "contain",
  },
  logoWrap: {
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: 18,
    letterSpacing: 12,
  },
  logoAdd: {
    position: "absolute",
    right: -18,
    top: -4,
    width: 18,
    height: 18,
  },
  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 14,
  },
  tab: {
    fontSize: 13,
  },
  tabActive: {
    fontSize: 13,
    color: colors.primary[500],
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 120,
    gap: 16,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 20,
    padding: 16,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  userInfo: {
    gap: 3,
  },
  songRow: {
    flexDirection: "row",
    marginTop: 14,
    alignItems: "center",
  },
  songInfo: {
    flex: 1,
    gap: 6,
  },
  listenBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    alignSelf: "flex-start",
  },
  listenIcon: {
    width: 16,
    height: 16,
  },
  listenText: {
    fontSize: 11,
  },
  songTitle: {
    fontSize: 20,
  },
  album: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  reviewLabel: {
    marginTop: 12,
    fontSize: 13,
  },
  reviewText: {
    marginTop: 4,
    fontSize: 12,
  },
  socialRow: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  socialChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  socialIcon: {
    width: 15,
    height: 15,
    resizeMode: "contain",
  },
  timeText: {
    marginLeft: "auto",
  },
  bottomNav: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 92,
    backgroundColor: colors.background.primary,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingBottom: 18,
  },
  bottomIcon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  bottomPlusWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(10,15,20,0.6)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -32,
  },
  bottomPlus: {
    width: 28,
    height: 28,
    resizeMode: "contain",
  },
});

export default OnboardingJukeboxHomeScreen;
