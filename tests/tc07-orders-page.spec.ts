import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { OrdersPage } from '../pages/OrdersPage';
import userData from '../testData/user.json';
import ordersData from '../testData/orders.json';
import {
  createOrder,
  loginApi
} from '../utils/apiHelper';

test.describe('TC07 Verify Orders Page', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        userData.username,
        userData.password
    );
  });

  ordersData.forEach((data) => {

    test(
      'Seed order via API then verify Orders page',
      async ({ page, request }) => {

        const ordersPage = new OrdersPage(page);

        // Login API lấy token
        const loginResponse =
          await loginApi(request);

        const token =
          loginResponse.token;

        expect(token).toBeTruthy();

        // Seed order bằng API
        const response =
          await createOrder(
            request,
            token,
            data
          );

        expect(
          response.ok()
        ).toBeTruthy();

        const order =
          await response.json();

        console.log(
          'Created Order ID:',
          order.id
        );

        // Mở Orders page
        await ordersPage.openOrders();

        // Verify đúng order vừa tạo
        await ordersPage.verifyOrderId(
          order.id
        );

      }
    );

  });

});