import React, { useState } from "react";
import { View, Button } from "react-native";
import { EffectRuntimeProvider } from "./effect/runtime";
import { AuthScreen } from "./screens/AuthScreen";
import { ItemsScreen } from "./screens/ItemsScreen";
import { RealtimeScreen } from "./screens/RealtimeScreen";
import { JsonbScreen } from "./screens/JsonbScreen";
import { SearchScreen } from "./screens/SearchScreen";
import { GeoScreen } from "./screens/GeoScreen";

type Route = "auth" | "items" | "realtime" | "jsonb" | "search" | "geo";

export const App = () => {
  const [route, setRoute] = useState<Route>("auth");

  return (
    <EffectRuntimeProvider>
      <View
        style={{ flexDirection: "row", flexWrap: "wrap", padding: 8, gap: 8 }}
      >
        <Button title="Auth" onPress={() => setRoute("auth")} />
        <Button title="Items" onPress={() => setRoute("items")} />
        <Button title="Realtime" onPress={() => setRoute("realtime")} />
        <Button title="JSONB" onPress={() => setRoute("jsonb")} />
        <Button title="Search" onPress={() => setRoute("search")} />
        <Button title="Geo" onPress={() => setRoute("geo")} />
      </View>

      {route === "auth" ? <AuthScreen /> : null}
      {route === "items" ? <ItemsScreen /> : null}
      {route === "realtime" ? <RealtimeScreen /> : null}
      {route === "jsonb" ? <JsonbScreen /> : null}
      {route === "search" ? <SearchScreen /> : null}
      {route === "geo" ? <GeoScreen /> : null}
    </EffectRuntimeProvider>
  );
};
