import { test, expect } from '@playwright/test';
import LoginPage from '../pages/loginPage';
import { users } from '../data/users';

for (const user of users) {
  test(`Verify login with ${user.username}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('/');
    await loginPage.login(user.username, user.password);
    //await page.getByPlaceholder('username').fill('standard_user');
    //await page.getByPlaceholder('password').fill('secret_sauce');
    //await page.getByRole('button',{name:'Login'}).click();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    const products = page.locator('.inventory_item'); //.inventory_item is the  css class used by each product container , page.locator() finds all matching elements.,products stores the locator representing the matching product containers.
    const backpack = products.filter({
      hasText: 'Sauce Labs Backpack'
    });// backpack will store the matching products that has required text
    //await expect(page.getByText('$29.99')).toBeVisible();
    await expect(backpack.locator('.inventory_item_price')).toBeVisible();// checks whether the price element inside the Backpack product container is visible.
  });
}
