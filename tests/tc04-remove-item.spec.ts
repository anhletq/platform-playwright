import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import userData from '../testData/user.json';
import { CartPage } from '../pages/CartPage';

test.describe('TC04 Remove Item From Cart', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        userData.username,
        userData.password
    );
  });

  test(
    'Remove single item using minus button',
    async ({ page }) => {

      const homePage = new HomePage(page);
      const cartPage = new CartPage(page);

      await homePage.addProduct(2);

      await homePage.openCart();

      await cartPage.decreaseQuantity(0);

      await cartPage.verifyEmptyCart();
    }
  );

  test(
    'Remove single item using X button',
    async ({ page }) => {

      const homePage = new HomePage(page);
      const cartPage = new CartPage(page);

      await homePage.addProduct(2);

      await homePage.openCart();

      await cartPage.removeItem(0);

      await cartPage.verifyEmptyCart();
    }
  );

  test(
    'Remove multiple products using X button',
    async ({ page }) => {

      const homePage = new HomePage(page);
      const cartPage = new CartPage(page);

      await homePage.addProduct(1);
      await homePage.addProduct(3);

      await homePage.openCart();

      await cartPage.removeItem(0);

      await cartPage.removeItem(0);

      await cartPage.verifyEmptyCart();
    }
  );

});