import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async checkout(
    name: string,
    phone: string,
    address: string
  ) {
    await this.page
      .getByTestId('checkout-name')
      .fill(name);

    await this.page
      .getByTestId('checkout-phone')
      .fill(phone);

    await this.page
      .getByTestId('checkout-address')
      .fill(address);

    await this.page
      .getByTestId('checkout-submit')
      .click();
  }

  async verifySuccess() {
    await expect(
      this.page.getByText('Đặt hàng thành công!')
    ).toBeVisible();
  }
}