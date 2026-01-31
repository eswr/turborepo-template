export const e2eIds = {
  debugSupabaseUrl: "debug.supabaseUrl",

  authEmail: "auth.email",
  authPassword: "auth.password",
  authSignIn: "auth.signIn",
  authCurrentUserEmail: "auth.currentUserEmail",
  authCurrentOrgId: "auth.currentOrgId",

  itemsCreateValid: "items.createValid",
  itemsCreateInvalid: "items.createInvalid",
  itemsList: "items.list",
  itemsLastTitle: "items.lastTitle",
  itemsError: "items.error",

  jsonbInsert: "jsonb.insert",
  jsonbQuery: "jsonb.query",
  jsonbResults: "jsonb.results",

  realtimeSubscribe: "realtime.subscribe",
  realtimeSend: "realtime.send",
  realtimeLastMessage: "realtime.lastMessage",
  realtimeLastBody: "realtime.lastBody",

  ftsQueryInput: "fts.queryInput",
  ftsSearchButton: "fts.searchButton",
  ftsResults: "fts.results",
  ftsTop1: "fts.top1",

  geoSearchButton: "geo.searchButton",
  geoResults: "geo.results",
  geoHasPlaceFar: "geo.hasPlaceFar",
} as const;
