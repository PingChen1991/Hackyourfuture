//1. Open your login.spec.ts from Exercise 1
//2. Add a test.describe block to group your login tests
//3. Add a test.beforeEach that navigates to the login page
//4. Remove the duplicated navigation code from each test
//5. Add a test.afterEach that logs the test name to console
//6. Run your tests
import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {

test.beforeEach(async ({ page }) => {
await page.goto('/');
await page.getByRole('link', { name: 'Login or register' }).click();
});

test('Successful login', async ({ page }) => {
  await page.getByLabel('Login name').fill('aguspe');
  await page.getByLabel('Password').fill('12341234');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL('/index.php?rt=account/account');
  await expect(page.getByText('Welcome back Agustin')).toBeVisible();
});
test('Failed login with wrong password', async ({ page }) => {
  await page.getByLabel('Login name').fill('aguspe');
  await page.getByLabel('Password').fill('1234');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Error')).toBeVisible();
});
test('Submission with empty login name', async ({ page }) => {
  await page.getByLabel('Password').fill('12341234');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('#loginFrm_loginname')).toHaveAttribute('required', '');
});
test('Submission with empty password', async ({ page }) => {
  await page.getByLabel('Login name' ).fill('aguspe');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('#loginFrm_password')).toHaveAttribute('required', '');
});
test.afterEach(async ({ page }) => {
const testName=page.getByLabel('Login name');
console.log("testName") 
});

});