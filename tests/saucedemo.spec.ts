
import { test, expect } from '@playwright/test'; 
test('Verify SauceDemo page title', async ({ page }) => {  
  await page.goto('/');

  await expect(page).toHaveTitle(/Swag Labs/);
});
