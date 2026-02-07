import type { ExpoConfig } from "expo/config";

// Single source of truth for runtime env.
//
// - In real Expo/RN runtime: accessed via expo-constants (expoConfig.extra)
// - In Jest/Detox: can still use process.env directly as fallback

export default (): ExpoConfig => {
  const get = (k: string, def?: string) => process.env[k] ?? def;
  const getBool = (k: string, def?: boolean) => {
    const val = process.env[k];
    if (val === undefined) return def;
    return val === "true" || val === "1";
  };

  return {
    name: "jukebox",
    owner: get("EXPO_OWNER", "eswr"),
    slug: "jukebox",
    version: "1.0.0",
    orientation: "portrait",
    userInterfaceStyle: "light",
    newArchEnabled: getBool("NEW_ARCH_ENABLED", true),
    ios: {
      supportsTablet: true,
      bundleIdentifier: get("IOS_BUNDLE_ID", "com.eswr.jukebox"),
      buildNumber: get("IOS_BUILD_NUMBER", "1"),
      infoPlist: {
        ITSAppUsesNonExemptEncryption: false,
      },
    },
    android: {
      package: get("ANDROID_PACKAGE", "com.eswr.jukebox"),
      edgeToEdgeEnabled: getBool("ANDROID_EDGE_TO_EDGE_ENABLED", true),
      predictiveBackGestureEnabled: getBool(
        "ANDROID_PREDICTIVE_BACK_GESTURE_ENABLED",
        false,
      ),
    },
    extra: {
      eas: {
        projectId: get(
          "EAS_PROJECT_ID",
          "4b7dfeef-c2d8-4206-a736-a75aae2e8c05",
        ),
      },
      SUPABASE_ANON_KEY:
        get("EXPO_PUBLIC_SUPABASE_ANON_KEY") ?? get("SUPABASE_ANON_KEY"),
      MOBILE_SUPABASE_URL_IOS:
        get("EXPO_PUBLIC_MOBILE_SUPABASE_URL_IOS") ??
        get("MOBILE_SUPABASE_URL_IOS"),
      MOBILE_SUPABASE_URL_ANDROID:
        get("EXPO_PUBLIC_MOBILE_SUPABASE_URL_ANDROID") ??
        get("MOBILE_SUPABASE_URL_ANDROID"),
    },
  };
};
