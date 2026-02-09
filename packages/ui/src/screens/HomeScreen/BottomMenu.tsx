import React, { useCallback } from "react";
import {
  Pressable,
  StyleSheet,
  View,
  Dimensions,
  Platform,
} from "react-native";
import { colors, radii, spacing } from "../../tokens";
import { Typography } from "../../components/Typography";
import {
  HomeIcon,
  DiscoverIcon,
  EventsIcon,
  ProfileIcon,
  PlusIcon,
} from "../../assests/icons";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export type BottomMenuItem = "home" | "discover" | "events" | "profile";

export interface BottomMenuProps {
  activeItem: BottomMenuItem;
  onItemPress: (item: BottomMenuItem) => void;
  onPostPress: () => void;
  testID?: string;
}

interface MenuItemConfig {
  id: BottomMenuItem;
  label: string;
  icon: React.FC<{ size?: number; color?: string }>;
  activeColor: string;
}

const MENU_ITEMS: MenuItemConfig[] = [
  {
    id: "home",
    label: "home",
    icon: HomeIcon,
    activeColor: colors.primary[500],
  },
  {
    id: "discover",
    label: "discover",
    icon: DiscoverIcon,
    activeColor: colors.secondary.green[500],
  },
  {
    id: "events",
    label: "events",
    icon: EventsIcon,
    activeColor: colors.secondary.cyan[500],
  },
  {
    id: "profile",
    label: "profile",
    icon: ProfileIcon,
    activeColor: colors.extended.purple,
  },
];

// Menu Item Component with Reanimated press effect
const MenuItem: React.FC<{
  config: MenuItemConfig;
  isActive: boolean;
  onPress: () => void;
  index: number;
}> = ({ config, isActive, onPress, index }) => {
  const IconComponent = config.icon;

  return (
    <Pressable
      onPress={onPress}
      style={styles.menuItem}
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      testID={`bottom-menu-item-${index}`}
    >
      <View style={styles.iconContainer}>
        <IconComponent
          size={28}
          color={isActive ? config.activeColor : colors.text.primary}
        />
      </View>
      <Typography
        variant={isActive ? "sectionSubtitle" : "caption"}
        color={isActive ? config.activeColor : colors.text.primary}
        style={[
          styles.label,
          isActive && { fontWeight: "600" as const },
          !isActive && { fontWeight: "200" as const },
        ]}
      >
        {config.label}
      </Typography>
      {isActive && (
        <View
          style={[styles.underline, { backgroundColor: config.activeColor }]}
        />
      )}
    </Pressable>
  );
};

// Post Button with glass morphism effect
const PostButton: React.FC<{
  onPress: () => void;
}> = ({ onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={styles.postButtonContainer}
      accessibilityRole="button"
      testID="bottom-menu-post-button"
    >
      <View style={styles.postButtonGlass}>
        <View style={styles.postButtonInner}>
          <PlusIcon size={32} color={colors.text.primary} />
        </View>
      </View>
    </Pressable>
  );
};

export const BottomMenu: React.FC<BottomMenuProps> = ({
  activeItem,
  onItemPress,
  onPostPress,
  testID,
}) => {
  const handleItemPress = useCallback(
    (item: BottomMenuItem) => {
      onItemPress(item);
    },
    [onItemPress],
  );

  return (
    <View style={styles.container} testID={testID}>
      <View style={styles.background}>
        <View style={styles.content}>
          {MENU_ITEMS.map((item, index) => (
            <MenuItem
              key={item.id}
              config={item}
              isActive={activeItem === item.id}
              onPress={() => handleItemPress(item.id)}
              index={index}
            />
          ))}
        </View>
        <PostButton onPress={onPostPress} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
    paddingHorizontal: spacing[4],
    paddingBottom: Platform.OS === "ios" ? spacing[6] : spacing[4],
    backgroundColor: colors.background.secondary,
  },
  background: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    backgroundColor: colors.background.secondary,
    borderRadius: radii["2xl"],
    position: "relative",
  },
  content: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  menuItem: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[3],
    minWidth: 60,
  },
  iconContainer: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing[1],
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
    textTransform: "lowercase",
    letterSpacing: 0.5,
  },
  underline: {
    position: "absolute",
    bottom: 0,
    width: 20,
    height: 2,
    borderRadius: radii.full,
  },
  postButtonContainer: {
    position: "absolute",
    right: spacing[4],
    top: "50%",
    marginTop: -28,
    zIndex: 10,
  },
  postButtonGlass: {
    width: 56,
    height: 56,
    borderRadius: radii.full,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    ...Platform.select({
      ios: {
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
      },
      android: {
        elevation: 8,
      },
    }),
    shadowColor: colors.primary[500],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  postButtonInner: {
    width: 48,
    height: 48,
    borderRadius: radii.full,
    backgroundColor: "rgba(10, 15, 20, 0.6)",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default BottomMenu;
