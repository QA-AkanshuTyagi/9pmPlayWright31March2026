import { Page } from "@playwright/test";
import { locators } from "./Locators";

export class NykaaFunactions {
  constructor(private page: Page) {}

  async search() {
    await this.page
      .getByPlaceholder(locators.searchbutton)
      .fill(locators.product);

    await this.page.keyboard.press("Enter");
  }

  async productAddtoCart() {
    const productdetail = this.page.locator(locators.jeansclick);
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent("page"),
      locators.jeansclick,
      productdetail.click(),
    ]);

    await newPage.locator(locators.size).click();
    await newPage.locator(locators.addtobag).click();
    await newPage.locator(locators.cart).click();
    await newPage.locator(locators.proceed).click();

    await newPage.locator(locators.GuestLogin).click();
    await newPage.locator(locators.shipbutton).click();

    const messageError = "Pincode is required";
    const actualrror = await this.page
      .locator(locators.errormessage)
      .textContent();

    if (messageError === actualrror) {
      console.log("Error is Expected");
    } else {
      console.log("Error is Not Expected");
    }
  }

  //   async guestLogin() {
  //     await

  //   }
}
