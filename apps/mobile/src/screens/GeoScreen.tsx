import React, { useState } from "react";
import { View, Text } from "react-native";
import { Button, ButtonLabel } from "@jukebox/ui";
import { useRuntime } from "../effect/runtime";
import { e2eIds } from "../e2eIds";

export const GeoScreen: React.FC = () => {
  const { supabase } = useRuntime();
  const [names, setNames] = useState<string[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const search = async () => {
    setErr(null);
    const { data, error } = await supabase.rpc("search_places_within_radius", {
      p_lat: 12.9716,
      p_lon: 77.5946,
      p_radius_m: 2000,
    });
    if (error) {
      setErr(error.message);
      return;
    }
    const rows = (data ?? []) as Array<{ name: string }>;
    setNames(rows.map((r) => r.name));
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Button testID={e2eIds.geoSearchButton} onPress={search}>
        <ButtonLabel>Radius search</ButtonLabel>
      </Button>
      {err ? <Text style={{ color: "red" }}>{err}</Text> : null}
      <Text testID={e2eIds.geoHasPlaceFar}>
        {names.includes("PlaceFar") ? "yes" : "no"}
      </Text>
      <Text testID={e2eIds.geoResults}>{names.join(", ")}</Text>
    </View>
  );
};
