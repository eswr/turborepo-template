import * as S from "@effect/schema/Schema";
import { Data } from "effect";

// Keep schemas lightweight at service boundaries.

export class AuthError extends Data.TaggedError("AuthError")<{
  readonly message: string;
}> {}

export class ConstraintViolation extends Data.TaggedError(
  "ConstraintViolation",
)<{
  readonly message: string;
}> {}

export class RlsDenied extends Data.TaggedError("RlsDenied")<{
  readonly message: string;
}> {}

export class RealtimeError extends Data.TaggedError("RealtimeError")<{
  readonly message: string;
}> {}

export class PgError extends Data.TaggedError("PgError")<{
  readonly message: string;
}> {}

export const ItemStatus = S.Literal("open", "closed", "archived");
export type ItemStatus = S.Schema.Type<typeof ItemStatus>;

export const Org = S.Struct({
  id: S.UUID,
  name: S.String,
  test_run_id: S.String,
});
export type Org = S.Schema.Type<typeof Org>;

export const Profile = S.Struct({
  id: S.UUID,
  user_id: S.UUID,
  org_id: S.UUID,
  role: S.Literal("member", "admin"),
  test_run_id: S.String,
});
export type Profile = S.Schema.Type<typeof Profile>;

export const Item = S.Struct({
  id: S.UUID,
  org_id: S.UUID,
  title: S.String,
  qty: S.Number,
  status: ItemStatus,
  tags: S.Array(S.String),
  meta: S.Unknown,
  test_run_id: S.String,
});
export type Item = S.Schema.Type<typeof Item>;

export const MessageRow = S.Struct({
  id: S.UUID,
  org_id: S.UUID,
  body: S.String,
  test_run_id: S.String,
});
export type MessageRow = S.Schema.Type<typeof MessageRow>;

export const DocRow = S.Struct({
  id: S.UUID,
  org_id: S.UUID,
  title: S.String,
  body: S.String,
  test_run_id: S.String,
});
export type DocRow = S.Schema.Type<typeof DocRow>;

export const PlaceRow = S.Struct({
  id: S.UUID,
  org_id: S.UUID,
  name: S.String,
  // geography is DB-side; client typically passes lat/lon
  test_run_id: S.String,
});
export type PlaceRow = S.Schema.Type<typeof PlaceRow>;
