
import { test, expect } from '@playwright/test';

test.describe('Cart Tests', () => {

  test('Add product to cart and verify', async ({ page }) => {

    await page.goto('/');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    await expect(page.locator('.shopping_cart_badge'))
      .toHaveText('1');

    await page.locator('.shopping_cart_link').click();

    await expect(page.locator('.inventory_item_name'))
      .toHaveText('Sauce Labs Backpack');

  });

});
