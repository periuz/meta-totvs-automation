import { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  constructor(private request: APIRequestContext) {}

  async getProductsList(): Promise<APIResponse> {
    return this.request.get('/api/productsList');
  }
}
