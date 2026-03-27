import { test, expect } from '@playwright/test';
//navigation test
test('3 nav links', async ({ page }) => {
  await page.goto('/');
  await expect.soft(page).toHaveURL('/');

  await page.getByRole('navigation').getByRole('link', { name: 'Home' }).click();
  await expect.soft(page).toHaveURL('/');
  await expect.soft(page.getByRole('heading', { name: 'Featured Products' })).toBeVisible();
  
  await page.getByRole('link', { name: 'Apparel & Accessories' }).click();
  await expect.soft(page).toHaveURL('/?category=Apparel');
  await expect.soft(page.getByRole('heading', { name: 'Apparel' })).toBeVisible();

  await page.getByRole('link', { name: 'Makeup' }).click();
  await expect.soft(page).toHaveURL('/?category=Makeup');
  await expect.soft(page.getByRole('heading', { name: 'Makeup' })).toBeVisible();
  });