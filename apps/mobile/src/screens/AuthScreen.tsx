import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { useRuntime } from "../effect/runtime";
import { e2eIds } from "../e2eIds";

export const AuthScreen: React.FC = () => {
  const { supabase, supabaseUrl } = useRuntime();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [orgId, setOrgId] = useState<string | null>(null);

  const userEmail = supabase.auth.getUser().then((r) => r.data.user?.email);

  const signIn = async () => {
    setErr(null);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error) {
      setErr(error.message);
      return;
    }

    // query current org from profiles
    const u = data.user;
    if (!u) return;
    const { data: prof, error: pErr } = await supabase
      .from("profiles")
      .select("org_id")
      .eq("user_id", u.id)
      .single();

    if (pErr) {
      setErr(pErr.message);
      return;
    }
    setOrgId(prof.org_id);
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

      <Button testID={e2eIds.authSignIn} title="Sign in" onPress={signIn} />

      {err ? <Text style={{ color: "red" }}>{err}</Text> : null}

      <Text testID={e2eIds.authCurrentUserEmail}>user: (after sign-in)</Text>
      <Text testID={e2eIds.authCurrentOrgId}>org: {orgId ?? "(none)"}</Text>
    </View>
  );
};
