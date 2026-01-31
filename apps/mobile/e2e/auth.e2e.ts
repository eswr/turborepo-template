import { by, device, element, expect, waitFor } from "detox";
import { e2eIds } from "../src/e2eIds";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

describe("auth", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });
  });

  it("signs in and shows current user + org", async () => {
    await expect(element(by.id(e2eIds.debugSupabaseUrl))).toBeVisible();

    await element(by.id(e2eIds.authEmail)).typeText(env("E2E_USER_A_EMAIL"));
    await element(by.id(e2eIds.authPassword)).typeText(env("E2E_USER_A_PASSWORD"));
    await element(by.id(e2eIds.authSignIn)).tap();

    // Wait for auth state to settle
    await waitFor(element(by.id(e2eIds.authCurrentUserEmail)))
      .toHaveText(env("E2E_USER_A_EMAIL"))
      .withTimeout(20000);

    await waitFor(element(by.id(e2eIds.authCurrentOrgId)))
      .toBeVisible()
      .withTimeout(20000);

  });
});
