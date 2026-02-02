/**
 * Example: Typography Usage
 *
 * This file demonstrates how to use the @jukebox/ui typography components
 * in a React Native application.
 */

import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import {
  Typography,
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  Body,
  BodyLarge,
  BodySmall,
  Caption,
  Label,
  ButtonText,
  Overline,
  Display,
  colors,
} from "@jukebox/ui";

export const TypographyShowcase: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      {/* Display */}
      <Display color="primary.500" style={styles.section}>
        JUKEBOX
      </Display>

      {/* Headings */}
      <View style={styles.section}>
        <H1>Heading 1</H1>
        <H2>Heading 2</H2>
        <H3>Heading 3</H3>
        <H4>Heading 4</H4>
        <H5>Heading 5</H5>
        <H6>Heading 6</H6>
      </View>

      {/* Body Text */}
      <View style={styles.section}>
        <BodyLarge>
          Large body text for important paragraphs. Perfect for song
          descriptions or artist bios.
        </BodyLarge>
        <Body style={styles.spacing}>
          Regular body text for standard content. This is the default text style
          for most content in the app.
        </Body>
        <BodySmall style={styles.spacing}>
          Small body text for secondary information or metadata.
        </BodySmall>
      </View>

      {/* Special Text Types */}
      <View style={styles.section}>
        <Label color="secondary.cyan.500">NOW PLAYING</Label>
        <Caption color="text.secondary">3:45 • Alternative Rock</Caption>
        <Overline color="primary.500">FEATURED ARTIST</Overline>
      </View>

      {/* Button Text */}
      <View style={styles.section}>
        <ButtonText color="secondary.green.500">PLAY ALL</ButtonText>
      </View>

      {/* Custom Typography */}
      <View style={styles.section}>
        <Typography
          variant="h3"
          color="secondary.yellow.500"
          textAlign="center"
          style={styles.spacing}
        >
          Custom Styled Heading
        </Typography>
        <Typography
          fontSize={24}
          fontWeight="700"
          color="secondary.purple.500"
          textAlign="center"
        >
          Custom Typography
        </Typography>
      </View>

      {/* Truncated Text */}
      <View style={styles.section}>
        <Typography variant="body" truncate numberOfLines={2}>
          This is a very long text that will be truncated with ellipsis after
          two lines. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </Typography>
      </View>

      {/* Song Info Example */}
      <View style={[styles.section, styles.songCard]}>
        <H4 style={styles.songTitle}>Midnight City</H4>
        <Body color="text.secondary">M83 • Hurry Up, We're Dreaming</Body>
        <Caption color="text.muted">4:03 • Electronic</Caption>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  spacing: {
    marginTop: 12,
  },
  songCard: {
    backgroundColor: colors.background.secondary,
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  songTitle: {
    marginBottom: 4,
  },
});

export default TypographyShowcase;
