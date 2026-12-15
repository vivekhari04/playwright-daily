
import { test, expect } from '@playwright/test';

test('Verify product API response', async ({ request }) => {

  const response = await request.get('https://dummyjson.com/products/1');

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.title).toBe('Essence Mascara Lash Princess');
//expect(responseBody.price).toBe(5);
});
