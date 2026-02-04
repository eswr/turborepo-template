import React from "react";
import { JukeboxUIProvider } from "@jukebox/ui";
import { EffectRuntimeProvider } from "./effect/runtime";
import { AppNav } from "./nav/AppNav";

export const App = () => {
  return (
    <EffectRuntimeProvider>
      <JukeboxUIProvider>
        <AppNav />
      </JukeboxUIProvider>
    </EffectRuntimeProvider>
  );
};
