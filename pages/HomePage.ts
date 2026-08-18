import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async addProduct(index: number) {
    await this.page
      .getByRole('button', { name: 'Thêm vào giỏ 🛒' })
      .nth(index)
      .click();
  }

  async verifyCartBadge(count: number) {
    await expect(
      this.page.locator('.cart-badge')
    ).toHaveText(count.toString());
  }

  async openCart() {
    await this.page
      .locator('.cart-btn')
      .click();
  }
}