import { by, element, waitFor } from "detox";

// Navigation is via bottom tabs.
// We tap stable tab testIDs and then wait for the target screen marker.

/**
 * Try to dismiss any iOS system dialogs (like "Save Password?") that may be blocking the UI.
 */
const dismissSystemDialogsIfPresent = async () => {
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
      await waitFor(btn).toBeVisible().withTimeout(500);
      await btn.tap();
      await new Promise((r) => setTimeout(r, 500));
      return true; // Successfully dismissed
    } catch {
      // Button not found, try next
      continue;
    }
  }
  return false; // No dialog found
};

export const navTo = async (tabTestId: string, targetTestId: string) => {
  // Try to dismiss any system dialogs first (like "Save Password?")
  await dismissSystemDialogsIfPresent();

  // Tabs can be temporarily non-hittable during transitions or while the keyboard is up.
  await waitFor(element(by.id(tabTestId)))
    .toBeVisible()
    .withTimeout(15000);

  // Retry tap a few times to avoid flaky "View is not hittable".
  let lastErr;
  for (let i = 0; i < 5; i++) {
    try {
      // Try to dismiss system dialogs before each attempt
      await dismissSystemDialogsIfPresent();
      await element(by.id(tabTestId)).tap();
      lastErr = undefined;
      break;
    } catch (e) {
      lastErr = e;
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  if (lastErr) throw lastErr;

  await waitFor(element(by.id(targetTestId)))
    .toBeVisible()
    .withTimeout(15000);
};
