import { expect, test } from "@playwright/test";
import { parseDurationToMs } from "@repo/utils";

import { BASE_URL, login } from "./helpers";

const NEW_NAME = "Jane Updated";

test("update profile", async ({ page }) => {
  await login(page);

  await page.goto(`${BASE_URL}/profile`);

  await expect(page.locator('input[name="username"]')).not.toHaveValue("", { timeout: parseDurationToMs("15s") });

  await page.locator('input[name="name"]').fill(NEW_NAME);
  await page.getByRole("button", { name: "UPDATE" }).click();

  await page.waitForURL(`${BASE_URL}/profile`, { timeout: parseDurationToMs("15s") });
  await expect(page.locator('input[name="name"]')).toHaveValue(NEW_NAME, { timeout: parseDurationToMs("15s") });
});
