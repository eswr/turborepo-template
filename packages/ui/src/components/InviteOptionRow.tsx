import React from "react";
import { StyleSheet, View, Image, Pressable } from "react-native";
import { colors, radii, spacing } from "../tokens";
import { Typography } from "./Typography";

export interface InviteOptionRowProps {
  label: string;
  icon: string;
  iconBg: string;
  trailingIcon?: string;
  onPress?: () => void;
}

export const InviteOptionRow: React.FC<InviteOptionRowProps> = ({
  label,
  icon,
  iconBg,
  trailingIcon,
  onPress,
}) => {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={[styles.iconWrap, { backgroundColor: iconBg }]}>
        <Image source={{ uri: icon }} style={styles.icon} />
      </View>
      <Typography variant="h5" color="text.primary" style={styles.label}>
        {label}
      </Typography>
      {trailingIcon ? (
        <Image source={{ uri: trailingIcon }} style={styles.trailingIcon} />
      ) : null}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 52,
    borderRadius: radii["2xl"],
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.1)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing[4],
    gap: spacing[3],
  },
  iconWrap: {
    width: 24,
    height: 24,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 12,
    height: 12,
    resizeMode: "contain",
  },
  label: {
    flex: 1,
    fontSize: 12,
  },
  trailingIcon: {
    width: 16,
    height: 16,
    resizeMode: "contain",
    tintColor: colors.text.primary,
  },
});

export default InviteOptionRow;
