import { Platform } from "react-native";
import { env } from "./env";

export type SupabaseConfig = {
  url: string;
  anonKey: string;
};

export const supabaseConfig = (): SupabaseConfig => {
  // Runtime source of truth is app.config.ts -> expo.extra.
  // In Jest/Detox we also accept process.env.
  const anonKey = env.mustString("SUPABASE_ANON_KEY");

  const url =
    Platform.OS === "android"
      ? env.mustString("MOBILE_SUPABASE_URL_ANDROID")
      : env.mustString("MOBILE_SUPABASE_URL_IOS");

  return { url, anonKey };
};
