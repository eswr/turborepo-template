import { by, device, element, expect } from "detox";
import { e2eIds } from "../src/e2eIds";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

describe("fts", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });

    await element(by.id(e2eIds.authEmail)).typeText(env("E2E_USER_A_EMAIL"));
    await element(by.id(e2eIds.authPassword)).typeText(env("E2E_USER_A_PASSWORD"));
    await element(by.id(e2eIds.authSignIn)).tap();

    const { navTo } = await import("./_nav");
    await navTo("Search", e2eIds.ftsQueryInput);
  });

  it("search returns ranked results", async () => {
    await element(by.id(e2eIds.ftsQueryInput)).clearText();
    await element(by.id(e2eIds.ftsQueryInput)).typeText("battery");
    await element(by.id(e2eIds.ftsSearchButton)).tap();
    await expect(element(by.id(e2eIds.ftsResults))).toBeVisible();
    await expect(element(by.id(e2eIds.ftsResults))).toHaveText(
      "Battery health report\nUnrelated title"
    );
  });
});
