import { expect } from '@playwright/test';
import { test } from '../../../fixtures/auth.fixture';
import { ProductListPage } from '../../../pages/ProductListPage';
import { CartPage } from '../../../pages/CartPage';

function extractCurrencyValues(text: string): number[] {
  return [...text.matchAll(/Rs\.\s*([\d,]+)/g)].map((match) => Number(match[1].replace(/,/g, '')));
}

test.describe('Regression - Cart', () => {
  test('cart keeps 4 units and consistent totals after navigation @regression', async ({ page }) => {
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

    const firstPassQuantity = await cartPage.getQuantity(productName);
    const firstPassLineText = await cartPage.getLineText(productName);
    const firstPassValues = extractCurrencyValues(firstPassLineText);

    expect(firstPassQuantity).toBe(quantity);
    expect(firstPassValues).toContain(unitPrice);
    expect(firstPassValues).toContain(expectedTotal);

    await page.goto('/products');
    await cartPage.goto();

    const secondPassQuantity = await cartPage.getQuantity(productName);
    const secondPassLineText = await cartPage.getLineText(productName);
    const secondPassValues = extractCurrencyValues(secondPassLineText);

    expect(secondPassQuantity).toBe(quantity);
    expect(secondPassValues).toContain(unitPrice);
    expect(secondPassValues).toContain(expectedTotal);
  });
});
