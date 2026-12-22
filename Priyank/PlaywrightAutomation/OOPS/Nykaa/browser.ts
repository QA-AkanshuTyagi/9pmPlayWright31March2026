import { Page } from "@playwright/test";
import { locators } from "./Locators";

export class nykka {
  constructor(private page: Page) {}

  async brw() {
    await this.page.goto(locators.url);
  }
}
