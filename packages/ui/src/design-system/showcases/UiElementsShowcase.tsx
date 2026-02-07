/**
 * Example: UI Elements Usage
 *
 * This file demonstrates how to use the @jukebox/ui components and tokens
 * in a React Native application.
 */

import React from "react";
import { Image, ImageSourcePropType } from "react-native";
import { HStack, Stack, Text, VStack } from "../../components";
import ShowcaseScreen from "../components/ShowcaseScreen";
import Section from "../components/Section";
import FooterIcon from "../components/FooterIcon";
import OutlineButton from "../components/OutlineButton";
import WhiteButton from "../components/WhiteButton";
import SocialChip from "../components/SocialChip";
import TasteMatchItem from "../components/TasteMatchItem";
import { colors } from "../../tokens";

const imgVector = {
  uri: "https://www.figma.com/api/mcp/asset/e601e33a-4aac-44da-810a-ff2fa76a7d17",
};
const imgGroup = {
  uri: "https://www.figma.com/api/mcp/asset/a57e787e-953d-435e-9fbc-ada400deac80",
};
const imgAdd12 = {
  uri: "https://www.figma.com/api/mcp/asset/5624e6f2-2878-4708-b7ac-51674d0575c5",
};
const imgAdd2 = {
  uri: "https://www.figma.com/api/mcp/asset/6517bebb-e593-4bfb-9a11-2caaf246f435",
};
const imgSearch4 = {
  uri: "https://www.figma.com/api/mcp/asset/fa9ff4bf-b01c-4da6-86ed-3dd5b873f557",
};
const imgGroup858 = {
  uri: "https://www.figma.com/api/mcp/asset/67d3ee28-caec-49f1-9a26-19b681c8ace0",
};
const imgHomeActive = {
  uri: "https://www.figma.com/api/mcp/asset/fd22ee4b-d652-42fd-b5d7-4bfad35be3b0",
};
const imgDiscover = {
  uri: "https://www.figma.com/api/mcp/asset/8614a0a5-44fe-47d9-a106-2d01aa713e97",
};
const imgAdd = {
  uri: "https://www.figma.com/api/mcp/asset/2033a137-26b9-4887-855d-12a652359e14",
};
const imgSearch = {
  uri: "https://www.figma.com/api/mcp/asset/af7a54e5-abcf-46c7-a126-2c43a77c7bae",
};
const imgProfileActive = {
  uri: "https://www.figma.com/api/mcp/asset/dde363be-460a-4914-85f0-fffee818f09c",
};
const imgBtnMenu = {
  uri: "https://www.figma.com/api/mcp/asset/2c690572-58c4-495e-a2bf-4398f8939460",
};
const imgBtnMenu1 = {
  uri: "https://www.figma.com/api/mcp/asset/54789091-c834-4ed9-929b-d7ad952b98d2",
};
const imgVector1 = {
  uri: "https://www.figma.com/api/mcp/asset/58213059-8166-4e68-9581-f0f32f36d0ea",
};
const imgUnion = {
  uri: "https://www.figma.com/api/mcp/asset/760c6ef1-b3e8-4a97-8207-64c0946a5736",
};
const imgVector4 = {
  uri: "https://www.figma.com/api/mcp/asset/5086d636-7e6c-4c20-9435-54931c354b79",
};
const imgUnion1 = {
  uri: "https://www.figma.com/api/mcp/asset/a9bce429-6222-4bb0-8301-30bcb115cfea",
};
const imgVector5 = {
  uri: "https://www.figma.com/api/mcp/asset/328a0008-c142-4521-801c-5ebf8189c2bc",
};

const MenuButton = ({ source }: { source: ImageSourcePropType }) => {
  return <Image source={source} style={{ width: 36, height: 36 }} />;
};

export const UiElementsShowcase: React.FC = () => {
  return (
    <ShowcaseScreen title="UI Elements">
      <Section title="Footer ICO" gap={30} marginBottom={60}>
        <Stack
          style={{
            width: "100%",
            flexDirection: "row",
            flexWrap: "wrap",
            rowGap: 44,
            justifyContent: "space-between",
          }}
        >
          <FooterIcon label="Home" icon={imgGroup} />
          <FooterIcon label="Discover" icon={imgAdd12} />
          <FooterIcon label="Post" icon={imgAdd2} />
          <FooterIcon label="Search" icon={imgSearch4} />
          <FooterIcon label="Profile" icon={imgGroup858} />
          <FooterIcon label="Home" icon={imgHomeActive} active />
          <FooterIcon label="Discover" icon={imgDiscover} active />
          <FooterIcon label="Post" icon={imgAdd} active />
          <FooterIcon label="Search" icon={imgSearch} active />
          <FooterIcon label="Profile" icon={imgProfileActive} active />
        </Stack>
      </Section>

      <Section title="Buttons" gap={30} marginBottom={60}>
        <HStack style={{ width: 232.935, columnGap: 15, alignItems: "center" }}>
          <VStack style={{ width: 109, alignItems: "flex-end", rowGap: 15 }}>
            <Text
              style={{
                color: colors.text.primary,
                fontSize: 10,
                fontFamily: "MonaSans-Bold",
                lineHeight: 10,
                textTransform: "uppercase",
                textAlign: "right",
              }}
            >
              Default
            </Text>
            <WhiteButton label="Follow Artist" />
            <OutlineButton label="See More" />
            <OutlineButton label="Add music" withIcon icon={imgVector} />
            <MenuButton source={imgBtnMenu} />
          </VStack>

          <VStack style={{ width: 108.935, alignItems: "flex-start", rowGap: 15 }}>
            <Text
              style={{
                color: colors.text.primary,
                fontSize: 10,
                fontFamily: "MonaSans-Bold",
                lineHeight: 10,
                textTransform: "uppercase",
              }}
            >
              On-tap
            </Text>
            <WhiteButton label="Follow Artist" onTap />
            <OutlineButton label="See More" onTap />
            <OutlineButton label="Add music" withIcon icon={imgVector} onTap />
            <MenuButton source={imgBtnMenu1} />
          </VStack>
        </HStack>
      </Section>

      <Section title="Social" gap={19} marginBottom={60}>
        <VStack style={{ width: 200, rowGap: 16 }}>
          <HStack style={{ columnGap: 10, alignItems: "center" }}>
            <SocialChip icon={imgVector1} label="1.8K" />
            <SocialChip icon={imgUnion} label="124" />
            <SocialChip icon={imgVector1} label="38" />
          </HStack>
          <HStack style={{ columnGap: 10, alignItems: "center" }}>
            <SocialChip
              icon={imgVector4}
              label="1.8K"
              active
              accentBorder="rgba(238,100,107,0.1)"
            />
            <SocialChip icon={imgUnion1} label="124" active />
            <SocialChip icon={imgVector5} label="38" active />
          </HStack>
        </VStack>
      </Section>

      <Section title="Taste match" gap={22} marginBottom={0}>
        <HStack style={{ width: 339, columnGap: 27, alignItems: "center" }}>
          <TasteMatchItem
            colors={["rgba(252,135,100,0.4)", "rgba(233,86,111,0.4)"]}
            title="Under 70%"
            subtitle="#FC8764 to #E9566F"
            align="flex-start"
          />
          <TasteMatchItem
            colors={["rgba(75,207,255,0.4)", "rgba(133,212,53,0.4)"]}
            title="From 70% to 100%"
            subtitle="#4BCFFF to #85D435"
            align="flex-start"
          />
        </HStack>
      </Section>
    </ShowcaseScreen>
  );
};

export default UiElementsShowcase;
