import React, { useState } from "react";
import { View, Text, TextInput } from "react-native";
import { Button, ButtonLabel } from "@jukebox/ui";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useRuntime } from "../effect/runtime";
import { e2eIds } from "../e2eIds";
import type { RootStackParamList } from "../nav/AppNav";

export const AuthScreen: React.FC = () => {
  const { supabase, supabaseUrl } = useRuntime();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const signIn = async () => {
    setErr(null);

    try {
      // Race Supabase auth against a 10s timeout to prevent infinite hangs
      const { data, error } = await Promise.race([
        supabase.auth.signInWithPassword({
          email,
          password,
        }),
        new Promise<{ data: any; error: any }>((_, reject) =>
          setTimeout(
            () => reject(new Error("Sign-in timed out after 10s")),
            10000,
          ),
        ),
      ]);

      if (error) {
        setErr(error.message);
        return;
      }

      // In E2E we care that auth transitions into the main app. Don't block navigation
      // on any follow-up queries (which can introduce flakes if networking is slow).
      if (!data.user) {
        setErr("Sign-in returned no user");
        return;
      }

      nav.replace("Main");
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    }
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text testID={e2eIds.debugSupabaseUrl}>Supabase: {supabaseUrl}</Text>

      <Text>Email</Text>
      <TextInput
        testID={e2eIds.authEmail}
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <Text>Password</Text>
      <TextInput
        testID={e2eIds.authPassword}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button testID={e2eIds.authSignIn} onPress={signIn}>
        <ButtonLabel>Sign in</ButtonLabel>
      </Button>

      {err ? (
        <Text testID={e2eIds.authError} style={{ color: "red" }}>
          {err}
        </Text>
      ) : (
        <Text testID={e2eIds.authError}></Text>
      )}

      <Text testID={e2eIds.authCurrentUserEmail}></Text>
      <Text testID={e2eIds.authCurrentOrgId}></Text>
    </View>
  );
};
