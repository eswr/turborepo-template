import { by, element, waitFor } from "detox";

// Navigation in our minimal RN playground is via Button(title=...).
// We wait for the target screen's key testID to be visible.

export const navTo = async (buttonTitle: string, targetTestId: string) => {
  await element(by.text(buttonTitle)).tap();
  await waitFor(element(by.id(targetTestId)))
    .toBeVisible()
    .withTimeout(15000);
};
