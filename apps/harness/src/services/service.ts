import { Context, Effect } from "effect";

export const service = <Id, Value>(tag: Context.Tag<Id, Value>) =>
  Effect.contextWith((ctx: Context.Context<Id>) => Context.unsafeGet(ctx, tag));

// If you have a GenericTag (recommended), it's compatible with Context.Tag at runtime.
