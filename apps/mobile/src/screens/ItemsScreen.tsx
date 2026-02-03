import React, { useState } from "react";
import { View, Text } from "react-native";
import { Button, ButtonLabel } from "@jukebox/ui";
import { useRuntime } from "../effect/runtime";
import { e2eIds } from "../e2eIds";

export const ItemsScreen: React.FC = () => {
  const { supabase } = useRuntime();
  const [err, setErr] = useState<string | null>(null);
  const [items, setItems] = useState<any[]>([]);
  const [lastTitle, setLastTitle] = useState<string>("");
  const [lastCreatedTitle, setLastCreatedTitle] = useState<string>("");

  const refresh = async () => {
    // Keep deterministic ordering so e2e can assert lastTitle.
    const { data, error } = await supabase
      .from("items")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      setErr(error.message);
      return;
    }
    const rows = data ?? [];
    setItems(rows);
    const last = rows[0]?.title;
    setLastTitle(typeof last === "string" ? last : "");
  };

  const createValid = async () => {
    setErr(null);
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) throw new Error("not signed in");

    // org_id is filled via default from profile in DB trigger; if not, seed requires passing org_id.
    const title = `valid-${Date.now()}`;
    // Note: org_id/created_by are filled by DB triggers in this repo's schema.
    // supabase gen types can't infer that, so we cast to the Insert type.
    const { error } = await supabase.from("items").insert({
      title,
      qty: 1,
      status: "open",
      tags: ["a"],
      meta: { priority: "high" },
      test_run_id: process.env.TEST_RUN_ID || "local",
    } as any);
    if (error) setErr(error.message);
    else setLastCreatedTitle(title);
    await refresh();
  };

  const createInvalid = async () => {
    setErr(null);
    const title = `invalid-${Date.now()}`;
    // Note: org_id/created_by are filled by DB triggers in this repo's schema.
    // supabase gen types can't infer that, so we cast to the Insert type.
    const { error } = await supabase.from("items").insert({
      title,
      qty: 0,
      status: "open",
      tags: [],
      meta: {},
      test_run_id: process.env.TEST_RUN_ID || "local",
    } as any);
    if (error) setErr(error.message);
    else setLastCreatedTitle(title);
    await refresh();
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Button testID={e2eIds.itemsCreateValid} onPress={createValid}>
        <ButtonLabel>Create valid</ButtonLabel>
      </Button>
      <Button testID={e2eIds.itemsCreateInvalid} onPress={createInvalid}>
        <ButtonLabel>Create invalid (qty=0)</ButtonLabel>
      </Button>
      <Button testID={e2eIds.itemsRefresh} onPress={refresh}>
        <ButtonLabel>Refresh</ButtonLabel>
      </Button>

      {err ? (
        <Text testID={e2eIds.itemsError} style={{ color: "red" }}>
          {err}
        </Text>
      ) : (
        <Text testID={e2eIds.itemsError}></Text>
      )}

      <Text testID={e2eIds.itemsList}>items: {items.length}</Text>
      <Text testID={e2eIds.itemsLastTitle}>{lastTitle}</Text>
      <Text testID={e2eIds.itemsLastCreatedTitle}>{lastCreatedTitle}</Text>
      <Text testID={e2eIds.itemsLastTitleMatchesLastCreated}>
        {lastTitle !== "" && lastTitle === lastCreatedTitle ? "yes" : "no"}
      </Text>
    </View>
  );
};
