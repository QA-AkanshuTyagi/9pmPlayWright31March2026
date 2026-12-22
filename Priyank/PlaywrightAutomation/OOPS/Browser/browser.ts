import { Page } from "@playwright/test";

export class browserNew {
  constructor(private page: Page) {}

  async OpenBrowser(url: string) {
    await this.page.goto(url);
  }
}
