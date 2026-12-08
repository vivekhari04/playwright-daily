import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/productsPage';

    test('Verify complete checkout flow', async ({ page }) => {
   const productsPage = new ProductsPage(page);     
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('username').fill('standard_user');
    await page.getByPlaceholder('password').fill('secret_sauce');
    await page.getByRole('button',{name:'Login'}).click();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await productsPage.addToCart();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await productsPage.openCart();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await page.getByTestId('checkout').click();
    await page.getByPlaceholder('First Name').fill('vivek');
    await page.getByPlaceholder('Last Name').fill('h');
    await page.getByPlaceholder('Zip/Postal Code').fill('560102');
    await page.getByRole('button',{name:'Continue'}).click();
    await page.getByRole('button',{name:'Finish'}).click();
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
    });

