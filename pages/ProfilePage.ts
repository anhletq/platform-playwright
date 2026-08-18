import { Page, expect } from '@playwright/test';

export class ProfilePage {
  constructor(private page: Page) {}

  async openProfile() {
    await this.page
      .getByTestId('header-profile-link')
      .click();
  }

  async updateFullName(name: string) {
    await this.page
      .getByTestId('profile-name')
      .fill(name);

    await this.page
      .getByTestId('profile-save')
      .click();
  }

  async verifyUpdateSuccess() {
    await expect(
      this.page.getByText('Cập nhật thành công!')
    ).toBeVisible();
  }

  async verifyName(name: string) {
    await expect(
      this.page.getByTestId('profile-name')
    ).toHaveValue(name);
  }
}