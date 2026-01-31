import { Platform } from "react-native";

export type SupabaseConfig = {
  url: string;
  anonKey: string;
};

const must = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

export const supabaseConfig = (): SupabaseConfig => {
  // Detox/Jest env injection; for runtime you may want react-native-config.
  const anonKey = must("SUPABASE_ANON_KEY");

  const url =
    Platform.OS === "android"
      ? must("MOBILE_SUPABASE_URL_ANDROID")
      : must("MOBILE_SUPABASE_URL_IOS");

  return { url, anonKey };
};
