# Logging Guidelines

Standards for logging in the Jukebox app to enable effective debugging.

## Log Levels

| Level     | When to Use                      | Example                              |
| --------- | -------------------------------- | ------------------------------------ |
| **ERROR** | Something failed that shouldn't  | API call failed, unhandled exception |
| **WARN**  | Something unexpected but handled | Fallback used, deprecated usage      |
| **INFO**  | Important state changes          | User logged in, playback started     |
| **DEBUG** | Detailed diagnostic info         | Function params, intermediate values |

## Format Standard

```typescript
// Format: [Component] Action/Event - context
console.log("[TracksScreen] Loaded tracks", { count: tracks.length });
console.error("[AuthService] Login failed", { errorCode: err.code });
```

### Good Examples

```typescript
// Structured, contextual, no PII
console.log("[PlaybackService] Track started", {
  trackId: track.id,
  duration: track.duration,
  source: "library",
});

console.error("[APIClient] Request failed", {
  endpoint: "/api/tracks",
  statusCode: 500,
  errorCode: "INTERNAL_ERROR",
  requestId: response.headers["x-request-id"],
});

console.warn("[OfflineCache] Stale data used", {
  cacheAge: Date.now() - cache.timestamp,
  dataType: "tracks",
});
```

### Bad Examples

```typescript
// BAD: No context
console.log("error");

// BAD: PII exposed
console.log("User email:", user.email);

// BAD: Secrets exposed
console.log("API key:", apiKey);

// BAD: Too verbose for production
console.log("Entering function", args);

// BAD: Unstructured
console.log(
  "Track " + track.title + " by " + track.artist + " started playing",
);
```

## What NOT to Log

- **NEVER** log passwords or tokens
- **NEVER** log email addresses
- **NEVER** log full names (unless anonymized)
- **NEVER** log API keys or secrets
- **NEVER** log credit card numbers
- **NEVER** log health information
- **NEVER** log location (unless essential and consented)

## What to Log

- Error codes and messages
- Request IDs / Correlation IDs
- Non-PII identifiers (user ID, track ID)
- Timestamps
- State transitions
- Performance metrics
- Feature flag states

## Environment-Aware Logging

```typescript
// Logger utility
const isDev = __DEV__;

export const logger = {
  debug: (component: string, message: string, data?: object) => {
    if (isDev) {
      console.log(`[${component}] ${message}`, data || "");
    }
  },

  info: (component: string, message: string, data?: object) => {
    console.log(`[${component}] ${message}`, data || "");
    // In production, also send to analytics/monitoring
  },

  warn: (component: string, message: string, data?: object) => {
    console.warn(`[${component}] ${message}`, data || "");
  },

  error: (component: string, message: string, error?: Error, data?: object) => {
    console.error(`[${component}] ${message}`, {
      error: error?.message,
      ...data,
    });
    // In production, send to error tracking (Sentry, etc.)
  },
};
```

## Usage

```typescript
import { logger } from "../utils/logger";

// In component
logger.debug("TracksScreen", "Rendering tracks", { count: tracks.length });

// On error
logger.error("TracksScreen", "Failed to load tracks", error, {
  userId: user.id, // OK - ID, not PII
  attempt: retryCount,
});
```

## Debugging Tips

### Temporary Debug Logging

When debugging, use a distinct prefix:

```typescript
// Easy to find and remove
console.log("[DEBUG-REMOVE]", variableName);
```

Before committing:

```bash
git diff | grep "DEBUG-REMOVE"  # Should return nothing
```

### Console Groups

For complex flows:

```typescript
console.group("[Navigation] Screen transition");
console.log("From:", currentScreen);
console.log("To:", nextScreen);
console.log("Params:", params);
console.groupEnd();
```

### Performance Timing

```typescript
console.time("[API] fetchTracks");
const tracks = await api.fetchTracks();
console.timeEnd("[API] fetchTracks");
// Output: [API] fetchTracks: 234.56ms
```

## Production Considerations

1. **Remove debug logs** before merging
2. **Use appropriate levels** - not everything is an error
3. **Consider log volume** - don't flood production logs
4. **Include correlation IDs** for distributed tracing
5. **Sanitize data** - double-check for PII

## Pre-Commit Checklist

- [ ] No `console.log('[DEBUG` patterns
- [ ] No PII in logs
- [ ] No secrets in logs
- [ ] Error logs have actionable context
- [ ] Log levels are appropriate
