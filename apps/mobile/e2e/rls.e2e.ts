import { by, device, element, expect } from "detox";
import { e2eIds } from "../src/e2eIds";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

describe("rls", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });

    await element(by.id(e2eIds.authEmail)).typeText(env("E2E_USER_A_EMAIL"));
    await element(by.id(e2eIds.authPassword)).typeText(env("E2E_USER_A_PASSWORD"));
    await element(by.id(e2eIds.authSignIn)).tap();
  });

  it("does not show cross-org markers", async () => {
    // Seed should insert a known orgB-only marker item title.
    // Assert it is not present in userA list.
    await expect(element(by.text("ORG_B_MARKER"))).toBeNotVisible();
  });
});
