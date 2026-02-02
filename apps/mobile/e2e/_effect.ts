import { Effect } from "effect";
import { by, device, element, expect, waitFor } from "detox";

// Minimal Effect wrappers around common Detox operations.
// Goal: allow composition + retries/timeouts without ad-hoc awaits sprinkled everywhere.

export const tapId = (id: string) =>
  Effect.tryPromise({
    try: async () => {
      await element(by.id(id)).tap();
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

export const typeTextId = (id: string, text: string) =>
  Effect.tryPromise({
    try: async () => {
      await element(by.id(id)).typeText(text);
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

export const clearTextId = (id: string) =>
  Effect.tryPromise({
    try: async () => {
      await element(by.id(id)).clearText();
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

export const waitVisibleId = (id: string, timeoutMs = 10_000) =>
  Effect.tryPromise({
    try: async () => {
      await waitFor(element(by.id(id)))
        .toBeVisible()
        .withTimeout(timeoutMs);
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

// (waitHittableId removed; Detox types in this repo don't expose toBeHittable on waitFor)

export const waitTextId = (id: string, text: string, timeoutMs = 10_000) =>
  Effect.tryPromise({
    try: async () => {
      await waitFor(element(by.id(id)))
        .toHaveText(text)
        .withTimeout(timeoutMs);
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

export const getTextId = (id: string) =>
  Effect.tryPromise({
    try: async () => {
      try {
        const attrs = await element(by.id(id)).getAttributes();
        // Detox returns different shapes per platform.
        const text = (attrs as any).text ?? (attrs as any).label ?? "";
        return typeof text === "string" ? text : String(text ?? "");
      } catch {
        // If the element doesn't exist (or attributes can't be read), treat as empty.
        // This is useful for optional error surfaces in flows.
        return "";
      }
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

export const dismissKeyboard = () =>
  Effect.tryPromise({
    try: async () => {
      // No-op if no keyboard.
      const d = device as any;
      if (typeof d.dismissKeyboard === "function") {
        await d.dismissKeyboard();
      }
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

/**
 * Dismiss iOS system dialogs like "Save Password?" that block the UI.
 * This tries to tap common dismiss buttons on system alerts.
 */
export const dismissSystemDialogs = () =>
  Effect.tryPromise({
    try: async () => {
      // Give the system dialog a moment to appear
      await new Promise((r) => setTimeout(r, 1000));

      // Try to dismiss "Save Password?" dialog by tapping "Not Now" or similar
      const dismissButtons = [
        "Not Now",
        "Later",
        "Cancel",
        "Don't Save",
        "No Thanks",
      ];

      for (const buttonText of dismissButtons) {
        try {
          const btn = element(by.label(buttonText));
          // Check if button exists and is visible
          await waitFor(btn).toBeVisible().withTimeout(500);
          await btn.tap();
          // If we successfully tapped, wait a moment and return
          await new Promise((r) => setTimeout(r, 500));
          return;
        } catch {
          // Button not found, try next
          continue;
        }
      }
    },
    catch: () => {
      // Ignore errors - dialog may not be present
      return new Error("No system dialog found (this is OK)");
    },
  });

export const expectVisibleId = (id: string) =>
  Effect.tryPromise({
    try: async () => {
      await expect(element(by.id(id))).toBeVisible();
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

export const expectTextId = (id: string, text: string) =>
  Effect.tryPromise({
    try: async () => {
      await expect(element(by.id(id))).toHaveText(text);
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

export const expectNotTextId = (id: string, text: string) =>
  Effect.tryPromise({
    try: async () => {
      await expect(element(by.id(id))).not.toHaveText(text);
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

export const expectTextNotVisible = (text: string) =>
  Effect.tryPromise({
    try: async () => {
      await expect(element(by.text(text))).toBeNotVisible();
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });
