import { Page, expect } from '@playwright/test';

export class OrdersPage {
  constructor(private page: Page) {}

  async openOrders() {
    await this.page
      .getByRole('button', { name: '📦 Đơn hàng' })
      .click();
  }

  async verifyOrderId(orderId: string) {
    await expect(
      this.page.getByText(orderId)
    ).toBeVisible();
  }

  async verifyProductName(productName: string) {
    await expect(
      this.page.getByText(productName)
    ).toBeVisible();
  }
}