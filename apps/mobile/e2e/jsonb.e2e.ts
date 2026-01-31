import { by, device, element, expect } from "detox";
import { e2eIds } from "../src/e2eIds";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

describe("jsonb", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });

    await element(by.id(e2eIds.authEmail)).typeText(env("E2E_USER_A_EMAIL"));
    await element(by.id(e2eIds.authPassword)).typeText(env("E2E_USER_A_PASSWORD"));
    await element(by.id(e2eIds.authSignIn)).tap();

    const { navTo } = await import("./_nav");
    await navTo("JSONB", e2eIds.jsonbInsert);
  });

  it("inserts jsonb item and queries it", async () => {
    await element(by.id(e2eIds.jsonbInsert)).tap();
    await element(by.id(e2eIds.jsonbQuery)).tap();

    await expect(element(by.id(e2eIds.jsonbResults))).toBeVisible();
  });
});
