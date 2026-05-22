import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { products as plSel } from './selectors/products.selectors';

export class ProductListPage extends BasePage {
  selectors = plSel;

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await super.goto('/products');
    await this.page.getByRole('heading', { name: this.selectors.headings.allProducts }).waitFor({ state: 'visible' });
  }

  async search(term: string) {
    await this.page.locator(this.selectors.searchInput).fill(term);
    await this.page.keyboard.press('Enter');
  }

  async openFirstProductDetails() {
    await Promise.all([
      this.page.waitForURL(/\/product_details\/\d+$/),
      this.page.getByRole('link', { name: this.selectors.actions.viewProduct }).first().click(),
    ]);
  }
}
