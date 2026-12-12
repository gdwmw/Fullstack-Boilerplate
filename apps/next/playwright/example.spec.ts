import { expect, Page, test } from "@playwright/test";

const CREDENTIALS = {
  confirmPassword: "Playwright*123",
  email: "playwright@example.com",
  name: "playwright",
  password: "Playwright*123",
  phone: "081234567890",
  username: "playplay",
};

const PROFILE_UPDATE_DATA = {
  email: "playwrightupd@example.com",
  name: "playwright updated",
  phone: "089876543210",
  username: "playupd",
};

const PROTECTED_PATHS_DATA = ["/user-example", "/admin-example", "/profile", "/password/change"] as const;

const TEMP_PASSWORD = "Playwright*456";

const STORAGE_STATE_PATH = "playwright/.auth/user.json";

const register = async (page: Page): Promise<void> => {
  await page.goto("/authentication/register");
  await page.locator('input[name="name"]').fill(CREDENTIALS.name);
  await page.locator('input[name="username"]').fill(CREDENTIALS.username);
  await page.locator('input[name="email"]').fill(CREDENTIALS.email);
  await page.locator('input[name="phone"]').fill(CREDENTIALS.phone);
  await page.locator('input[name="password"]').fill(CREDENTIALS.password);
  await page.locator('input[name="confirmPassword"]').fill(CREDENTIALS.confirmPassword);
  await page.getByRole("button", { name: "Create Account" }).click();

  await Promise.race([
    page.waitForURL((url) => url.pathname === "/authentication/login"),
    page.locator("span.text-red-600").filter({ hasText: /\S/ }).waitFor(),
  ]);

  if (new URL(page.url()).pathname !== "/authentication/login") {
    await page.goto("/authentication/login");
  }
};

const login = async (page: Page, password: string = CREDENTIALS.password, identifier: string = CREDENTIALS.username): Promise<void> => {
  await page.goto("/authentication/login");
  await page.locator('input[name="identifier"]').fill(identifier);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole("button", { name: "Sign In" }).click();

  await expect(page).toHaveURL("/");
};

const updateProfile = async (page: Page, data: typeof CREDENTIALS | typeof PROFILE_UPDATE_DATA): Promise<void> => {
  await page.goto("/profile");
  await page.locator('input[name="name"]').fill(data.name);
  await page.locator('input[name="username"]').fill(data.username);
  await page.locator('input[name="email"]').fill(data.email);
  await page.locator('input[name="phone"]').fill(data.phone);

  await Promise.all([
    page.waitForResponse((res) => res.url().includes("/users/") && res.request().method() === "PUT"),
    page.getByRole("button", { name: "Save Changes" }).click(),
  ]);
};

const changePassword = async (page: Page, oldPassword: string, newPassword: string): Promise<void> => {
  await page.goto("/password/change");
  await page.locator('input[name="oldPassword"]').fill(oldPassword);
  await page.locator('input[name="newPassword"]').fill(newPassword);
  await page.locator('input[name="confirmPassword"]').fill(newPassword);

  await Promise.all([
    page.waitForResponse((res) => res.url().includes("/auth/change-password") && res.request().method() === "POST"),
    page.getByRole("button", { name: "Update Password" }).click(),
  ]);

  await page.waitForURL((url) => !url.pathname.startsWith("/password"));
};

test.describe("authentication", () => {
  test.describe.configure({ mode: "serial" });

  test("unauthenticated user cannot access protected pages", async ({ page }) => {
    for (const path of PROTECTED_PATHS_DATA) {
      await page.goto(path);
      await expect(page).toHaveURL(/\/authentication\/login/);
    }
  });

  test("register", async ({ page }) => {
    await register(page);
    await expect(page).toHaveURL("/authentication/login");
  });

  test("login", async ({ page }) => {
    await login(page);
    await expect(page.getByRole("link", { name: "User Session" })).toBeVisible();
    await page.context().storageState({ path: STORAGE_STATE_PATH });
  });

  test.describe("authenticated", () => {
    test.use({ storageState: STORAGE_STATE_PATH });

    test("user can access user page", async ({ page }) => {
      await page.goto("/user-example");
      await expect(page.getByRole("heading", { name: "User Session" })).toBeVisible();
    });

    test("user role cannot access admin page", async ({ page }) => {
      await page.goto("/admin-example");
      await expect(page.getByRole("heading", { name: "Access Denied" })).toBeVisible();
    });

    test("user can update password", async ({ page }) => {
      await changePassword(page, CREDENTIALS.password, TEMP_PASSWORD);

      await login(page, TEMP_PASSWORD);
      await expect(page.getByRole("link", { name: "User Session" })).toBeVisible();
      await page.context().storageState({ path: STORAGE_STATE_PATH });
    });

    test("user can update profile", async ({ page }) => {
      await updateProfile(page, PROFILE_UPDATE_DATA);

      await expect(page.locator('input[name="name"]')).toHaveValue(PROFILE_UPDATE_DATA.name);
      await expect(page.locator('input[name="username"]')).toHaveValue(PROFILE_UPDATE_DATA.username);
      await expect(page.locator('input[name="email"]')).toHaveValue(PROFILE_UPDATE_DATA.email);
      await expect(page.locator('input[name="phone"]')).toHaveValue(PROFILE_UPDATE_DATA.phone);
    });

    test("restore", async ({ page }) => {
      await updateProfile(page, CREDENTIALS);

      await changePassword(page, TEMP_PASSWORD, CREDENTIALS.password);

      await login(page);
      await expect(page.getByRole("link", { name: "User Session" })).toBeVisible();
      await page.context().storageState({ path: STORAGE_STATE_PATH });

      await Promise.all([
        page.waitForResponse((res) => res.url().includes("/api/auth/signout")),
        page.locator("button:has(svg.lucide-power)").click(),
      ]);

      await page.goto("/profile");
      await expect(page).toHaveURL(/\/authentication\/login/);
    });
  });
});
