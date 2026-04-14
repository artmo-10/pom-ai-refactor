import { type Page, type Locator } from '@playwright/test';

export class SecureAreaPage {
  readonly page: Page;
  readonly logoutButton: Locator;
  readonly flashMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logoutButton = page.getByRole('link', { name: /logout/i });
    this.flashMessage = page.locator('#flash');
  }

  async clickLogout(): Promise<void> {
    await this.logoutButton.click();
  }

  async getFlashMessageText(): Promise<string | null> {
    return this.flashMessage.textContent();
  }
}