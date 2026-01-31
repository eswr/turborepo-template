import { Context, Effect } from "effect";

export const service = <A>(tag: Context.Tag<A>) =>
  Effect.contextWith((ctx) => Context.unsafeGet(ctx, tag));
