import { Page } from "@playwright/test";
import { parseDurationToMs } from "@repo/utils";

export const BASE_URL = "http://localhost:3000";
export const API_URL = "http://localhost:1337";

export const REGISTER_USER_DATA = {
  email: "jane@example.com",
  name: "Jane Doe",
  password: "Secret123!",
  phone: "08123456789",
  username: "janedoe",
} as const;

export const LOGIN_USER_DATA = {
  identifier: REGISTER_USER_DATA.username,
  password: REGISTER_USER_DATA.password,
} as const;

interface ILoginCredentials {
  identifier: string;
  password: string;
}

export const login = async (page: Page, credentials: ILoginCredentials = LOGIN_USER_DATA): Promise<void> => {
  await page.goto(`${BASE_URL}/authentication/login`);

  await page.locator('input[name="identifier"]').fill(credentials.identifier);
  await page.locator('input[name="password"]').fill(credentials.password);

  await page.getByRole("button", { name: "LOGIN" }).click();

  await page.waitForURL(`${BASE_URL}/`, { timeout: parseDurationToMs("15s") });
};
