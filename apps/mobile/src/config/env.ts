import Constants from "expo-constants";

// Access Expo runtime config (app.config.ts -> expo.extra).
// Falls back to process.env for Jest/Detox / node execution.

const extra = (Constants.expoConfig?.extra ?? {}) as Record<string, unknown>;

export const env = {
  getString: (key: string): string | undefined => {
    const fromExtra = extra[key];
    if (typeof fromExtra === "string" && fromExtra.length > 0) return fromExtra;

    const fromProcess = process.env[key];
    if (typeof fromProcess === "string" && fromProcess.length > 0)
      return fromProcess;

    return undefined;
  },

  mustString: (key: string): string => {
    const v = env.getString(key);
    if (!v) throw new Error(`Missing env ${key}`);
    return v;
  },
};
