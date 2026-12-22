import { test } from "@playwright/test";

test("fileupload", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const a = await page.locator("//input[@id='singleFileInput']");
  const b =
    "C:/New Github Rep/9pmPlayWright31March2026/Priyank/PlaywrightAutomation/tests/Files/Form Load july.xlsx";
  await a.setInputFiles(b);
});

test("drag & drop", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  const a = page.getByText("Drag me to my target");
  const b = page.locator("//div[@class='ui-widget-header ui-droppable']");

  await a.dragTo(b);
});
