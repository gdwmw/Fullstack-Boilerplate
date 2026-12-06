import { expect, test } from "@playwright/test";
import { parseDurationToMs } from "@repo/utils";

import { BASE_URL } from "./helpers";

const PROTECTED_PATHS_DATA = ["/profile", "/password/change", "/admin-example"] as const;

test.describe("auth guard", () => {
  for (const dt of PROTECTED_PATHS_DATA) {
    test(`redirects to login when accessing ${dt} unauthenticated`, async ({ page }) => {
      await page.goto(`${BASE_URL}${dt}`);

      await page.waitForURL(/\/authentication\/login/, { timeout: parseDurationToMs("15s") });
      await expect(page).toHaveURL(/\/authentication\/login/);
    });
  }
});
