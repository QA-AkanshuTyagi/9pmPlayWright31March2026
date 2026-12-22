import { test } from "@playwright/test";

test.describe("Test Suit 1", async () => {
  test("TC1", async ({ page }) => {
    test.slow();
    await page.goto("https://www.google.com/");
  });

  test("TC2", async ({ page }) => {
    await page.goto("https://www.fb.com/");
  });
});
