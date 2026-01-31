import React from "react";
import { EffectRuntimeProvider } from "./effect/runtime";
import { AppNav } from "./nav/AppNav";

export const App = () => {
  return (
    <EffectRuntimeProvider>
      <AppNav />
    </EffectRuntimeProvider>
  );
};
