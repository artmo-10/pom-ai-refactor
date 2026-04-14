import { type Page, type Locator } from '@playwright/test';

export class CheckboxesPage {
  readonly page: Page;
  readonly checkboxes: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkboxes = page.getByRole('checkbox');
  }

  async goto(): Promise<void> {
    await this.page.goto('/checkboxes');
  }

  async clickCheckboxAtIndex(index: number): Promise<void> {
    await this.checkboxes.nth(index).click();
  }

  async checkCheckboxAtIndex(index: number): Promise<void> {
    const checkbox = this.checkboxes.nth(index);
    if (!(await checkbox.isChecked())) {
      await checkbox.click();
    }
  }

  async uncheckCheckboxAtIndex(index: number): Promise<void> {
    const checkbox = this.checkboxes.nth(index);
    if (await checkbox.isChecked()) {
      await checkbox.click();
    }
  }

  async isCheckboxCheckedAtIndex(index: number): Promise<boolean> {
    return this.checkboxes.nth(index).isChecked();
  }

  async getCheckboxCount(): Promise<number> {
    return this.checkboxes.count();
  }
}