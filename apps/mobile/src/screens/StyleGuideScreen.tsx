import React from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Image,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, Typography } from "@jukebox/ui";

const imgVector =
  "https://www.figma.com/api/mcp/asset/23393e6c-0a35-42b3-8f7e-73ab63b1c657";
const imgGroup =
  "https://www.figma.com/api/mcp/asset/35b4a1e2-d669-4f78-94bd-73abf942a5ed";
const imgAdd12 =
  "https://www.figma.com/api/mcp/asset/7c4226ae-877d-44e5-b98f-3ff639e84eb4";
const imgAdd2 =
  "https://www.figma.com/api/mcp/asset/e55af9fc-6efc-4013-a98c-897d96cc334f";
const imgSearch4 =
  "https://www.figma.com/api/mcp/asset/63b6edbb-68bd-42f0-b24d-1101a8c12cd0";
const imgGroup858 =
  "https://www.figma.com/api/mcp/asset/9abae9ad-df4b-45ab-9e83-30ee1698f2b9";
const imgHomeActive =
  "https://www.figma.com/api/mcp/asset/ebca0d19-4c7c-4bdc-be5a-c54a3fcd9226";
const imgDiscover =
  "https://www.figma.com/api/mcp/asset/18e39fb3-c0f0-4843-8834-be4d1f57d7b5";
const imgAdd =
  "https://www.figma.com/api/mcp/asset/1512efd9-cd43-406b-9eff-355a02f487f3";
const imgSearch =
  "https://www.figma.com/api/mcp/asset/de6ebfec-883d-4a77-a72d-f39b8771ed61";
const imgProfileActive =
  "https://www.figma.com/api/mcp/asset/ffca44e4-ad9a-4efc-aa45-93e5f812153a";
const imgBtnMenu =
  "https://www.figma.com/api/mcp/asset/f93e1531-3318-4fef-a202-3188ef1b0b85";
const imgBtnMenu1 =
  "https://www.figma.com/api/mcp/asset/d34af06f-f560-4c23-a32d-db641bb5927a";
const imgVector1 =
  "https://www.figma.com/api/mcp/asset/d241dfc6-544d-4460-a26d-66ac01b329d1";
const imgSocialIcon =
  "https://www.figma.com/api/mcp/asset/9990545f-1eba-475d-a21d-fab9b0f48ad4";
const imgUnion =
  "https://www.figma.com/api/mcp/asset/f067fec2-2070-44b6-ae59-6050c9abac1c";
const imgVector2 =
  "https://www.figma.com/api/mcp/asset/b1c0c1e6-f257-4593-a71f-e96018fc362c";

const Swatch = ({
  color,
  label,
  name,
}: {
  color: string;
  label: string;
  name: string;
}) => {
  return (
    <View style={styles.swatchItem}>
      <View style={[styles.swatchSquare, { backgroundColor: color }]} />
      <Typography variant="h5" color="text.primary" style={styles.swatchLabel}>
        {label}
      </Typography>
      <Typography variant="labelUpper" color="text.primary" style={styles.swatchName}>
        {name}
      </Typography>
    </View>
  );
};

const IconLabel = ({
  label,
  icon,
  active,
}: {
  label: string;
  icon: string;
  active?: boolean;
}) => {
  return (
    <View style={styles.iconLabelWrapper}>
      <View style={styles.iconContainer}>
        <Image source={{ uri: icon }} style={styles.iconImage} />
      </View>
      <Typography
        variant="h5"
        color={active ? "text.primary" : "text.secondary"}
        style={styles.iconLabelText}
      >
        {label}
      </Typography>
    </View>
  );
};

const ButtonSample = ({
  label,
  outline,
  icon,
  pressed,
}: {
  label: string;
  outline?: boolean;
  icon?: string;
  pressed?: boolean;
}) => {
  return (
    <View
      style={[
        styles.buttonBase,
        outline ? styles.buttonOutline : styles.buttonSolid,
        pressed && (outline ? styles.buttonOutlinePressed : styles.buttonSolidPressed),
      ]}
    >
      {icon ? (
        <Image source={{ uri: icon }} style={styles.buttonIcon} />
      ) : null}
      <Typography
        variant="h5"
        color={outline ? "text.primary" : "text.inverse"}
        style={styles.buttonText}
      >
        {label}
      </Typography>
    </View>
  );
};

const SocialChip = ({
  count,
  icon,
  active,
  color,
}: {
  count: string;
  icon: string;
  active?: boolean;
  color?: string;
}) => {
  return (
    <View
      style={[
        styles.socialChip,
        active
          ? { backgroundColor: color || colors.extended.red }
          : styles.socialChipDefault,
      ]}
    >
      <View style={styles.socialIconWrapper}>
        <Image source={{ uri: imgVector1 }} style={styles.socialIconFrame} />
        <Image source={{ uri: icon }} style={styles.socialIcon} />
      </View>
      <Typography
        variant="h4"
        color={active ? "text.primary" : "text.secondary"}
        style={styles.socialCount}
      >
        {count}
      </Typography>
    </View>
  );
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <Typography variant="sectionTitle" color="text.primary" style={styles.sectionTitle}>
    {children}
  </Typography>
);

const SectionSubtitle = ({ children }: { children: React.ReactNode }) => (
  <Typography
    variant="sectionSubtitle"
    color="text.primary"
    style={styles.sectionSubtitle}
  >
    {children}
  </Typography>
);

const SpecRow = ({
  title,
  subtitle,
  variant,
  fontFamily,
  fontSize,
  fontWeight,
  lineHeight,
}: {
  title: string;
  subtitle: string;
  variant?: Parameters<typeof Typography>[0]["variant"];
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: string;
  lineHeight?: number;
}) => {
  return (
    <View style={styles.specRow}>
      <Typography
        variant={variant}
        fontFamily={fontFamily}
        fontSize={fontSize}
        fontWeight={fontWeight}
        lineHeight={lineHeight}
        color="text.primary"
      >
        {title}
      </Typography>
      <Typography variant="h5" color="text.secondary" style={styles.specSubtitle}>
        {subtitle}
      </Typography>
    </View>
  );
};

export const StyleGuideScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const columns = width >= 1200 ? 3 : width >= 900 ? 2 : 1;
  const horizontalPadding = width >= 1200 ? 80 : 24;
  const topPadding = width >= 1200 ? 79 : 48;
  const sectionWidth =
    columns === 1 ? "100%" : columns === 2 ? "48%" : "31%";

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: horizontalPadding,
          paddingTop: topPadding,
          paddingBottom: 80,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
            rowGap: 60,
            columnGap: columns === 1 ? 0 : 60,
          }}
        >
          <View style={{ width: sectionWidth, rowGap: 60 }}>
            <SectionTitle>Typography</SectionTitle>
            <View
              style={{
                flexDirection: width >= 700 ? "row" : "column",
                columnGap: 121,
                rowGap: 46,
              }}
            >
              <View style={{ width: width >= 700 ? 202 : "100%", rowGap: 47 }}>
                <Typography
                  color="text.primary"
                  fontFamily="MonaSans-ExtraLight"
                  fontSize={34}
                  lineHeight={34}
                >
                  Mona Sans
                </Typography>
                <View style={{ rowGap: 30 }}>
                  <SpecRow
                    title="Heading 1"
                    subtitle="Font Size: 24px / Line Height: 100%"
                    variant="h1"
                  />
                  <SpecRow
                    title="Heading 2"
                    subtitle="Font Size: 20px / Line Height: 100%"
                    variant="h2"
                  />
                  <SpecRow
                    title="Heading 3"
                    subtitle="Font Size: 15px / Line Height: 120%"
                    variant="h3"
                  />
                  <SpecRow
                    title="Heading 4"
                    subtitle="Font Size: 13px / Line Height: 140%"
                    variant="h4"
                  />
                  <View style={{ rowGap: 5 }}>
                    <View style={{ flexDirection: "row", columnGap: 20 }}>
                      <Typography variant="h5" color="text.primary">
                        Heading 5
                      </Typography>
                      <Typography
                        variant="h5"
                        fontFamily="Inter-Medium"
                        fontWeight="500"
                        color="text.primary"
                      >
                        Heading 5
                      </Typography>
                      <Typography variant="h5" color="text.primary">
                        Heading 5
                      </Typography>
                    </View>
                    <Typography variant="h5" color="text.secondary">
                      Font Size: 11px / Line Height: 140%
                    </Typography>
                  </View>
                  <SpecRow
                    title="Paragraph 1"
                    subtitle="Font Size: 15px / Line Height: 140%"
                    variant="body"
                  />
                  <SpecRow
                    title="Quote-Italic"
                    subtitle="Font Size: 20px / Line Height: 140%"
                    variant="quote"
                  />
                  <SpecRow
                    title="Jukebox Title"
                    subtitle="Font Size: 11px / Line Height: 100%"
                    variant="jbArtist"
                  />
                  <SpecRow
                    title="Display 1"
                    subtitle="Font Size: 18px / Line Height: 100%"
                    variant="display"
                  />
                </View>
              </View>
              <View style={{ width: width >= 700 ? 176 : "100%", rowGap: 46 }}>
                <Typography
                  color="text.primary"
                  fontFamily="Tallica-Thin"
                  fontSize={34}
                  lineHeight={34}
                >
                  Tallica
                </Typography>
                <View style={{ rowGap: 29 }}>
                  <SpecRow
                    title="Jukebox Title"
                    subtitle="Font Size: 22px / Line Height: 100%"
                    variant="jbTitle"
                  />
                  <SpecRow
                    title="Jukebox Subheading"
                    subtitle="Font Size: 22px / Line Height: 100%"
                    variant="jbSubhead"
                  />
                  <SpecRow
                    title="Jukebox List"
                    subtitle="Font Size: 14px / Line Height: 100%"
                    variant="jbList"
                  />
                  <SpecRow
                    title="Display 2"
                    subtitle="Font Size: 18px / Line Height: 100%"
                    variant="display2"
                  />
                </View>
              </View>
            </View>
          </View>

          <View style={{ width: sectionWidth, rowGap: 60 }}>
            <SectionTitle>Color</SectionTitle>
            <View style={{ rowGap: 50 }}>
              <View style={{ rowGap: 30 }}>
                <SectionSubtitle>Primary</SectionSubtitle>
                <View style={styles.swatchRow}>
                  <Swatch color={colors.primary[500]} label="#FF2567" name="Magenta" />
                  <Swatch color={colors.secondary.green[500]} label="#25FF99" name="Green" />
                  <Swatch color={colors.secondary.cyan[500]} label="#25DBFF" name="Cyan" />
                  <Swatch color={colors.secondary.yellow[500]} label="#FEC21D" name="Yellow" />
                </View>
              </View>
              <View style={{ rowGap: 30 }}>
                <SectionSubtitle>Secondary</SectionSubtitle>
                <View style={styles.swatchRow}>
                  <Swatch color={colors.extended.gold} label="#FEB24A" name="Gold" />
                  <Swatch color={colors.extended.silver} label="#9FBEBF" name="Silver" />
                  <Swatch color={colors.extended.bronze} label="#CF6742" name="Brozen" />
                  <Swatch color={colors.extended.red} label="#EE646B" name="Red" />
                  <Swatch color={colors.extended.purple} label="#AB33FF" name="Purple" />
                  <Swatch color={colors.extended.blue} label="#4B7EFF" name="Blue" />
                </View>
              </View>
              <View style={{ rowGap: 30 }}>
                <SectionSubtitle>Text color</SectionSubtitle>
                <View style={styles.swatchRow}>
                  <Swatch color={colors.text.primary} label="#FFFFFF" name="Main" />
                  <Swatch color={colors.text.secondary} label="#7A7E82" name="Sub" />
                  <Swatch color={colors.text.tertiary} label="#6A6A6A" name="TER" />
                </View>
              </View>
              <View style={{ rowGap: 30 }}>
                <SectionSubtitle>Background</SectionSubtitle>
                <View style={styles.swatchRow}>
                  <Swatch color={colors.background.secondary} label="#28273A" name="Main" />
                  <Swatch color={colors.background.tertiary} label="#0A0F14" name="Sub" />
                </View>
              </View>
            </View>
          </View>

          <View style={{ width: sectionWidth, rowGap: 60 }}>
            <SectionTitle>UI Elements</SectionTitle>
            <View style={{ rowGap: 60 }}>
              <View style={{ rowGap: 30 }}>
                <SectionSubtitle>Footer ICO</SectionSubtitle>
                <View style={styles.iconRow}>
                  <IconLabel label="Home" icon={imgGroup} />
                  <IconLabel label="Discover" icon={imgAdd12} />
                  <IconLabel label="Post" icon={imgAdd2} />
                  <IconLabel label="Search" icon={imgSearch4} />
                  <IconLabel label="Profile" icon={imgGroup858} />
                </View>
                <View style={styles.iconRow}>
                  <IconLabel label="Home" icon={imgHomeActive} active />
                  <IconLabel label="Discover" icon={imgDiscover} active />
                  <IconLabel label="Post" icon={imgAdd} active />
                  <IconLabel label="Search" icon={imgSearch} active />
                  <IconLabel label="Profile" icon={imgProfileActive} active />
                </View>
              </View>

              <View style={{ rowGap: 30, alignItems: "center" }}>
                <SectionSubtitle>Buttons</SectionSubtitle>
                <View style={{ flexDirection: "row", columnGap: 15 }}>
                  <View style={{ alignItems: "flex-end", rowGap: 15, width: 109 }}>
                    <Typography variant="labelUpper" color="text.primary">
                      Default
                    </Typography>
                    <ButtonSample label="Follow Artist" />
                    <ButtonSample label="See More" outline />
                    <ButtonSample label="Add music" outline icon={imgVector} />
                    <Image source={{ uri: imgBtnMenu }} style={styles.menuIcon} />
                  </View>
                  <View style={{ alignItems: "flex-start", rowGap: 15, width: 109 }}>
                    <Typography variant="labelUpper" color="text.primary">
                      On-tap
                    </Typography>
                    <ButtonSample label="Follow Artist" pressed />
                    <ButtonSample label="See More" outline pressed />
                    <ButtonSample label="Add music" outline pressed icon={imgVector} />
                    <Image source={{ uri: imgBtnMenu1 }} style={styles.menuIcon} />
                  </View>
                </View>
              </View>

              <View style={{ rowGap: 19, alignItems: "center" }}>
                <SectionSubtitle>Social</SectionSubtitle>
                <View style={{ rowGap: 16 }}>
                  <View style={{ flexDirection: "row", columnGap: 10 }}>
                    <SocialChip count="1.8K" icon={imgSocialIcon} />
                    <SocialChip count="124" icon={imgUnion} />
                    <SocialChip count="38" icon={imgVector2} />
                  </View>
                  <View style={{ flexDirection: "row", columnGap: 10 }}>
                    <SocialChip
                      count="1.8K"
                      icon={imgSocialIcon}
                      active
                      color={colors.extended.red}
                    />
                    <SocialChip
                      count="124"
                      icon={imgUnion}
                      active
                      color={colors.secondary.yellow[500]}
                    />
                    <SocialChip
                      count="38"
                      icon={imgVector2}
                      active
                      color={colors.secondary.green[500]}
                    />
                  </View>
                </View>
              </View>

              <View style={{ rowGap: 22, alignItems: "center" }}>
                <SectionSubtitle>Taste match</SectionSubtitle>
                <View style={{ rowGap: 16 }}>
                  <View style={styles.tasteRow}>
                    <LinearGradient
                      colors={["#FC8764", "#E9566F"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.tasteSwatch}
                    />
                    <View>
                      <Typography variant="h5" color="text.primary">
                        Under 70%
                      </Typography>
                      <Typography variant="h5" color="text.secondary">
                        #FC8764 to #E9566F
                      </Typography>
                    </View>
                  </View>
                  <View style={styles.tasteRow}>
                    <LinearGradient
                      colors={["#4BCFFF", "#85D435"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.tasteSwatch}
                    />
                    <View>
                      <Typography variant="h5" color="text.primary">
                        From 70% to 100%
                      </Typography>
                      <Typography variant="h5" color="text.secondary">
                        #4BCFFF to #85D435
                      </Typography>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  sectionTitle: {
    textAlign: "center",
  },
  sectionSubtitle: {
    textAlign: "center",
  },
  swatchRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    columnGap: 32,
    rowGap: 18,
  },
  swatchItem: {
    width: 56,
    alignItems: "center",
    rowGap: 5,
  },
  swatchSquare: {
    width: 30,
    height: 30,
    borderRadius: 8,
  },
  swatchLabel: {
    textAlign: "center",
    fontSize: 11,
  },
  swatchName: {
    textAlign: "center",
    fontSize: 9,
  },
  iconRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    rowGap: 14,
    columnGap: 0,
  },
  iconLabelWrapper: {
    width: 80,
    alignItems: "center",
  },
  iconContainer: {
    width: 38,
    height: 38,
    justifyContent: "center",
    alignItems: "center",
  },
  iconImage: {
    width: 26,
    height: 26,
    resizeMode: "contain",
  },
  iconLabelText: {
    marginTop: 2,
    fontSize: 11,
    textAlign: "center",
  },
  buttonBase: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 12,
  },
  buttonSolid: {
    backgroundColor: colors.text.primary,
  },
  buttonSolidPressed: {
    backgroundColor: "rgba(255,255,255,0.85)",
  },
  buttonOutline: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  buttonOutlinePressed: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderColor: "rgba(255,255,255,0.3)",
  },
  buttonText: {
    fontSize: 11,
    lineHeight: 15.4,
  },
  buttonIcon: {
    width: 8,
    height: 8,
    marginRight: 5,
    resizeMode: "contain",
  },
  menuIcon: {
    width: 36,
    height: 36,
    resizeMode: "contain",
  },
  socialChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
    paddingLeft: 4,
    paddingRight: 8,
    borderRadius: 12,
  },
  socialChipDefault: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    backgroundColor: "transparent",
  },
  socialIconWrapper: {
    width: 22,
    height: 22,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 5,
  },
  socialIconFrame: {
    width: 22,
    height: 22,
    resizeMode: "contain",
    position: "absolute",
  },
  socialIcon: {
    width: 12,
    height: 12,
    resizeMode: "contain",
  },
  socialCount: {
    fontSize: 13,
  },
  tasteRow: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 10,
  },
  tasteSwatch: {
    width: 30,
    height: 30,
    borderRadius: 8,
  },
  specRow: {
    rowGap: 5,
  },
  specSubtitle: {
    fontSize: 11,
  },
});

export default StyleGuideScreen;
