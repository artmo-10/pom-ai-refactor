import { type Page, type Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly addRemoveElementsLink: Locator;
  readonly forgotPasswordLink: Locator;
  readonly dropdownLink: Locator;
  readonly checkboxesLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addRemoveElementsLink = page.getByRole('link', { name: 'Add/Remove Elements' });
    this.forgotPasswordLink    = page.getByRole('link', { name: 'Forgot Password' });
    this.dropdownLink          = page.getByRole('link', { name: 'Dropdown' });
    this.checkboxesLink        = page.getByRole('link', { name: 'Checkboxes' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async navigateToAddRemoveElements(): Promise<void> {
    await this.addRemoveElementsLink.click();
  }

  async navigateToForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
  }

  async navigateToDropdown(): Promise<void> {
    await this.dropdownLink.click();
  }

  async navigateToCheckboxes(): Promise<void> {
    await this.checkboxesLink.click();
  }
}