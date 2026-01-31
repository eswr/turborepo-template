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
  itemsError: "items.error",

  jsonbInsert: "jsonb.insert",
  jsonbQuery: "jsonb.query",
  jsonbResults: "jsonb.results",

  realtimeSubscribe: "realtime.subscribe",
  realtimeSend: "realtime.send",
  realtimeLastMessage: "realtime.lastMessage",

  ftsQueryInput: "fts.queryInput",
  ftsSearchButton: "fts.searchButton",
  ftsResults: "fts.results",

  geoSearchButton: "geo.searchButton",
  geoResults: "geo.results",
} as const;
