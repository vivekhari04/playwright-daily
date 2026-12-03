import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
});
test('validating error message with wrong password ', async ({ page }) => {
 // await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('username').fill('standard_user');
  await page.getByPlaceholder('password').fill('wrongpassword');
  await page.getByRole('button',{name:'Login'}).click();
  await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
    });
test('Verify login error for locked-out user ', async ({ page }) => {
  //await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('username').fill('locked_out_user');
  await page.getByPlaceholder('password').fill('secret_sauce');
  await page.getByRole('button',{name:'Login'}).click();
  await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.')).toBeVisible();
    });