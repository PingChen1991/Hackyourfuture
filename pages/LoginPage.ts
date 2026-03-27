//Create pages/LoginPage.ts with: constructor, locators, goto(), login() methods
import { Page, Locator } from '@playwright/test';

export class LoginPage {
   readonly page: Page;
   readonly usernameInput: Locator;
   readonly passwordInput: Locator;
   readonly loginButton: Locator;
  
  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByLabel('Login name');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }
  async goto() {
    await this.page.goto('/'); 
    await this.page.getByRole('link', { name: 'Login or register' }).click();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
 
  get welcomeMessage():Locator {
    return this.page.getByText('Welcome back');
}
  get loginError():Locator {
    return this.page.getByText('Error');
  }
}