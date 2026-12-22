import { test } from "@playwright/test";
import MultipleData from "../OOPS/Data Fetch/DataFetch.json";

test("Data Fetch Indexing", async ({ page }) => {
  await page.goto(MultipleData[2].url);
});

test.describe("Test Suit for Multiple Cases using For Loop", () => {
  for (let i = 0; i < MultipleData.length; i++) {
    test(`Test cases to run all URLs : ${i}`, async ({ page }) => {
      await page.goto(MultipleData[i].url);
    });
  }
});

test.describe("Test Suit for Multiple Cases using ForEach Method", () => {
  let index;
  MultipleData.forEach((data, index) => {
    test(`Test cases to run all URLs : ${index}`, async ({ page }) => {
      await page.goto(data.url);
    });
  });
});
