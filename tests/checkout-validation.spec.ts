    import { test, expect } from '@playwright/test';
import LoginPage from '../pages/loginPage';
import { users } from '../data/users';
    test('Verify complete checkout flow', async ({ page }) => {
        const loginPage= new  LoginPage(page)
    await page.goto('/');
    await loginPage.login(users.validUser.username,users.validUser.password);
    //await page.getByPlaceholder('username').fill('standard_user');
    //await page.getByPlaceholder('password').fill('secret_sauce');
   // await page.getByRole('button',{name:'Login'}).click();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await page.getByTestId('checkout').click();
    await page.getByPlaceholder('First Name').fill('vivek');
    await page.getByPlaceholder('Zip/Postal Code').fill('560102');
    await page.getByRole('button',{name:'Continue'}).click();
    await expect(page.getByText('Error: Last Name is required')).toBeVisible();
    });

