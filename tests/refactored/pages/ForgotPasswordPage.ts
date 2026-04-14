import { type Page, type Locator } from '@playwright/test';

export class ForgotPasswordPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly submitButton: Locator;
  readonly pageHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput   = page.locator('#email');
    this.submitButton = page.locator('#form_submit');
    this.pageHeading  = page.getByRole('heading', { level: 1 });
  }

  async goto(): Promise<void> {
    await this.page.goto('/forgot_password');
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }

  async submitForgotPassword(email: string): Promise<void> {
    await this.fillEmail(email);
    await this.clickSubmit();
  }

  async getPageHeadingText(): Promise<string | null> {
    return this.pageHeading.textContent();
  }
}