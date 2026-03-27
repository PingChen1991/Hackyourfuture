//Create pages/HomePage.ts with: constructor, locators for nav links
import { Page, Locator } from '@playwright/test';

export class HomePage {
   readonly page: Page;
   readonly nav: Locator
   constructor(page: Page) {
     this.page = page;
     this.nav = page.getByRole('navigation');
   }
   async goto() {
    await this.page.goto('/');    
   }
   async clickNavLink(linkName: string) {
    await this.nav.getByRole('link', { name: linkName}).click();
   }
get heading(): Locator {
    return this.page.getByRole('heading');
  }
  }
