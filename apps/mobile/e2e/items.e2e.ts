import { by, device, element, expect } from "detox";
import { e2eIds } from "../src/e2eIds";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

describe("items", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });

    await element(by.id(e2eIds.authEmail)).typeText(env("E2E_USER_A_EMAIL"));
    await element(by.id(e2eIds.authPassword)).typeText(env("E2E_USER_A_PASSWORD"));
    await element(by.id(e2eIds.authSignIn)).tap();

    const { navTo } = await import("./_nav");
    await navTo("Items", e2eIds.itemsCreateValid);
  });

  it("creates valid item; invalid item shows constraint error", async () => {
    await element(by.id(e2eIds.itemsCreateValid)).tap();
    await expect(element(by.id(e2eIds.itemsList))).toBeVisible();

    await element(by.id(e2eIds.itemsCreateInvalid)).tap();
    await expect(element(by.id(e2eIds.itemsError))).toBeVisible();
  });
});
