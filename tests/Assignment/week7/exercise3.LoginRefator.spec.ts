
//Refactor login.spec.ts to use LoginPage instead of raw selectors
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';
test.describe('Login Tests', () => {
let loginPage: LoginPage;
  
test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });
  test('Successful login', async ({ page }) => {
    await loginPage.login('aguspe', '12341234'); 
    await expect(loginPage.welcomeMessage).toBeVisible();
});
  test('Failed login with wrong password', async ({ page }) => {
    await loginPage.login('aguspe', '1234'); 
    await expect(loginPage.loginError).toBeVisible();
});
  test('Submission with empty login name', async ({ page }) => {
    await loginPage.login(' ', '12341234'); 
    await expect(loginPage.loginError).toBeVisible();
});
  test('Submission with empty password', async ({ page }) => {
    await loginPage.login('aguspe', ' '); 
    await expect(loginPage.loginError).toBeVisible();
});
});