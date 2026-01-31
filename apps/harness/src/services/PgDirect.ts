import { Context, Effect, Layer } from "effect";
import pg from "pg";
import { AppConfig } from "./AppConfig";
import { service } from "./service";

export type PgDirect = {
  withClient: <A>(
    f: (c: pg.PoolClient) => Promise<A>,
  ) => Effect.Effect<A, Error>;
};

export const PgDirect = Context.GenericTag<PgDirect>("harness/PgDirect");

export const PgDirectLive = Layer.effect(
  PgDirect,
  Effect.gen(function* () {
    const cfg = yield* service(AppConfig);
    const pool = new pg.Pool({ connectionString: cfg.DATABASE_URL });

    const withClient = <A>(f: (c: pg.PoolClient) => Promise<A>) =>
      Effect.acquireUseRelease(
        Effect.tryPromise({
          try: () => pool.connect(),
          catch: (e) => (e instanceof Error ? e : new Error(String(e))),
        }),
        (c: pg.PoolClient) =>
          Effect.tryPromise({
            try: () => f(c),
            catch: (e) => (e instanceof Error ? e : new Error(String(e))),
          }),
        (c: pg.PoolClient) => Effect.sync(() => c.release()),
      );

    return { withClient };
  }),
);
