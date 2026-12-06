import { expect, test } from "@playwright/test";
import { parseDurationToMs } from "@repo/utils";

import { API_URL, BASE_URL, login } from "./helpers";

const STAMP = Date.now().toString().slice(-6);

const TEST_USER_DATA = {
  email: `pw${STAMP}@example.com`,
  name: "Pw Test",
  newPassword: "NewSecret456!",
  oldPassword: "Secret123!",
  phone: `08120000${STAMP}`,
  username: `pw${STAMP}`,
} as const;

test.beforeAll(async ({ request }) => {
  const res = await request.post(`${API_URL}/auth/register`, {
    data: {
      email: TEST_USER_DATA.email,
      name: TEST_USER_DATA.name,
      password: TEST_USER_DATA.oldPassword,
      phone: TEST_USER_DATA.phone,
      username: TEST_USER_DATA.username,
    },
  });

  expect(res.ok()).toBe(true);
});

test("change password", async ({ page }) => {
  await login(page, { identifier: TEST_USER_DATA.username, password: TEST_USER_DATA.oldPassword });

  await page.goto(`${BASE_URL}/password/change`);

  await page.locator('input[name="oldPassword"]').fill(TEST_USER_DATA.oldPassword);
  await page.locator('input[name="newPassword"]').fill(TEST_USER_DATA.newPassword);
  await page.locator('input[name="confirmPassword"]').fill(TEST_USER_DATA.newPassword);

  await page.getByRole("button", { name: "UPDATE" }).click();

  // successful change calls signOut() which redirects away from this page
  await page.waitForURL((url) => !url.pathname.startsWith("/password/change"), { timeout: parseDurationToMs("15s") });

  // user must be logged out — protected routes redirect to login
  await page.goto(`${BASE_URL}/profile`);
  await page.waitForURL(/\/authentication\/login/, { timeout: parseDurationToMs("15s") });

  // new password must work
  await login(page, { identifier: TEST_USER_DATA.username, password: TEST_USER_DATA.newPassword });
  await expect(page).toHaveURL(`${BASE_URL}/`);
});
