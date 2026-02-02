import { device } from "detox";
import { Effect } from "effect";
import { e2eIds } from "../src/e2eIds";
import { runE2E } from "./_run";
import {
  expectNotTextId,
  expectTextId,
  expectVisibleId,
  tapId,
  waitTextId,
  waitVisibleId,
} from "./_effect";
import { loginUserA, navTo } from "./_flows";

describe("realtime", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });
    await runE2E(
      Effect.gen(function* () {
        yield* loginUserA();
        yield* navTo(e2eIds.navTabRealtime, e2eIds.realtimeSubscribe);
      }),
    );
  });

  it("subscribes and receives sent message", async () => {
    await runE2E(
      Effect.gen(function* () {
        yield* tapId(e2eIds.realtimeSubscribe);
        // Wait for subscription to be established before sending
        yield* waitVisibleId(e2eIds.realtimeSubscribed, 10_000);
        yield* tapId(e2eIds.realtimeSend);
        yield* expectVisibleId(e2eIds.realtimeLastMessage);
        // give realtime some time to deliver
        yield* waitVisibleId(e2eIds.realtimeLastMessage, 30_000);
        // last should have changed from empty and match what we sent
        yield* expectNotTextId(e2eIds.realtimeLastSentBody, "");
        yield* waitTextId(
          e2eIds.realtimeLastBodyMatchesLastSent,
          "yes",
          30_000,
        );
        yield* expectTextId(e2eIds.realtimeLastBodyMatchesLastSent, "yes");
      }),
    );
  });
});
