import { test } from "@playwright/test";
import { browserNew } from "../OOPS/Browser/browser";
import { loginPage } from "../OOPS/LoginPage";

test("Check Login", async ({ page }) => {
  try {
    const a = new browserNew(page);
    await a.OpenBrowser("https://www.facebook.com/");

    const b = new loginPage(page);
    await b.User();
    await b.Pass();
  } catch (error) {
    throw new Error("Check Login TC failing" + error);
  }
});
