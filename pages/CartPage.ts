import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async verifyCartCount(count: number) {
    await expect(
      this.page.getByText(`Giỏ hàng của bạn (${count})`)
    ).toBeVisible();
  }

  async removeItem(index: number) {
    await this.page
      .getByRole('button', { name: '✕' })
      .nth(index)
      .click();
  }

  async decreaseQuantity(index: number) {
    await this.page
      .getByRole('button', { name: '−' })
      .nth(index)
      .click();
  }

  async verifyEmptyCart() {
    await expect(
      this.page.getByText('Giỏ hàng của bạn đang trống')
    ).toBeVisible();
  }
}