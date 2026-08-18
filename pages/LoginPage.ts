import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

async navigate() {
  await this.page.goto('/login');
}

  async login(
    username: string,
    password: string
  ) {
    await this.page
      .getByTestId('login-username')
      .fill(username);

    await this.page
      .getByTestId('login-password')
      .fill(password);

    await this.page
      .getByTestId('login-submit')
      .click();
  }

  async submitBlank() {
    await this.page
      .getByTestId('login-submit')
      .click();
  }
}