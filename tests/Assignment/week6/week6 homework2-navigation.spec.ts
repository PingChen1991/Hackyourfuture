import { test, expect } from '@playwright/test';
//6.2 navigation test
test('navigation menu loads', async ({ page }) => {
  await page.goto('/');
  await expect.soft(page).toHaveURL('/');

  await page.getByRole('navigation').getByRole('link', { name: 'Home' }).click();
  await expect.soft(page).toHaveURL('/');
  await expect.soft(page.getByRole('heading', { name: 'Featured Products' })).toBeVisible();
  
  await page.getByRole('navigation').getByRole('link', { name: 'Apparel & Accessories' }).click();
  await expect.soft(page).toHaveURL('/?category=Apparel');
  await expect.soft(page.getByRole('heading', { name: 'Apparel' })).toBeVisible();

  await page.getByRole('navigation').getByRole('link', { name: 'Makeup' }).click();
  await expect.soft(page).toHaveURL('/?category=Makeup');
  await expect.soft(page.getByRole('heading', { name: 'Makeup' })).toBeVisible();

  await page.getByRole('navigation').getByRole('link', { name: 'Skincare' }).click();
  await expect.soft(page).toHaveURL('/?category=Skincare');
  await expect.soft(page.getByRole('heading', { name: 'Skincare' })).toBeVisible();

  await page.getByRole('navigation').getByRole('link', { name: 'Fragrance' }).click();
  await expect.soft(page).toHaveURL('/?category=Fragrance');
  await expect.soft(page.getByRole('heading', { name: 'Fragrance' })).toBeVisible();

  await page.getByRole('navigation').getByRole('link', { name: 'Men' }).click();
  await expect.soft(page).toHaveURL('/?category=Men');
  await expect.soft(page.getByRole('heading', { name: 'Men', exact: true })).toBeVisible();

  await page.getByRole('navigation').getByRole('link', { name: 'Hair Care' }).click();
  await expect.soft(page).toHaveURL('/?category=Hair%20Care');
  await expect.soft(page.getByRole('heading', { name: 'Hair Care' })).toBeVisible();

  await page.getByRole('navigation').getByRole('link', { name: 'Books' }).click();
  await expect.soft(page).toHaveURL('/?category=Books');
  await expect.soft(page.getByRole('heading', { name: 'Books' })).toBeVisible();
});
