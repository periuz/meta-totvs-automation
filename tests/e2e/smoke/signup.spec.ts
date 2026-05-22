import { expect } from '@playwright/test';
import { test } from '../../../fixtures/auth.fixture';
import { AuthPage } from '../../../pages/AuthPage';
import { randomUser } from '../../../utils/testDataFactory';

test.describe('Smoke - Auth', () => {
  test('signup: new user can create account and is authenticated @smoke', async ({ page }) => {
    const authPage = new AuthPage(page);
    const user = randomUser();

    await authPage.goto();
    await authPage.register(user.fullName, user.email, user.password);

    await authPage.expectAuthenticated(user.fullName);

    await expect(page.getByRole('link', { name: /Logout/i })).toBeVisible();
    await expect(page.getByText(new RegExp(`Logged in as\\s+${user.fullName}`, 'i'))).toBeVisible();
  });
});
