import { type Page, type Locator } from '@playwright/test';

export class DropdownPage {
  readonly page: Page;
  readonly dropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dropdown = page.locator('#dropdown');
  }

  async goto(): Promise<void> {
    await this.page.goto('/dropdown');
  }

  async selectOptionByValue(value: string): Promise<void> {
    await this.dropdown.selectOption(value);
  }

  async selectOptionByLabel(label: string): Promise<void> {
    await this.dropdown.selectOption({ label });
  }

  async getSelectedValue(): Promise<string> {
    return this.dropdown.inputValue();
  }
}