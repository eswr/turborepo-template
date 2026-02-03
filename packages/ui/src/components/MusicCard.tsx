import React from "react";
import { StyleSheet, View, Image, Pressable } from "react-native";
import { colors, radii, spacing } from "../tokens";
import { Typography } from "./Typography";

export interface MusicCardProps {
  artwork: string;
  title: string;
  meta: string;
  actionIcon?: string;
  selected?: boolean;
  onPress?: () => void;
  onActionPress?: () => void;
}

export const MusicCard: React.FC<MusicCardProps> = ({
  artwork,
  title,
  meta,
  actionIcon,
  selected,
  onPress,
  onActionPress,
}) => {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, selected && styles.containerSelected]}
    >
      <Image source={{ uri: artwork }} style={styles.artwork} />
      <View style={styles.info}>
        <Typography variant="h3" color="text.primary" style={styles.title}>
          {title}
        </Typography>
        <Typography variant="h5" color="text.secondary" style={styles.meta}>
          {meta}
        </Typography>
      </View>
      {actionIcon ? (
        <Pressable onPress={onActionPress} style={styles.action}>
          <Image source={{ uri: actionIcon }} style={styles.actionIcon} />
        </Pressable>
      ) : null}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[3],
    borderRadius: radii["2xl"],
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  containerSelected: {
    backgroundColor: "rgba(255,37,103,0.1)",
  },
  artwork: {
    width: 60,
    height: 60,
    borderRadius: radii.lg,
  },
  info: {
    flex: 1,
    marginLeft: spacing[3],
    gap: spacing[1],
  },
  title: {
    fontSize: 15,
    lineHeight: 20,
  },
  meta: {
    fontSize: 11,
    lineHeight: 14,
  },
  action: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  actionIcon: {
    width: 22,
    height: 22,
    resizeMode: "contain",
  },
});

export default MusicCard;
