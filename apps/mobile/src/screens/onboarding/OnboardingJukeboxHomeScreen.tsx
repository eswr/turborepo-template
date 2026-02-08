import React from "react";
import { View, StyleSheet, Image, ScrollView, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, Typography } from "@jukebox/ui";

const imgMenu =
  "https://www.figma.com/api/mcp/asset/4d972280-dd74-48cf-9252-e805a38cfda2";
const imgNotifs =
  "https://www.figma.com/api/mcp/asset/11cacff0-5ad0-4912-91aa-b692ee846b03";
const imgAdd15 =
  "https://www.figma.com/api/mcp/asset/4b4ee01f-6705-456d-bdb2-150215279fc1";
const imgReviewAvatar =
  "https://www.figma.com/api/mcp/asset/7e800981-6626-4951-a7d7-63c4b9ea3960";
const imgReviewAlbum =
  "https://www.figma.com/api/mcp/asset/be298853-c05b-4799-aa15-6b6d58b3e519";
const imgReviewEmoji =
  "https://www.figma.com/api/mcp/asset/7479340b-177a-4fbd-998a-0097fd889e58";
const imgReviewMore =
  "https://www.figma.com/api/mcp/asset/155effe7-0adb-4cc1-b870-251cdeb32774";
const imgReviewSpotify =
  "https://www.figma.com/api/mcp/asset/e2ef5352-3de3-400b-aab1-643dde12c8d8";
const imgReviewDot =
  "https://www.figma.com/api/mcp/asset/96ac8872-7e6f-4dc0-ae87-166c0d6e4af4";
const imgReviewStars =
  "https://www.figma.com/api/mcp/asset/dcbf8acb-d6c2-4d3d-889b-de5a71d8977a";
const imgReviewLike =
  "https://www.figma.com/api/mcp/asset/cd5a76d8-2a79-4fda-8390-2584719e1b4d";
const imgReviewComment =
  "https://www.figma.com/api/mcp/asset/d34e4629-ba51-46ba-a0b4-3addb008b085";
const imgReviewRepost =
  "https://www.figma.com/api/mcp/asset/5a3af580-450a-43c7-a521-7dafc96f46da";
const imgNewAvatar1 =
  "https://www.figma.com/api/mcp/asset/0882c13d-2572-4531-9e5b-d45ba7cacadc";
const imgNewAvatar2 =
  "https://www.figma.com/api/mcp/asset/4762dae9-a109-4d4f-8c10-3b7ab5b3e5da";
const imgNewAvatar3 =
  "https://www.figma.com/api/mcp/asset/521ea2e3-efc3-41ae-b74e-55692d30bd6f";
const imgNewAvatar4 =
  "https://www.figma.com/api/mcp/asset/5a0cbe4b-cdb2-411f-b231-87868e8ba20f";
const imgNewAvatar5 =
  "https://www.figma.com/api/mcp/asset/9ed2146c-83b4-488a-a541-544b7d1ce3d4";
const imgCuration1Top =
  "https://www.figma.com/api/mcp/asset/b1865d32-0cb3-44e0-bbe2-78e724cedbb8";
const imgCuration1Mid =
  "https://www.figma.com/api/mcp/asset/2ab4d043-3e5c-4377-b117-0a4c1a86a5fd";
const imgCuration1Base =
  "https://www.figma.com/api/mcp/asset/fa34fe60-19f9-45c8-93e8-4b1806ffa082";
const imgCuration2Top =
  "https://www.figma.com/api/mcp/asset/03e53dba-b79e-4458-b1af-101e1051e219";
const imgCuration2Mid =
  "https://www.figma.com/api/mcp/asset/1e9c7e30-8f3f-4264-aa65-2a4328395b84";
const imgCuration2Base =
  "https://www.figma.com/api/mcp/asset/6cd60add-5469-4b75-b173-75d848fe9594";
const imgCuration3Top =
  "https://www.figma.com/api/mcp/asset/03e53dba-b79e-4458-b1af-101e1051e219";
const imgCuration3Mid =
  "https://www.figma.com/api/mcp/asset/1e9c7e30-8f3f-4264-aa65-2a4328395b84";
const imgCuration3Base =
  "https://www.figma.com/api/mcp/asset/2325bc2d-1a70-4e8d-83e5-b82b11923fbe";
const imgPeople1 =
  "https://www.figma.com/api/mcp/asset/8b6460cf-51b6-468a-8862-fb60df164a27";
const imgPeople2 =
  "https://www.figma.com/api/mcp/asset/cb056d1d-3a88-4919-a739-91e72f3b9181";
const imgPeople3 =
  "https://www.figma.com/api/mcp/asset/8b98890c-8db4-4e91-87c7-ec9ec459ae01";
const imgUpcoming1 =
  "https://www.figma.com/api/mcp/asset/d2ee3329-52ea-4a74-b77f-50fd7258796d";
const imgUpcoming2 =
  "https://www.figma.com/api/mcp/asset/72a9b10e-b066-48c4-a6e1-c0e50b211839";
const imgUpcoming3 =
  "https://www.figma.com/api/mcp/asset/d2d54b47-7c10-409f-af30-4e1d54fbbaf5";
const imgLiveShow =
  "https://www.figma.com/api/mcp/asset/88651b20-f44a-4406-950f-bd3e3499dd00";
const imgNewRelease1 =
  "https://www.figma.com/api/mcp/asset/f017c0da-1376-4aba-a8bb-dede56bc42c9";
const imgNewRelease2 =
  "https://www.figma.com/api/mcp/asset/717e8557-ba51-42ca-87d7-7d583a20d8d4";
const imgNewRelease3 =
  "https://www.figma.com/api/mcp/asset/94bf5ee7-750d-4179-8946-ce62d0d44ad8";
const imgFrequencyAvatar1 =
  "https://www.figma.com/api/mcp/asset/82d0536d-d474-45a6-b711-7c7d9023a9a2";
const imgFrequencyAvatar2 =
  "https://www.figma.com/api/mcp/asset/862e8d80-4683-48c9-8873-a5a9bfcfddff";
const imgFrequencyBadge1 =
  "https://www.figma.com/api/mcp/asset/36c5355a-bf47-40a4-9e50-71579bb76509";
const imgFrequencyBadge2 =
  "https://www.figma.com/api/mcp/asset/7008a4c0-5184-4524-a876-de1689913e33";
const imgFrequencyWave =
  "https://www.figma.com/api/mcp/asset/ab7b7cb0-b3f5-456a-9957-adf9de40def0";
const imgIndieRock1 =
  "https://www.figma.com/api/mcp/asset/b5b3124d-c426-46b0-bfc5-bfec9d27b618";
const imgIndieRock2 =
  "https://www.figma.com/api/mcp/asset/0b7c1375-17e4-48f4-b13e-559207246ba3";
const imgIndieRock3 =
  "https://www.figma.com/api/mcp/asset/ea8381e0-bbb2-4002-9cba-c5042dee2764";
const imgArtistThumb1 =
  "https://www.figma.com/api/mcp/asset/0a03a44d-7dbc-481d-8b1c-7121c29a8067";
const imgArtistThumb2 =
  "https://www.figma.com/api/mcp/asset/ae5a4696-1810-479b-8f79-d64a3c048b82";
const imgArtistThumb3 =
  "https://www.figma.com/api/mcp/asset/042d0990-8da8-4351-8a0c-39bb4ed80371";
const imgArtistThumb4 =
  "https://www.figma.com/api/mcp/asset/513e56b1-59f3-4472-8f27-effce21d68d5";
const imgArtistThumb5 =
  "https://www.figma.com/api/mcp/asset/bc6570eb-91d7-42fe-997f-6838d021a46a";
const imgArtistCover1 =
  "https://www.figma.com/api/mcp/asset/9a919f16-6af2-445b-b842-d85ac9c19738";
const imgArtistCover2 =
  "https://www.figma.com/api/mcp/asset/604a3db7-da7c-4110-8349-4d1373d95623";
const imgArtistPaging =
  "https://www.figma.com/api/mcp/asset/4b271e28-bbea-4dc7-b0d3-ceaf7a314c82";
const imgBottomBar =
  "https://www.figma.com/api/mcp/asset/1fbf01cb-2aed-454e-9e3a-e0916ba15205";
const imgBottomPlusRing =
  "https://www.figma.com/api/mcp/asset/479df480-c33a-4970-8b63-623d8bd65c68";
const imgBottomHome =
  "https://www.figma.com/api/mcp/asset/cbcc8bd9-9af2-487e-885a-d2469e94d4b2";
const imgBottomDiscover =
  "https://www.figma.com/api/mcp/asset/bb580383-09d6-4529-a9f7-27440ae05d2e";
const imgBottomPlus =
  "https://www.figma.com/api/mcp/asset/be47391f-aa2b-4c7d-a9c6-9fbfcfa52311";
const imgBottomMic =
  "https://www.figma.com/api/mcp/asset/04ab6cec-f6b8-41d4-a75d-4b886f121976";
const imgBottomProfile =
  "https://www.figma.com/api/mcp/asset/094419d7-13ea-4703-9cff-eb262206332b";
const imgBottomUnderline =
  "https://www.figma.com/api/mcp/asset/3f130afa-6ef3-4178-a233-777aa0042358";
const imgBottomPlusIcon =
  "https://www.figma.com/api/mcp/asset/86db7a1f-2b0d-4bb9-a287-21b8ff47e0a7";
const imgBottomLegacyBar =
  "https://www.figma.com/api/mcp/asset/c12e76ec-2ff3-4a46-a2a9-be503d2098d5";
const imgBottomLegacyHome =
  "https://www.figma.com/api/mcp/asset/6e1b8b20-8146-470c-ad5a-f09c057465b5";
const imgBottomLegacyDiscover =
  "https://www.figma.com/api/mcp/asset/717a105a-30a9-476f-bfd2-fc8f1f647fee";
const imgBottomLegacyPlus =
  "https://www.figma.com/api/mcp/asset/7e810fb5-c8c3-4321-a42c-5f4fb7196040";
const imgBottomLegacyMic =
  "https://www.figma.com/api/mcp/asset/d7749d02-1274-4c7a-a627-245954baa7ae";
const imgBottomLegacyProfile =
  "https://www.figma.com/api/mcp/asset/6fb3469f-e762-4e37-8572-0062d3383a4e";
const imgBottomLegacyUnderline =
  "https://www.figma.com/api/mcp/asset/89575223-8ce6-43ba-a51e-f4a2ebd10c80";
const imgBottomLegacyEllipse =
  "https://www.figma.com/api/mcp/asset/9fea4893-4e28-4e00-8180-90ee88756070";
const imgBottomLegacyPlusIcon =
  "https://www.figma.com/api/mcp/asset/4de2246a-db98-497b-bb10-6243ead18ac8";

const artistSpotlightSongs = [
  { type: "Album", title: "At the Apollo", thumb: imgArtistThumb1 },
  {
    type: "Album",
    title: "Tranquility Base Hotel & Casio",
    thumb: imgArtistThumb2,
  },
  {
    type: "Song",
    title: "The View From the Afternoon",
    thumb: imgArtistThumb3,
  },
  { type: "Song", title: "Do I Wanna Know?", thumb: imgArtistThumb4 },
  { type: "Song", title: "R U Mine?", thumb: imgArtistThumb5 },
];

const artistSpotlightCards = [
  {
    cover: imgArtistCover1,
    name: "Arctic Monkeys",
    followers: "10.8K followers",
    songs: artistSpotlightSongs,
  },
  {
    cover: imgArtistCover2,
    name: "Arctic Monkeys",
    followers: "10.8K followers",
    songs: artistSpotlightSongs,
  },
];

const frequencyCards = [
  {
    name: "Alan Smith",
    handle: "@alansmith",
    avatar: imgFrequencyAvatar1,
    badge: imgFrequencyBadge1,
    match: "80%",
    matchFill: "#ab33ff",
    matchFillWidth: 109,
  },
  {
    name: "Loida R. Payne",
    handle: "@loidapayne",
    avatar: imgFrequencyAvatar2,
    badge: imgFrequencyBadge2,
    match: "65%",
    matchFill: "#4b7eff",
    matchFillWidth: 90,
  },
];

const menuTabBars = [
  { height: 10, color: "rgba(255,37,103,0.15)" },
  { height: 16, color: "rgba(255,37,103,0.3)" },
  { height: 10, color: "#ff2567" },
  { height: 10, color: "rgba(255,37,103,0.15)" },
  { height: 16, color: "rgba(255,37,103,0.3)" },
  { height: 10, color: "#ff2567" },
  { height: 23, color: "rgba(255,37,103,0.6)" },
  { height: 10, color: "#ff2567" },
  { height: 16, color: "#ff2567" },
  { height: 8, color: "rgba(255,37,103,0.6)" },
  { height: 16, color: "rgba(255,37,103,0.15)" },
  { height: 2, color: "rgba(255,37,103,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 2, color: "rgba(255,37,103,0.05)" },
  { height: 16, color: "rgba(255,37,103,0.15)" },
  { height: 8, color: "rgba(255,37,103,0.6)" },
  { height: 16, color: "#ff2567" },
  { height: 10, color: "#ff2567" },
  { height: 23, color: "rgba(255,37,103,0.6)" },
  { height: 10, color: "#ff2567" },
  { height: 16, color: "rgba(255,37,103,0.3)" },
  { height: 10, color: "rgba(255,37,103,0.15)" },
  { height: 10, color: "#ff2567" },
  { height: 16, color: "rgba(255,37,103,0.3)" },
  { height: 10, color: "rgba(255,37,103,0.15)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0)" },
  { height: 8, color: "rgba(255,255,255,0)" },
  { height: 8, color: "rgba(255,255,255,0)" },
  { height: 8, color: "rgba(255,255,255,0)" },
  { height: 8, color: "rgba(255,255,255,0)" },
  { height: 8, color: "rgba(255,255,255,0)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
  { height: 8, color: "rgba(255,255,255,0.05)" },
];

export const OnboardingJukeboxHomeScreen: React.FC = () => {
  return (
    <View style={styles.screen}>
      <View style={styles.nav}>
        <Image source={{ uri: imgMenu }} style={styles.navIcon} />
        <View style={styles.navLogoWrap}>
          <Typography style={styles.navLogoText}>
            JUKEB
            <Text style={styles.navLogoGhost}>O</Text>X
          </Typography>
          <Image source={{ uri: imgAdd15 }} style={styles.navLogoAdd} />
        </View>
        <Image source={{ uri: imgNotifs }} style={styles.navNotif} />
      </View>
      <View style={styles.navXX}>
        <Typography style={styles.navXXText}>X</Typography>
        <Typography style={styles.navXXText}>X</Typography>
      </View>

      <View style={styles.menuTab}>
        <View style={styles.menuTabBars}>
          {menuTabBars.map((bar, index) => (
            <View
              key={`menu-bar-${index}`}
              style={[
                styles.menuTabBar,
                { height: bar.height, backgroundColor: bar.color },
              ]}
            />
          ))}
        </View>
        <View style={styles.menuTabLabels}>
          <Text style={styles.menuTabFeed}>Feed</Text>
          <Text style={styles.menuTabForYou}>For You</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.frequencySection}>
          <Typography style={styles.sectionTitle}>On Your Frequency</Typography>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.frequencyRow}
          >
            {frequencyCards.map((card) => (
              <View key={card.handle} style={styles.frequencyCard}>
                <View style={styles.frequencyHeader}>
                  <View style={styles.frequencyUser}>
                    <Image source={{ uri: card.avatar }} style={styles.frequencyAvatar} />
                    <View style={styles.frequencyInfo}>
                      <Text style={styles.frequencyName}>{card.name}</Text>
                      <Text style={styles.frequencyHandle}>{card.handle}</Text>
                    </View>
                  </View>
                  <Image source={{ uri: card.badge }} style={styles.frequencyBadge} />
                </View>
                <View style={styles.frequencyActions}>
                  <View style={styles.frequencyTasteBar}>
                    <View
                      style={[
                        styles.frequencyTasteFill,
                        { width: card.matchFillWidth, backgroundColor: card.matchFill },
                      ]}
                    />
                    <Image
                      source={{ uri: imgFrequencyWave }}
                      style={styles.frequencyTasteWave}
                    />
                    <Text style={styles.frequencyTasteLabel}>Taste Match</Text>
                    <Text style={styles.frequencyTasteValue}>{card.match}</Text>
                  </View>
                  <View style={styles.frequencyFollow}>
                    <Text style={styles.frequencyFollowText}>Follow</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
        <View style={styles.indieRockSection}>
          <Typography style={styles.sectionTitle}>Because you like Indie Rock</Typography>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.indieRockRow}
          >
            <View style={styles.indieRockCard}>
              <Image source={{ uri: imgIndieRock1 }} style={styles.indieRockCover} />
              <Text style={styles.indieRockType}>Album</Text>
              <Text style={styles.indieRockTitle}>The Bed I Made</Text>
              <Text style={styles.indieRockArtist}>The Softies</Text>
            </View>
            <View style={styles.indieRockCard}>
              <Image source={{ uri: imgIndieRock2 }} style={styles.indieRockCover} />
              <Text style={styles.indieRockType}>Song</Text>
              <Text style={styles.indieRockTitle}>Carry the Zero</Text>
              <Text style={styles.indieRockArtist}>Built To Spill</Text>
            </View>
            <View style={styles.indieRockCard}>
              <Image source={{ uri: imgIndieRock3 }} style={styles.indieRockCover} />
              <Text style={styles.indieRockType}>Song</Text>
              <Text style={styles.indieRockTitle}>This Charming Man</Text>
              <Text style={styles.indieRockArtist}>The Smiths</Text>
            </View>
          </ScrollView>
        </View>
        <View style={styles.artistSpotlightSection}>
          <View style={styles.artistSpotlightHeader}>
            <Typography style={styles.sectionTitle}>Artist Spotlights</Typography>
            <Image source={{ uri: imgArtistPaging }} style={styles.artistSpotlightPaging} />
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.artistSpotlightList}
          >
            {artistSpotlightCards.map((artist, index) => (
              <View key={`${artist.name}-${index}`} style={styles.artistSpotlightCard}>
                <View style={styles.artistSpotlightCover}>
                  <Image
                    source={{ uri: artist.cover }}
                    style={styles.artistSpotlightCoverImage}
                  />
                  <LinearGradient
                    colors={["rgba(75,207,255,0.75)", "rgba(133,212,53,0)"]}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                    style={styles.artistSpotlightCoverTint}
                  />
                  <LinearGradient
                    colors={["rgba(0,0,0,0)", "rgba(38,40,44,0.75)"]}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                    style={styles.artistSpotlightCoverShade}
                  />
                  <View style={styles.artistSpotlightCoverContent}>
                    <View style={styles.artistSpotlightInfo}>
                      <Text style={styles.artistSpotlightName}>{artist.name}</Text>
                      <Text style={styles.artistSpotlightFollowers}>{artist.followers}</Text>
                    </View>
                    <View style={styles.artistSpotlightFollow}>
                      <Text style={styles.artistSpotlightFollowText}>Follow Artist</Text>
                    </View>
                  </View>
                </View>
                <LinearGradient
                  colors={["rgba(10,15,20,0.4)", "rgba(10,15,20,0.24)"]}
                  start={{ x: 0.5, y: 0 }}
                  end={{ x: 0.5, y: 1 }}
                  style={styles.artistSpotlightPopular}
                >
                  <View style={styles.artistSpotlightPopularHeader}>
                    <Text style={styles.artistSpotlightPopularTitle}>MOST POPULAR</Text>
                  </View>
                  <View style={styles.artistSpotlightSongList}>
                    {artist.songs.map((song, songIndex) => (
                      <React.Fragment key={`${song.title}-${songIndex}`}>
                        <View style={styles.artistSpotlightSongRow}>
                          <Image
                            source={{ uri: song.thumb }}
                            style={styles.artistSpotlightThumb}
                          />
                          <View style={styles.artistSpotlightSongInfo}>
                            <Text style={styles.artistSpotlightSongType}>{song.type}</Text>
                            <Text style={styles.artistSpotlightSongTitle}>{song.title}</Text>
                          </View>
                        </View>
                        {songIndex < artist.songs.length - 1 ? (
                          <View style={styles.artistSpotlightDivider} />
                        ) : null}
                      </React.Fragment>
                    ))}
                  </View>
                  <View style={styles.artistSpotlightDivider} />
                  <View style={styles.artistSpotlightSeeMore}>
                    <Text style={styles.artistSpotlightSeeMoreText}>See More</Text>
                  </View>
                </LinearGradient>
              </View>
            ))}
          </ScrollView>
        </View>
        <View style={styles.newReleaseSection}>
          <View style={styles.newReleaseHeader}>
            <Text style={styles.newReleaseTitle}>New Releases for You</Text>
            <Text style={styles.newReleaseSubtitle}>
              Recommended because you followed PUP
            </Text>
          </View>
          <View style={styles.newReleaseRow}>
            <View style={styles.newReleaseCard}>
              <Image source={{ uri: imgNewRelease1 }} style={styles.newReleaseCover} />
              <Text style={styles.newReleaseType}>Album</Text>
              <Text style={styles.newReleaseName}>The Scholars</Text>
              <Text style={styles.newReleaseArtist}>Car Seat Headrest</Text>
            </View>
            <View style={styles.newReleaseCard}>
              <Image source={{ uri: imgNewRelease2 }} style={styles.newReleaseCover} />
              <Text style={styles.newReleaseType}>Album</Text>
              <Text style={styles.newReleaseName}>Animaru</Text>
              <Text style={styles.newReleaseArtist}>Mei Semones</Text>
            </View>
            <View style={styles.newReleaseCard}>
              <Image source={{ uri: imgNewRelease3 }} style={styles.newReleaseCover} />
              <Text style={styles.newReleaseType}>Song</Text>
              <Text style={styles.newReleaseName}>Dan’s Boogie</Text>
              <Text style={styles.newReleaseArtist}>Destroyer</Text>
            </View>
          </View>
        </View>
        <View style={styles.liveSection}>
          <View style={styles.liveHeader}>
            <Text style={styles.liveTitle}>Live Shows in Your Area</Text>
            <Text style={styles.liveLink}>Show all</Text>
          </View>
          <View style={styles.liveCard}>
            <View style={styles.liveContent}>
              <View style={styles.liveInfoBlock}>
                <Text style={styles.liveLabel}>Liveshow</Text>
                <Text style={styles.liveValue}>I Meat The Pixies!</Text>
              </View>
              <View style={styles.liveDetail}>
                <Text style={styles.liveLabel}>Artist</Text>
                <Text style={styles.liveDetailValue}>Pixies</Text>
              </View>
              <View style={styles.liveDetail}>
                <Text style={styles.liveLabel}>Time & Date</Text>
                <Text style={styles.liveDetailValue}>16:00 Sunday, June 19, 2025</Text>
              </View>
              <View style={styles.liveDetail}>
                <Text style={styles.liveLabel}>Location</Text>
                <Text style={styles.liveDetailValue}>The Midway</Text>
                <Text style={styles.liveDetailValue}>
                  900 Marin St, San Francisco, CA 94124, USA
                </Text>
              </View>
            </View>
            <Image source={{ uri: imgLiveShow }} style={styles.livePoster} />
          </View>
        </View>
        <View style={styles.upcomingSection}>
          <Typography style={styles.sectionTitle}>Upcoming Releases</Typography>
          <View style={styles.upcomingRow}>
            <View style={styles.upcomingCard}>
              <View style={styles.upcomingImgRow}>
                <View style={[styles.upcomingDateBar, styles.upcomingDateBarPurple]}>
                  <Text style={styles.upcomingDateText}>JANUARY 2026</Text>
                </View>
                <Image source={{ uri: imgUpcoming1 }} style={styles.upcomingCover} />
              </View>
              <Text style={styles.upcomingType}>Song</Text>
              <Text style={styles.upcomingTitle}>Talulah’s Tape</Text>
              <Text style={styles.upcomingArtist}>Good Flying Birds</Text>
            </View>
            <View style={styles.upcomingCard}>
              <View style={styles.upcomingImgRow}>
                <View style={[styles.upcomingDateBar, styles.upcomingDateBarBlue]}>
                  <Text style={styles.upcomingDateText}>MARCH 2026</Text>
                </View>
                <Image source={{ uri: imgUpcoming2 }} style={styles.upcomingCover} />
              </View>
              <Text style={styles.upcomingType}>Album</Text>
              <Text style={styles.upcomingTitle}>Jellywish</Text>
              <Text style={styles.upcomingArtist}>Florist</Text>
            </View>
            <View style={styles.upcomingCard}>
              <View style={styles.upcomingImgRow}>
                <View style={[styles.upcomingDateBar, styles.upcomingDateBarGreen]}>
                  <Text style={styles.upcomingDateText}>APRIL 2026</Text>
                </View>
                <Image source={{ uri: imgUpcoming3 }} style={styles.upcomingCover} />
              </View>
              <Text style={styles.upcomingType}>Album</Text>
              <Text style={styles.upcomingTitle}>Instruments</Text>
              <Text style={styles.upcomingArtist}>Water Damage</Text>
            </View>
          </View>
        </View>
        <View style={styles.peopleSection}>
          <Typography style={styles.sectionTitle}>People You May Know</Typography>
          <View style={styles.peopleRow}>
            <View style={styles.peopleCard}>
              <Image source={{ uri: imgPeople1 }} style={styles.peopleAvatar} />
              <Text style={styles.peopleName}>Mary Shively</Text>
              <Text style={styles.peopleHandle}>@marieshively</Text>
              <View style={styles.peopleFollow}>
                <Text style={styles.peopleFollowText}>Follow</Text>
              </View>
            </View>
            <View style={styles.peopleCard}>
              <Image source={{ uri: imgPeople2 }} style={styles.peopleAvatar} />
              <Text style={styles.peopleName}>Clyde Malone</Text>
              <Text style={styles.peopleHandle}>@clyde-malone</Text>
              <View style={styles.peopleFollow}>
                <Text style={styles.peopleFollowText}>Follow</Text>
              </View>
            </View>
            <View style={styles.peopleCard}>
              <Image source={{ uri: imgPeople3 }} style={styles.peopleAvatar} />
              <Text style={styles.peopleName}>Jacob whitt</Text>
              <Text style={styles.peopleHandle}>@jacobwihitt</Text>
              <View style={styles.peopleFollow}>
                <Text style={styles.peopleFollowText}>Follow</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.curationSection}>
          <Typography style={styles.sectionTitle}>Popular Curations</Typography>
          <View style={styles.curationRow}>
            <View style={styles.curationCard}>
              <View style={styles.curationStack}>
                <Image source={{ uri: imgCuration1Top }} style={styles.curationImgTop} />
                <Image source={{ uri: imgCuration1Mid }} style={styles.curationImgMid} />
                <Image source={{ uri: imgCuration1Base }} style={styles.curationImgBase} />
              </View>
              <View style={styles.curationMeta}>
                <Text style={styles.curationTitle}>Best Album of 2025</Text>
                <Text style={styles.curationSub}>
                  Thus Love, Destroyer, Artic Monkeys, Pixies, Mei Semone...
                </Text>
              </View>
            </View>
            <View style={styles.curationCard}>
              <View style={styles.curationStack}>
                <Image source={{ uri: imgCuration2Top }} style={styles.curationImgTop} />
                <Image source={{ uri: imgCuration2Mid }} style={styles.curationImgMid} />
                <Image source={{ uri: imgCuration2Base }} style={styles.curationImgBase} />
              </View>
              <View style={styles.curationMeta}>
                <Text style={styles.curationTitle}>Top Indie Essentials</Text>
                <Text style={styles.curationSub}>
                  Wussy, Marina Allen, Geordie Greep, Maxband, Bad Moves...
                </Text>
              </View>
            </View>
            <View style={styles.curationCard}>
              <View style={styles.curationStack}>
                <Image source={{ uri: imgCuration3Top }} style={styles.curationImgTop} />
                <Image source={{ uri: imgCuration3Mid }} style={styles.curationImgMid} />
                <Image source={{ uri: imgCuration3Base }} style={styles.curationImgBase} />
              </View>
              <View style={styles.curationMeta}>
                <Text style={styles.curationTitle}>Dan’s Boogie</Text>
                <Text style={styles.curationSub}>Kim Deal, Dummy, Madi Diaz, Julie</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.newSection}>
          <Typography style={styles.sectionTitle}>New on Jukebox</Typography>
          <View style={styles.newList}>
            <View style={styles.newCard}>
              <View style={styles.newCardContent}>
                <View style={styles.newUser}>
                  <Image source={{ uri: imgNewAvatar1 }} style={styles.newAvatar} />
                  <View style={styles.newInfo}>
                    <Text style={styles.newName}>Robert R. Fisher</Text>
                    <Text style={styles.newHandle}>@robertfisher</Text>
                  </View>
                </View>
                <View style={styles.newStats}>
                  <Text style={styles.newCount}>1.3K</Text>
                  <Text style={styles.newLabel}>Followers</Text>
                </View>
              </View>
            </View>
            <View style={styles.newCard}>
              <View style={styles.newCardContent}>
                <View style={styles.newUser}>
                  <Image source={{ uri: imgNewAvatar2 }} style={styles.newAvatar} />
                  <View style={styles.newInfo}>
                    <Text style={styles.newName}>Andrew Rodgers</Text>
                    <Text style={styles.newHandle}>@andrewrodgers</Text>
                  </View>
                </View>
                <View style={styles.newStats}>
                  <Text style={styles.newCount}>2.4K</Text>
                  <Text style={styles.newLabel}>Followers</Text>
                </View>
              </View>
            </View>
            <View style={styles.newCard}>
              <View style={styles.newCardContent}>
                <View style={styles.newUser}>
                  <Image source={{ uri: imgNewAvatar3 }} style={styles.newAvatar} />
                  <View style={styles.newInfo}>
                    <Text style={styles.newName}>Gwyneth Price</Text>
                    <Text style={styles.newHandle}>@gwynethprice</Text>
                  </View>
                </View>
                <View style={styles.newStats}>
                  <Text style={styles.newCount}>1.8K</Text>
                  <Text style={styles.newLabel}>Followers</Text>
                </View>
              </View>
            </View>
            <View style={styles.newCard}>
              <View style={styles.newCardContent}>
                <View style={styles.newUser}>
                  <Image source={{ uri: imgNewAvatar4 }} style={styles.newAvatar} />
                  <View style={styles.newInfo}>
                    <Text style={styles.newName}>Sabrina Dizon</Text>
                    <Text style={styles.newHandle}>@sabrinadizon</Text>
                  </View>
                </View>
                <View style={styles.newStats}>
                  <Text style={styles.newCount}>596</Text>
                  <Text style={styles.newLabel}>Followers</Text>
                </View>
              </View>
            </View>
            <View style={styles.newCard}>
              <View style={styles.newCardContent}>
                <View style={styles.newUser}>
                  <Image source={{ uri: imgNewAvatar5 }} style={styles.newAvatar} />
                  <View style={styles.newInfo}>
                    <Text style={styles.newName}>Maria Caruso</Text>
                    <Text style={styles.newHandle}>@mariacaruso</Text>
                  </View>
                </View>
                <View style={styles.newStats}>
                  <Text style={styles.newCount}>720</Text>
                  <Text style={styles.newLabel}>Followers</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.reviewsSection}>
          <Typography style={styles.sectionTitle}>Reviews You May Like</Typography>
          <LinearGradient
            colors={["rgba(255,255,255,0.05)", "rgba(255,255,255,0.02)"]}
            style={styles.reviewCard}
          >
            <View style={styles.reviewHeader}>
              <View style={styles.reviewUser}>
                <Image source={{ uri: imgReviewAvatar }} style={styles.reviewAvatar} />
                <View style={styles.reviewUserInfo}>
                  <Text style={styles.reviewName}>Liz Taylors</Text>
                  <Text style={styles.reviewHandle}>@liz-taylor-1214</Text>
                </View>
              </View>
              <Image source={{ uri: imgReviewMore }} style={styles.reviewMore} />
            </View>
            <View style={styles.reviewPost}>
              <View style={styles.reviewPostInfo}>
                <View style={styles.listenBadge}>
                  <Image source={{ uri: imgReviewSpotify }} style={styles.listenIcon} />
                  <Text style={styles.listenText}>Listen</Text>
                </View>
                <Text style={styles.songTitle}>Don’t Let Me Down</Text>
                <View style={styles.songMeta}>
                  <Text style={styles.songMetaText}>P.O.D</Text>
                  <Image source={{ uri: imgReviewDot }} style={styles.songMetaDot} />
                  <Text style={styles.songMetaText}>Song</Text>
                </View>
                <Image source={{ uri: imgReviewStars }} style={styles.reviewStars} />
              </View>
              <Image source={{ uri: imgReviewAlbum }} style={styles.reviewAlbum} />
            </View>
            <View style={styles.reviewBody}>
              <Text style={styles.reviewLabel}>Review</Text>
              <Text style={styles.reviewText}>
                I honestly think john is smiling in heaven on this one good job POD great cover
              </Text>
              <View style={styles.reviewEmojiRow}>
                <Image source={{ uri: imgReviewEmoji }} style={styles.reviewEmoji} />
                <Image source={{ uri: imgReviewEmoji }} style={styles.reviewEmoji} />
                <Image source={{ uri: imgReviewEmoji }} style={styles.reviewEmoji} />
              </View>
            </View>
            <View style={styles.socialRow}>
              <View style={styles.socialChip}>
                <Image source={{ uri: imgReviewLike }} style={styles.socialIcon} />
                <Text style={styles.socialCount}>1.8K</Text>
              </View>
              <View style={styles.socialChip}>
                <Image source={{ uri: imgReviewComment }} style={styles.socialIcon} />
                <Text style={styles.socialCount}>124</Text>
              </View>
              <View style={styles.socialChip}>
                <Image source={{ uri: imgReviewRepost }} style={styles.socialIcon} />
                <Text style={styles.socialCount}>38</Text>
              </View>
              <Text style={styles.timeText}>2 hours ago</Text>
            </View>
          </LinearGradient>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <View style={styles.bottomBar} />
        <View style={styles.bottomIconsRow}>
          <Image source={{ uri: imgBottomHome }} style={styles.bottomIcon} />
          <Image source={{ uri: imgBottomDiscover }} style={styles.bottomIconLarge} />
          <Image source={{ uri: imgBottomPlus }} style={styles.bottomPlusIcon} />
          <View style={styles.bottomMicWrap}>
            <Image source={{ uri: imgBottomMic }} style={styles.bottomMic} />
          </View>
          <Image source={{ uri: imgBottomProfile }} style={styles.bottomIcon} />
        </View>
        <Image source={{ uri: imgBottomUnderline }} style={styles.bottomUnderline} />
        <Text style={styles.bottomLabelHome}>home</Text>
        <Text style={styles.bottomLabelDiscover}>discover</Text>
        <Text style={styles.bottomLabelEvents}>events</Text>
        <Text style={styles.bottomLabelProfile}>profile</Text>
        <View style={styles.bottomCenterButton}>
          <Image source={{ uri: imgBottomPlusRing }} style={styles.bottomCenterRing} />
          <View style={styles.bottomCenterFill} />
          <Image source={{ uri: imgBottomPlusIcon }} style={styles.bottomCenterPlus} />
        </View>
      </View>
      <View style={styles.bottomNavHidden}>
        <Image source={{ uri: imgBottomLegacyBar }} style={styles.bottomLegacyBar} />
        <View style={styles.bottomLegacyIconsRow}>
          <Image source={{ uri: imgBottomLegacyHome }} style={styles.bottomLegacyIcon} />
          <Image
            source={{ uri: imgBottomLegacyDiscover }}
            style={styles.bottomLegacyIconLarge}
          />
          <Image source={{ uri: imgBottomLegacyPlus }} style={styles.bottomLegacyPlus} />
          <View style={styles.bottomLegacyMicWrap}>
            <Image source={{ uri: imgBottomLegacyMic }} style={styles.bottomLegacyMic} />
          </View>
          <Image source={{ uri: imgBottomLegacyProfile }} style={styles.bottomLegacyIcon} />
        </View>
        <Image source={{ uri: imgBottomLegacyUnderline }} style={styles.bottomLegacyUnderline} />
        <Image source={{ uri: imgBottomLegacyEllipse }} style={styles.bottomLegacyEllipse} />
        <Image source={{ uri: imgBottomLegacyPlusIcon }} style={styles.bottomLegacyPlusIcon} />
        <Text style={styles.bottomLegacyHome}>home</Text>
        <Text style={styles.bottomLegacyDiscover}>discover</Text>
        <Text style={styles.bottomLegacyEvents}>events</Text>
        <Text style={styles.bottomLegacyProfile}>profile</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  nav: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingTop: 60,
  },
  navIcon: {
    width: 26,
    height: 26,
    resizeMode: "contain",
  },
  navNotif: {
    width: 36,
    height: 36,
    resizeMode: "contain",
  },
  navLogoWrap: {
    alignItems: "center",
    justifyContent: "center",
  },
  navLogoText: {
    fontSize: 18.325,
    letterSpacing: 14.6604,
    color: colors.text.primary,
  },
  navLogoGhost: {
    color: "transparent",
  },
  navLogoAdd: {
    position: "absolute",
    right: -14,
    top: -2,
    width: 17.42,
    height: 17.42,
  },
  navXX: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 4,
  },
  navXXText: {
    fontSize: 18.213,
    letterSpacing: 14.5704,
    color: colors.text.primary,
  },
  menuTab: {
    marginTop: 14,
    height: 27,
    justifyContent: "center",
  },
  menuTabBars: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 16,
  },
  menuTabBar: {
    width: 2,
    borderRadius: 10,
  },
  menuTabLabels: {
    position: "absolute",
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 116,
    alignItems: "center",
  },
  menuTabFeed: {
    fontSize: 15,
    color: colors.text.primary,
  },
  menuTabForYou: {
    fontSize: 15,
    color: colors.primary[500],
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 120,
    gap: 16,
  },
  reviewsSection: {
    width: "100%",
    gap: 15,
  },
  sectionTitle: {
    fontSize: 20,
    color: colors.text.primary,
  },
  reviewCard: {
    width: "100%",
    borderRadius: 20,
    padding: 15,
    gap: 10,
  },
  reviewHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  reviewUser: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  reviewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  reviewUserInfo: {
    gap: 3,
  },
  reviewName: {
    fontSize: 15,
    color: colors.text.primary,
  },
  reviewHandle: {
    fontSize: 11,
    color: colors.extended.grey,
    fontWeight: "500",
  },
  reviewMore: {
    width: 13,
    height: 3,
    resizeMode: "contain",
  },
  reviewPost: {
    flexDirection: "row",
    alignItems: "center",
    gap: 25,
  },
  reviewPostInfo: {
    width: 247,
    gap: 8,
  },
  listenBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    backgroundColor: "rgba(255,255,255,0.05)",
    alignSelf: "flex-start",
  },
  listenIcon: {
    width: 16,
    height: 16,
  },
  listenText: {
    fontSize: 11,
    color: colors.extended.grey,
    fontWeight: "500",
  },
  songTitle: {
    fontSize: 20,
    color: colors.text.primary,
  },
  songMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  songMetaText: {
    fontSize: 13,
    color: colors.extended.grey,
  },
  songMetaDot: {
    width: 2,
    height: 2,
    resizeMode: "contain",
  },
  reviewStars: {
    width: 66.668,
    height: 9.695,
    resizeMode: "contain",
  },
  reviewAlbum: {
    width: 100,
    height: 100,
    borderRadius: 5,
    resizeMode: "cover",
  },
  reviewBody: {
    gap: 5,
  },
  reviewLabel: {
    fontSize: 13,
    color: colors.extended.grey,
  },
  reviewText: {
    fontSize: 12,
    color: colors.text.primary,
    lineHeight: 16.8,
  },
  reviewEmojiRow: {
    flexDirection: "row",
    gap: 4,
  },
  reviewEmoji: {
    width: 15,
    height: 15,
    resizeMode: "contain",
  },
  newSection: {
    width: "100%",
    paddingBottom: 30,
    gap: 15,
  },
  newList: {
    width: "100%",
    gap: 10,
  },
  newCard: {
    width: "100%",
    height: 70,
    paddingHorizontal: 14,
    paddingVertical: 15,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  newCardContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  newUser: {
    flexDirection: "row",
    alignItems: "center",
    width: 168,
    justifyContent: "space-between",
  },
  newAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  newInfo: {
    gap: 3,
  },
  newName: {
    fontSize: 15,
    color: colors.text.primary,
  },
  newHandle: {
    fontSize: 11,
    color: colors.extended.grey,
    fontWeight: "500",
  },
  newStats: {
    width: 49,
    alignItems: "flex-end",
    gap: 3,
  },
  newCount: {
    fontSize: 15,
    color: colors.text.primary,
    fontWeight: "600",
  },
  newLabel: {
    fontSize: 11,
    color: colors.extended.grey,
    fontWeight: "500",
  },
  curationSection: {
    width: "100%",
    paddingBottom: 30,
    gap: 15,
  },
  curationRow: {
    flexDirection: "row",
    gap: 10,
  },
  curationCard: {
    width: 160,
    gap: 10,
  },
  curationStack: {
    width: 160,
    height: 140,
  },
  curationImgTop: {
    position: "absolute",
    left: 40,
    top: 20,
    width: 120,
    height: 120,
    borderRadius: 5,
    opacity: 0.3,
  },
  curationImgMid: {
    position: "absolute",
    left: 20,
    top: 10,
    width: 130,
    height: 130,
    borderRadius: 5,
    opacity: 0.5,
  },
  curationImgBase: {
    position: "absolute",
    left: 0,
    top: 0,
    width: 140,
    height: 140,
    borderRadius: 5,
  },
  curationMeta: {
    gap: 5,
  },
  curationTitle: {
    fontSize: 15,
    color: colors.text.primary,
  },
  curationSub: {
    fontSize: 11,
    color: colors.extended.grey,
    lineHeight: 15.4,
  },
  peopleSection: {
    width: "100%",
    paddingBottom: 30,
    gap: 15,
  },
  peopleRow: {
    flexDirection: "row",
    gap: 10,
  },
  peopleCard: {
    width: 160,
    height: 167,
    padding: 15,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.05)",
    alignItems: "center",
    gap: 5,
  },
  peopleAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  peopleName: {
    fontSize: 15,
    color: colors.text.primary,
  },
  peopleHandle: {
    fontSize: 11,
    color: colors.extended.grey,
  },
  peopleFollow: {
    width: 130,
    height: 30,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 48,
  },
  peopleFollowText: {
    fontSize: 11,
    color: colors.text.primary,
    fontWeight: "600",
  },
  upcomingSection: {
    width: "100%",
    paddingBottom: 30,
    gap: 15,
  },
  upcomingRow: {
    flexDirection: "row",
    gap: 10,
  },
  upcomingCard: {
    width: 160,
    gap: 5,
  },
  upcomingImgRow: {
    flexDirection: "row",
    width: "100%",
  },
  upcomingDateBar: {
    width: 20,
    height: 140,
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  upcomingDateBarPurple: {
    backgroundColor: colors.extended.purple,
  },
  upcomingDateBarBlue: {
    backgroundColor: colors.extended.blue,
  },
  upcomingDateBarGreen: {
    backgroundColor: colors.secondary.green[500],
  },
  upcomingDateText: {
    color: colors.text.primary,
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    transform: [{ rotate: "-90deg" }],
    width: 80,
    textAlign: "center",
  },
  upcomingCover: {
    width: 140,
    height: 140,
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    resizeMode: "cover",
  },
  upcomingType: {
    fontSize: 11,
    color: colors.extended.grey,
  },
  upcomingTitle: {
    fontSize: 15,
    color: colors.text.primary,
  },
  upcomingArtist: {
    fontSize: 13,
    color: colors.extended.grey,
  },
  frequencySection: {
    width: "100%",
    paddingBottom: 30,
    gap: 15,
  },
  frequencyRow: {
    flexDirection: "row",
    gap: 10,
    paddingRight: 20,
  },
  frequencyCard: {
    width: 250,
    padding: 15,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.05)",
    gap: 10,
  },
  frequencyHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  frequencyUser: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  frequencyAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  frequencyInfo: {
    width: 135,
    gap: 5,
  },
  frequencyName: {
    fontSize: 15,
    color: colors.text.primary,
    lineHeight: 18,
  },
  frequencyHandle: {
    fontSize: 11,
    color: colors.extended.grey,
    fontWeight: "500",
  },
  frequencyBadge: {
    width: 22,
    height: 22,
    resizeMode: "contain",
  },
  frequencyActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  frequencyTasteBar: {
    width: 146,
    height: 30,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    justifyContent: "center",
  },
  frequencyTasteFill: {
    position: "absolute",
    left: 4,
    top: 4,
    height: 22,
    borderRadius: 8,
  },
  frequencyTasteWave: {
    position: "absolute",
    left: 9,
    width: 12,
    height: 12,
    resizeMode: "contain",
  },
  frequencyTasteLabel: {
    fontSize: 11,
    color: colors.text.primary,
    fontWeight: "500",
    marginLeft: 26,
  },
  frequencyTasteValue: {
    position: "absolute",
    right: 9,
    fontSize: 11,
    color: colors.text.primary,
    fontWeight: "600",
  },
  frequencyFollow: {
    width: 70,
    height: 30,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  frequencyFollowText: {
    fontSize: 11,
    color: colors.text.primary,
    fontWeight: "500",
  },
  indieRockSection: {
    width: "100%",
    paddingBottom: 30,
    gap: 15,
  },
  indieRockRow: {
    flexDirection: "row",
    gap: 10,
    paddingRight: 20,
  },
  indieRockCard: {
    width: 160,
    gap: 5,
  },
  indieRockCover: {
    width: 160,
    height: 160,
    borderRadius: 5,
    resizeMode: "cover",
  },
  indieRockType: {
    fontSize: 11,
    color: colors.extended.grey,
    fontWeight: "500",
  },
  indieRockTitle: {
    fontSize: 15,
    color: colors.text.primary,
    lineHeight: 18,
  },
  indieRockArtist: {
    fontSize: 13,
    color: colors.extended.grey,
  },
  artistSpotlightSection: {
    width: "100%",
    paddingBottom: 30,
    gap: 8,
  },
  artistSpotlightHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  artistSpotlightPaging: {
    width: 26,
    height: 6,
    resizeMode: "contain",
  },
  artistSpotlightList: {
    flexDirection: "row",
    gap: 11,
    paddingRight: 20,
  },
  artistSpotlightCard: {
    width: 390,
  },
  artistSpotlightCover: {
    height: 225,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 10,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  artistSpotlightCoverImage: {
    ...StyleSheet.absoluteFillObject,
    resizeMode: "cover",
  },
  artistSpotlightCoverTint: {
    ...StyleSheet.absoluteFillObject,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  artistSpotlightCoverShade: {
    ...StyleSheet.absoluteFillObject,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  artistSpotlightCoverContent: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  artistSpotlightInfo: {
    width: 140,
    gap: 2,
  },
  artistSpotlightName: {
    fontSize: 18,
    color: colors.text.primary,
    fontWeight: "900",
  },
  artistSpotlightFollowers: {
    fontSize: 11,
    color: "rgba(255,255,255,0.7)",
    fontWeight: "500",
  },
  artistSpotlightFollow: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: colors.text.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  artistSpotlightFollowText: {
    fontSize: 11,
    color: "#2f2f3d",
    fontWeight: "500",
  },
  artistSpotlightPopular: {
    height: 402,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: "hidden",
    width: "100%",
    alignItems: "center",
    gap: 11,
    paddingBottom: 15,
  },
  artistSpotlightPopularHeader: {
    width: "100%",
    height: 34,
    backgroundColor: "rgba(10,15,20,0.35)",
    paddingHorizontal: 15,
    justifyContent: "center",
  },
  artistSpotlightPopularTitle: {
    fontSize: 11,
    color: colors.text.primary,
    fontWeight: "500",
  },
  artistSpotlightSongList: {
    width: "100%",
    paddingHorizontal: 15,
    gap: 10,
  },
  artistSpotlightSongRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  artistSpotlightThumb: {
    width: 40,
    height: 40,
    borderRadius: 5,
  },
  artistSpotlightSongInfo: {
    gap: 5,
    flex: 1,
  },
  artistSpotlightSongType: {
    fontSize: 11,
    color: colors.extended.grey,
    fontWeight: "500",
  },
  artistSpotlightSongTitle: {
    fontSize: 15,
    color: colors.text.primary,
    fontWeight: "600",
    lineHeight: 22,
  },
  artistSpotlightDivider: {
    height: 1,
    width: "100%",
    backgroundColor: "rgba(217,217,217,0.05)",
  },
  artistSpotlightSeeMore: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  artistSpotlightSeeMoreText: {
    fontSize: 11,
    color: colors.text.primary,
    fontWeight: "500",
  },
  liveSection: {
    width: "100%",
    gap: 15,
  },
  liveHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 10,
  },
  liveTitle: {
    fontSize: 20,
    color: colors.text.primary,
  },
  liveLink: {
    fontSize: 11,
    color: colors.primary[500],
    fontWeight: "500",
  },
  liveCard: {
    width: "100%",
    height: 261,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.05)",
    padding: 15,
    flexDirection: "row",
    gap: 37,
  },
  liveContent: {
    width: 173,
    gap: 8,
  },
  liveInfoBlock: {
    gap: 4,
  },
  liveLabel: {
    fontSize: 11,
    color: colors.extended.grey,
    fontWeight: "500",
  },
  liveValue: {
    fontSize: 15,
    color: colors.text.primary,
  },
  liveDetail: {
    gap: 3,
  },
  liveDetailValue: {
    fontSize: 13,
    color: colors.text.primary,
  },
  livePoster: {
    width: 160,
    height: 210,
    borderRadius: 10,
    resizeMode: "cover",
  },
  newReleaseSection: {
    width: "100%",
    paddingBottom: 30,
    gap: 15,
  },
  newReleaseHeader: {
    gap: 5,
  },
  newReleaseTitle: {
    fontSize: 20,
    color: colors.text.primary,
  },
  newReleaseSubtitle: {
    fontSize: 13,
    color: colors.extended.grey,
  },
  newReleaseRow: {
    flexDirection: "row",
    gap: 10,
  },
  newReleaseCard: {
    width: 160,
    gap: 5,
  },
  newReleaseCover: {
    width: 160,
    height: 160,
    borderRadius: 5,
    resizeMode: "cover",
  },
  newReleaseType: {
    fontSize: 11,
    color: colors.extended.grey,
  },
  newReleaseName: {
    fontSize: 15,
    color: colors.text.primary,
  },
  newReleaseArtist: {
    fontSize: 13,
    color: colors.extended.grey,
  },
  socialRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 20,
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
  socialCount: {
    fontSize: 12,
    color: colors.text.primary,
    fontWeight: "300",
  },
  timeText: {
    fontSize: 11,
    color: colors.extended.grey,
    fontWeight: "500",
  },
  bottomNav: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 114,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  bottomBar: {
    position: "absolute",
    width: 436,
    height: 92.237,
    bottom: 0,
    backgroundColor: "#26282c",
    borderWidth: 3.027,
    borderColor: "#ff2567",
    borderRadius: 90.804,
  },
  bottomIconsRow: {
    position: "absolute",
    top: 40.5,
    left: 31.46,
    width: 365.908,
    height: 24.326,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bottomIcon: {
    width: 24.326,
    height: 24.326,
    resizeMode: "contain",
  },
  bottomIconLarge: {
    width: 26.354,
    height: 26.354,
    resizeMode: "contain",
  },
  bottomPlusIcon: {
    width: 48.653,
    height: 48.653,
    resizeMode: "contain",
  },
  bottomMicWrap: {
    width: 31.567,
    height: 30.968,
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "46.86deg" }],
  },
  bottomMic: {
    width: 15.595,
    height: 28.647,
    resizeMode: "contain",
  },
  bottomUnderline: {
    position: "absolute",
    width: 22.299,
    height: 0.5,
    left: 40.76,
    top: 84.13,
    resizeMode: "contain",
  },
  bottomLabelHome: {
    position: "absolute",
    left: 51.25,
    top: 74.94,
    fontSize: 8.109,
    color: colors.primary[500],
    fontWeight: "600",
    textTransform: "lowercase",
  },
  bottomLabelDiscover: {
    position: "absolute",
    left: 126.19,
    top: 74.94,
    fontSize: 8.109,
    color: colors.text.primary,
    fontWeight: "200",
    textTransform: "lowercase",
  },
  bottomLabelEvents: {
    position: "absolute",
    left: 299.17,
    top: 74.94,
    fontSize: 8.109,
    color: colors.text.primary,
    fontWeight: "200",
    textTransform: "lowercase",
  },
  bottomLabelProfile: {
    position: "absolute",
    left: 377.95,
    top: 74.94,
    fontSize: 8.109,
    color: colors.text.primary,
    fontWeight: "200",
    textTransform: "lowercase",
  },
  bottomCenterButton: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  bottomCenterRing: {
    width: 67.911,
    height: 67.911,
    resizeMode: "contain",
  },
  bottomCenterFill: {
    position: "absolute",
    width: 64.893,
    height: 64.893,
    borderRadius: 150.913,
    backgroundColor: "rgba(10,15,20,0.6)",
  },
  bottomCenterPlus: {
    position: "absolute",
    width: 28.674,
    height: 28.674,
    resizeMode: "contain",
  },
  bottomNavHidden: {
    display: "none",
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 110,
  },
  bottomLegacyBar: {
    position: "absolute",
    left: 0,
    top: 19,
    width: 430,
    height: 91,
    resizeMode: "stretch",
  },
  bottomLegacyIconsRow: {
    position: "absolute",
    left: 34,
    top: 38,
    width: 361,
    height: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bottomLegacyIcon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  bottomLegacyIconLarge: {
    width: 26,
    height: 26,
    resizeMode: "contain",
  },
  bottomLegacyPlus: {
    width: 48,
    height: 48,
    resizeMode: "contain",
  },
  bottomLegacyMicWrap: {
    width: 31.143,
    height: 30.553,
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "46.86deg" }],
  },
  bottomLegacyMic: {
    width: 15.387,
    height: 28.262,
    resizeMode: "contain",
  },
  bottomLegacyUnderline: {
    position: "absolute",
    left: 43.5,
    top: 81,
    width: 22,
    height: 0.5,
    resizeMode: "contain",
  },
  bottomLegacyEllipse: {
    position: "absolute",
    left: 182,
    top: 0,
    width: 65,
    height: 65,
    resizeMode: "contain",
  },
  bottomLegacyPlusIcon: {
    position: "absolute",
    left: 201,
    top: 18,
    width: 28,
    height: 28,
    resizeMode: "contain",
  },
  bottomLegacyHome: {
    position: "absolute",
    left: 54,
    top: 72,
    fontSize: 8,
    color: colors.primary[500],
    fontWeight: "500",
    textTransform: "lowercase",
  },
  bottomLegacyDiscover: {
    position: "absolute",
    left: 128,
    top: 72,
    fontSize: 8,
    color: colors.text.primary,
    fontWeight: "200",
    textTransform: "lowercase",
  },
  bottomLegacyEvents: {
    position: "absolute",
    left: 298.5,
    top: 72,
    fontSize: 8,
    color: colors.text.primary,
    fontWeight: "200",
    textTransform: "lowercase",
  },
  bottomLegacyProfile: {
    position: "absolute",
    left: 375.5,
    top: 72,
    fontSize: 8,
    color: colors.text.primary,
    fontWeight: "200",
    textTransform: "lowercase",
  },
});

export default OnboardingJukeboxHomeScreen;
