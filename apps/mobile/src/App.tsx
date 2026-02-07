import React from "react";
import { useFonts } from "expo-font";
import { JukeboxUIProvider } from "@jukebox/ui";
import { EffectRuntimeProvider } from "./effect/runtime";
import { AppNav } from "./nav/AppNav";

export const App = () => {
  const [fontsLoaded] = useFonts({
    "Inter-Regular": require("../../../packages/ui/src/fonts/inter/Inter-Regular.otf"),
    "Inter-Medium": require("../../../packages/ui/src/fonts/inter/Inter-Medium.otf"),
    "Inter-SemiBold": require("../../../packages/ui/src/fonts/inter/Inter-SemiBold.otf"),
    "Inter-ExtraBold": require("../../../packages/ui/src/fonts/inter/Inter-ExtraBold.otf"),
    "Inter-Bold": require("../../../packages/ui/src/fonts/inter/Inter-Bold.otf"),
    "Inter-Black": require("../../../packages/ui/src/fonts/inter/Inter-Black.otf"),
    "Inter-Light": require("../../../packages/ui/src/fonts/inter/Inter-Light.otf"),
    "Inter-LightItalic": require("../../../packages/ui/src/fonts/inter/Inter-LightItalic.otf"),
    "MonaSans-Bold": require("../../../packages/ui/src/fonts/mona_sans/MonaSans-Bold.otf"),
    "MonaSans-SemiBold": require("../../../packages/ui/src/fonts/mona_sans/MonaSans-SemiBold.otf"),
    "MonaSans-ExtraLight": require("../../../packages/ui/src/fonts/mona_sans/MonaSans-ExtraLight.otf"),
    "MonaSansExpanded-Bold": require("../../../packages/ui/src/fonts/mona_sans/MonaSansExpanded-Bold.otf"),
    "BarlowCondensed-Thin": require("../../../packages/ui/src/fonts/barlow_condensed/BarlowCondensed-Thin.ttf"),
    "BarlowCondensed-Light": require("../../../packages/ui/src/fonts/barlow_condensed/BarlowCondensed-Light.ttf"),
    "BarlowCondensed-SemiBold": require("../../../packages/ui/src/fonts/barlow_condensed/BarlowCondensed-SemiBold.ttf"),
    "Tallica-Thin": require("../../../packages/ui/src/fonts/tallica/Tallica-Thin.ttf"),
    "Tallica-Light": require("../../../packages/ui/src/fonts/tallica/Tallica-Light.ttf"),
    "Tallica-SemiBold": require("../../../packages/ui/src/fonts/tallica/Tallica-SemiBold.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <EffectRuntimeProvider>
      <JukeboxUIProvider>
        <AppNav />
      </JukeboxUIProvider>
    </EffectRuntimeProvider>
  );
};
