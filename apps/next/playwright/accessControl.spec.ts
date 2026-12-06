import { expect, test } from "@playwright/test";

import { BASE_URL, login } from "./helpers";

test("non-admin user is denied on admin page", async ({ page }) => {
  await login(page);

  await page.goto(`${BASE_URL}/admin-example`);

  await expect(page.getByText("You are not allowed to access this page.")).toBeVisible();
});
