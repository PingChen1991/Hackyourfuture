//Create a ProductsPage.ts 
import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly featuredProducts: Locator;
  readonly productItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.featuredProducts = page.getByRole('heading', { name: 'Featured Products' });
    this.productItems = page.locator('.product-image');
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickHome() {
  const homeLink = this.page.getByRole('navigation')
    .getByRole('link', { name: 'Home', exact: true });
  await homeLink.waitFor();
  await homeLink.click();
  }
  }
