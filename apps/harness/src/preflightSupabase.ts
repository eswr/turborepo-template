import { Effect } from "effect";
import pg from "pg";

// For direct invocation (not via turbo), fail fast if Supabase isn't running.
// Uses DATABASE_URL (local Postgres port 54322).

export const preflightSupabase = (databaseUrl: string) =>
  Effect.tryPromise({
    try: async () => {
      const pool = new pg.Pool({ connectionString: databaseUrl, max: 1 });
      const c = await pool.connect();
      try {
        const r = await c.query("select 1 as one");
        if (r.rows?.[0]?.one !== 1) throw new Error("bad select 1");
      } finally {
        c.release();
        await pool.end();
      }
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });
