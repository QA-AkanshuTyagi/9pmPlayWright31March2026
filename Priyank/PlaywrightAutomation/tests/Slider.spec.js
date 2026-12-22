import { test } from "@playwright/test";

import { slider } from "../OOPS/SliderPOM/slider";
import { browserNew } from "../OOPS/Browser/browser";

test("Slider Concept using Dragto", async ({ page }) => {
  await page.goto(
    "https://testautomationpractice.blogspot.com/p/playwrightpractice.html",
  );

  const minimum = page
    .locator("//span[@class='ui-slider-handle ui-corner-all ui-state-default']")
    .first();

  const maximum = page
    .locator("//span[@class='ui-slider-handle ui-corner-all ui-state-default']")
    .last();

  await minimum.dragTo(maximum);
});

test("Slider Concept using Loop", async ({ page }) => {
  await page.goto(
    "https://testautomationpractice.blogspot.com/p/playwrightpractice.html",
  );

  const minimum = page.locator("//span[@tabindex='0']").first();

  const maximum = page.locator("//span[@tabindex='0']").last();

  // set minimum to zero
  await minimum.focus();
  await minimum.press("Home");

  // set maximum to zero
  await maximum.focus();
  await maximum.press("Home");

  for (let i = 1; i <= 400; i++) {
    await maximum.press("ArrowRight");
  }

  for (let i = 1; i <= 40; i++) {
    await minimum.press("ArrowRight");
  }
});

test("Slider handling through POM", async ({ page }) => {
  const BrNew = new browserNew();
  await BrNew.launchBrowser();
  await BrNew.launchURL(
    "https://testautomationpractice.blogspot.com/p/playwrightpractice.html",
  );

  const sliderNew = new slider();

  await sliderNew.mintoZero();
  await sliderNew.maxtoZero();
  await sliderNew.RightArrowMax(350);
  await sliderNew.RightArrowMin(99);
});
