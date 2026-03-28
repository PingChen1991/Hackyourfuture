//Assignment 8: Bonus — Custom Fixture for Login 
//Create a custom Playwright fixture that provides a pre-authenticated page:
// a custom test file that extends the base test
//Add a loginPage fixture that creates a LoginPage and navigates to the login page automatically


//Import the base test and my Page Objects
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
// Define the types for fixtures. This tells TypeScript what fixtures are available
type MyFixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
};
// Extend the base test with my fixtures
export const test = base.extend<MyFixtures>({

// Each fixture is a function that receives { page } and 'use'
  loginPage: async ({ page }, use) => {
// SETUP: create the page object and navigate
const loginPage = new LoginPage(page);
await loginPage.goto();

// PROVIDE: pass it to the test via 'use'
await use(loginPage);

// CLEANUP: anything after 'use' runs after the test
// (optional — useful for logging out, clearing data, etc.)
  },

  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await use(homePage);
  },
});

// Re-export expect so tests only need one import
export { expect } from '@playwright/test';