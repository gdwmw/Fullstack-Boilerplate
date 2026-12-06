import { expect, test } from "@playwright/test";
import { parseDurationToMs } from "@repo/utils";

import { BASE_URL, LOGIN_USER_DATA, REGISTER_USER_DATA } from "./helpers";

const REGISTER_FIELD_DATA = [
  { name: "name", value: REGISTER_USER_DATA.name },
  { name: "username", value: REGISTER_USER_DATA.username },
  { name: "email", value: REGISTER_USER_DATA.email },
  { name: "phone", value: REGISTER_USER_DATA.phone },
  { name: "password", value: REGISTER_USER_DATA.password },
  { name: "confirmPassword", value: REGISTER_USER_DATA.password },
] as const;

const ERROR_MESSAGE_SELECTOR = "span.text-center.text-red-600";

test.describe.serial("authentication", () => {
  test("register", async ({ page }) => {
    await page.goto(`${BASE_URL}/authentication/register`);

    for (const dt of REGISTER_FIELD_DATA) {
      await page.locator(`input[name="${dt.name}"]`).fill(dt.value);
    }

    await page.getByRole("button", { name: "REGISTER" }).click();

    const outcome = await Promise.race([
      page.waitForURL(`${BASE_URL}/authentication/login`).then(() => "login" as const),
      page
        .locator(ERROR_MESSAGE_SELECTOR)
        .filter({ hasText: /\S/ })
        .waitFor({ state: "visible" })
        .then(() => "error" as const),
    ]);

    if (outcome === "login") {
      await expect(page).toHaveURL(`${BASE_URL}/authentication/login`);
    } else {
      await expect(page.locator(ERROR_MESSAGE_SELECTOR)).toContainText(/.+/);
    }
  });

  test("register validation", async ({ page }) => {
    await page.goto(`${BASE_URL}/authentication/register`);

    await page.getByRole("button", { name: "REGISTER" }).click();
    await expect(page.getByTestId("example-error-message").first()).toBeVisible();

    for (const dt of REGISTER_FIELD_DATA) {
      await page.locator(`input[name="${dt.name}"]`).fill(dt.name === "confirmPassword" ? "WrongPass1!" : dt.value);
    }

    await page.getByRole("button", { name: "REGISTER" }).click();
    await expect(page.getByText("confirm password does not match password")).toBeVisible();
  });

  test("login with invalid credentials", async ({ page }) => {
    await page.goto(`${BASE_URL}/authentication/login`);

    await page.locator('input[name="identifier"]').fill(LOGIN_USER_DATA.identifier);
    await page.locator('input[name="password"]').fill("WrongPass1!");

    await page.getByRole("button", { name: "LOGIN" }).click();

    await expect(page.locator(ERROR_MESSAGE_SELECTOR).filter({ hasText: /\S/ })).toBeVisible();
    await expect(page).toHaveURL(/\/authentication\/login/);
  });

  test("login with email", async ({ page }) => {
    await page.goto(`${BASE_URL}/authentication/login`);

    const identifierFieldset = page.getByTestId("example-label-fieldset").filter({ has: page.locator('input[name="identifier"]') });

    await identifierFieldset.getByRole("button").click();
    await expect(identifierFieldset.getByTestId("example-label-legend")).toContainText("Email");

    await page.locator('input[name="identifier"]').fill(REGISTER_USER_DATA.email);
    await page.locator('input[name="password"]').fill(LOGIN_USER_DATA.password);

    await page.getByRole("button", { name: "LOGIN" }).click();

    await page.waitForURL(`${BASE_URL}/`, { timeout: parseDurationToMs("15s") });
    await expect(page).toHaveURL(`${BASE_URL}/`);
  });

  test("login with username", async ({ page }) => {
    await page.goto(`${BASE_URL}/authentication/login`);

    await page.locator('input[name="identifier"]').fill(LOGIN_USER_DATA.identifier);
    await page.locator('input[name="password"]').fill(LOGIN_USER_DATA.password);

    await page.getByRole("button", { name: "LOGIN" }).click();

    await page.waitForURL(`${BASE_URL}/`, { timeout: parseDurationToMs("15s") });
    await expect(page).toHaveURL(`${BASE_URL}/`);
  });
});
