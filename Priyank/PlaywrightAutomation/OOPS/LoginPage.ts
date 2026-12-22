import { Page } from "@playwright/test";
import { FBdata } from "./FBData";

export class loginPage {
  constructor(private page: Page) {}

  async User() {
    await this.page
      .locator("//input[@id='_R_c9l6neappb6amH1_']")
      .fill(FBdata.username);
  }

  async Pass() {
    await this.page
      .locator("//input[@id='_R_cdl6neappb6amH1_']")
      .fill(FBdata.pass);
  }
}
