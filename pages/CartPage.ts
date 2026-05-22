import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { cart as cartSel } from './selectors/cart.selectors';

export class CartPage extends BasePage {
  selectors = cartSel;

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await super.goto('/view_cart');
    await this.page.getByText(this.selectors.actions.proceedToCheckout, { exact: true }).waitFor({ state: 'visible' });
    await this.page.locator('table').waitFor({ state: 'visible' });
  }

  getRowByProductName(productName: string) {
    return this.page.getByRole('row', { name: new RegExp(productName, 'i') });
  }

  async getQuantity(productName: string) {
    const row = this.getRowByProductName(productName);
    return Number((await row.getByRole('button').innerText()).trim());
  }

  async getLineText(productName: string) {
    return this.getRowByProductName(productName).innerText();
  }

  async openCheckout() {
    await this.page.getByText(this.selectors.actions.proceedToCheckout, { exact: true }).click();
  }
}
