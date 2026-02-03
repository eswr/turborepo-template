import React from "react";
import { Pressable, StyleSheet, View, Image } from "react-native";
import { colors, spacing } from "../tokens";
import { Typography } from "./Typography";

export interface OnboardingHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  backIcon?: string;
  accessory?: React.ReactNode;
}

export const OnboardingHeader: React.FC<OnboardingHeaderProps> = ({
  title,
  subtitle,
  onBack,
  backIcon,
  accessory,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {backIcon ? (
          <Pressable onPress={onBack} style={styles.backButton}>
            <Image source={{ uri: backIcon }} style={styles.backIcon} />
          </Pressable>
        ) : null}
        {accessory}
      </View>
      <Typography variant="h2" color="text.primary" style={styles.title}>
        {title}
      </Typography>
      {subtitle ? (
        <Typography variant="h5" color="text.secondary" style={styles.subtitle}>
          {subtitle}
        </Typography>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  row: {
    height: 32,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing[4],
  },
  backButton: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  backIcon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  title: {
    fontSize: 20,
    lineHeight: 24,
  },
  subtitle: {
    marginTop: spacing[1],
    fontSize: 13,
    color: colors.text.tertiary,
  },
});

export default OnboardingHeader;
