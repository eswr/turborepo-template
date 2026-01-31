import { Effect } from "effect";

export const fileExists = (path: string) =>
  Effect.tryPromise({
    try: async () => {
      const fs = await import("node:fs/promises");
      await fs.access(path);
      return true;
    },
    catch: () => false,
  });
