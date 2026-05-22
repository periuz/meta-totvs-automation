import { expect } from '@playwright/test';
import { test } from '../../../fixtures/auth.fixture';
import { ProductListPage } from '../../../pages/ProductListPage';
import { CartPage } from '../../../pages/CartPage';

function extractCurrencyValues(text: string): number[] {
  return [...text.matchAll(/Rs\.\s*([\d,]+)/g)].map((match) => Number(match[1].replace(/,/g, '')));
}

test.describe('Regression - Cart Persistence', () => {
  test('cart quantity persists after page reload @regression', async ({ page }) => {
    const productsPage = new ProductListPage(page);
    const cartPage = new CartPage(page);

    const productName = 'Blue Top';
    const quantity = 4;
    const unitPrice = 500;
    const expectedTotal = unitPrice * quantity;

    await productsPage.goto();
    await productsPage.openFirstProductDetails();

    await expect(page.getByRole('heading', { name: productName })).toBeVisible();
    await page.getByRole('spinbutton').fill(String(quantity));
    await page.getByRole('button', { name: /Add to cart/i }).click();

    await expect(page.getByRole('heading', { name: /Added!/i })).toBeVisible();
    await page.getByRole('link', { name: /View Cart/i }).click();

    await expect(page.getByText(/Proceed To Checkout/i)).toBeVisible();

    const beforeReloadQuantity = await cartPage.getQuantity(productName);
    const beforeReloadLineText = await cartPage.getLineText(productName);
    const beforeReloadValues = extractCurrencyValues(beforeReloadLineText);

    expect(beforeReloadQuantity).toBe(quantity);
    expect(beforeReloadValues).toContain(unitPrice);
    expect(beforeReloadValues).toContain(expectedTotal);
    await expect(page.getByRole('row', { name: new RegExp(productName, 'i') })).toHaveCount(1);

    await page.reload();
    await expect(page).toHaveURL(/\/view_cart/);
    await expect(page.getByText(/Proceed To Checkout/i)).toBeVisible();

    const afterReloadQuantity = await cartPage.getQuantity(productName);
    const afterReloadLineText = await cartPage.getLineText(productName);
    const afterReloadValues = extractCurrencyValues(afterReloadLineText);

    expect(afterReloadQuantity).toBe(quantity);
    expect(afterReloadValues).toContain(unitPrice);
    expect(afterReloadValues).toContain(expectedTotal);
    await expect(page.getByRole('row', { name: new RegExp(productName, 'i') })).toHaveCount(1);
  });
});
