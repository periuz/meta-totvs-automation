import { Page, Locator } from '@playwright/test';

export class BasePage {
  protected page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  locator(selector: string): Locator {
    return this.page.locator(selector);
  }

  async safeClick(selector: string) {
    const el = this.page.locator(selector).first();
    await el.waitFor({ state: 'visible' });
    await el.click();
  }

  async fill(selector: string, value: string) {
    const el = this.page.locator(selector).first();
    await el.fill(value);
  }

  async text(selector: string) {
    return this.page.locator(selector).first().innerText();
  }
}
