import React from "react";
import { GluestackUIProvider } from "@gluestack-ui/themed/build/components/Provider";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { gluestackConfig } from "../gluestack/config";

export interface JukeboxUIProviderProps {
  children: React.ReactNode;
}

export const JukeboxUIProvider = ({ children }: JukeboxUIProviderProps) => {
  return (
    <SafeAreaProvider>
      <GluestackUIProvider config={gluestackConfig}>
        {children}
      </GluestackUIProvider>
    </SafeAreaProvider>
  );
};
