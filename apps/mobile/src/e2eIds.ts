export const e2eIds = {
  debugSupabaseUrl: "debug.supabaseUrl",

  authEmail: "auth.email",
  authPassword: "auth.password",
  authSignIn: "auth.signIn",
  authError: "auth.error",
  authCurrentUserEmail: "auth.currentUserEmail",
  authCurrentOrgId: "auth.currentOrgId",

  navTabItems: "nav.tab.items",
  navTabRealtime: "nav.tab.realtime",
  navTabJsonb: "nav.tab.jsonb",
  navTabSearch: "nav.tab.search",
  navTabGeo: "nav.tab.geo",

  itemsCreateValid: "items.createValid",
  itemsCreateInvalid: "items.createInvalid",
  itemsRefresh: "items.refresh",
  itemsList: "items.list",
  itemsLastTitle: "items.lastTitle",
  itemsLastCreatedTitle: "items.lastCreatedTitle",
  itemsLastTitleMatchesLastCreated: "items.lastTitleMatchesLastCreated",
  itemsError: "items.error",

  jsonbInsert: "jsonb.insert",
  jsonbQuery: "jsonb.query",
  jsonbResults: "jsonb.results",

  realtimeSubscribe: "realtime.subscribe",
  realtimeSubscribed: "realtime.subscribed",
  realtimeSend: "realtime.send",
  realtimeLastMessage: "realtime.lastMessage",
  realtimeLastBody: "realtime.lastBody",
  realtimeLastSentBody: "realtime.lastSentBody",
  realtimeLastBodyMatchesLastSent: "realtime.lastBodyMatchesLastSent",

  ftsQueryInput: "fts.queryInput",
  ftsSearchButton: "fts.searchButton",
  ftsResults: "fts.results",
  ftsTop1: "fts.top1",

  geoSearchButton: "geo.searchButton",
  geoResults: "geo.results",
  geoHasPlaceFar: "geo.hasPlaceFar",
} as const;
