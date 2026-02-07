import React from "react";
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { colors } from "../tokens";

export type SidebarMenuItem =
  | "home"
  | "about"
  | "faq"
  | "feedback"
  | "onboarding"
  | "settings"
  | "logout";

export interface SidebarMenuProps {
  onClose?: () => void;
  onSelect?: (item: SidebarMenuItem) => void;
}

const backgroundImage = {
  uri: "https://www.figma.com/api/mcp/asset/55a8dbfd-9737-411e-9684-5c7ea1323761",
};
const logoIcon = {
  uri: "https://www.figma.com/api/mcp/asset/126fa887-bdc4-404e-95d2-6977d03a37cf",
};
const closeIcon = {
  uri: "https://www.figma.com/api/mcp/asset/15d551ee-c0b2-4558-8536-3f5302404481",
};

const MENU_ITEMS: Array<{ key: SidebarMenuItem; label: string }> = [
  { key: "home", label: "Home" },
  { key: "about", label: "About" },
  { key: "faq", label: "FAQ" },
  { key: "feedback", label: "Submit Feedback" },
  { key: "onboarding", label: "Onboarding" },
  { key: "settings", label: "Settings" },
  { key: "logout", label: "Log out" },
];

export const SidebarMenu = ({ onClose, onSelect }: SidebarMenuProps) => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={backgroundImage}
        resizeMode="cover"
        style={styles.background}
      />

      <View style={styles.logoRow}>
        <Text style={styles.logoText}>JUKEB</Text>
        <Image source={logoIcon} style={styles.logoIcon} />
        <Text style={styles.logoText}>X</Text>
      </View>

      <Pressable onPress={onClose} style={styles.closeButton}>
        <Image source={closeIcon} style={styles.closeIcon} />
      </Pressable>

      <View style={styles.menuList}>
        {MENU_ITEMS.map((item) => {
          const isPrimary = item.key === "home";
          const isLogout = item.key === "logout";
          return (
            <Pressable key={item.key} onPress={() => onSelect?.(item.key)}>
              <Text
                style={[
                  styles.menuItem,
                  isPrimary && styles.menuItemPrimary,
                  isLogout && styles.menuItemLogout,
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export default SidebarMenu;

const styles = StyleSheet.create({
  container: {
    width: 353,
    height: "100%",
    minHeight: 821,
    position: "relative",
    overflow: "hidden",
    borderTopRightRadius: 60,
    borderBottomRightRadius: 60,
    backgroundColor: "#0a0f14",
  },
  background: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  logoRow: {
    position: "absolute",
    left: 47,
    top: 68,
    flexDirection: "row",
    alignItems: "center",
  },
  logoText: {
    color: colors.text.primary,
    fontSize: 18.325,
    fontFamily: "Inter-Regular",
    letterSpacing: 14.6604,
  },
  logoIcon: {
    width: 17.42,
    height: 17.42,
    marginLeft: -8,
  },
  closeButton: {
    position: "absolute",
    left: 297,
    top: 69,
    width: 20,
    height: 20,
  },
  closeIcon: {
    width: 20,
    height: 20,
  },
  menuList: {
    position: "absolute",
    left: 57,
    top: 128,
    rowGap: 29,
  },
  menuItem: {
    color: colors.text.primary,
    fontSize: 18,
    fontFamily: "Inter-Regular",
    lineHeight: 22,
  },
  menuItemPrimary: {
    fontFamily: "Inter-ExtraBold",
  },
  menuItemLogout: {
    color: "#ff2567",
  },
});
