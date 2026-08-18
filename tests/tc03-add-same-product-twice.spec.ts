import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import userData from '../testData/user.json';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test.describe('TC03 Add Same Product Twice', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(
        userData.username,
        userData.password
    );
  });

  test(
    'Add the same product twice and verify quantity',
    async ({ page }) => {

      const homePage = new HomePage(page);
      const cartPage = new CartPage(page);

      // Add cùng sản phẩm 2 lần
      await homePage.addProduct(4);
      await homePage.addProduct(4);

      // Verify badge trên Home Page = 2
      await homePage.verifyCartBadge(2);

      // Mở Cart
      await homePage.openCart();

      // Verify vào Cart page
      await expect(page).toHaveURL(/cart/);

      // Verify Header Cart = 2
      await cartPage.verifyCartCount(2);

    }
  );

});