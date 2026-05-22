import { test, expect } from '@playwright/test';
import { ApiClient } from '../../utils/apiClient';
import { expectProductsListContract } from './helpers/apiAssertions';

test.describe('API - productsList', () => {
  test('GET /api/productsList returns a valid product catalog', async ({ request }) => {
    const apiClient = new ApiClient(request);

    const response = await apiClient.getProductsList();
    const body = await expectProductsListContract(response);

    expect(body.products).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: expect.anything(),
          name: expect.any(String),
          price: expect.any(String),
        }),
      ])
    );
  });
});
