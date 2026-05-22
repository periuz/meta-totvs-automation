import { test as base, APIRequestContext } from '@playwright/test';

// Lightweight auth fixture skeleton — implement project-specific API calls here.
export const test = base.extend<{ authToken: string }>({
  authToken: async ({ request }, use) => {
    // TODO: create or login a test user via API and return token or storage state
    // Placeholder: return empty string for now
    await use('');
  },
  page: async ({ page }, use) => {
    const adPatterns = [
      '**/*googlesyndication.com/**',
      '**/*googleads.g.doubleclick.net/**',
      '**/*doubleclick.net/**',
      '**/*ad.doubleclick.net/**',
      '**/*pagead2.googlesyndication.com/**',
      '**/*google.com/ads/**',
    ];

    for (const pattern of adPatterns) {
      await page.route(pattern, (route) => route.abort());
    }

    await use(page);
  },
});

export const expect = test.expect;
