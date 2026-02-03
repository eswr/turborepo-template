import React, { useState } from "react";
import { View, Text } from "react-native";
import { Button, ButtonLabel } from "@jukebox/ui";
import { useRuntime } from "../effect/runtime";
import { e2eIds } from "../e2eIds";

export const JsonbScreen: React.FC = () => {
  const { supabase } = useRuntime();
  const [status, setStatus] = useState<string>("");
  const [results, setResults] = useState<number>(0);

  const insert = async () => {
    setStatus("");
    const title = `jsonb-${Date.now()}`;
    // Note: org_id/created_by are filled by DB triggers in this repo's schema.
    // supabase gen types can't infer that, so we cast to the Insert type.
    const { error } = await supabase.from("items").insert({
      title,
      qty: 1,
      status: "open",
      tags: [],
      meta: { priority: "high", attrs: { source: "x" } },
      test_run_id: process.env.TEST_RUN_ID || "local",
    } as any);
    if (error) setStatus(error.message);
    else setStatus("ok");
  };

  const query = async () => {
    setStatus("");
    const { data, error } = await supabase
      .from("items")
      .select("id")
      .contains("meta", { priority: "high" });
    if (error) setStatus(error.message);
    else setResults((data ?? []).length);
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Button testID={e2eIds.jsonbInsert} onPress={insert}>
        <ButtonLabel>Insert JSONB item</ButtonLabel>
      </Button>
      <Button testID={e2eIds.jsonbQuery} onPress={query}>
        <ButtonLabel>Query JSONB</ButtonLabel>
      </Button>
      <Text>{status}</Text>
      <Text testID={e2eIds.jsonbResults}>results: {results}</Text>
    </View>
  );
};
