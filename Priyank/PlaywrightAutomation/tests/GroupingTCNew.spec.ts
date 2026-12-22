import { test } from "@playwright/test";

test("TC 1 @sanity", async ({ page }) => {
  await page.goto("https://www.fb.com");
});

test("TC 2 @smoke", async ({ page }) => {
  await page.goto("https://www.fb.com");
});

test("TC 3 @login", async ({ page }) => {
  await page.goto("https://www.fb.com");
});

test("TC 4", { tag: ["@smoke", "@login", "@sanity"] }, async ({ page }) => {
  await page.goto("https://www.fb.com");
});

//npx playwright test .\GroupingTCNew.spec.ts --grep '@smoke'
