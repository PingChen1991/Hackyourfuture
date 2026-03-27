//Refactor
import { test, expect } from '@playwright/test';
import { ProductsPage } from '../../../pages/ProductsPage';

test('navigate to products page and verify product list appears', async ({ page }) => {
  const productsPage = new ProductsPage(page);

  await productsPage.goto();
  await productsPage.clickHome();
  await expect.soft(productsPage.featuredProducts).toBeVisible();
  await expect(productsPage.productItems.first()).toBeVisible();
});
  