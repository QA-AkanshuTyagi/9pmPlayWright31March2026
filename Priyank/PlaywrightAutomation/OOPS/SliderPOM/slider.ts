import { Page, Locator } from "@playwright/test";

export class slider {
  page: Page;
  minimum: Locator;
  maximum: Locator;

  constructor(page: Page) {
    this.page;
    this.maximum = this.page.locator("//span[@tabindex='0']").last();
    this.minimum = this.page.locator("//span[@tabindex='0']").first();
  }

  public async maxtoZero() {
    await this.maximum.focus();
    await this.maximum.press("Home");
  }

  public async mintoZero() {
    await this.minimum.focus();
    await this.minimum.press("Home");
  }

  public async RightArrowMax(num: number) {
    for (let i = 1; i <= num; i++) {
      await this.maximum.press("ArrowRight");
    }
  }
  public async RightArrowMin(num: number) {
    for (let i = 1; i <= num; i++) {
      await this.minimum.press("ArrowRight");
    }
  }
}
