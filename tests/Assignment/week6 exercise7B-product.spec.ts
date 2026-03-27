import { test, expect } from '@playwright/test';
//Product page test
test('navigate to Products page, verify at least one product is visible', async ({ page }) => {
  await page.goto('/');
  await expect.soft(page).toHaveURL('/');
  await page.getByRole('navigation').getByRole('link', { name: 'Home' }).click();
  await expect.soft(page).toHaveURL('/');
  await page.getByRole('heading', { name: 'Featured Products' }).click();
  await expect.soft(page).toHaveURL('/');
  const products = page.getByRole('heading', { name: 'Featured Products' }); 
  await expect(products.first()).toBeVisible();
});
test('Verify product details load after selecting a product', async ({ page }) => {
 // Navigate to Products page
  await page.goto('/');
  await expect.soft(page).toHaveURL('/');
  // Verify at least one product is visible
  const products = page.getByRole('heading', { name: 'Featured Products' }); 
  await expect.soft(products.first()).toBeVisible();
  // Click the first product
  await page.getByRole('link', { name: 'Skinsheen Bronzer Stick' }).click();
  // Verify product detail page loads
  // Option 1: Check URL changed
  await expect.soft(page).toHaveURL('/product/1');
  // Option 2: Check product detail elements
  await expect.soft(page.getByRole('heading', { name: 'Skinsheen Bronzer Stick' })).toBeVisible();
  await expect.soft(page.getByText('$')).toBeVisible();
  await expect.soft(page.getByText('A smooth, blendable bronzer')).toBeVisible();
  await expect.soft(page.getByText('Qty:')).toBeVisible();
  await expect.soft(page.getByRole('button', { name: 'Add to Cart' })).toBeVisible();
});