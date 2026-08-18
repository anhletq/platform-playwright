import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import userData from '../testData/user.json';
import { CheckoutPage } from '../pages/CheckoutPage';
import checkoutData from '../testData/checkout.json';

test.describe('TC05 Checkout COD', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      userData.username,
      userData.password
    );
  });

  checkoutData.forEach((data) => {

    test(
      'Checkout succeeds with valid receiver info',
      async ({ page }) => {

        const homePage = new HomePage(page);
        const checkoutPage = new CheckoutPage(page);

        await homePage.addProduct(2);

        await homePage.openCart();

        await page.getByRole(
          'button',
          { name: 'Thanh toán ngay' }
        ).click();

        await checkoutPage.checkout(
          data.name,
          data.phone,
          data.address
        );

        await checkoutPage.verifySuccess();

        await expect(
          page.getByText(data.name)
        ).toBeVisible();

      }
    );

  });

});