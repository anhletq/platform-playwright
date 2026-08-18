import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage'; 
import userData from '../testData/user.json';
import { CartPage } from '../pages/CartPage';

test.describe('TC02 Add Single Product', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      userData.username,
      userData.password
  );
  });

  test(
    'Add a single product to cart',
    async ({ page }) => {

      const homePage = new HomePage(page);
      const cartPage = new CartPage(page);

      await homePage.addProduct(4);

      await homePage.verifyCartBadge(1);

      await homePage.openCart();

      await cartPage.verifyCartCount(1);

    }
  );

});