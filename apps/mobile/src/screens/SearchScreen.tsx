import React, { useState } from "react";
import { View, Text, TextInput } from "react-native";
import { Button, ButtonLabel } from "@jukebox/ui";
import { useRuntime } from "../effect/runtime";
import { e2eIds } from "../e2eIds";

export const SearchScreen: React.FC = () => {
  const { supabase } = useRuntime();
  const [q, setQ] = useState("battery");
  const [results, setResults] = useState<string[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const search = async () => {
    setErr(null);
    const { data, error } = await supabase.rpc("search_docs", { p_query: q });
    if (error) {
      setErr(error.message);
      return;
    }
    const rows = (data ?? []) as Array<{ title: string }>;
    setResults(rows.map((r) => r.title));
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <TextInput testID={e2eIds.ftsQueryInput} value={q} onChangeText={setQ} />
      <Button testID={e2eIds.ftsSearchButton} onPress={search}>
        <ButtonLabel>Search</ButtonLabel>
      </Button>
      {err ? <Text style={{ color: "red" }}>{err}</Text> : null}
      <Text testID={e2eIds.ftsTop1}>{results[0] ?? ""}</Text>
      <Text testID={e2eIds.ftsResults}>{results.join("\n")}</Text>
    </View>
  );
};
