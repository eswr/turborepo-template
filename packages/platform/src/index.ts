import { Context, Effect } from "effect";

export interface Storage {
  get(key: string): Effect.Effect<string | null>;
  set(key: string, value: string): Effect.Effect<void>;
  del(key: string): Effect.Effect<void>;
}
export const Storage = Context.GenericTag<Storage>("platform/Storage");

export interface Http {
  fetch(input: RequestInfo, init?: RequestInit): Effect.Effect<Response>;
}
export const Http = Context.GenericTag<Http>("platform/Http");
