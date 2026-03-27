

import { test, expect } from '@playwright/test';

test('break a test', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL('/');
  await page.getByRole('navigation').getByRole('link', { name: 'Home' }).click();
  await expect(page).toHaveURL('/');
  });
  //use { name: 'Homeshoes' } instead of { name: 'Home' }