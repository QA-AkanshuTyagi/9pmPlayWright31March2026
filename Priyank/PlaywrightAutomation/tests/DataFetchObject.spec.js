import { test } from "@playwright/test";
import { URLs } from "../OOPS/Data Fetch/Object";

test("Data Fetch from object file", async ({ page }) => {
  await page.goto(URLs.url);
});
