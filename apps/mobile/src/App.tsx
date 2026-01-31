import React, { useState } from "react";
import { View, Button } from "react-native";
import { EffectRuntimeProvider } from "./effect/runtime";
import { AuthScreen } from "./screens/AuthScreen";
import { ItemsScreen } from "./screens/ItemsScreen";
import { RealtimeScreen } from "./screens/RealtimeScreen";

type Route = "auth" | "items" | "realtime";

export const App = () => {
  const [route, setRoute] = useState<Route>("auth");

  return (
    <EffectRuntimeProvider>
      <View style={{ flexDirection: "row", padding: 8, gap: 8 }}>
        <Button title="Auth" onPress={() => setRoute("auth")} />
        <Button title="Items" onPress={() => setRoute("items")} />
        <Button title="Realtime" onPress={() => setRoute("realtime")} />
      </View>

      {route === "auth" ? <AuthScreen /> : null}
      {route === "items" ? <ItemsScreen /> : null}
      {route === "realtime" ? <RealtimeScreen /> : null}
    </EffectRuntimeProvider>
  );
};
