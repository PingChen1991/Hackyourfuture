import { test, expect } from '@playwright/test';
test('Successful login', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Login or register' }).click();
  await page.getByLabel('Login name').fill('aguspe');
  await page.getByLabel('Password').fill('12341234');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL('/index.php?rt=account/account');
  await expect(page.getByText('Welcome back Agustin')).toBeVisible();
});
test('Failed login with wrong password', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Login or register' }).click();
  await page.getByLabel('Login name').fill('aguspe');
  await page.getByLabel('Password').fill('1234');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Error')).toBeVisible();
});
test('Submission with empty login name', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Login or register' }).click();
  await page.getByLabel('Password').fill('12341234');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('#loginFrm_loginname')).toHaveAttribute('required', '');
});
test('Submission with empty password', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Login or register' }).click();
  await page.getByLabel('Login name' ).fill('aguspe');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('#loginFrm_password')).toHaveAttribute('required', '');
});