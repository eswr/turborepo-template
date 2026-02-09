import TypefaceText from "../../components/typeface/TypefaceText";
import { colors } from "../../tokens/colors";
import React from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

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

const closeIcon = require("../../assests/images/Close.png");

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
      <View style={styles.headerRow}>
        <TypefaceText />
        <Pressable onPress={onClose} style={styles.closeButton}>
          <Image source={closeIcon} style={styles.closeIcon} />
        </Pressable>
      </View>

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
    backgroundColor: "#131313",
    paddingTop: 68,
    paddingLeft: 47,
    paddingRight: 36,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  closeButton: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  closeIcon: {
    width: 20,
    height: 20,
  },
  menuList: {
    marginTop: 60,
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
