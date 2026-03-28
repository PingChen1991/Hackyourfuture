//Write tests that use { loginPage } directly in the test signature instead of manual setup
// Import from  fixture file
import { test, expect } from '../../../fixtures/testFixtures';

// loginPage is automatically created and navigated!
test('valid login', async ({ loginPage, page }) => {
  await loginPage.login('aguspe', '12341234');
  await expect(page).toHaveURL(/account/);
});

test('Failed login with wrong password', async ({ loginPage }) => {
    await loginPage.login('aguspe', '1234'); 
    await expect(loginPage.loginError).toBeVisible();
});
  test('Submission with empty login name', async ({ loginPage }) => {
    await loginPage.login(' ', '12341234'); 
    await expect(loginPage.loginError).toBeVisible();
});
  test('Submission with empty password', async ({ loginPage }) => {
    await loginPage.login('aguspe', ' '); 
    await expect(loginPage.loginError).toBeVisible();
});

