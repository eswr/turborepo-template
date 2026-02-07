/**
 * Example: Color Usage
 *
 * This file demonstrates how to use the @jukebox/ui color tokens
 * in a React Native application.
 */

import React from "react";
import { HStack, Stack } from "../../components";
import ShowcaseScreen from "../components/ShowcaseScreen";
import Section from "../components/Section";
import ColorChip from "../components/ColorChip";

const primaryColors = [
  { hex: "#FF7146", label: "Magenta", swatch: "#FF2567" },
  { hex: "#45EAB2", label: "Green", swatch: "#25FF99" },
  { hex: "#52DAE9", label: "Cyan", swatch: "#25DBFF" },
  { hex: "#FEC21D", label: "Yellow", swatch: "#FEC21D" },
];

const secondaryColors = [
  { hex: "#FEB24A", label: "Gold", swatch: "#FEB24A" },
  { hex: "#9FBEBF", label: "Silver", swatch: "#9FBEBF" },
  { hex: "#CF6742", label: "Brozen", swatch: "#CF6742" },
  { hex: "#EE646B", label: "Red", swatch: "#EE646B" },
  { hex: "#AB33FF", label: "Purple", swatch: "#AB33FF" },
  { hex: "#4B7EFF", label: "Blue", swatch: "#4B7EFF" },
];

const textColors = [
  { hex: "#FFFFFF", label: "Main", swatch: "#FFFFFF" },
  { hex: "#7A7E82", label: "Sub", swatch: "#B5B5B6" },
  {
    hex: "#6A6A6A",
    label: "Ter",
    swatch: "#6A6A6A",
    width: 55,
    labelFontFamily: "Inter-Bold",
  },
];

const backgroundColors = [
  {
    hex: "#28273A",
    label: "Main",
    swatch: "#28273A",
    borderColor: "rgba(255,255,255,0.1)",
    width: 47,
  },
  { hex: "#0A0F14", label: "Sub", swatch: "#0A0F14", width: 46 },
];

export const ColorShowcase: React.FC = () => {
  return (
    <ShowcaseScreen title="Color">
      <Section title="Primary" gap={30} marginBottom={50}>
        <HStack style={{ columnGap: 31, alignItems: "center" }}>
          {primaryColors.map((item) => (
            <ColorChip key={item.label} {...item} />
          ))}
        </HStack>
      </Section>

      <Section title="Secondary" gap={30} marginBottom={50}>
        <Stack
          style={{
            flexDirection: "row",
            alignItems: "center",
            columnGap: 30,
            rowGap: 30,
            flexWrap: "wrap",
            justifyContent: "center",
            width: "100%",
          }}
        >
          {secondaryColors.map((item) => (
            <ColorChip key={item.label} {...item} />
          ))}
        </Stack>
      </Section>

      <Section title="Text color" gap={30} marginBottom={50}>
        <HStack style={{ columnGap: 32, alignItems: "center" }}>
          {textColors.map((item) => (
            <ColorChip key={item.label} {...item} />
          ))}
        </HStack>
      </Section>

      <Section title="Background" gap={30} marginBottom={0}>
        <HStack style={{ columnGap: 34, alignItems: "center" }}>
          {backgroundColors.map((item) => (
            <ColorChip key={item.label} {...item} />
          ))}
        </HStack>
      </Section>
    </ShowcaseScreen>
  );
};

export default ColorShowcase;
