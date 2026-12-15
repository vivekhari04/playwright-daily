
import { test as base, expect } from '@playwright/test';
import LoginPage from '../pages/loginPage';
import { ProductsPage } from '../pages/productsPage';

type MyFixtures = {
  productsPage: ProductsPage;
};

export const test = base.extend<MyFixtures>({
  productsPage: async ({ page }, use) => {

    // Create page objects
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    // Open website
    await page.goto('/');

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Verify successful login
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    // Give the ProductsPage object to the test
    await use(productsPage);
  },
});

export { expect };
