//Refactor
import { test, expect } from '@playwright/test';

import { HomePage } from '../../../pages/HomePage';

test('3 nav links', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await expect.soft(page).toHaveURL('/');

  // test Home
  await homePage.clickNavLink('Home');
  await expect.soft(page).toHaveURL('/');
  await expect.soft(homePage.heading.filter({ hasText: 'Featured Products' })).toBeVisible();

  // test Apparel
  await homePage.clickNavLink('Apparel & Accessories');
  await expect.soft(page).toHaveURL('/?category=Apparel');
  await expect.soft(homePage.heading.filter({ hasText: 'Apparel' })).toBeVisible();

  // test Makeup
  await homePage.clickNavLink('Makeup');
  await expect.soft(page).toHaveURL('/?category=Makeup');
  await expect.soft(homePage.heading.filter({ hasText: 'Makeup' })).toBeVisible();
});