import React from "react";
import { View, StyleSheet, Image, ScrollView, Pressable } from "react-native";
import { colors, ProgressDots, Typography } from "@jukebox/ui";

const imgAlbum1 =
  "https://www.figma.com/api/mcp/asset/c372dbcf-b02c-4e9e-b9d5-5af4118645dc";
const imgAlbum2 =
  "https://www.figma.com/api/mcp/asset/15e3b404-6b93-49dd-9a8f-5832261d1cef";
const imgAlbum3 =
  "https://www.figma.com/api/mcp/asset/7411367c-e9c2-4a48-b55a-d93d65eb86c1";
const imgAlbum4 =
  "https://www.figma.com/api/mcp/asset/f86c6125-0243-497f-a479-05c21bd5b2f1";
const imgAlbum5 =
  "https://www.figma.com/api/mcp/asset/5766d2a3-3fef-4a47-a06f-dd5e69efbbc2";
const imgVinylPlayer =
  "https://www.figma.com/api/mcp/asset/ca2773b7-d62d-4bec-b5ea-6a475a121bee";
const imgRedNeon =
  "https://www.figma.com/api/mcp/asset/4f063211-e435-4f37-9cbd-12d40ed589ea";
const imgBlueNeon =
  "https://www.figma.com/api/mcp/asset/580e6561-cb6e-4573-9567-2a72026cc05b";
const imgJukeboxLogo =
  "https://www.figma.com/api/mcp/asset/a02e5ef7-da3f-457a-bce4-9a0fcc9b369e";

export const OnboardingViewJukeboxScreen: React.FC<{ navigation?: any }> = ({
  navigation,
}) => {
  return (
    <View style={styles.screen}>
      <View style={styles.background}>
        <View style={styles.neonFrame}>
          <Image source={{ uri: imgRedNeon }} style={styles.neonLeft} />
          <Image source={{ uri: imgBlueNeon }} style={styles.neonRight} />
          <Image source={{ uri: imgJukeboxLogo }} style={styles.logo} />
        </View>

        <View style={styles.vinylWrap}>
          <Image source={{ uri: imgVinylPlayer }} style={styles.vinyl} />
          <View style={styles.albumStack}>
            <Image source={{ uri: imgAlbum1 }} style={[styles.album, styles.albumFront]} />
            <Image source={{ uri: imgAlbum2 }} style={[styles.album, styles.albumMid]} />
            <Image source={{ uri: imgAlbum3 }} style={[styles.album, styles.albumBack]} />
          </View>
        </View>

        <View style={styles.tabs}>
          <Typography variant="h5" color="text.primary" style={styles.tabActive}>
            ALBUMS
          </Typography>
          <Typography variant="h5" color="text.secondary" style={styles.tab}>
            SONGS
          </Typography>
          <Typography variant="h5" color="text.secondary" style={styles.tab}>
            EVENTS
          </Typography>
        </View>

        <View style={styles.card}>
          <Typography variant="h5" color="text.primary" style={styles.cardTitle}>
            YOUR JUKEBOX
          </Typography>
          <ScrollView
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.listRow}>
              <Typography variant="h3" color="text.primary" style={styles.rank}>
                1.
              </Typography>
              <Image source={{ uri: imgAlbum1 }} style={styles.listImage} />
              <View style={styles.listMeta}>
                <Typography variant="h5" color="text.secondary" style={styles.artist}>
                  Kings of Leon
                </Typography>
                <Typography variant="h4" color="text.primary" style={styles.song}>
                  At the Apollo
                </Typography>
              </View>
            </View>
            <View style={styles.separator} />
            <View style={styles.listRow}>
              <Typography variant="h3" color="text.primary" style={styles.rank}>
                2.
              </Typography>
              <Image source={{ uri: imgAlbum2 }} style={styles.listImage} />
              <View style={styles.listMeta}>
                <Typography variant="h5" color="text.secondary" style={styles.artist}>
                  Backseat Lovers
                </Typography>
                <Typography variant="h4" color="text.primary" style={styles.song}>
                  Tranquility Base Hotel & Casio
                </Typography>
              </View>
            </View>
            <View style={styles.separator} />
            <View style={styles.listRow}>
              <Typography variant="h3" color="text.primary" style={styles.rank}>
                3.
              </Typography>
              <Image source={{ uri: imgAlbum3 }} style={styles.listImage} />
              <View style={styles.listMeta}>
                <Typography variant="h5" color="text.secondary" style={styles.artist}>
                  Pink Floyd
                </Typography>
                <Typography variant="h4" color="text.primary" style={styles.song}>
                  The View From the Afternoon
                </Typography>
              </View>
            </View>
            <View style={styles.separator} />
            <View style={styles.listRow}>
              <Typography variant="h3" color="text.primary" style={styles.rank}>
                4.
              </Typography>
              <Image source={{ uri: imgAlbum4 }} style={styles.listImage} />
              <View style={styles.listMeta}>
                <Typography variant="h5" color="text.secondary" style={styles.artist}>
                  Arctic Monkeys
                </Typography>
                <Typography variant="h4" color="text.primary" style={styles.song}>
                  Do I Wanna Know?
                </Typography>
              </View>
            </View>
            <View style={styles.separator} />
            <View style={styles.listRow}>
              <Typography variant="h3" color="text.primary" style={styles.rank}>
                5.
              </Typography>
              <Image source={{ uri: imgAlbum5 }} style={styles.listImage} />
              <View style={styles.listMeta}>
                <Typography variant="h5" color="text.secondary" style={styles.artist}>
                  Arctic Monkeys
                </Typography>
                <Typography variant="h4" color="text.primary" style={styles.song}>
                  R U Mine?
                </Typography>
              </View>
            </View>
          </ScrollView>

          <Typography
            variant="h5"
            color="text.secondary"
            style={styles.shareText}
          >
            Let’s get your friends access to Jukebox!
          </Typography>
          <Pressable
            style={styles.shareButton}
            onPress={() => navigation?.navigate?.("OnboardingJukeboxHome")}
          >
            <Typography variant="h4" color="text.primary" style={styles.shareLabel}>
              share with 5 friends
            </Typography>
          </Pressable>
        </View>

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
    backgroundColor: "black",
  },
  background: {
    flex: 1,
    backgroundColor: colors.background.primary,
    borderRadius: 50,
    paddingTop: 24,
  },
  neonFrame: {
    alignItems: "center",
    justifyContent: "center",
  },
  neonLeft: {
    position: "absolute",
    left: 12,
    top: 12,
    width: 180,
    height: 140,
    resizeMode: "contain",
  },
  neonRight: {
    position: "absolute",
    right: 12,
    top: 12,
    width: 180,
    height: 140,
    resizeMode: "contain",
  },
  logo: {
    width: 48,
    height: 38,
    marginTop: 24,
    resizeMode: "contain",
  },
  vinylWrap: {
    marginTop: 16,
    alignItems: "center",
  },
  vinyl: {
    width: 360,
    height: 180,
    resizeMode: "contain",
  },
  albumStack: {
    position: "absolute",
    right: 42,
    top: 10,
    width: 180,
    height: 120,
  },
  album: {
    width: 110,
    height: 110,
    borderRadius: 8,
    position: "absolute",
  },
  albumFront: {
    left: 0,
    top: 10,
  },
  albumMid: {
    left: 50,
    top: 16,
  },
  albumBack: {
    left: 100,
    top: 24,
  },
  tabs: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 24,
  },
  tab: {
    fontSize: 11,
    letterSpacing: 1.2,
  },
  tabActive: {
    fontSize: 11,
    letterSpacing: 1.2,
    color: colors.primary[500],
  },
  card: {
    marginTop: 14,
    marginHorizontal: 24,
    backgroundColor: "rgba(10,15,20,0.35)",
    borderRadius: 20,
    padding: 16,
    flex: 1,
  },
  cardTitle: {
    fontSize: 11,
    letterSpacing: 1.1,
    marginBottom: 12,
  },
  list: {
    gap: 12,
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  rank: {
    width: 22,
    fontSize: 18,
  },
  listImage: {
    width: 40,
    height: 40,
    borderRadius: 6,
  },
  listMeta: {
    flex: 1,
    gap: 2,
  },
  artist: {
    fontSize: 11,
    color: colors.text.secondary,
  },
  song: {
    fontSize: 15,
  },
  separator: {
    height: 1,
    backgroundColor: "rgba(217,217,217,0.05)",
  },
  shareText: {
    marginTop: 16,
    fontSize: 12,
    color: colors.text.tertiary,
  },
  shareButton: {
    marginTop: 14,
    height: 52,
    borderRadius: 18,
    backgroundColor: colors.extended.purple,
    alignItems: "center",
    justifyContent: "center",
  },
  shareLabel: {
    fontSize: 16,
  },
  dots: {
    marginTop: 16,
    alignItems: "center",
  },
});

export default OnboardingViewJukeboxScreen;
