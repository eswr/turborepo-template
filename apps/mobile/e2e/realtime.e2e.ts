import { by, device, element, expect, waitFor } from "detox";
import { e2eIds } from "../src/e2eIds";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

describe("realtime", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });

    await element(by.id(e2eIds.authEmail)).typeText(env("E2E_USER_A_EMAIL"));
    await element(by.id(e2eIds.authPassword)).typeText(env("E2E_USER_A_PASSWORD"));
    await element(by.id(e2eIds.authSignIn)).tap();

    const { navTo } = await import("./_nav");
    await navTo("Realtime", e2eIds.realtimeSubscribe);
  });

  it("subscribes and receives sent message", async () => {
    await element(by.id(e2eIds.realtimeSubscribe)).tap();
    await element(by.id(e2eIds.realtimeSend)).tap();

    await waitFor(element(by.id(e2eIds.realtimeLastMessage)))
      .toBeVisible()
      .withTimeout(30000);
  });
});
