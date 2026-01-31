import { Context, Effect } from "effect";

export const service = <A>(tag: Context.Tag<A>) =>
  Effect.contextWith((ctx) => Context.unsafeGet(ctx, tag));

// If you have a GenericTag (recommended), it's compatible with Context.Tag at runtime.

