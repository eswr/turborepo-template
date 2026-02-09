import React from "react";
import { Image, StyleSheet, View } from "react-native";
import XxLogo from "../../components/typeface/XxLogo";
import TypefaceText from "../../components/typeface/TypefaceText";
import { colors } from "../../tokens";

export interface AppHeaderProps {}

const WORDMARK_WIDTH = 777;
const WORDMARK_HEIGHT = 100;
const WORDMARK_SCALE = 0.221;
const XX_LOGO_WIDTH = 169;
const XX_LOGO_HEIGHT = 209;
const XX_LOGO_SCALE = 0.106;

const hamburgerIcon = require("../../assests/icons/hamburgerIcon.svg");
const notificationIcon = require("../../assests/icons/NotificationBell.svg");
const inboxIcon = require("../../assests/icons/Inbox.svg");

export const AppHeader = ({}: AppHeaderProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.left}>
          <Image source={hamburgerIcon} style={styles.hamburgerIcon} />
        </View>

        <View style={styles.center}>
          <TypefaceText />
        </View>

        <View style={styles.right}>
          <View style={styles.notifyButton}>
            <Image source={notificationIcon} style={styles.notificationIcon} />
          </View>
          <View style={styles.notifyButton}>
            <Image source={inboxIcon} style={styles.inboxIcon} />
          </View>
        </View>
      </View>
      <View style={styles.row}>
        <XxLogo />
      </View>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.primary,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginLeft: 16,
    marginRight: 16,
  },
  left: {
    // width: 36,
    // height: 36,
    // alignItems: "center",
    // justifyContent: "center",
    marginLeft: 5,
    padding: 5,
  },
  hamburgerIcon: {
    width: 26,
    height: 26,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  wordmark: {
    // width: 172,
    // height: 22,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  wordmarkScale: {
    width: WORDMARK_WIDTH,
    height: WORDMARK_HEIGHT,
    transform: [
      { translateX: -(WORDMARK_WIDTH * (1 - WORDMARK_SCALE)) / 2 },
      { translateY: -(WORDMARK_HEIGHT * (1 - WORDMARK_SCALE)) / 2 },
      { scale: WORDMARK_SCALE },
    ],
  },
  xxLogo: {
    width: 18,
    height: 22,
    marginTop: 4,
    overflow: "hidden",
  },
  xxLogoScale: {
    width: XX_LOGO_WIDTH,
    height: XX_LOGO_HEIGHT,
    transform: [
      { translateX: -(XX_LOGO_WIDTH * (1 - XX_LOGO_SCALE)) / 2 },
      { translateY: -(XX_LOGO_HEIGHT * (1 - XX_LOGO_SCALE)) / 2 },
      { scale: XX_LOGO_SCALE },
    ],
  },
  right: {
    // width: 53.33,
    // height: 36,
    flexDirection: "row",
    // alignItems: "center",
    justifyContent: "flex-end",
    // marginRight: 5,
  },
  notifyButton: {
    // width: 36,
    // height: 36,
    // alignItems: "center",
    justifyContent: "center",
    padding: 5,
  },
  notificationIcon: {
    width: 12,
    height: 14,
  },
  inboxIcon: {
    width: 13.33,
    height: 10.67,
  },
});
