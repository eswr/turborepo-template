import { device } from "detox";
import { Effect } from "effect";
import { e2eIds } from "../src/e2eIds";
import { runE2E } from "./_run";
import { expectTextId, expectVisibleId, tapId } from "./_effect";
import { loginUserA, navTo } from "./_flows";

describe("postgis", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });
    await runE2E(
      Effect.gen(function* () {
        yield* loginUserA();
        yield* navTo(e2eIds.navTabGeo, e2eIds.geoSearchButton);
      }),
    );
  });

  it("radius search returns expected places", async () => {
    await runE2E(
      Effect.gen(function* () {
        yield* tapId(e2eIds.geoSearchButton);
        yield* expectVisibleId(e2eIds.geoResults);
        // deterministic seed expects PlaceA near Bangalore, PlaceFar excluded
        yield* expectTextId(e2eIds.geoHasPlaceFar, "no");
        yield* expectTextId(e2eIds.geoResults, "PlaceA");
      }),
    );
  });
});
