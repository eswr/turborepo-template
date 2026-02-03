import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { Button, ButtonLabel } from "@jukebox/ui";
import { useRuntime } from "../effect/runtime";
import { e2eIds } from "../e2eIds";

export const RealtimeScreen: React.FC = () => {
  const { supabase } = useRuntime();
  const [last, setLast] = useState<string>("");
  const [subscribed, setSubscribed] = useState(false);
  const [lastSent, setLastSent] = useState<string>("");

  useEffect(() => {
    return () => {
      supabase.removeAllChannels();
    };
  }, [supabase]);

  const subscribe = async () => {
    if (subscribed) return;

    const channel = supabase
      .channel("messages")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages" },
        (payload: any) => {
          const body = (payload.new as any)?.body;
          if (typeof body === "string") setLast(body);
        },
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          setSubscribed(true);
        }
      });

    // keep reference via supabase internal channel registry
    void channel;
  };

  const send = async () => {
    const body = `msg-${Date.now()}`;
    // Note: org_id/created_by are filled by DB triggers in this repo's schema.
    // supabase gen types can't infer that, so we cast to the Insert type.
    await supabase.from("messages").insert({
      body,
      test_run_id: process.env.TEST_RUN_ID || "local",
    } as any);
    setLastSent(body);
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Button testID={e2eIds.realtimeSubscribe} onPress={subscribe}>
        <ButtonLabel>Subscribe</ButtonLabel>
      </Button>
      {subscribed && <Text testID={e2eIds.realtimeSubscribed}>subscribed</Text>}
      <Button testID={e2eIds.realtimeSend} onPress={send}>
        <ButtonLabel>Send message</ButtonLabel>
      </Button>
      <Text testID={e2eIds.realtimeLastMessage}>last: {last}</Text>
      <Text testID={e2eIds.realtimeLastBody}>{last}</Text>
      <Text testID={e2eIds.realtimeLastSentBody}>{lastSent}</Text>
      <Text testID={e2eIds.realtimeLastBodyMatchesLastSent}>
        {lastSent !== "" && last === lastSent ? "yes" : "no"}
      </Text>
    </View>
  );
};
