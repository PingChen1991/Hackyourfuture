import { test, expect } from '@playwright/test';

test('test navigating to products page, check product list appears', async ({ page }) => {
  await page.goto('/');
  await expect.soft(page).toHaveURL('/');
  await page.getByRole('navigation').getByRole('link', { name: 'Home' }).click();
  await expect.soft(page).toHaveURL('/');
 
  const productList = page.getByRole('heading', { name: 'Featured Products'});
  await expect.soft(productList).toBeVisible();
  const productItems = page.locator('.product-image');
  await expect(productItems.first()).toBeVisible(); 
  });