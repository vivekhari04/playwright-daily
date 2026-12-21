import { test, expect } from '@playwright/test';
test('verify mocked fruit is displayed', async ({ page }) => {

  await page.route('*/**/api/v1/fruits', route =>
    route.fulfill({
      json: [{ name: 'Dragonfruit', id: 99 }]
    })
  );
  await page.goto('https://demo.playwright.dev/api-mocking');

  await expect(page.getByText('Dragonfruit')).toBeVisible();

});