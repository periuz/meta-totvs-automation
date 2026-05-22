import { expect, APIResponse } from '@playwright/test';

type Product = {
  id: number | string;
  name: string;
  price: string;
};

type ProductsListPayload = {
  responseCode?: number;
  products?: Product[];
};

export async function expectProductsListContract(response: APIResponse) {
  expect(response.status()).toBe(200);

  const body = (await response.json()) as ProductsListPayload;

  expect(body).toBeTruthy();
  expect(body.responseCode).toBe(200);
  expect(Array.isArray(body.products)).toBeTruthy();
  expect(body.products).toBeDefined();
  expect(body.products!.length).toBeGreaterThan(0);

  for (const product of body.products!) {
    expect(product).toEqual(
      expect.objectContaining({
        id: expect.anything(),
        name: expect.any(String),
        price: expect.any(String),
      })
    );
  }

  return body;
}
