
import { test, expect } from '@playwright/test';

test.describe('Product Tests', () => {

  test.beforeEach(async ({ page }) => {

    await page.goto('/');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

  });

  test('Verify product listing', async ({ page }) => {

    await expect(page.locator('.title'))
      .toHaveText('Products');

    const products = page.locator('.inventory_item');

    await expect(products).toHaveCount(10);

    await expect(products.first()).toBeVisible();


  });

});
