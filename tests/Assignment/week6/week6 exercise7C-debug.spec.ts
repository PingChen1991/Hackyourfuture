
//Intentionally break a test (use a wrong selector). 
import { test, expect } from '@playwright/test';

test('debug', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL('/');
  
  await page.getByRole('navigation').getByRole('link', { name: 'Hair Care' }).click();
  await expect(page).toHaveURL('/?category=Hair%20Care');
  await expect(page.getByRole('heading', { name: 'Hair Care' })).toBeVisible();
  });
  