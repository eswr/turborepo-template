import { by, element, waitFor } from "detox";

// Navigation is via bottom tabs.
// We tap stable tab testIDs and then wait for the target screen marker.

export const navTo = async (tabTestId: string, targetTestId: string) => {
  // Tabs can be temporarily non-hittable during transitions or while the keyboard is up.
  await waitFor(element(by.id(tabTestId)))
    .toBeVisible()
    .withTimeout(15000);

  // Retry tap a few times to avoid flaky "View is not hittable".
  let lastErr;
  for (let i = 0; i < 3; i++) {
    try {
      await element(by.id(tabTestId)).tap();
      lastErr = undefined;
      break;
    } catch (e) {
      lastErr = e;
      await new Promise((r) => setTimeout(r, 750));
    }
  }
  if (lastErr) throw lastErr;

  await waitFor(element(by.id(targetTestId)))
    .toBeVisible()
    .withTimeout(15000);
};
